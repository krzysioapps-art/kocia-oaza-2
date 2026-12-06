export const adoptionFormLimits = {
  name: 120,
  email: 254,
  phone: 40,
  people: 120,
  childrenAge: 120,
  experienceDesc: 5000,
  reason: 5000,
} as const;

export const adoptionReasonMinLength = 20;
export const adoptionFormTypes = ["adoption", "temporary"] as const;
export type AdoptionFormType = (typeof adoptionFormTypes)[number];
export const homeTypes = ["flat", "house"] as const;
export const aloneTimes = ["0-2", "2-4", "4-6", "6-8", "8+"] as const;

const yesNo = ["yes", "no"];
const optionalYesNo = ["", ...yesNo];
const uuidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export function isAdoptionEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isAdoptionPhone(value: string) {
  const number = value.trim().replace(/[\s().-]/g, "");
  return /^\+?\d{7,15}$/.test(number);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isChoice<T extends string>(value: unknown, choices: readonly T[]): value is T {
  return typeof value === "string" && choices.some((choice) => choice === value);
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string" || value.length > maxLength) return null;
  const text = value.trim();
  return text.includes("\u0000") ? null : text;
}

export function validateAdoptionSubmission(body: unknown) {
  if (!isRecord(body) || !isRecord(body.data)) {
    return { error: "Prześlij dane formularza." } as const;
  }

  const { cat_id, form_type, data } = body;
  if (!isChoice(form_type, adoptionFormTypes)) {
    return { error: "Wybierz typ zgłoszenia." } as const;
  }
  if (cat_id != null && (typeof cat_id !== "string" || !uuidPattern.test(cat_id))) {
    return { error: "Nieprawidłowy identyfikator kota." } as const;
  }

  const name = readText(data.name, adoptionFormLimits.name);
  const email = readText(data.email, adoptionFormLimits.email);
  const phone = readText(data.phone, adoptionFormLimits.phone);
  if (!name || !email || !isAdoptionEmail(email) || !phone || !isAdoptionPhone(phone)) {
    return { error: "Sprawdź imię i nazwisko, adres e-mail oraz numer telefonu." } as const;
  }

  const { homeType, balcony, agreement, aloneTime } = data;
  const secured = isChoice(data.secured, yesNo) ? data.secured : "";
  const children = data.children ?? "";
  const experience = data.experience ?? "";

  if (!isChoice(homeType, homeTypes) || !isChoice(balcony, yesNo)
      || (balcony === "yes" && !secured)) {
    return { error: "Uzupełnij informacje o mieszkaniu i balkonie." } as const;
  }
  if (agreement !== "yes" || !isChoice(children, optionalYesNo)) {
    return { error: "Sprawdź informacje o domownikach i potwierdź ich zgodę." } as const;
  }
  if (!isChoice(aloneTime, aloneTimes) || !isChoice(experience, optionalYesNo)) {
    return { error: "Sprawdź informacje dotyczące opieki nad kotem." } as const;
  }

  const people = readText(data.people ?? "", adoptionFormLimits.people);
  const childrenAge = readText(data.childrenAge ?? "", adoptionFormLimits.childrenAge);
  const experienceDesc = readText(data.experienceDesc ?? "", adoptionFormLimits.experienceDesc);
  if (people === null || childrenAge === null || experienceDesc === null) {
    return { error: "Sprawdź długość i format odpowiedzi o domownikach i doświadczeniu." } as const;
  }

  const reason = readText(data.reason, adoptionFormLimits.reason);
  if (!reason || reason.length < adoptionReasonMinLength) {
    return {
      error: `Uzasadnienie musi mieć od ${adoptionReasonMinLength} do ${adoptionFormLimits.reason} znaków.`,
    } as const;
  }

  return {
    submission: {
      cat_id: cat_id ?? null,
      form_type,
      data: {
        name, email, phone, homeType, balcony,
        secured: balcony === "yes" ? secured : "",
        people, children,
        childrenAge: children === "yes" ? childrenAge : "",
        agreement, aloneTime, experience,
        experienceDesc: experience === "yes" ? experienceDesc : "",
        reason,
        type: form_type,
      },
    },
  } as const;
}
