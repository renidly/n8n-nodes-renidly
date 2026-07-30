import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['account'] };

// Enterprise keys read their balance from a different route. We detect the
// "enterprise-" prefix on the key and route accordingly, so the same
// operation works for both regular and Enterprise keys.
const balanceUrl =
	'={{$credentials.apiKey.startsWith("enterprise-") ? "/api/panel/credits/balance/k/enterprise/" : "/api/panel/credits/balance/k/"}}';

export const accountDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Get Balance',
				value: 'balance',
				action: 'Get the credit balance',
				description:
					'Get your current credit balance. Routes to the Enterprise balance automatically for Enterprise keys.',
				routing: {
					request: { method: 'GET', url: balanceUrl },
					...UNWRAP,
				},
			},
			{
				name: 'Get Tier',
				value: 'tier',
				action: 'Get the account tier and rate limit',
				description: 'Get your tier, per-minute rate limit, balance, and neighbouring tiers',
				routing: {
					request: { method: 'GET', url: '/api/panel/credits/tier/k/' },
					...UNWRAP,
				},
			},
		],
		default: 'balance',
	},
];
