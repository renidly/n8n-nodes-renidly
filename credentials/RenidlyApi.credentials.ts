import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class RenidlyApi implements ICredentialType {
	name = 'renidlyApi';

	displayName = 'Renidly API';

	icon: Icon = { light: 'file:../icons/renidly.svg', dark: 'file:../icons/renidly.dark.svg' };

	documentationUrl = 'https://renidly.com/docs/authentication';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your Renidly API key, from Workspace -> API Keys. Works for the Data, Live, and Email products. An Enterprise key reads your Enterprise balance.',
		},
	];

	// The Data / Live / Email products authenticate with X-renidly-apikey; the
	// Account product uses X-AUTHAPI-Key. Both carry the same key, so we send
	// both headers on every request and let each service read the one it wants.
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-renidly-apikey': '={{$credentials.apiKey}}',
				'X-AUTHAPI-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	// Reads the account balance: authenticated, but does not consume API credits.
	// Enterprise keys (prefixed "enterprise-") read their balance from a
	// different route, so we pick the endpoint from the key itself.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://renidly.com',
			url: '={{$credentials.apiKey.startsWith("enterprise-") ? "/api/panel/credits/balance/k/enterprise/" : "/api/panel/credits/balance/k/"}}',
			method: 'GET',
		},
	};
}
