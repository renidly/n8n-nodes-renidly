import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['account'] };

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
				description: 'Get your current credit balance',
				routing: {
					request: { method: 'GET', url: '/api/panel/credits/balance/k/' },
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
