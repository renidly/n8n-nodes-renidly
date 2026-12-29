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
			{
				name: 'Find Executives',
				value: 'executives',
				action: 'Find executives of a company',
				description: 'Find who holds a role (CEO, founder, CFO...) at a company, with their work email',
				routing: {
					request: {
						method: 'GET',
						url: '/api/emails/v1/executives',
						qs: {
							domain: '={{$parameter.domain}}',
							roles: '={{$parameter.roles.join(",")}}',
						},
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
		displayOptions: { show: { resource: ['email'], operation: ['find', 'prospects', 'executives'] } },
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
		displayName: 'Roles',
		name: 'roles',
		type: 'multiOptions',
		required: true,
		default: ['ceo', 'founder'],
		description: 'The roles to look for, 5 at most. You pay per person found.',
		options: [
			{ name: 'AI', value: 'caio' },
			{ name: 'Business', value: 'cbo' },
			{ name: 'CEO', value: 'ceo' },
			{ name: 'Chair of the Board', value: 'chairman' },
			{ name: 'Commercial', value: 'cco' },
			{ name: 'Data', value: 'cdo' },
			{ name: 'Finance (CFO)', value: 'cfo' },
			{ name: 'Founder', value: 'founder' },
			{ name: 'Information (CIO)', value: 'cio' },
			{ name: 'Legal', value: 'clo' },
			{ name: 'Marketing (CMO)', value: 'cmo' },
			{ name: 'Operations (COO)', value: 'coo' },
			{ name: 'Owner', value: 'owner' },
			{ name: 'People / HR', value: 'chro' },
			{ name: 'President', value: 'president' },
			{ name: 'Product', value: 'cpo' },
			{ name: 'Revenue (CRO)', value: 'cro' },
			{ name: 'Security (CISO)', value: 'ciso' },
			{ name: 'Strategy', value: 'cso' },
			{ name: 'Technology (CTO)', value: 'cto' },
		],
		displayOptions: { show: { resource: ['email'], operation: ['executives'] } },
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
