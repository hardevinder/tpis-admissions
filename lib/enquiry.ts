import { env } from "@/config/env";
import { enquiryClasses, school, type SchoolBranch } from "@/config/school";

/**
 * Field names and shape expected by the EduBridge ERP endpoint
 * (POST /enquiries). Do not rename or remove keys: this is the production
 * API contract.
 */
export type EnquiryPayload = {
  /** InstitutionBranches.id in the ERP. Left out only when the ERP has no branches. */
  branch_id?: number;
  student_name: string;
  father_name: string;
  mother_name: string;
  /** "+91" followed by 10 digits. */
  phone: string;
  email: string;
  address: string;
  class_interested: string;
  /** yyyy-mm-dd from <input type="date">, or "". */
  dob: string;
  /** "Male" | "Female" | "Other" | "" */
  gender: string;
  previous_school: string;
  remarks: string;
};

/** Form state uses the same keys; `phone` holds the 10 local digits only, `branch_id` the chosen radio value. */
export type EnquiryFormValues = Omit<EnquiryPayload, "branch_id"> & { branch_id: string };
export type EnquiryField = keyof EnquiryFormValues;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type Branch = { id: number; name: string };

/** The school branch an ERP branch refers to, recognised by place name. Undefined if the name is unclear. */
export function schoolBranchFor(branch: Branch): SchoolBranch | undefined {
  const name = branch.name.toLowerCase();
  const matches = school.branches.filter((b) => name.includes(b.key));
  return matches.length === 1 ? matches[0] : undefined;
}

/** ERP branch for the `branch` key in the page URL. Undefined unless exactly one fits, so parents choose instead. */
export function requestedBranch(branches: Branch[], search: string): Branch | undefined {
  const key = new URLSearchParams(search).get("branch");
  const matches = key ? branches.filter((b) => schoolBranchFor(b)?.key === key) : [];
  return matches.length === 1 ? matches[0] : undefined;
}

export const emptyEnquiry: EnquiryFormValues = {
  branch_id: "",
  student_name: "",
  father_name: "",
  mother_name: "",
  phone: "",
  email: "",
  address: "",
  class_interested: "",
  dob: "",
  gender: "",
  previous_school: "",
  remarks: "",
};

export const GENDER_OPTIONS = ["Male", "Female", "Other"] as const;

export const FIELD_LIMITS: Record<EnquiryField, number> = {
  branch_id: 11,
  student_name: 80,
  father_name: 80,
  mother_name: 80,
  phone: 10,
  email: 120,
  address: 250,
  class_interested: 20,
  dob: 10,
  gender: 10,
  previous_school: 120,
  remarks: 500,
};

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
// Indian mobile numbers: 10 digits starting with 6, 7, 8 or 9.
const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Keep only digits, drop a leading +91 / 91 / 0 if pasted, cap at 10. */
export function normaliseMobile(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Date-of-birth bounds: a child aged roughly 1½ to 20 years. */
export function dobBounds(today = new Date()) {
  const min = new Date(today.getFullYear() - 20, today.getMonth(), today.getDate());
  const max = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
  return { min: toIsoDate(min), max: toIsoDate(max) };
}

const validClassValues = new Set<string>(enquiryClasses.map((c) => c.value));

export function validateField(field: EnquiryField, value: string): string | undefined {
  const v = value.trim();
  const limit = FIELD_LIMITS[field];
  if (v.length > limit) return `Please keep this under ${limit} characters.`;

  switch (field) {
    case "student_name":
      if (!v) return "Please enter the student's name.";
      if (v.length < 2) return "Please enter the student's full name.";
      if (!NAME_PATTERN.test(v)) return "Please use letters only (spaces, dots and hyphens are fine).";
      return;
    case "father_name":
    case "mother_name":
      if (v && !NAME_PATTERN.test(v)) return "Please use letters only (spaces, dots and hyphens are fine).";
      return;
    case "phone":
      if (!v) return "Please enter a 10-digit mobile number.";
      if (v.length !== 10) return "The mobile number must have exactly 10 digits.";
      if (!INDIAN_MOBILE.test(v)) return "Please enter a valid Indian mobile number starting with 6, 7, 8 or 9.";
      return;
    case "email":
      if (v && !EMAIL_PATTERN.test(v)) return "Please enter a valid email address, e.g. name@example.com.";
      return;
    case "class_interested":
      if (!v) return "Please select the class you are applying for.";
      if (!validClassValues.has(v)) return "Please select a class from the list.";
      return;
    case "dob": {
      if (!v) return;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) return "Please enter a valid date.";
      const { min, max } = dobBounds();
      if (v > max) return "The date of birth looks too recent. Please check it.";
      if (v < min) return "The date of birth looks too early. Please check it.";
      return;
    }
    case "gender":
      if (v && !(GENDER_OPTIONS as readonly string[]).includes(v)) return "Please choose an option from the list.";
      return;
    default:
      return;
  }
}

/** `branches` is what the ERP offers; a choice is required unless it offers none. */
export function validateEnquiry(values: EnquiryFormValues, branches: Branch[]): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (branches.length && !branches.some((b) => String(b.id) === values.branch_id)) {
    errors.branch_id = "Please choose a school branch.";
  }
  (Object.keys(values) as EnquiryField[]).forEach((field) => {
    const message = validateField(field, values[field]);
    if (message) errors[field] = message;
  });
  return errors;
}

/** Build the ERP payload: phone as +91XXXXXXXXXX, branch as its numeric id. */
export function toPayload(values: EnquiryFormValues): EnquiryPayload {
  const trimmed = Object.fromEntries(
    Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]),
  ) as EnquiryFormValues;
  const { branch_id, ...rest } = trimmed;
  return {
    ...rest,
    ...(branch_id ? { branch_id: Number(branch_id) } : {}),
    phone: `+91${normaliseMobile(trimmed.phone)}`,
  };
}

/** Active branches from the ERP, default first. Throws when they cannot be loaded. */
export async function fetchBranches(): Promise<Branch[]> {
  const response = await fetch(`${env.enquiryApiUrl.replace(/\/+$/, "")}/branches`, {
    cache: "no-store",
    credentials: "omit",
    signal: AbortSignal.timeout(env.enquiryTimeoutMs),
  });
  if (!response.ok) throw new Error(`Branches request failed (${response.status})`);
  const data = (await response.json()) as { branches?: Branch[] };
  if (!Array.isArray(data?.branches)) throw new Error("Unexpected branches response");
  return data.branches;
}

export type SubmitResult =
  | { ok: true }
  | { ok: false; kind: "validation" | "server" | "network" | "timeout" | "unknown"; message: string };

/**
 * Send the enquiry to EduBridge ERP. Success is reported only when the
 * server returns a 2xx status (and does not explicitly say success: false).
 * Personal data is never logged.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.enquiryTimeoutMs);

  try {
    const response = await fetch(env.enquiryApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
      credentials: "omit",
    });

    const data: unknown = await response.json().catch(() => null);
    const serverMessage =
      data && typeof data === "object" && "message" in data && typeof data.message === "string"
        ? data.message
        : undefined;

    if (!response.ok) {
      if (response.status === 400 || response.status === 422) {
        return {
          ok: false,
          kind: "validation",
          message: serverMessage || "Some details seem to be invalid. Please check the form and try again.",
        };
      }
      if (response.status === 429) {
        return {
          ok: false,
          kind: "server",
          message: "Too many attempts in a short time. Please wait a few minutes and try again.",
        };
      }
      if (response.status >= 500) {
        return {
          ok: false,
          kind: "server",
          message: "The admissions server could not save your enquiry right now. Please try again in a little while, or call the admission office.",
        };
      }
      return {
        ok: false,
        kind: "unknown",
        message: serverMessage || "Something went wrong. Please try again.",
      };
    }

    if (data && typeof data === "object" && "success" in data && data.success === false) {
      return {
        ok: false,
        kind: "server",
        message: serverMessage || "Your enquiry could not be saved. Please try again.",
      };
    }

    return { ok: true };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        ok: false,
        kind: "timeout",
        message: "The server is taking too long to respond. Please check your connection and try again.",
      };
    }
    return {
      ok: false,
      kind: "network",
      message: "We couldn't reach the admissions server. Please check your internet connection and try again.",
    };
  } finally {
    clearTimeout(timer);
  }
}
