import { FileText, Home, Phone, User } from "lucide-react";

export const adoptionSteps = [
    {
        title: "Zgłoszenie",
        description: "Wyślij formularz, klikając „Adoptuj” przy wybranym kocie, lub zadzwoń.",
        icon: Phone,
        variant: "primary",
    },
    {
        title: "Poznanie kota",
        description: "Spotykasz kota w kociarni lub domu tymczasowym.",
        icon: User,
        variant: "secondary",
    },
    {
        title: "Decyzja i umowa",
        description: "Podpisujemy umowę i przygotowujemy Cię na przyjęcie kota.",
        icon: FileText,
        variant: "tertiary",
    },
    {
        title: "Po adopcji",
        description: "Rejestracja chipa i spokojna adaptacja kota.",
        icon: Home,
        variant: "primary",
    },
] as const;
