import { cn } from "./helix";
import type { ReactNode } from "react";

/**
 * A small grey tag that says where a value comes from, for example "FROM IMPORT". 11px bold, on the 4px corner.
 */
export function FieldTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "type-micro-strong inline-flex items-center rounded-[4px] bg-(--status-neutral-bg) px-1.5 py-px whitespace-nowrap text-(--status-neutral-fg)",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * A labelled form control with a line underneath: its validation message when it has one,
 * otherwise an optional `hint`. `tag` marks a value this app does not own and sits at the right
 * end of the label row.
 *
 * Takes its width from whatever holds it, so a caller can put one in a 160px slot; a field with a
 * width of its own would push out of a filter row and give the page a horizontal scrollbar.
 */
export function Field({
  label,
  tag,
  error,
  errorId,
  hint,
  children,
}: {
  label: string;
  tag?: string | undefined;
  error?: string | undefined;
  errorId?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        {/* A plain label: the library's Label stamps its own 14px medium over the 12px role. */}
        <label className="type-label-sm text-content-muted">{label}</label>
        {tag && <FieldTag>{tag}</FieldTag>}
      </div>
      {children}
      {error ? (
        <p id={errorId} className="type-label-sm text-content-danger">
          {error}
        </p>
      ) : (
        hint && <p className="type-label-sm text-content-muted">{hint}</p>
      )}
    </div>
  );
}
