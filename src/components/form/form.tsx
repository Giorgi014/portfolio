"use client";

import { useTranslations } from "next-intl";
import { Card, Input, Textarea } from "@/components/ui";
import { useContactForm } from "@/hooks";
import { FormActions } from "./form-actions";
import { CONTACT_FIELDS } from "./form-data";

export const Form = () => {
  const t = useTranslations("contact");
  const { status, isSending, handleInput, handleSubmit } = useContactForm();

  return (
    <Card variant="form">
      <p className="mb-6 font-league-spartan-semi-bold text-xs tracking-[0.24em] uppercase text-dark-grey">
        {t("formHeader")}
      </p>

      <form
        onSubmit={handleSubmit}
        onInput={handleInput}
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="subject" value="Portfolio" />
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {CONTACT_FIELDS.map((field) =>
          field.kind === "textarea" ? (
            <Textarea
              key={field.id}
              id={field.id}
              name={field.name}
              rows={field.rows}
              label={t(field.labelKey)}
              placeholder={t(field.placeholderKey)}
              autoComplete={field.autoComplete}
              maxLength={field.maxLength}
              required
            />
          ) : (
            <Input
              key={field.id}
              id={field.id}
              name={field.name}
              type={field.type}
              label={t(field.labelKey)}
              placeholder={t(field.placeholderKey)}
              autoComplete={field.autoComplete}
              maxLength={field.maxLength}
              required
            />
          ),
        )}

        <FormActions
          status={status}
          isSending={isSending}
          sendLabel={t("send")}
          sendingLabel={t("sending")}
          statusMessage={
            status && status !== "sending" ? t(status) : undefined
          }
        />
      </form>
    </Card>
  );
};
