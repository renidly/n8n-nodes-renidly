import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { emailDescription } from './resources/email';
import { personDescription } from './resources/person';
import { companyDescription } from './resources/company';
import { discoverDescription } from './resources/discover';
import { jobChangeDescription } from './resources/jobChange';
import { livePersonDescription } from './resources/livePerson';
import { liveCompanyDescription } from './resources/liveCompany';
import { phoneDescription } from './resources/phone';

export class Renidly implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Renidly',
		name: 'renidly',
		icon: { light: 'file:../../icons/renidly.svg', dark: 'file:../../icons/renidly.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Enrich, search, and verify B2B people, companies, emails, and phones with Renidly',
		defaults: {
			name: 'Renidly',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'renidlyApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://renidly.com',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Company', value: 'company' },
					{ name: 'Discover', value: 'discover' },
					{ name: 'Email', value: 'email' },
					{ name: 'Job Change', value: 'jobChange' },
					{ name: 'Live Company', value: 'liveCompany' },
					{ name: 'Live Person', value: 'livePerson' },
					{ name: 'Person', value: 'person' },
					{ name: 'Phone', value: 'phone' },
				],
				default: 'email',
			},
			...accountDescription,
			...emailDescription,
			...personDescription,
			...companyDescription,
			...discoverDescription,
			...jobChangeDescription,
			...livePersonDescription,
			...liveCompanyDescription,
			...phoneDescription,
		],
	};
}
