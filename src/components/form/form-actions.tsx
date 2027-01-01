import { Button } from "@/components/ui";
import type { FormActionsProps } from "@/types";

export const FormActions = ({
  status,
  isSending,
  sendLabel,
  sendingLabel,
  statusMessage,
}: FormActionsProps) => {
  return (
    <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Button
        variant="send"
        type="submit"
        disabled={isSending}
        data-text={sendLabel}
        className="w-full sm:w-auto sm:min-w-52"
      >
        {isSending ? sendingLabel : sendLabel}
      </Button>

      {statusMessage && (
        <span
          role="status"
          aria-live="polite"
          className={`rounded-xl border px-4 py-2.5 font-league-spartan-medium text-sm ${
            status === "sent"
              ? "border-white/25 bg-white/10 text-white"
              : "border-red/40 bg-red/10 text-red"
          }`}
        >
          {statusMessage}
        </span>
      )}
    </div>
  );
};
