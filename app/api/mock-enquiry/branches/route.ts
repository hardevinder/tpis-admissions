/** Development-only stand-in for GET /enquiries/branches. The ids are made up; real ones come from the ERP. */
import { NextResponse } from "next/server";

export async function GET() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_MOCK_ENQUIRY_API !== "true") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  return NextResponse.json({
    branches: [
      { id: 1, name: "Ramgarh Branch (Test)" },
      { id: 2, name: "Vijaypur Branch (Test)" },
    ],
  });
}
