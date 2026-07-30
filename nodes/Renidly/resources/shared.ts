import type { INodeProperties } from 'n8n-workflow';

/**
 * Every Renidly response is wrapped in an envelope:
 *   { success, statusCode, message, errors, data }
 * This postReceive action unwraps it so downstream nodes receive `data`
 * directly instead of the envelope. Spread it into an operation's `routing`.
 */
export const UNWRAP = {
	output: {
		postReceive: [
			{
				type: 'rootProperty' as const,
				properties: { property: 'data' },
			},
		],
	},
};

/**
 * A "Limit" field wired to the `limit` query param. Used by list/search
 * operations. Gated to the given resource + operation(s) by the caller.
 */
export function limitField(resource: string, operations: string[]): INodeProperties {
	return {
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: [resource], operation: operations } },
		routing: { send: { type: 'query', property: 'limit' } },
	};
}
