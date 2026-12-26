import { AlertCircle, LoaderCircle, MapPin, RotateCcw } from "lucide-react";

import { school } from "@/config/school";
import { schoolBranchFor, type Branch } from "@/lib/enquiry";
import { telHref } from "@/lib/links";

export type BranchState = { status: "loading" } | { status: "error" } | { status: "ready"; branches: Branch[] };

/** Radio buttons for the school's branches, as recorded in the ERP. */
export function BranchField({
  id,
  state,
  value,
  error,
  disabled,
  onChange,
  onRetry,
}: {
  /** The first radio button gets this id, so the error summary can link to it. */
  id: string;
  state: BranchState;
  value: string;
  error?: string;
  disabled: boolean;
  onChange: (branchId: string) => void;
  onRetry: () => void;
}) {
  if (state.status === "loading") {
    return (
      <p id={id} tabIndex={-1} role="status" className="flex min-h-16 items-center gap-2 text-sm text-muted">
        <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
        Loading our branches…
      </p>
    );
  }

  if (state.status === "error") {
    return (
      <div role="alert" className="rounded-xl border border-crest-red/30 bg-crest-red/5 p-4 text-sm">
        <p>
          We couldn&apos;t load the list of branches. Please try again, or call us on{" "}
          <a href={telHref} className="link-underline font-semibold text-navy-900">
            {school.contact.phoneDisplay}
          </a>
          .
        </p>
        <button id={id} type="button" onClick={onRetry} className="btn-outline mt-3 min-h-11 py-2 text-sm">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {state.branches.map((branch, i) => (
          <label
            key={branch.id}
            className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border-2 bg-white px-4 py-3 transition-colors has-checked:border-navy-900 has-checked:bg-royal-50 has-focus-visible:ring-4 has-focus-visible:ring-royal-500/25 has-disabled:cursor-not-allowed has-disabled:opacity-70 ${
              error ? "border-crest-red" : "border-line hover:border-navy-900/40"
            }`}
          >
            <input
              id={i === 0 ? id : undefined}
              type="radio"
              name="branch_id"
              value={branch.id}
              checked={value === String(branch.id)}
              onChange={() => onChange(String(branch.id))}
              required
              disabled={disabled}
              aria-describedby={error ? `${id}-error` : undefined}
              className="h-5 w-5 shrink-0 accent-navy-900"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-navy-900">{branch.name}</span>
              <span className="mt-0.5 block text-sm leading-snug text-muted">{schoolBranchFor(branch)?.address}</span>
            </span>
            <MapPin className="h-4 w-4 shrink-0 text-saffron-600" aria-hidden="true" />
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-crest-red">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
