import type { INodeProperties } from 'n8n-workflow';
import { UNWRAP } from './shared';

const show = { resource: ['livePerson'] };

export const livePersonDescription: INodeProperties[] = [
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
				action: 'Enrich a person live',
				description: "Retrieve a professional's full live profile by entity ID or handle",
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/person/enrich',
						qs: {
							entityId: '={{$parameter.entityId || undefined}}',
							handle: '={{$parameter.handle || undefined}}',
						},
					},
					...UNWRAP,
				},
			},
			{
				name: 'Resolve Handle',
				value: 'resolveHandle',
				action: 'Resolve a handle to an entity ID',
				description: 'Resolve a public handle to a stable entity ID (do it once, then reuse it)',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/person/resolve-handle',
						qs: { handle: '={{$parameter.handle}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Lookalikes',
				value: 'lookalikes',
				action: 'Find similar people',
				description: 'Find similar professional profiles (peers)',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/person/lookalikes',
						qs: { entityId: '={{$parameter.entityId}}' },
					},
					...UNWRAP,
				},
			},
			{
				name: 'Get Employment History',
				value: 'employmentHistory',
				action: 'Get a person employment history',
				description: "Retrieve a person's complete work history",
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/person/employment-history',
						qs: { entityId: '={{$parameter.entityId}}' },
					},
					...UNWRAP,
				},
			},
		],
		default: 'enrich',
	},

	{
		displayName: 'Entity ID',
		name: 'entityId',
		type: 'string',
		default: '',
		description: 'The stable entity ID. For Enrich, provide this or a handle.',
		displayOptions: {
			show: {
				resource: ['livePerson'],
				operation: ['enrich', 'lookalikes', 'employmentHistory'],
			},
		},
	},
	{
		displayName: 'Handle',
		name: 'handle',
		type: 'string',
		default: '',
		description: 'The public handle',
		displayOptions: { show: { resource: ['livePerson'], operation: ['enrich', 'resolveHandle'] } },
	},
];
