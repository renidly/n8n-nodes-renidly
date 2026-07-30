import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['email'] };

export const emailDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Verify',
				value: 'verify',
				action: 'Verify an email address',
				description: 'Check whether an email can receive mail and flag risks',
				routing: {
					request: {
						method: 'GET',
						url: '/api/emails/v1/verify',
						qs: { email: '={{$parameter.email}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Find',
				value: 'find',
				action: 'Find a work email',
				description: "Find a person's work email from their name and company domain",
				routing: {
					request: {
						method: 'GET',
						url: '/api/emails/v1/find',
						qs: {
							first_name: '={{$parameter.firstName}}',
							last_name: '={{$parameter.lastName}}',
							domain: '={{$parameter.domain}}',
						},
					},
					...UNWRAP,
				},
			},
			{
				name: 'Find by Profile URL',
				value: 'findByUrl',
				action: 'Find a work email from a profile URL',
				description: 'Find a work email from a professional profile URL',
				routing: {
					request: {
						method: 'GET',
						url: '/api/emails/v1/find/linkedin',
						qs: { url: '={{$parameter.url}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Reverse Lookup',
				value: 'reverse',
				action: 'Reverse lookup a business email',
				description: 'Resolve the person and company behind a business email',
				routing: {
					request: {
						method: 'GET',
						url: '/api/emails/v1/reverse',
						qs: { email: '={{$parameter.email}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Prospects',
				value: 'prospects',
				action: 'List known emails for a domain',
				description: 'Page emails already known for a company domain',
				routing: {
					request: {
						method: 'GET',
						url: '/api/emails/v1/prospects',
						qs: { domain: '={{$parameter.domain}}', kind: '={{$parameter.kind}}' },
					},
					...UNWRAP,
				},
			},
		],
		default: 'verify',
	},

	// ─── Fields ────────────────────────────────────────────────────────────────
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'name@company.com',
		description: 'The email address to look up',
		displayOptions: { show: { resource: ['email'], operation: ['verify', 'reverse'] } },
	},
	{
		displayName: 'First Name',
		name: 'firstName',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['email'], operation: ['find'] } },
	},
	{
		displayName: 'Last Name',
		name: 'lastName',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['email'], operation: ['find'] } },
	},
	{
		displayName: 'Company Domain',
		name: 'domain',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'company.com',
		description: 'The company domain to search',
		displayOptions: { show: { resource: ['email'], operation: ['find', 'prospects'] } },
	},
	{
		displayName: 'Profile URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		description: 'The professional profile URL to find a work email for',
		displayOptions: { show: { resource: ['email'], operation: ['findByUrl'] } },
	},
	{
		displayName: 'Kind',
		name: 'kind',
		type: 'options',
		default: 'full',
		description: 'Which emails to return for the domain',
		options: [
			{ name: 'Full', value: 'full' },
			{ name: 'Verified Only', value: 'verified_only' },
		],
		displayOptions: { show: { resource: ['email'], operation: ['prospects'] } },
	},
];
