import type { IDataObject, IExecuteSingleFunctions, INodeExecutionData, INodeProperties } from 'n8n-workflow';

/**
 * Every Renidly response is wrapped in an envelope:
 *   { success, statusCode, message, errors, data }
 * This postReceive action unwraps it so downstream nodes receive `data`
 * directly instead of the envelope. Spread it into an operation's `routing`.
 * When nothing was found `data` is null, and n8n stops the whole workflow on
 * an empty item, so the answer says so instead.
 */
async function unwrap(this: IExecuteSingleFunctions, items: INodeExecutionData[]): Promise<INodeExecutionData[]> {
	return items.flatMap(({ json }) => {
		const data = (json.data ?? { found: false, message: json.message }) as IDataObject | IDataObject[];
		return [data].flat().map((row) => ({ json: row }));
	});
}

export const UNWRAP = { output: { postReceive: [unwrap] } };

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
