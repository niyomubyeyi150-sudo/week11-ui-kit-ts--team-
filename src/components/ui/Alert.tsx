import type { ReactNode } from "react";
import clsx from "clsx";

type AlertBase = {
  /** Optional bold heading above the message. */
  title?: string;
  children: ReactNode;
};

/**
 * Discriminated union: the `type` field decides which other props exist.
 * `onRetry` is ONLY allowed when type is "error".
 */
export type AlertProps =
  | (AlertBase & {
      type: "info" | "success" | "warning";
      /** Shows a close button when provided. */
      onClose?: () => void;
    })
  | (AlertBase & {
      type: "error";
      /** Shows a Retry button (error alerts only). */
      onRetry?: () => void;
      onClose?: () => void;
    });

export type AlertType = AlertProps["type"];

const STYLES = {
  info: "border-sky-200 bg-sky-50 text-sky-900",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
  error: "border-red-200 bg-red-50 text-red-900",
} satisfies Record<AlertType, string>;

export function Alert(props: AlertProps) {
  const { type, title, children, onClose } = props;
  // Narrowing: only on the "error" branch does TypeScript let us read onRetry.
  const onRetry = props.type === "error" ? props.onRetry : undefined;

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={clsx("flex items-start gap-3 rounded-xl border p-4 text-sm", STYLES[type])}
    >
      <div className="flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 rounded font-semibold underline underline-offset-2 focus-visible:outline-2"
          >
            Retry
          </button>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className="rounded p-1 leading-none opacity-70 hover:opacity-100 focus-visible:outline-2"
        >
          ✕
        </button>
      )}
    </div>
  );
}
