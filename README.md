# n8n-nodes-renidly

This is an [n8n](https://n8n.io) community node. It lets you use [Renidly](https://renidly.com) in your n8n workflows.

Renidly is a B2B professional data API to enrich, search, and verify people, companies, and business email through one key.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

On self-hosted n8n: **Settings → Community Nodes → Install**, then enter `n8n-nodes-renidly`.

## Operations

### Email
- **Verify** — check whether an email can receive mail and flag risks
- **Find** — find a work email from a name and company domain
- **Find by Profile URL** — find a work email from a professional profile URL
- **Reverse Lookup** — resolve the person and company behind a business email
- **Get Prospects** — page emails already known for a company domain
- **Find Executives** — find the CEO, founder, CFO and other leaders of a company, with their work email

### Phone
- **Find** — find a person's phone numbers from a profile URL or username
- **Reverse Lookup** — resolve the person behind a phone number

### Person (cleaned, deduplicated records)
- **Get** — retrieve one record by ID or public handle
- **Search** — filter records by title, location, skills, company, and more

### Company (cleaned, deduplicated records)
- **Get** — retrieve one company by ID or public slug
- **Search** — filter companies by name, industry, headcount, and location
- **Get Employees** — list people who work (or worked) at a company
- **Get Headcount History** — employees, hires and departures for each month since 2010
- **Get Talent Flows** — where people go when they leave, and where hires come from
- **Get Workforce Metrics** — size, growth, hiring, attrition and a layoff signal

### Discover (keyword prospecting)
- **Search People** — find professionals by keyword and filters
- **Search Companies** — find companies by keyword and filters
- **Search Jobs** — find job postings by keyword and filters

### Job Change (GTM signal)
- **Search** — recent join, leave, and title-change events

### Live Person (freshest snapshot on demand)
- **Enrich** — full live profile by entity ID or handle
- **Resolve Handle** — resolve a public handle to a stable entity ID
- **Get Lookalikes** — find similar profiles (peers)
- **Get Employment History** — full work history

### Live Company (freshest snapshot on demand)
- **Enrich** — full live company profile by ID
- **Resolve Slug** — resolve a public company slug to its ID
- **Get Headcount** — employee count and distribution buckets
- **Get Similar** — similar companies and peers

### Account
- **Get Balance** — your credit balance (auto-routes to the Enterprise balance for Enterprise keys)
- **Get Tier** — your tier, per-minute rate limit, and neighbouring tiers

## Credentials

You need a Renidly API key. Sign up at [renidly.com](https://renidly.com), then copy your key from **Workspace → API Keys**. The same key works for the Data, Live, and Email products.

Both regular and **Enterprise** keys are supported. The node detects an Enterprise key (prefixed `enterprise-`) and routes balance reads to the Enterprise endpoint automatically.

In n8n, create a **Renidly API** credential and paste the key. n8n verifies it against your account balance (this does not consume API credits).

## Usage

Each operation returns the response `data` directly (the `{ success, message, data }` envelope is unwrapped for you). A typical flow: a trigger provides rows, the Renidly node enriches or verifies each one, and a later node writes the result back.

Billing note: calls are charged per successful (200) response. Validation errors, authentication failures, and cache hits are not charged. The `X-Credits-Consumed` and `X-Credits-Balance` response headers report the cost of each call and your balance after it.

## Resources

- [Renidly documentation](https://renidly.com/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

