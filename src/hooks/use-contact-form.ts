"use client";

import { type FormEvent, useCallback, useState } from "react";
import type { FormStatus } from "@/types";

export const CONTACT_FORM_LIMITS = {
  name: 100,
  email: 254,
  message: 2000,
} as const;

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const validateAndNormalizeForm = (
  form: HTMLFormElement,
  formData: FormData,
): boolean => {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const nameInput = form.elements.namedItem("name") as HTMLInputElement | null;
  const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
  const messageInput = form.elements.namedItem(
    "message",
  ) as HTMLTextAreaElement | null;

  if (nameInput) nameInput.value = name;
  if (emailInput) emailInput.value = email;
  if (messageInput) messageInput.value = message;

  const isLengthValid =
    name.length <= CONTACT_FORM_LIMITS.name &&
    email.length <= CONTACT_FORM_LIMITS.email &&
    message.length <= CONTACT_FORM_LIMITS.message;

  if (!name || !email || !message || !isLengthValid || !form.checkValidity()) {
    form.reportValidity();
    return false;
  }

  formData.set("name", name);
  formData.set("email", email);
  formData.set("message", message);
  return true;
};

const submitToWeb3Forms = async (formData: FormData): Promise<boolean> => {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });

  const data: unknown = await response.json();
  return (
    response.ok &&
    typeof data === "object" &&
    data !== null &&
    "success" in data &&
    Boolean((data as { success?: unknown }).success)
  );
};

export const useContactForm = () => {
  const [status, setStatus] = useState<FormStatus>(null);
  const isSending = status === "sending";

  const handleInput = useCallback(() => {
    setStatus((current) =>
      current && current !== "sending" ? null : current,
    );
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("botcheck")) return;

    if (!validateAndNormalizeForm(form, formData)) {
      setStatus("validationError");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    if (!accessKey) {
      if (process.env.NODE_ENV === "development") {
        console.error("Missing NEXT_PUBLIC_WEB3FORMS_KEY environment variable.");
      }
      setStatus("error");
      return;
    }

    formData.set("access_key", accessKey);
    setStatus("sending");

    try {
      const isSuccess = await submitToWeb3Forms(formData);
      if (isSuccess) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return {
    status,
    isSending,
    handleInput,
    handleSubmit,
  };
};
