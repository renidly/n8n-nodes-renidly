import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP, limitField } from './shared';

const show = { resource: ['company'] };

export const companyDescription: INodeProperties[] = [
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
				action: 'Get a company record',
				description: 'Retrieve one organization by ID or public slug',
				routing: {
					request: {
						method: 'GET',
						url: '/api/data/v1/companies/company',
						qs: {
							id: '={{$parameter.id || undefined}}',
							slug: '={{$parameter.slug || undefined}}',
						},
					},
					...UNWRAP,
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search company records',
				description: 'Filter organizations by name, industry, headcount, and location',
				routing: {
					request: { method: 'GET', url: '/api/data/v1/companies/search' },
					...UNWRAP,
				},
			},
			{
				name: 'Get Employees',
				value: 'employees',
				action: 'Get employees of a company',
				description: 'List people who work (or worked) at an organization',
				routing: {
					request: {
						method: 'GET',
						url: '/api/data/v1/companies/employees',
						qs: { slug: '={{$parameter.slug}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Headcount History',
				value: 'headcount',
				action: 'Get the monthly headcount of a company',
				description: 'Employees, hires and departures for each month since 2010',
				routing: {
					request: {
						method: 'GET',
						url: '/api/data/v1/companies/headcount',
						qs: { slug: '={{$parameter.slug}}', by: '={{$parameter.by}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Talent Flows',
				value: 'talentFlows',
				action: 'Get where people at a company go and come from',
				description: 'Companies that people left for, or were hired from',
				routing: {
					request: {
						method: 'GET',
						url: '/api/data/v1/companies/talent-flows',
						qs: { slug: '={{$parameter.slug}}', direction: '={{$parameter.direction}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Workforce Metrics',
				value: 'workforce',
				action: 'Get the workforce metrics of a company',
				description: 'Size, growth, hiring, attrition and a layoff signal',
				routing: {
					request: {
						method: 'GET',
						url: '/api/data/v1/companies/workforce',
						qs: { slug: '={{$parameter.slug}}' },
					},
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
		placeholder: 'org_...',
		description: 'The stable company ID. Provide this or a slug.',
		displayOptions: { show: { resource: ['company'], operation: ['get'] } },
	},
	{
		displayName: 'Slug',
		name: 'slug',
		type: 'string',
		default: '',
		placeholder: 'stripe',
		description: 'The public company slug. Provide this or an ID.',
		displayOptions: { show: { resource: ['company'], operation: ['get'] } },
	},
	{
		displayName: 'Slug',
		name: 'slug',
		type: 'string',
		default: '',
		placeholder: 'stripe',
		description: 'The public company slug',
		displayOptions: {
			show: {
				resource: ['company'],
				operation: ['employees', 'headcount', 'talentFlows', 'workforce'],
			},
		},
		required: true,
	},

	// ─── Workforce ───────────────────────────────────────────────────────────
	{
		displayName: 'Split By',
		name: 'by',
		type: 'options',
		default: 'total',
		options: [
			{ name: 'Country', value: 'country' },
			{ name: 'Department', value: 'department' },
			{ name: 'Seniority', value: 'seniority' },
			{ name: 'Total', value: 'total' },
		],
		displayOptions: { show: { resource: ['company'], operation: ['headcount'] } },
	},
	{
		displayName: 'From Month',
		name: 'from',
		type: 'string',
		default: '',
		placeholder: '2025-01',
		description: 'First month, as YYYY-MM. Leave empty for the last 24 months.',
		displayOptions: { show: { resource: ['company'], operation: ['headcount'] } },
		routing: { send: { type: 'query', property: 'from', value: '={{$value || undefined}}' } },
	},
	{
		displayName: 'Direction',
		name: 'direction',
		type: 'options',
		default: 'out',
		options: [
			{
				name: 'Closest Companies',
				value: 'both',
				description: 'Companies it trades people with both ways',
			},
			{ name: 'Where Hires Come From', value: 'in' },
			{ name: 'Where Leavers Go', value: 'out' },
		],
		displayOptions: { show: { resource: ['company'], operation: ['talentFlows'] } },
	},

	// ─── Search ──────────────────────────────────────────────────────────────
	limitField('company', ['search', 'employees']),
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['company'], operation: ['search'] } },
		options: [
			{
				displayName: 'HQ City',
				name: 'hq_city',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'hq_city' } },
			},
			{
				displayName: 'HQ Country Code',
				name: 'hq_country_code',
				type: 'string',
				default: '',
				placeholder: 'US',
				description: 'Two-letter ISO country code',
				routing: { send: { type: 'query', property: 'hq_country_code' } },
			},
			{
				displayName: 'Industries',
				name: 'industries',
				type: 'string',
				default: '',
				description: 'Comma-separated list of industries',
				routing: { send: { type: 'query', property: 'industries' } },
			},
			{
				displayName: 'Max Staff Count',
				name: 'staff_count_max',
				type: 'number',
				default: 0,
				routing: { send: { type: 'query', property: 'staff_count_max' } },
			},
			{
				displayName: 'Min Staff Count',
				name: 'staff_count_min',
				type: 'number',
				default: 0,
				routing: { send: { type: 'query', property: 'staff_count_min' } },
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'name' } },
			},
			{
				displayName: 'Website',
				name: 'website',
				type: 'string',
				default: '',
				routing: { send: { type: 'query', property: 'website' } },
			},
		],
	},

	// ─── Employees filters ────────────────────────────────────────────────────
	{
		displayName: 'Filters',
		name: 'employeeFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['company'], operation: ['employees'] } },
		options: [
			{
				displayName: 'Country Code',
				name: 'geo_country_code',
				type: 'string',
				default: '',
				placeholder: 'US',
				routing: { send: { type: 'query', property: 'geo_country_code' } },
			},
			{
				displayName: 'Current Employees Only',
				name: 'current_only',
				type: 'boolean',
				default: false,
				routing: { send: { type: 'query', property: 'current_only' } },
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
