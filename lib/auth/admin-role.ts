export function hasAdminRole(metadata: unknown): boolean {
    return typeof metadata === "object"
        && metadata !== null
        && "kocia_oaza_admin" in metadata
        && metadata.kocia_oaza_admin === true;
}
