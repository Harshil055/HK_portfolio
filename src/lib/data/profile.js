// Single source of truth for identity, links and headline numbers.
// Edit here and every page picks it up.

export const profile = {
	name: 'Harshil HK',
	role: 'Software Engineer',
	location: 'Bengaluru, India',
	email: 'harshilhk055@gmail.com',
	cv: '/Harshil_HK_CV.pdf',
	photo: '/images/profile.jpg',
	now: {
		title: 'Cloud & Application Engineer',
		company: 'Bristlecone'
	},
	socials: [
		{ id: 'github', label: 'GitHub', handle: '@harshilhk', href: 'https://github.com/harshilhk' },
		{
			id: 'linkedin',
			label: 'LinkedIn',
			handle: '/in/harshil-hk',
			href: 'https://www.linkedin.com/in/harshil-hk-36b93b25b/'
		},
		{
			id: 'blog',
			label: 'Hashnode',
			handle: 'harshilhk.hashnode.dev',
			href: 'https://harshilhk.hashnode.dev/'
		}
	]
};

export const metrics = [
	{ value: 4, suffix: '', label: 'AI products shipped from a blank repo' },
	{ value: 9000, suffix: '+', label: 'Tests executed on Flasqo' },
	{ value: 15, suffix: '+', label: 'Beta teams onboarded' },
	{ value: 120, suffix: '+', label: 'Async API endpoints running in production' }
];

export const principles = [
	{
		title: 'Zero to one, repeatedly',
		body: 'Four AI products taken from a blank repo to live users — StyleSenseAI, Cal Coach, DarkPearl and Flasqo — across multimodal AI, NLP and automated testing.'
	},
	{
		title: 'Own the whole path',
		body: 'Product, backend, infrastructure. Flasqo runs on a server I hardened myself: Nginx, Gunicorn and Uvicorn, PostgreSQL, Redis, TLS, and zero-downtime deploys from GitHub Actions.'
	},
	{
		title: 'Production is the real test',
		body: 'At Bristlecone I keep shipment-tracking Lambdas healthy in production: tracing root causes, shipping fixes through CI/CD, and holding QA in parity with prod.'
	}
];

export const stack = [
	{ group: 'Languages', items: ['Python', 'TypeScript', 'Java', 'Rust', 'C++', 'SQL'] },
	{ group: 'Backend', items: ['FastAPI', 'Spring Boot', 'Node.js', 'Django', 'Flask'] },
	{ group: 'Frontend', items: ['React', 'SvelteKit', 'Next.js', 'Vue', 'Angular'] },
	{
		group: 'AI',
		items: ['OpenAI', 'Anthropic', 'Gemini', 'Vercel AI SDK', 'Multimodal pipelines']
	},
	{
		group: 'Cloud & DevOps',
		items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Nginx']
	},
	{ group: 'Data', items: ['PostgreSQL', 'MySQL', 'Redis', 'SQLite', 'S3'] }
];

export const education = {
	degree: 'B.E., Information Science and Engineering',
	school: 'Dayananda Sagar Academy of Technology and Management',
	location: 'Bengaluru',
	period: '2021 — 2025',
	detail: 'CGPA 8.50 / 10'
};
