export const experiences = [
	{
		id: 1,
		title: 'Cloud & Application Engineer',
		company: 'Bristlecone India',
		location: 'Bengaluru · Remote',
		duration: 'Aug 2025 — Present',
		summary: 'Keeping production shipment-tracking systems healthy on AWS.',
		highlights: [
			'Develop and maintain the AWS Lambda functions behind production shipment tracking, diagnosing failures and deploying fixes through Jenkins CI/CD.',
			'Resolve production tickets end to end, including root-cause work on data mismatches such as tracking-ID format conflicts, with stakeholders across teams.',
			'Upgraded QA environments and replicated production Lambda configuration into QA so tests run against true parity.',
			'Delivered at an execution speed 20% faster than peers.'
		],
		technologies: ['AWS', 'Python', 'Java', 'Node', 'PostgreSQL', 'React']
	},
	{
		id: 2,
		title: 'Product Engineer',
		company: 'EvoluneOS',
		location: 'Bengaluru · Remote',
		duration: 'Jan 2024 — Jan 2025',
		summary: 'Built and shipped four AI products from scratch.',
		highlights: [
			'Shipped StyleSenseAI, Cal Coach, DarkPearl and Flasqo — spanning multimodal AI, NLP and automated testing.',
			'Architected multimodal inference pipelines on Gemini and conversational API layers for production apps serving early paid subscribers.',
			'Led the Flasqo test execution engine: parallel runs across 3+ environments and schema-driven API contract validation.',
			'Designed stateless, modular, serverless-friendly backends that cut integration overhead by 40%+.'
		],
		technologies: ['React', 'Python', 'FastAPI', 'Svelte', 'PostgreSQL', 'Docker', 'Linux']
	},
	{
		id: 3,
		title: 'Freelance Developer',
		company: 'Independent',
		location: 'Remote',
		duration: 'Jul 2022 — Jan 2024',
		summary:
			'Client and independent builds across web platforms, computer vision, ML services and data pipelines — 5+ applications delivered, scaling to 100+ users. Each one owned from requirements through to deployment.',
		highlights: [
			'Web platforms: built LinguaLearn, a responsive language-learning platform with courses, playlists and lesson pages on an HTML, CSS and JavaScript front end, backed by a Python service with persistent contact storage.',
			'Computer vision: shipped a real-time face-recognition attendance system (OpenCV face encodings synced to a Firebase backend) and a gesture-controlled presentation board driven by hand tracking.',
			'ML as a service: trained a phishing-email classifier (TF-IDF with logistic regression) and served it through FastAPI, with Redis caching repeated predictions; separate train, validate and serve stages.',
			'Voice and automation: built a voice-activated assistant covering speech recognition, text-to-speech, a symbolic maths solver, news, email and web search; plus a configuration-driven scraping pipeline that turns course catalogues into clean JSON.',
			'Data and streaming: assembled a chat pipeline with message producers and consumers feeding Spark processing under Docker Compose, alongside Spark batch and ML jobs.',
			'Desktop and enterprise: delivered a member-management system in C# WinForms and an examination tracker in Java with a web front end.',
			'Delivery: containerised apps with Docker, deployed a web app with PostgreSQL on Kubernetes using config maps and secrets, set up Jenkins pipelines, and wrote Selenium and TestNG UI test suites.'
		],
		technologies: ['Python', 'Java', 'C#', 'JavaScript', 'FastAPI', 'OpenCV', 'Redis', 'Spark', 'Docker', 'Kubernetes', 'PostgreSQL']
	}
];

// The journey as a road map: newest first, one line each.
export const roadmap = [
	{
		when: 'Aug 2025 — Now',
		tag: 'Work',
		title: 'Cloud & Application Engineer, Bristlecone',
		line: 'Production shipment tracking on AWS, with my own products built alongside.',
		now: true
	},
	{
		when: 'Jul 2025',
		tag: 'Study',
		title: 'Graduated',
		line: 'B.E. completed with a CGPA of 8.50.'
	},
	{
		when: 'Jan 2024 — Jan 2025',
		tag: 'Work',
		title: 'Product Engineer, EvoluneOS',
		line: 'Shipped four AI products from a blank repo, Flasqo among them.'
	},
	{
		when: '2024',
		tag: 'Win',
		title: 'Gold Medal, IndiaSkills',
		line: 'Karnataka state gold, then the national final in New Delhi.'
	},
	{
		when: 'Jul 2022',
		tag: 'Work',
		title: 'Went freelance',
		line: 'Web, computer-vision and ML apps for clients — 5+ delivered.'
	},
	{
		when: '2021',
		tag: 'Study',
		title: 'Started engineering',
		line: 'B.E. in Information Science at DSATM, Bengaluru.'
	}
];

export const achievements = [
	{
		title: 'Gold Medal — IndiaSkills 2024',
		description:
			'Karnataka state gold in IT Software Solutions for Business. Honoured at Vidhana Soudha by the Ministry of Skills and Entrepreneurship.',
		year: '2024',
		highlight: true
	},
	{
		title: 'IndiaSkills 2024 Nationals',
		description: 'Represented Karnataka at the national competition in New Delhi.',
		year: '2024'
	},
	{
		title: 'Finalist — I-Summit PitchArena',
		description: 'Flasqo selected for PitchArena at IIT Madras.',
		year: '2026'
	},
	{
		title: 'Startup Mahakumbh 2024',
		description: 'Represented the college at Bharat Mandapam, New Delhi.',
		year: '2024'
	},
	{
		title: 'Hackathons',
		description:
			'Multiple wins including Cascading Craft, and organised hackathons through the Innovisions Club.',
		year: '2021 — 25'
	}
];

export const certifications = [
	{
		name: 'Software Architecture Foundations',
		issuer: 'LinkedIn Learning',
		year: 'Jan 2026',
		skills: ['Software Architecture', 'SDLC', 'Architectural Patterns']
	},
	{
		name: 'Functional Programming with Java',
		issuer: 'LinkedIn Learning',
		year: 'Oct 2025',
		skills: ['Java', 'Functional Programming']
	},
	{
		name: 'Google Data Analytics Professional Certificate',
		issuer: 'Coursera',
		year: 'Oct 2024',
		skills: ['SQL', 'R', 'Python', 'Data Visualization', 'Data Analysis']
	},
	{
		name: 'Cypher Fundamentals',
		issuer: 'Neo4j',
		year: 'Dec 2024',
		skills: ['Cypher Query Language', 'Neo4j']
	},
	{
		name: 'Neo4j Fundamentals',
		issuer: 'Neo4j',
		year: 'Dec 2024',
		skills: ['Neo4j', 'GraphQL', 'Cypher']
	}
];
