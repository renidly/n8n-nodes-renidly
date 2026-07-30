import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['liveCompany'] };

export const liveCompanyDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Enrich',
				value: 'enrich',
				action: 'Enrich a company live',
				description: "Retrieve a company's full live profile by ID",
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/organization/enrich',
						qs: { id: '={{$parameter.id}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Resolve Slug',
				value: 'resolveSlug',
				action: 'Resolve a slug to a company ID',
				description: 'Resolve a public company slug to its ID (resolve once, then reuse)',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/organization/resolve-slug',
						qs: { slug: '={{$parameter.slug}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Headcount',
				value: 'headcount',
				action: 'Get a company headcount',
				description: 'Get a company employee count and distribution buckets',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/organization/headcount',
						qs: { id: '={{$parameter.id}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Similar',
				value: 'similar',
				action: 'Find similar companies',
				description: 'List similar companies and peers',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/organization/similar',
						qs: { id: '={{$parameter.id}}' },
					},
					...UNWRAP,
				},
			},
		],
		default: 'enrich',
	},

	{
		displayName: 'ID',
		name: 'id',
		type: 'string',
		default: '',
		required: true,
		description: 'The company ID',
		displayOptions: {
			show: { resource: ['liveCompany'], operation: ['enrich', 'headcount', 'similar'] },
		},
	},
	{
		displayName: 'Slug',
		name: 'slug',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'stripe',
		description: 'The public company slug',
		displayOptions: { show: { resource: ['liveCompany'], operation: ['resolveSlug'] } },
	},
];
