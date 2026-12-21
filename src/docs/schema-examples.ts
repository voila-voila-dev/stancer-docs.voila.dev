import type {
	ApiParameter,
	Json,
	SchemaNode,
} from "@voila.dev/platform/docs/api-reference";

/** The specification's own example of a field, written out; none when it gives none. */
function exampleText(node: SchemaNode): string | undefined {
	if (node.example === undefined || node.kind === "object") {
		return undefined;
	}
	return typeof node.example === "string"
		? node.example
		: JSON.stringify(node.example satisfies Json);
}

function withExample(node: SchemaNode, label: string): SchemaNode {
	const example = exampleText(node);
	if (example === undefined) {
		return node;
	}
	const description = [node.description, `${label} ${example}`]
		.filter(Boolean)
		.join(" · ");
	return { ...node, description };
}

/**
 * The node with each field's example from the specification after its
 * description, so the field list shows it. An example is never derived: a
 * field the specification gives none shows none.
 */
export function withFieldExamples(node: SchemaNode, label: string): SchemaNode {
	if (node.kind === "object") {
		return {
			...node,
			properties: node.properties.map((property) => ({
				...property,
				schema: withFieldExamples(withExample(property.schema, label), label),
			})),
		};
	}
	if (node.kind === "array") {
		return { ...node, items: withFieldExamples(node.items, label) };
	}
	return node;
}

/** Parameters read as the fields of one object, so they list like a body. */
export function parametersNode(
	parameters: ReadonlyArray<ApiParameter>,
	label: string,
): SchemaNode {
	return withFieldExamples(
		{
			kind: "object",
			nullable: false,
			properties: parameters.map((parameter) => ({
				name: parameter.name,
				required: parameter.required,
				schema: parameter.description
					? { ...parameter.schema, description: parameter.description }
					: parameter.schema,
			})),
		},
		label,
	);
}
