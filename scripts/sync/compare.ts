import { createTwoFilesPatch } from "diff";

export interface PageChange {
	path: string;
	kind: "added" | "removed" | "changed";
	patch?: string;
}

export function comparePages(
	before: ReadonlyMap<string, string>,
	after: ReadonlyMap<string, string>,
): ReadonlyArray<PageChange> {
	const paths = [...new Set([...before.keys(), ...after.keys()])].sort();
	return paths.flatMap((path): ReadonlyArray<PageChange> => {
		const old = before.get(path);
		const current = after.get(path);
		if (old === undefined) {
			return [{ path, kind: "added" }];
		}
		if (current === undefined) {
			return [{ path, kind: "removed" }];
		}
		if (old === current) {
			return [];
		}
		const patch = createTwoFilesPatch(path, path, old, current, "", "", {
			context: 1,
		});
		return [{ path, kind: "changed", patch }];
	});
}

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

const HTTP_METHODS = ["get", "post", "put", "patch", "delete"];

/** `GET /v2/payments/` → the operation's JSON, serialized so two specs compare by value. */
export function operationsOf(spec: Json): ReadonlyMap<string, string> {
	const operations = new Map<string, string>();
	if (spec === null || typeof spec !== "object" || Array.isArray(spec)) {
		return operations;
	}
	const paths = spec.paths;
	if (paths === null || typeof paths !== "object" || Array.isArray(paths)) {
		return operations;
	}
	for (const [path, item] of Object.entries(paths)) {
		if (item === null || typeof item !== "object" || Array.isArray(item)) {
			continue;
		}
		for (const [method, operation] of Object.entries(item)) {
			if (HTTP_METHODS.includes(method)) {
				operations.set(
					`${method.toUpperCase()} ${path}`,
					`${JSON.stringify(operation, null, 2)}\n`,
				);
			}
		}
	}
	return operations;
}

/** The named schemas, compared the same way: a field added to `Payment` shows here. */
export function schemasOf(spec: Json): ReadonlyMap<string, string> {
	const schemas = new Map<string, string>();
	if (spec === null || typeof spec !== "object" || Array.isArray(spec)) {
		return schemas;
	}
	const components = spec.components;
	if (
		components === null ||
		typeof components !== "object" ||
		Array.isArray(components)
	) {
		return schemas;
	}
	const named = components.schemas;
	if (named === null || typeof named !== "object" || Array.isArray(named)) {
		return schemas;
	}
	for (const [name, schema] of Object.entries(named)) {
		schemas.set(name, `${JSON.stringify(schema, null, 2)}\n`);
	}
	return schemas;
}

export type { Json };
