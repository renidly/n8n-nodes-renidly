import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['phone'] };

export const phoneDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Find',
				value: 'find',
				action: 'Find the phone numbers of a person',
				description: 'Find phone numbers from a profile URL or username, best first',
				routing: {
					request: {
						method: 'GET',
						url: '/api/phones/v1/find',
						qs: { url: '={{$parameter.url}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Reverse Lookup',
				value: 'reverse',
				action: 'Reverse lookup a phone number',
				description: 'Resolve the person behind a phone number',
				routing: {
					request: {
						method: 'GET',
						url: '/api/phones/v1/reverse',
						qs: {
							phone: '={{$parameter.phone}}',
							country: '={{$parameter.country || undefined}}',
						},
					},
					...UNWRAP,
				},
			},
		],
		default: 'find',
	},
	{
		displayName: 'Profile URL or Username',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['phone'], operation: ['find'] } },
	},
	{
		displayName: 'Phone Number',
		name: 'phone',
		type: 'string',
		required: true,
		default: '',
		placeholder: '+1 650 253 0000',
		displayOptions: { show: { resource: ['phone'], operation: ['reverse'] } },
	},
	{
		displayName: 'Country Code',
		name: 'country',
		type: 'string',
		default: '',
		placeholder: 'US',
		description: 'Two-letter country, used only when the number has no country code. Defaults to US.',
		displayOptions: { show: { resource: ['phone'], operation: ['reverse'] } },
	},
];
