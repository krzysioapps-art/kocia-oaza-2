const statuses: Record<string, string> = {
    new: "Nowe",
    in_progress: "W trakcie",
    approved: "Zaakceptowane",
    rejected: "Odrzucone",
};

export default function ApplicationStatus({ status }: { status?: string | null }) {
    const knownStatus = status && Object.hasOwn(statuses, status);

    return (
        <span className={knownStatus ? `application-status application-status--${status}` : "application-status"}>
            {knownStatus ? statuses[status] : status || "Brak statusu"}
        </span>
    );
}
