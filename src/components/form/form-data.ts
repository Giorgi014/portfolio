import { CONTACT_FORM_LIMITS } from "@/hooks";
import type { ContactFieldConfig } from "@/types";

export const CONTACT_FIELDS: readonly ContactFieldConfig[] = [
  {
    kind: "input",
    id: "contact-name",
    name: "name",
    type: "text",
    labelKey: "name",
    placeholderKey: "namePh",
    autoComplete: "name",
    maxLength: CONTACT_FORM_LIMITS.name,
  },
  {
    kind: "input",
    id: "contact-email",
    name: "email",
    type: "email",
    labelKey: "email",
    placeholderKey: "emailPh",
    autoComplete: "email",
    maxLength: CONTACT_FORM_LIMITS.email,
  },
  {
    kind: "textarea",
    id: "contact-message",
    name: "message",
    rows: 5,
    labelKey: "message",
    placeholderKey: "msgPh",
    autoComplete: "off",
    maxLength: CONTACT_FORM_LIMITS.message,
  },
];
