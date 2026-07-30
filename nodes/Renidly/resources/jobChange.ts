import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP, limitField } from './shared';

const show = { resource: ['jobChange'] };

export const jobChangeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search job change events',
				description: 'Search recent join, leave, and title-change events',
				routing: {
					request: { method: 'GET', url: '/api/data/v1/job-changes/search' },
					...UNWRAP,
				},
			},
		],
		default: 'search',
	},

	limitField('jobChange', ['search']),
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['jobChange'], operation: ['search'] } },
		options: [
			{
				displayName: 'City',
				name: 'geo_city',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'geo_city' } },
			},
			{
				displayName: 'Company IDs',
				name: 'organization_ids',
				type: 'string',
				default: '',
				description: 'Comma-separated list of company IDs',
				routing: { send: { type: 'query', property: 'organization_ids' } },
			},
			{
				displayName: 'Country Code',
				name: 'geo_country_code',
				type: 'string',
				default: '',
				placeholder: 'US',
				routing: { send: { type: 'query', property: 'geo_country_code' } },
			},
			{
				displayName: 'Event Type',
				name: 'event_type',
				type: 'string',
				default: '',
				description: 'The kind of event (join, leave, title change)',
				routing: { send: { type: 'query', property: 'event_type' } },
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'title' } },
			},
			{
				displayName: 'Within Days',
				name: 'days_ago',
				type: 'number',
				default: 0,
				description: 'Only events within this many days',
				routing: { send: { type: 'query', property: 'days_ago' } },
			},
		],
	},
];
