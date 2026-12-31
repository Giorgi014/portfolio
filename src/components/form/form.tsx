"use client";

import { type FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/button";
import { Card } from "@/components/card";

type FormStatus = "sending" | "sent" | "error" | null;

const fieldClassName =
  "mt-2.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 font-league-spartan-regular text-base text-white placeholder:text-dim-grey outline-none transition-colors duration-200 focus:border-white/60 focus:bg-white/[0.08]";

const labelClassName =
  "block font-league-spartan-semi-bold text-xs tracking-[0.22em] uppercase text-dark-grey";

export const Form = () => {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<FormStatus>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <Card variant="form">
      <p className="mb-6 font-league-spartan-semi-bold text-xs tracking-[0.24em] uppercase text-dark-grey">
        {t("formHeader")}
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <input type="hidden" name="subject" value="Portfolio" />

        <div>
          <label htmlFor="enter_name" className={labelClassName}>
            {t("name")}
          </label>
          <input
            type="text"
            name="enter_name"
            id="enter_name"
            placeholder={t("namePh")}
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label htmlFor="enter_email" className={labelClassName}>
            {t("email")}
          </label>
          <input
            type="email"
            name="enter_email"
            id="enter_email"
            placeholder={t("emailPh")}
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label htmlFor="enter_text" className={labelClassName}>
            {t("message")}
          </label>
          <textarea
            name="enter_text"
            id="enter_text"
            rows={5}
            placeholder={t("msgPh")}
            required
            className={`${fieldClassName} min-h-36 resize-y`}
          />
        </div>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="send"
            type="submit"
            disabled={isSending}
            data-text={t("send")}
            className="w-full sm:w-auto sm:min-w-52"
          >
            {isSending ? t("sending") : t("send")}
          </Button>

          {status && status !== "sending" && (
            <span
              role="status"
              aria-live="polite"
              className={`rounded-xl border px-4 py-2.5 font-league-spartan-medium text-sm ${
                status === "error"
                  ? "border-red/40 bg-red/10 text-red"
                  : "border-white/25 bg-white/10 text-white"
              }`}
            >
              {t(status)}
            </span>
          )}
        </div>
      </form>
    </Card>
  );
};
