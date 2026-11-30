// Projects, most important first.
//
// To add a project, copy an entry and fill it in. Only `slug`, `title`, `tagline`,
// `category` and `technologies` are required — every other field is optional and the
// card simply leaves that part out.
//
//   links.live    public URL of the running product
//   links.github  single source repository
//   links.repos   [{ name, url }] when the project spans several repositories
//   flagship      true for the one project shown as the large lead card
//   featured      true to show it on the home page
//   metrics       up to three headline numbers
//   spec          key/value lines shown on the front pane of the 3D preview
//   layers        back-to-front labels of the 3D preview panes (the last is the front)
//   tint          accent colour of the preview

export const projects = [
	{
		slug: 'flasqo',
		title: 'Flasqo',
		tagline: 'AI-powered API testing. Paste a URL, get a full test suite in minutes.',
		description:
			'A production SaaS that generates and runs API test suites with AI — functional, smoke, load, regression, contract, GraphQL, fuzz and chaos testing in one platform. Built for pipelines: GitHub webhook triggers, CI API keys, commit-status reporting and a deploy gate.',
		category: 'AI Products',
		period: '2024 — Now',
		status: 'Live',
		flagship: true,
		featured: true,
		metrics: [
			{ value: '9,000+', label: 'tests executed' },
			{ value: '15+', label: 'beta teams' },
			{ value: '90%', label: 'less manual test writing' }
		],
		spec: [
			['tests', '10+ types'],
			['engine', 'async · parallel'],
			['ai', 'suite generation'],
			['ci', 'webhooks · api keys'],
			['gate', 'deploy readiness']
		],
		layers: ['PostgreSQL · Redis', 'FastAPI · 120+ endpoints', 'flasqo'],
		technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'Playwright', 'Nginx', 'GitHub Actions'],
		links: { live: 'https://flasqo.com/' },
		tint: '#ff8a3d'
	},
	{
		slug: 'evolune-os',
		title: 'Evolune OS',
		tagline: 'Ship agent work you can actually approve.',
		description:
			'An agentic development platform that runs a ticket from plan to production through a pod of AI agents — planner, coder, QA and reviewer — then stops at an approval gate a human controls. Every deploy is policy-checked and written to an audit log.',
		category: 'AI Agents',
		status: 'Live',
		featured: true,
		spec: [
			['pod', 'planner · coder · qa · reviewer'],
			['gate', 'human approval'],
			['deploys', 'policy-checked'],
			['audit', 'every decision logged'],
			['keys', 'scoped · encrypted']
		],
		layers: ['Audit log', 'Approval gate', 'evolune-os'],
		technologies: ['AI agents', 'Approval gates', 'Policy checks', 'Audit log', 'Self-hostable'],
		links: { live: 'https://evoluneos.com/' },
		tint: '#9db7ff'
	},
	{
		slug: 'spendveto',
		title: 'SpendVeto',
		tagline: 'Spend limits and a kill switch for AI agents.',
		description:
			'Budgets, loop detection and a kill switch that sit in front of everything an agent can spend on — model tokens, paid APIs, x402 payments, cards and payouts — and decide before any money moves. Human approvals fail closed, and every spend leaves a signed receipt.',
		category: 'AI Agents',
		status: 'Live',
		featured: true,
		metrics: [
			{ value: '511', label: 'end-to-end checks on every change' },
			{ value: '8', label: 'controls before money moves' },
			{ value: '20', label: 'chains governed' }
		],
		spec: [
			['policy', 'caps · budgets · rate limits'],
			['approvals', 'human · fails closed'],
			['guard', 'loop detection · kill switch'],
			['proof', 'signed receipts'],
			['hosting', 'self-hosted']
		],
		layers: ['Receipts · audit', 'Policy engine', 'spendveto'],
		technologies: ['MCP middleware', 'x402', 'Policy engine', 'Signed receipts', 'Self-hosted'],
		links: { live: 'https://spendveto.com/' },
		tint: '#9be28f'
	},
	{
		slug: 'vocalface',
		title: 'VocalFace',
		tagline: 'Conversational video AI you can own.',
		description:
			'An open-core platform for conversational video agents, consent-based digital replicas and generated video. Speech streams in over a WebSocket and audio starts coming back in about a second; answers are grounded in your own documents, and the whole voice stack can be self-hosted.',
		category: 'AI Products',
		status: 'Live',
		featured: true,
		spec: [
			['first audio', '~1.4s'],
			['transport', 'websocket streaming'],
			['replicas', 'consent-gated'],
			['knowledge', 'retrieval at answer time'],
			['hosting', 'open-core · self-host']
		],
		layers: ['Knowledge retrieval', 'Voice pipeline', 'vocalface'],
		technologies: ['REST API', 'WebSocket streaming', 'Python SDK', 'JavaScript SDK', 'Embed widget'],
		links: { live: 'https://vocalface.com/' },
		tint: '#f5a3c7'
	},
	{
		slug: 'darkpearl',
		title: 'DarkPearl',
		tagline: 'A self-hosted AI development platform: prompt, preview, deploy.',
		description:
			'Multi-provider LLM orchestration with background agents streaming over Pocketbase pub/sub, live in-browser Svelte 5 compilation with hot-reload preview, and one-click production deploys — all from a single server.',
		category: 'AI Products',
		period: '2024 — 2025',
		spec: [
			['providers', 'openai · anthropic · gemini'],
			['streaming', 'sse + pub/sub'],
			['limits', '100 req / 60s · 429'],
			['recovery', '5-min agent reset']
		],
		layers: ['Pocketbase', 'LLM orchestration', 'darkpearl'],
		technologies: ['TypeScript', 'SvelteKit', 'Pocketbase', 'Vercel AI SDK', 'CodeMirror 6', 'SSE'],
		links: {},
		tint: '#c7b3ff'
	},
	{
		slug: 'gis-ai',
		title: 'GIS-AI Application',
		tagline: 'Spatial analysis and mapping, driven by machine learning.',
		description:
			'A geographic information system that applies AI to spatial data for analysis, mapping and location-based insight.',
		category: 'AI Products',
		spec: [
			['models', 'tensorflow'],
			['maps', 'mapbox'],
			['spatial', 'postgis']
		],
		layers: ['PostGIS', 'TensorFlow models', 'gis-ai'],
		technologies: ['Python', 'TensorFlow', 'MapBox', 'PostGIS'],
		links: {},
		tint: '#7fe0b4'
	},
	{
		slug: 'realtime-pipeline',
		title: 'Real-time Data Pipeline',
		tagline: 'Event streaming built to process millions of events as they arrive.',
		description:
			'A scalable pipeline on Apache Pulsar and Spark, deployed on Kubernetes, for real-time event processing.',
		category: 'Backend & Infra',
		spec: [
			['broker', 'apache pulsar'],
			['compute', 'spark'],
			['runtime', 'kubernetes']
		],
		layers: ['Kubernetes', 'Spark jobs', 'pulsar'],
		technologies: ['Apache Pulsar', 'Spark', 'Kubernetes', 'Java'],
		links: {},
		tint: '#ffd08a'
	},
	{
		slug: 'spring-microservices',
		title: 'Spring Boot Microservices',
		tagline: 'Five services with discovery, a gateway and fault tolerance.',
		description:
			'A suite of five microservices — limits, API gateway, name server, and payment exchange and conversion — with REST APIs, service discovery and Resilience4j fault tolerance.',
		category: 'Backend & Infra',
		spec: [
			['services', '5'],
			['discovery', 'name server'],
			['resilience', 'resilience4j'],
			['clients', 'feign']
		],
		layers: ['Name server', 'API gateway', 'services'],
		technologies: ['Spring Boot', 'JPA', 'Feign', 'Resilience4j', 'Docker'],
		links: {},
		tint: '#d6e27f'
	},
	{
		slug: 'ai-attendance',
		title: 'AI-based Attendance System',
		tagline: 'Attendance marked by face, in real time.',
		description:
			'A real-time facial attendance system that automates attendance management with computer vision and deep learning.',
		category: 'AI Products',
		spec: [
			['vision', 'opencv'],
			['model', 'deep learning'],
			['api', 'flask']
		],
		layers: ['Flask API', 'Recognition model', 'attendance'],
		technologies: ['Python', 'OpenCV', 'Deep Learning', 'Flask'],
		links: {},
		tint: '#ffb3a1'
	},
	{
		slug: 'code-explainer',
		title: 'AI Code Explainer',
		tagline: 'A VS Code extension that explains the code under your cursor.',
		description:
			'Select a snippet and get an AI explanation without leaving the editor — built on the VS Code extension API.',
		category: 'Developer Tools',
		spec: [
			['host', 'vs code'],
			['runtime', 'node.js'],
			['input', 'selected code']
		],
		layers: ['Node.js', 'VS Code API', 'explainer'],
		technologies: ['TypeScript', 'VS Code API', 'Node.js', 'AI'],
		links: {},
		tint: '#8fd3ff'
	}
];

export const categories = ['All', ...new Set(projects.map((p) => p.category))];
