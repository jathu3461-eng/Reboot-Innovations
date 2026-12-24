export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,79}$/;
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, "").trim();
}

export function isValidPhone(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  // Accepts Sri Lankan 10-digit local numbers (07XXXXXXXX / 0XXXXXXXXX)
  // or international numbers (+947XXXXXXXX, 8-15 digits)
  return /^(?:0\d{9}|\+?[1-9]\d{7,14})$/.test(cleaned);
}

export function validateContactField(
  field: keyof ContactFormValues,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      if (!NAME_REGEX.test(trimmed)) {
        return "Please enter a valid name using letters only (no numbers or symbols).";
      }
      return undefined;

    case "email":
      if (!trimmed) return "Email address is required.";
      if (!EMAIL_REGEX.test(trimmed)) {
        return "Please enter a valid email address (e.g. name@company.com).";
      }
      return undefined;

    case "phone":
      if (!trimmed) return "Phone / WhatsApp number is required.";
      if (!isValidPhone(trimmed)) {
        return "Enter a valid phone number (e.g. 070 400 2027 or +94 70 400 2027).";
      }
      return undefined;

    case "message":
      if (!trimmed) return "Please describe your project vision.";
      if (trimmed.length < 10) {
        return "Please provide at least 10 characters about your project.";
      }
      return undefined;

    default:
      return undefined;
  }
}

export function validateContactForm(
  values: ContactFormValues
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const requiredFields: (keyof ContactFormValues)[] = [
    "name",
    "email",
    "phone",
    "message",
  ];

  for (const field of requiredFields) {
    const err = validateContactField(field, values[field]);
    if (err) errors[field] = err;
  }

  return errors;
}
