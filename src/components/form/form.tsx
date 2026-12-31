"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Card } from "@/components";

type FormStatus = "sending" | "sent" | "error" | null;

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

  return (
    <Card variant="form">
      <form onSubmit={onSubmit}>
        <input type="hidden" name="subject" value="Portfolio" />

        <div>
          <label htmlFor="enter_name">{t("name")}</label>
          <input
            type="text"
            name="enter_name"
            id="enter_name"
            placeholder={t("namePh")}
            required
          />
        </div>

        <div>
          <label htmlFor="enter_email">{t("email")}</label>
          <input
            type="email"
            name="enter_email"
            id="enter_email"
            placeholder={t("emailPh")}
            required
          />
        </div>

        <div>
          <label htmlFor="enter_text">{t("message")}</label>
          <textarea
            name="enter_text"
            id="enter_text"
            placeholder={t("msgPh")}
            required
          />
        </div>

        <Button variant="send" type="submit" data-text={t("send")}>
          {t("send")}
        </Button>

        {status && <span role="status">{t(status)}</span>}
      </form>
    </Card>
  );
};
