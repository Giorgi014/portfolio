"use client";

import { FormEvent, useState } from "react";
import { Button, Card } from "@/components";

type FormResult = {
  message: string;
  success: boolean;
} | null;

export const Form = () => {
  const [result, setResult] = useState<FormResult>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult({ message: "Sending...", success: true });

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult({ message: "Form Submitted Successfully", success: true });
      form.reset();
    } else {
      setResult({ message: "Error", success: false });
    }
  };

  return (
    <Card variant="form">
      <form onSubmit={onSubmit}>
        <input type="hidden" name="subject" value="Portfolio" />

        <div>
          <label htmlFor="enter_name">
            Enter Your Name
          </label>
          <input
            type="text"
            name="enter_name"
            id="enter_name"
            placeholder="Your name"
            required
          />
        </div>

        <div>
          <label htmlFor="enter_email">
            Enter Your Email
          </label>
          <input
            type="email"
            name="enter_email"
            id="enter_email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label htmlFor="enter_text">
            Enter Your Text
          </label>
          <textarea
            name="enter_text"
            id="enter_text"
            placeholder="How can I help?"
            required
          />
        </div>

        <Button
          variant="send"
          type="submit"
          data-text="Send Message"
        >
          Send Message
        </Button>

        {result && (
          <span
            role="status"
          >
            {result.message}
          </span>
        )}
      </form>
    </Card>
  );
};
