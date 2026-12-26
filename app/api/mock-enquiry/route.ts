/**
 * Development-only stand-in for the EduBridge ERP enquiry endpoint, so local
 * testing never writes into the school's production database.
 *
 * Choose the outcome with the student name (development only):
 *   contains "failvalidation" → 422 validation error
 *   contains "failserver" → 500 server error
 *   contains "slow"    → responds after 25 s (exercises the client timeout)
 *   contains "falsy"   → 200 with { success: false }
 *   anything else      → 201 Created
 *
 * In production builds this route returns 404 unless the server is started
 * with ENABLE_MOCK_ENQUIRY_API=true (for testing a production build locally).
 */
import { NextResponse } from "next/server";

const REQUIRED = [
  "branch_id",
  "student_name",
  "father_name",
  "mother_name",
  "phone",
  "email",
  "address",
  "class_interested",
  "dob",
  "gender",
  "previous_school",
  "remarks",
] as const;

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_MOCK_ENQUIRY_API !== "true") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });

  // Contract check: exactly the keys the production API receives.
  const keys = Object.keys(body).sort();
  const expected = [...REQUIRED].sort();
  if (keys.join() !== expected.join()) {
    return NextResponse.json({ message: `Unexpected payload keys: ${keys.join(", ")}` }, { status: 422 });
  }
  if (typeof body.phone !== "string" || !/^\+91[6-9]\d{9}$/.test(body.phone)) {
    return NextResponse.json({ message: "Phone must be +91 followed by 10 digits." }, { status: 422 });
  }

  if (body.branch_id !== 1 && body.branch_id !== 2) {
    return NextResponse.json({ message: "Select an active branch." }, { status: 400 });
  }

  const name = String(body.student_name ?? "").toLowerCase();
  if (name.includes("failvalidation")) return NextResponse.json({ message: "Student name is invalid (mock)." }, { status: 422 });
  if (name.includes("failserver")) return NextResponse.json({ message: "Internal error (mock)." }, { status: 500 });
  if (name.includes("falsy")) return NextResponse.json({ success: false, message: "Could not save (mock)." }, { status: 200 });
  if (name.includes("slow")) await new Promise((r) => setTimeout(r, 25000));

  // Log only non-personal fields.
  console.info("[mock-enquiry] accepted enquiry for class and branch:", body.class_interested, body.branch_id);
  return NextResponse.json({ success: true, message: "Enquiry created (mock)." }, { status: 201 });
}
