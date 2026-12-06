import { adoptionFormTypes } from "@/lib/adoption/form-validation";

import FormClient from "./[slug]/FormClient";

type PageProps = {
  searchParams: Promise<{ type?: string | string[] }>;
};

export default async function Page({ searchParams }: PageProps) {
  const { type } = await searchParams;
  const initialType = adoptionFormTypes.find((option) => option === type);
  return <FormClient key={initialType} cat={{}} initialType={initialType} />;
}
