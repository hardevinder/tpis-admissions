"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Home, LoaderCircle, Lock, Phone, RotateCcw } from "lucide-react";

import { admissionSession, enquiryClasses, school } from "@/config/school";
import { track } from "@/lib/analytics";
import {
  FIELD_LIMITS,
  GENDER_OPTIONS,
  dobBounds,
  emptyEnquiry,
  fetchBranches,
  normaliseMobile,
  requestedBranch,
  submitEnquiry,
  toPayload,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryFormValues,
} from "@/lib/enquiry";
import { telHref } from "@/lib/links";
import { BranchField, type BranchState } from "./BranchField";

/** Submissions faster than this are almost certainly automated. */
const MIN_FILL_MS = 2500;

const FIELD_ORDER: EnquiryField[] = [
  "branch_id",
  "student_name",
  "class_interested",
  "dob",
  "gender",
  "father_name",
  "mother_name",
  "phone",
  "email",
  "address",
  "previous_school",
  "remarks",
];

type Status = "idle" | "submitting" | "success";

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryFormValues>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");
  const [submittedBranch, setSubmittedBranch] = useState("");
  const [branchState, setBranchState] = useState<BranchState>({ status: "loading" });

  const inFlight = useRef(false);
  const startedAt = useRef<number>(0);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formId = useId();

  useEffect(() => {
    startedAt.current = Date.now();
    track("enquiry_form_open", { location: "enquiry_page" });
  }, []);

  const loadBranches = useCallback(async () => {
    try {
      const branches = await fetchBranches();
      setBranchState({ status: "ready", branches });
      setValues((prev) => {
        // One branch needs no decision; a choice that is no longer offered is cleared.
        if (branches.length === 1) return { ...prev, branch_id: String(branches[0].id) };
        if (branches.some((b) => String(b.id) === prev.branch_id)) return prev;
        // Nothing chosen yet: use the branch whose "Enquire" link brought the parent here.
        const requested = prev.branch_id ? undefined : requestedBranch(branches, window.location.search);
        return { ...prev, branch_id: requested ? String(requested.id) : "" };
      });
    } catch {
      setBranchState({ status: "error" });
    }
  }, []);

  useEffect(() => {
    // State is only set after the request settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadBranches();
  }, [loadBranches]);

  const branches = branchState.status === "ready" ? branchState.branches : [];

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const fieldId = (name: EnquiryField) => `${formId}-${name}`;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as EnquiryField;
    const value = name === "phone" ? normaliseMobile(e.target.value) : e.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear an existing error as soon as the input becomes valid.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as EnquiryField;
    if (!(name in emptyEnquiry)) return;
    const value = values[name];
    // Don't nag about empty required fields until the user tries to submit.
    if (!value.trim()) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlight.current) return;
    setSubmitError(null);

    const nextErrors = validateEnquiry(values, branches);
    if (branchState.status !== "ready") nextErrors.branch_id = "Please wait for the branches to load, then choose one.";
    setErrors(nextErrors);
    setConsentError(!consent);

    const firstInvalid = FIELD_ORDER.find((f) => nextErrors[f]);
    if (firstInvalid || !consent) {
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    // Lightweight bot checks. Real protection must live on the server (see README).
    const tooFast = Date.now() - startedAt.current < MIN_FILL_MS;
    if (honeypotRef.current?.value || tooFast) {
      setSubmitError("Please take a moment to review your details, then submit again.");
      startedAt.current = Date.now() - MIN_FILL_MS + 1000;
      return;
    }

    inFlight.current = true;
    setStatus("submitting");
    const result = await submitEnquiry(toPayload(values));
    inFlight.current = false;

    if (result.ok) {
      track("enquiry_submit_success", { class_interested: values.class_interested, location: "enquiry_page" });
      setSubmittedName(values.student_name.trim());
      setSubmittedBranch(branches.find((b) => String(b.id) === values.branch_id)?.name ?? "");
      // Keep the branch: a second child usually goes to the same one.
      setValues({ ...emptyEnquiry, branch_id: values.branch_id });
      setConsent(false);
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStatus("idle");
      setSubmitError(result.message);
      // The chosen branch may have been closed while the form was open.
      if (result.kind === "validation") void loadBranches();
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
    }
  };

  if (status === "success") {
    return (
      <SuccessPanel
        headingRef={successRef}
        studentName={submittedName}
        branchName={submittedBranch}
        onReset={() => {
          setStatus("idle");
          setErrors({});
          startedAt.current = Date.now();
        }}
      />
    );
  }

  const errorList = FIELD_ORDER.filter((f) => errors[f]);
  const showSummary = errorList.length > 0 || consentError || Boolean(submitError);
  const bounds = dobBounds();
  const submitting = status === "submitting";

  return (
    <form noValidate onSubmit={handleSubmit} aria-describedby={`${formId}-intro`} className="space-y-9" aria-busy={submitting}>
      <p id={`${formId}-intro`} className="text-sm text-muted">
        Fields marked <span className="font-semibold text-crest-red">*</span> are required. Everything else is
        optional — share only what you&apos;re comfortable with.
      </p>

      <div ref={errorSummaryRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {showSummary && (
          <div role="alert" className="rounded-xl border border-crest-red/30 bg-crest-red/5 p-4 text-sm text-ink">
            <p className="flex items-center gap-2 font-semibold text-crest-red">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {submitError ? "We couldn't submit your enquiry" : "Please check the highlighted fields"}
            </p>
            {submitError ? (
              <p className="mt-2">
                {submitError}{" "}
                <span className="text-muted">
                  You can also call us on{" "}
                  <a href={telHref} className="link-underline font-semibold text-navy-900">
                    {school.contact.phoneDisplay}
                  </a>
                  .
                </span>
              </p>
            ) : (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {errorList.map((f) => (
                  <li key={f}>
                    <a href={`#${fieldId(f)}`} className="underline underline-offset-2">
                      {errors[f]}
                    </a>
                  </li>
                ))}
                {consentError && (
                  <li>
                    <a href={`#${formId}-consent`} className="underline underline-offset-2">
                      Please confirm the privacy consent.
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
        )}
      </div>

      {(branchState.status !== "ready" || branches.length > 0) && (
        <Fieldset legend="Choose a school branch" step={1} required>
          <div className="sm:col-span-2">
            <BranchField
              id={fieldId("branch_id")}
              state={branchState}
              value={values.branch_id}
              error={errors.branch_id}
              disabled={submitting}
              onChange={(branch_id) => {
                setValues((prev) => ({ ...prev, branch_id }));
                setErrors((prev) => ({ ...prev, branch_id: undefined }));
              }}
              onRetry={() => {
                setBranchState({ status: "loading" });
                void loadBranches();
              }}
            />
          </div>
        </Fieldset>
      )}

      <Fieldset legend="About the student" step={2}>
        <div className="sm:col-span-2">
          <Field id={fieldId("student_name")} label="Student's full name" required error={errors.student_name}>
            <input
              {...inputProps("student_name")}
              type="text"
              autoComplete="off"
              autoCapitalize="words"
              placeholder="e.g. Aarav Singh"
            />
          </Field>
        </div>
        <Field id={fieldId("class_interested")} label={`Class for ${admissionSession.label}`} required error={errors.class_interested}>
          <select {...inputProps("class_interested")}>
            <option value="">Select a class</option>
            {["Early Years", "Primary", "Middle", "Secondary"].map((stage) => (
              <optgroup key={stage} label={stage}>
                {enquiryClasses
                  .filter((c) => c.stage === stage)
                  .map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field id={fieldId("dob")} label="Date of birth" error={errors.dob} hint="Helps us check age eligibility.">
          <input {...inputProps("dob")} type="date" min={bounds.min} max={bounds.max} suppressHydrationWarning />
        </Field>
        <Field id={fieldId("gender")} label="Gender" error={errors.gender}>
          <select {...inputProps("gender")}>
            <option value="">Prefer not to say</option>
            {GENDER_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </Field>
        <Field id={fieldId("previous_school")} label="Current / previous school" error={errors.previous_school} hint="If any.">
          <input {...inputProps("previous_school")} type="text" autoComplete="off" />
        </Field>
      </Fieldset>

      <Fieldset legend="Parent / guardian & contact" step={3}>
        <Field id={fieldId("father_name")} label="Father's name" error={errors.father_name}>
          <input {...inputProps("father_name")} type="text" autoComplete="off" autoCapitalize="words" />
        </Field>
        <Field id={fieldId("mother_name")} label="Mother's name" error={errors.mother_name}>
          <input {...inputProps("mother_name")} type="text" autoComplete="off" autoCapitalize="words" />
        </Field>
        <Field
          id={fieldId("phone")}
          label="Mobile number"
          required
          error={errors.phone}
          hint="10-digit Indian mobile number. Our admission office will call you on this number."
        >
          <div className="flex">
            <span className="inline-flex items-center rounded-l-xl border border-r-0 border-line bg-sand px-3.5 text-[0.95rem] font-medium text-navy-900">
              +91
            </span>
            <input
              {...inputProps("phone")}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              className={`${inputClass(Boolean(errors.phone))} rounded-l-none`}
            />
          </div>
        </Field>
        <Field id={fieldId("email")} label="Email address" error={errors.email}>
          <input {...inputProps("email")} type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" />
        </Field>
        <div className="sm:col-span-2">
          <Field id={fieldId("address")} label="Residential area / address" error={errors.address} hint="Your locality is enough, e.g. Vijaypur.">
            <textarea {...inputProps("address")} rows={2} autoComplete="street-address" />
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="Anything else?" step={4}>
        <div className="sm:col-span-2">
          <Field
            id={fieldId("remarks")}
            label="Questions or notes for the admission office"
            error={errors.remarks}
            hint={`Up to ${FIELD_LIMITS.remarks} characters. Please don't include sensitive information such as medical details.`}
          >
            <textarea {...inputProps("remarks")} rows={3} placeholder="e.g. Preferred time to call, transport questions…" />
          </Field>
        </div>
      </Fieldset>

      {/* Honeypot: hidden from people and assistive technology; bots tend to fill it. Never sent. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="rounded-xl bg-sand/70 p-4 sm:p-5">
        <div className="flex gap-3">
          <input
            id={`${formId}-consent`}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked) setConsentError(false);
            }}
            aria-invalid={consentError || undefined}
            aria-describedby={consentError ? `${formId}-consent-error` : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-navy-900"
          />
          <label htmlFor={`${formId}-consent`} className="text-sm leading-relaxed text-ink">
            I am the parent or guardian of this child, and I agree that {school.name} may use these details to contact me
            about admission. I have read the{" "}
            <Link href="/privacy" target="_blank" className="link-underline font-semibold text-navy-900">
              privacy notice<span className="sr-only"> (opens in a new tab)</span>
            </Link>
            . <span className="font-semibold text-crest-red">*</span>
          </label>
        </div>
        {consentError && (
          <p id={`${formId}-consent-error`} className="mt-2 pl-8 text-sm text-crest-red">
            Please tick this box so we can contact you.
          </p>
        )}
      </div>

      <div>
        <button type="submit" disabled={submitting} className="btn-primary w-full text-base disabled:cursor-not-allowed disabled:opacity-70">
          {submitting ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
              Submitting your enquiry…
            </>
          ) : (
            <>
              Submit Admission Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Sent securely to the school&apos;s admissions system. Submitting does not confirm admission.
        </p>
        <p className="sr-only" aria-live="polite">
          {submitting ? "Submitting your enquiry, please wait." : ""}
        </p>
      </div>
    </form>
  );

  function inputProps(name: EnquiryField) {
    const error = errors[name];
    const describedBy = [error ? `${fieldId(name)}-error` : null, `${fieldId(name)}-hint`].filter(Boolean).join(" ");
    return {
      id: fieldId(name),
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      maxLength: ["phone", "dob", "gender", "class_interested"].includes(name) ? undefined : FIELD_LIMITS[name],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy,
      "aria-required": ["student_name", "phone", "class_interested"].includes(name) || undefined,
      disabled: submitting,
      className: inputClass(Boolean(error)),
    } as const;
  }
}

function inputClass(invalid: boolean) {
  return `block w-full min-h-12 rounded-xl border bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-[border-color,box-shadow] focus:outline-none focus:ring-4 disabled:bg-sand/60 ${
    invalid
      ? "border-crest-red focus:border-crest-red focus:ring-crest-red/15"
      : "border-line hover:border-navy-900/30 focus:border-royal-500 focus:ring-royal-500/15"
  }`;
}

function Fieldset({
  legend,
  step,
  required,
  children,
}: {
  legend: string;
  step: number;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <fieldset>
      <legend className="flex items-center gap-3 font-display text-xl text-navy-900">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 font-sans text-sm font-semibold text-white">
          {step}
        </span>
        <span>
          {legend}
          {required && (
            <>
              <span className="ml-1 text-crest-red" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </span>
      </legend>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required ? (
          <span className="ml-0.5 text-crest-red" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-crest-red">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
      <p id={`${id}-hint`} className={hint ? "mt-1.5 text-xs text-muted" : "sr-only"}>
        {hint ?? ""}
      </p>
    </div>
  );
}

function SuccessPanel({
  headingRef,
  studentName,
  branchName,
  onReset,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  studentName: string;
  branchName: string;
  onReset: () => void;
}) {
  return (
    <div className="py-4 text-center sm:py-8">
      <span className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-leaf-100 text-leaf-700 ring-8 ring-leaf-100/50">
        <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-3xl outline-none sm:text-4xl">
        Thank you! Your enquiry has been received.
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
        We&apos;ve received the admission enquiry{studentName ? ` for ${studentName}` : ""} for the{" "}
        {admissionSession.label} session at {school.name}{branchName ? `, ${branchName}` : ""}.
      </p>

      <div className="mx-auto mt-8 max-w-lg rounded-2xl bg-sand/70 p-6 text-left">
        <h3 className="font-sans text-base font-semibold text-navy-900">What happens next</h3>
        <ol className="mt-4 space-y-3 text-[0.95rem] text-ink">
          {[
            "The admission office will call you on the mobile number you shared.",
            "They will explain the fee structure, seat availability and the steps for your child's class.",
            "You can then plan a visit to the campus and collect the admission form.",
          ].map((t, i) => (
            <li key={t} className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-white">
                {i + 1}
              </span>
              {t}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted">
          Need to talk sooner? Call{" "}
          <a href={telHref} className="link-underline font-semibold text-navy-900">
            {school.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn-navy">
          <Home className="h-4 w-4" aria-hidden="true" />
          Return to homepage
        </Link>
        <a href={telHref} className="btn-outline">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call the admission office
        </a>
        <button type="button" onClick={onReset} className="btn-outline">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Enquire for another child
        </button>
      </div>
    </div>
  );
}
