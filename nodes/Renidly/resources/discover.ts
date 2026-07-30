import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['discover'] };

export const discoverDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Search People',
				value: 'people',
				action: 'Search for people',
				description: 'Search professionals by keyword and filters',
				routing: {
					request: { method: 'GET', url: '/api/v2/discover/people' },
					...UNWRAP,
				},
			},
			{
				name: 'Search Companies',
				value: 'organizations',
				action: 'Search for companies',
				description: 'Search companies by keyword and filters',
				routing: {
					request: { method: 'GET', url: '/api/v2/discover/organizations' },
					...UNWRAP,
				},
			},
			{
				name: 'Search Jobs',
				value: 'opportunities',
				action: 'Search for jobs',
				description: 'Search job postings by keyword and filters',
				routing: {
					request: { method: 'GET', url: '/api/v2/discover/opportunities' },
					...UNWRAP,
				},
			},
		],
		default: 'people',
	},

	// ─── Common ──────────────────────────────────────────────────────────────
	{
		displayName: 'Keyword',
		name: 'keyword',
		type: 'string',
		default: '',
		description: 'The search keyword',
		displayOptions: { show: { resource: ['discover'] } },
		routing: { send: { type: 'query', property: 'keyword' } },
	},
	{
		displayName: 'Limit',
		name: 'count',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 25,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['discover'] } },
		routing: { send: { type: 'query', property: 'count' } },
	},

	// ─── People filters ──────────────────────────────────────────────────────
	{
		displayName: 'Filters',
		name: 'peopleFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['discover'], operation: ['people'] } },
		options: [
			{
				displayName: 'Current Company',
				name: 'currentCompany',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'currentCompany' } },
			},
			{
				displayName: 'Geo Entity ID',
				name: 'geoEntityId',
				type: 'string',
				default: '',
				description: 'A location entity ID to filter by',
				routing: { send: { type: 'query', property: 'geoEntityId' } },
			},
			{
				displayName: 'Industry',
				name: 'industry',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'industry' } },
			},
			{
				displayName: 'School',
				name: 'school',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'school' } },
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

	// ─── Company filters ─────────────────────────────────────────────────────
	{
		displayName: 'Filters',
		name: 'companyFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['discover'], operation: ['organizations'] } },
		options: [
			{
				displayName: 'Geo Entity ID',
				name: 'geoEntityId',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'geoEntityId' } },
			},
			{
				displayName: 'Has Open Jobs',
				name: 'hasJobs',
				type: 'string',
				default: '',
				description: 'Filter to companies with open jobs',
				routing: { send: { type: 'query', property: 'hasJobs' } },
			},
			{
				displayName: 'Headcount Range',
				name: 'headcountRange',
				type: 'string',
				default: '',
				placeholder: '51-200',
				routing: { send: { type: 'query', property: 'headcountRange' } },
			},
			{
				displayName: 'Industry',
				name: 'industry',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'industry' } },
			},
		],
	},

	// ─── Job filters ─────────────────────────────────────────────────────────
	{
		displayName: 'Filters',
		name: 'jobFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['discover'], operation: ['opportunities'] } },
		options: [
			{
				displayName: 'Date Posted',
				name: 'datePosted',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'datePosted' } },
			},
			{
				displayName: 'Locations',
				name: 'locations',
				type: 'string',
				default: '',
				description: 'Comma-separated list of locations',
				routing: { send: { type: 'query', property: 'locations' } },
			},
			{
				displayName: 'Titles',
				name: 'titles',
				type: 'string',
				default: '',
				description: 'Comma-separated list of job titles',
				routing: { send: { type: 'query', property: 'titles' } },
			},
			{
				displayName: 'Workplace Types',
				name: 'workplaceTypes',
				type: 'string',
				default: '',
				placeholder: 'remote, hybrid, onsite',
				routing: { send: { type: 'query', property: 'workplaceTypes' } },
			},
		],
	},
];
