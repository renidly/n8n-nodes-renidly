import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP, limitField } from './shared';

const show = { resource: ['person'] };

export const personDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a person record',
				description: 'Retrieve one professional record by ID or public handle',
				routing: {
					request: {
						method: 'GET',
						url: '/api/data/v1/people/profile',
						qs: {
							id: '={{$parameter.id || undefined}}',
							handle: '={{$parameter.handle || undefined}}',
						},
					},
					...UNWRAP,
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search person records',
				description: 'Filter professional records by title, location, skills, and more',
				routing: {
					request: { method: 'GET', url: '/api/data/v1/people/search' },
					...UNWRAP,
				},
			},
		],
		default: 'get',
	},

	// ─── Get ─────────────────────────────────────────────────────────────────
	{
		displayName: 'ID',
		name: 'id',
		type: 'string',
		default: '',
		placeholder: 'prsn_...',
		description: 'The stable person ID. Provide this or a handle.',
		displayOptions: { show: { resource: ['person'], operation: ['get'] } },
	},
	{
		displayName: 'Handle',
		name: 'handle',
		type: 'string',
		default: '',
		description: 'The public handle. Provide this or an ID.',
		displayOptions: { show: { resource: ['person'], operation: ['get'] } },
	},

	// ─── Search ──────────────────────────────────────────────────────────────
	limitField('person', ['search']),
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['person'], operation: ['search'] } },
		options: [
			{
				displayName: 'City',
				name: 'geo_city',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'geo_city' } },
			},
			{
				displayName: 'Company Slugs',
				name: 'organization_slugs',
				type: 'string',
				default: '',
				description: 'Comma-separated list of company slugs',
				routing: { send: { type: 'query', property: 'organization_slugs' } },
			},
			{
				displayName: 'Country Code',
				name: 'geo_country_code',
				type: 'string',
				default: '',
				placeholder: 'US',
				description: 'Two-letter ISO country code',
				routing: { send: { type: 'query', property: 'geo_country_code' } },
			},
			{
				displayName: 'Current Roles Only',
				name: 'current_only',
				type: 'boolean',
				default: false,
				routing: { send: { type: 'query', property: 'current_only' } },
			},
			{
				displayName: 'First Name',
				name: 'first_name',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'first_name' } },
			},
			{
				displayName: 'Headline',
				name: 'headline',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'headline' } },
			},
			{
				displayName: 'Last Name',
				name: 'last_name',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'last_name' } },
			},
			{
				displayName: 'Skills',
				name: 'skills',
				type: 'string',
				default: '',
				description: 'Comma-separated list of skills',
				routing: { send: { type: 'query', property: 'skills' } },
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'title' } },
			},
		],
	},
];
