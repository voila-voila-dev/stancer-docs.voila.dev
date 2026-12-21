/** Where the API reference is served: one English page per operation, shared by every locale. */
export const API_REFERENCE_ROOT = "/api";

export function isApiReferencePath(pathname: string): boolean {
	return (
		pathname === API_REFERENCE_ROOT ||
		pathname.startsWith(`${API_REFERENCE_ROOT}/`)
	);
}
