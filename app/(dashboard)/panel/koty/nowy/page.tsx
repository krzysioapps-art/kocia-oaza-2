import CatCreateForm from "@/app/components/cats-admin/CatCreateForm";

import DashboardPageHeader from "../../DashboardPageHeader";

import "@/app/(dashboard)/cats.css";

export default function NewCatPage() {
  return (
    <main className="container dashboard-page">
      <DashboardPageHeader
        title="Dodaj kota"
        back={{ href: "/panel/koty", label: "Wróć do listy kotów" }}
      />
      <CatCreateForm />
    </main>
  );
}
