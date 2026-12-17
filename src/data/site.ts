// All content that changes lives here. Add a project to `projects` and it appears in the index.
const gh = 'https://github.com/hruthik29/';

export const links = {
  email: 'hruthiknarayan@gmail.com',
  github: 'https://github.com/hruthik29',
  linkedin: 'https://www.linkedin.com/in/hruthik-narayan/',
  resume: 'Hruthik-Narayan-Sarva-Resume.pdf', // made from resume/resume.html
};

export type Kind = 'ai' | 'data' | 'backend';
export interface Project {
  name: string;
  what: string;
  stack: string;
  kind: Kind;
  live?: string;
  code?: string;
  note?: string;
}

// Anchor and image name for a project: 'Usage Billing' becomes usage-billing.
export const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

export const projects: Project[] = [
  {
    name: 'WebGPU LLM Compiler',
    what: 'Compiles a language model into GPU code tuned to your graphics card',
    stack: 'TypeScript, WebGPU',
    kind: 'ai',
    live: 'https://hruthik29.github.io/WebGPUCompiler/',
    code: gh + 'WebGPUCompiler',
  },
  {
    name: 'Invoice Matching',
    what: 'Checks supplier invoices against orders and deliveries before they are paid',
    stack: 'React, TypeScript, FastAPI, Postgres',
    kind: 'ai',
    live: 'https://invoice-matching-tgwk.onrender.com',
    code: gh + 'InvoiceMatching',
  },
  {
    name: 'Outage Root Cause',
    what: 'Names the service that caused an outage',
    stack: 'Python',
    kind: 'backend',
    live: 'https://hruthik29.github.io/OutageRootCause/',
    code: gh + 'OutageRootCause',
  },
  {
    name: 'Lab Robot Scheduler',
    what: 'Plans two robot arms moving living cells between lab instruments, and replans when one breaks',
    stack: 'Python, OR-Tools CP-SAT',
    kind: 'backend',
    live: 'https://hruthik29.github.io/LabRobotScheduler/',
    code: gh + 'LabRobotScheduler',
  },
  {
    name: 'Silent Agent Failures',
    what: 'Finds AI agent runs that failed without saying so',
    stack: 'Python, no dependencies',
    kind: 'ai',
    live: 'https://hruthik29.github.io/SilentAgentFailures/',
    code: gh + 'SilentAgentFailures',
  },
  {
    name: 'Voice Agent Timing',
    what: 'Finds where a voice agent interrupts or replies late',
    stack: 'TypeScript, audio processing',
    kind: 'ai',
    live: 'https://hruthik29.github.io/VoiceAgentTiming/',
    code: gh + 'VoiceAgentTiming',
  },
  {
    name: 'Usage Billing',
    what: 'Usage billing that stays right when events are late or repeated',
    stack: 'Java 21, Spring Boot, Postgres',
    kind: 'backend',
    live: 'https://hruthik29.github.io/UsageBilling/',
    code: gh + 'UsageBilling',
  },
  {
    name: 'Eval Regression Check',
    what: 'Tells a real drop in an AI eval from random noise',
    stack: 'TypeScript',
    kind: 'ai',
    live: 'https://hruthik29.github.io/EvalRegressionCheck/',
    code: gh + 'EvalRegressionCheck',
  },
  {
    name: 'MCP Tool Lock',
    what: 'Blocks MCP tools that change after you approve them',
    stack: 'TypeScript, no runtime dependencies',
    kind: 'ai',
    live: 'https://hruthik29.github.io/MCPToolLock/',
    code: gh + 'MCPToolLock',
  },
  {
    name: 'DataDesk Studio',
    what: 'Answers plain-language questions about a dataset and shows the SQL',
    stack: 'LangGraph, Flask, DuckDB, pgvector, Spark',
    kind: 'ai',
    code: gh + 'DataDeskStudio',
    note: 'UNC Charlotte research',
  },
  {
    name: 'GEM-X Motion Service',
    what: 'Turns a video clip into a moving 3D skeleton in the browser',
    stack: 'FastAPI, Streamlit, MediaPipe, Docker',
    kind: 'ai',
    live: 'https://huggingface.co/spaces/jyomasina/gemx-motion-service',
    code: gh + 'GemX',
  },
  {
    name: 'Dental Demand Platform',
    what: 'Ranks US counties by dental care need',
    stack: 'Streamlit, scikit-learn, CDC PLACES data',
    kind: 'data',
    live: 'https://dentaldemandplatformteam19.streamlit.app',
    code: gh + 'DentalDemand',
  },
  {
    name: 'NYC Taxi Forecast',
    what: 'Forecasts NYC taxi demand for the next hour',
    stack: 'Kafka, Spark, LightGBM, MLflow, FastAPI',
    kind: 'data',
    code: gh + 'NYCTaxiForecast',
  },
  {
    name: 'Approval Coding Agent',
    what: 'Coding agent that needs approval for every change',
    stack: 'Python, Ollama, event sourcing',
    kind: 'ai',
    code: gh + 'ApprovalCodingAgent',
  },
  {
    name: 'Cited RAG',
    what: 'RAG service that withholds uncited answers',
    stack: 'FastAPI, SQLite, Ollama, hybrid search',
    kind: 'ai',
    code: gh + 'CitedRAG',
  },
  {
    name: 'Therapist Matching',
    what: 'Therapist matching with a score you can check',
    stack: 'Java, Spring Boot, Postgres, React',
    kind: 'backend',
    code: gh + 'TherapistMatching',
  },
  {
    name: 'DeepPipe',
    what: 'Storm drain network data for eight North Carolina cities',
    stack: 'Python, ArcGIS REST, GeoPackage, KDTree',
    kind: 'data',
    code: gh + 'DeepPipe',
  },
  {
    name: 'Power Infrastructure GIS',
    what: 'Web map of grid coverage and underserved regions, on synthetic data',
    stack: 'PostGIS, Flask, React, Leaflet',
    kind: 'data',
    code: gh + 'PowerInfraGIS',
  },
  {
    name: 'Fee calculation engine',
    what: 'Rule-based fund fees, 100,000+ transactions a run',
    stack: 'Java, Spring Boot, MySQL, PostgreSQL',
    kind: 'backend',
    note: 'Internal at SS&C',
  },
  {
    name: 'NAVI',
    what: 'Assistant that explains code and triages issues',
    stack: 'Open-source LLMs, RAG, embeddings',
    kind: 'ai',
    note: 'Internal at SS&C',
  },
  {
    name: 'Churn prediction pipeline',
    what: 'Validates customer data and serves real-time churn predictions',
    stack: 'MLflow, Great Expectations, FastAPI, ECS Fargate',
    kind: 'data',
    note: 'Code not public',
  },
  {
    name: 'SOP automation agent',
    what: 'Runs routine work across Stripe, Notion and Gmail',
    stack: 'MCP, agent skills',
    kind: 'ai',
    note: 'Code not public',
  },
];

// Lead projects, strongest evidence first. Numbers come from each repo's README and results/ folder.
export const leads = [
  {
    name: 'WebGPU LLM Compiler',
    line: 'The fastest way to run a model depends on the chip, so this compiler tries hundreds of ways on yours.',
    how: 'It turns a language model into GPU code, times each version on the real hardware and keeps the winner.',
    proof: { a: '3.3 to 7.1 times faster', at: 'than one simple kernel per operation' },
    note: 'Two models on two GPUs in one laptop. Much of the gain is better-written kernels, and the search adds about 1.2 to 1.5 times. Scores match Hugging Face Transformers to within 0.00005.',
    limit:
      "Ollama's native CUDA code is still 1.4 to 2.9 times faster. The live demo needs Chrome or Edge on a computer, and shows a recorded run elsewhere.",
    cta: 'Compile a model',
  },
  {
    name: 'Invoice Matching',
    line: 'The invoice bills for 24 boxes, but only 18 arrived. Someone has to notice before it is paid.',
    how: 'AI finds the values on a PDF or photo, plain code reads them and compares them with the order and delivery, and a person approves.',
    proof: { a: '90 of 90', at: 'practice invoices read correctly', b: '10 of 10', bt: 'wrong totals noticed' },
    note: 'It has sign-in, roles, background jobs and a history that cannot be edited. Two people cannot pay for the same delivery at once.',
    limit:
      'I made the practice invoices and built the reader on them, so this is not a measure of accuracy on real ones. The demo sleeps when idle, so the first visit can take a minute.',
    cta: 'Check an invoice',
  },
  {
    name: 'Outage Root Cause',
    line: 'When one service breaks, its neighbours spike too, so the loudest graph is often a bystander.',
    how: 'It uses metrics alone to find the service that moved and stayed moved. It needs no training or service map.',
    proof: { a: '93%', at: 'this method', b: '76%', bt: 'blaming the biggest spike' },
    note: 'How often the true cause ranks first, across 270 recorded outages it had not seen. With the alert one minute late, it is 93% against 23%.',
    limit: 'On 90 outages caused by code bugs, it barely beats the spike method: 74% against 72%.',
    cta: 'Diagnose an outage',
  },
  {
    name: 'Silent Agent Failures',
    line: 'An agent can refund the wrong order, thank the customer and log a success.',
    how: 'It replays the same task a few times and compares what each run changed. The odd one out is suspect.',
    proof: { a: '0.79 to 0.86', at: 'comparing replays', b: '0.51 to 0.62', bt: 'reading one conversation' },
    note: 'Chance that a failed run ranks above a good one, where 0.5 is a coin flip. Measured on 2,624 public agent runs, not opened until the method was fixed.',
    limit: 'If every replay makes the same mistake, they all agree and it misses the failure.',
    cta: 'Judge real agent runs',
  },
  {
    name: 'Voice Agent Timing',
    line: 'A transcript looks the same whether the voice agent was polite or rude.',
    how: 'It listens to the recording and marks every interruption, slow reply and refusal to stop talking.',
    proof: { a: '9 ms', at: 'on clean lines', b: '94 ms', bt: 'with normal noise' },
    note: 'Typical error when timing a reply, on 300 generated calls where every timing is known.',
    limit: 'Loud noise hides many interruptions, and it has not been tested on real customer calls.',
    cta: 'Hear a rude agent',
  },
];

export const tested = [
  {
    name: 'Lab Robot Scheduler',
    line: 'Living cells can wait only minutes between steps, and two robot arms share the instruments.',
    how: 'A constraint programming model plans every move, a separate validator checks each plan, and it replans when an arm or instrument breaks.',
    proof: {
      a: '53% fewer',
      at: 'timing windows broken after a breakdown, replanned against pushed later',
      b: '83% less',
      bt: 'time over the windows when steps run late, with slack and replanning',
    },
    limit: 'The process and the lab are made up, timing noise is simulated, and it has not driven real robots.',
    cta: 'Break something',
  },
  {
    name: 'Usage Billing',
    line: 'Usage events arrive late, twice and out of order. The bill still has to be right.',
    how: 'When a month closes, it works out what every month should have cost and charges the difference. It never edits a sent invoice.',
    proof: {
      a: 'Exact to the cent',
      at: 'in all 2,000 random histories',
      b: 'About 72,000 a second',
      bt: 'events into Postgres on a laptop',
    },
    limit: 'Tested on generated events. It has not billed a real customer, and it has no taxes, discounts or payments.',
    cta: 'Break the data',
  },
  {
    name: 'Eval Regression Check',
    line: 'Run the same AI agent twice and its score drops almost half the time.',
    how: 'It fails a build only when luck is an unlikely explanation, and says so when there is too little evidence.',
    proof: {
      a: '4 to 5% false alarms',
      at: 'comparing 8 unchanged agents with themselves',
      b: '43 to 47%',
      bt: 'when any drop fails the build',
    },
    limit: 'With small test sets it mostly answers "unsure".',
    cta: 'Try real agent runs',
  },
  {
    name: 'MCP Tool Lock',
    line: 'You approve an MCP tool once, but its server can rewrite the instructions at any time.',
    how: 'It locks what you approved. A tool that changes, even mid-session, is hidden from the agent and calls to it are refused.',
    proof: {
      a: '0 false alarms',
      at: 'on 293 tools from 13 popular servers',
      b: '64 of 116',
      bt: 'server updates changed the tools on offer',
    },
    limit:
      'It checks what a tool says, not what its code does. The survey does not show how many attacks it would catch.',
    cta: 'Tamper with a tool',
  },
];

// What the other projects say about themselves.
const stories: Record<string, Story> = {
  'DataDesk Studio': {
    line: 'Ask a dataset a question in plain language, and see the SQL behind the answer.',
    how: 'AI agents choose between SQL, document search and prediction. A query that fails is repaired and checked again before it runs. Built with Dr. Qiong Cheng.',
    limit: 'It runs on your own computer, not online, and 10 of its 171 tests still need fixing.',
  },
  'GEM-X Motion Service': {
    line: 'Send the motion, not the video.',
    how: "It reads a person's pose from a clip and rebuilds the movement as a 3D skeleton in your browser. A 7.06 MB sample becomes 58 KB of motion data. Built with Pranay Paul Yatelli.",
  },
  'Dental Demand Platform': {
    line: 'Where is dental care needed most?',
    how: 'It scores US counties on CDC tooth-loss data, groups similar markets and flags outliers. You set how much age, income and density count. Team project.',
  },
  'NYC Taxi Forecast': {
    line: 'Taxi pickups for 263 New York zones, over the next hour.',
    how: 'A new model goes into service only if it beats simple rules. Its error was 24.6% over three unseen months, against 27.1% for the best simple rule.',
    limit: 'It runs on replayed trips, because the city publishes them weeks later.',
  },
  'Approval Coding Agent': {
    line: "A coding agent that can't touch a file until you approve that exact edit.",
    how: 'Every edit and check waits for a person, and each decision goes into a log that shows tampering.',
    limit: 'Approved checks are not sandboxed, so untrusted code still needs a container.',
  },
  'Cited RAG': {
    line: 'No source, no answer.',
    how: 'It answers questions from your documents, and withholds the answer when a sentence has no citation.',
    limit: 'It checks that a source is cited, not that the source is right.',
  },
  'Therapist Matching': {
    line: 'A match score you can add up yourself.',
    how: 'Hard requirements filter first. Then every point is explained by concerns, approach and schedule.',
    limit: 'All providers are fictional, and the weights are not clinically validated.',
  },
  DeepPipe: {
    line: '225,812 pipes under one city.',
    how: 'It collects public storm drain records from eight North Carolina cities and turns them into clean, connected networks. Where a city does not record which pipe feeds which, it matches pipe ends to the nearest inlet.',
  },
  'Power Infrastructure GIS': {
    line: 'Find the places the grid does not reach.',
    how: 'A web map of grid coverage and underserved regions.',
    limit: 'It runs on synthetic data.',
  },
  'Fee calculation engine': {
    line: '100,000+ transactions at a time, through 20+ rules.',
    how: 'A fund fee engine where the rules are configuration. Profiling and query tuning made calculations 27% faster under production load.',
  },
  NAVI: {
    line: 'Ask the codebase.',
    how: 'An assistant that explains code and triages issues across 25+ repositories for 40+ engineers. It cut developer task time by 20%.',
  },
  'Churn prediction pipeline': {
    line: 'Check the data before trusting the prediction.',
    how: 'It validates customer data, then serves churn predictions in real time.',
  },
  'SOP automation agent': {
    line: 'Routine work, done in order.',
    how: 'An agent that runs routine work across Stripe, Notion and Gmail.',
  },
};

export interface Story {
  line: string;
  how: string;
  limit?: string;
  note?: string;
  cta?: string;
  proof?: { a: string; at: string; b?: string; bt?: string };
}
const all: Record<string, Story> = { ...stories, ...Object.fromEntries([...leads, ...tested].map((l) => [l.name, l])) };
export const story = (name: string) => all[name];

// Projects that get their own screen, in scroll order. The rest are in the full list.
export const featured = [...leads, ...tested].map((l) => l.name).concat('DataDesk Studio', 'GEM-X Motion Service');

export const jobs = [
  {
    when: 'Sep 2025 to Dec 2026',
    role: 'AI Research Engineer',
    org: 'UNC Charlotte',
    points: [
      'Built the Python and Flask APIs behind DataDesk Studio, which answers plain-language questions over datasets using DuckDB and ChromaDB. Cut query latency by 35%.',
      'Trained a graph neural network for DeepPipe in PyTorch and DGL to predict how storm drain pipes connect, across more than 200,000 segments.',
      'Automated geospatial extraction and cleaning with Python, ArcGIS and QGIS.',
    ],
  },
  {
    when: 'Apr 2024 to Aug 2025',
    role: 'Senior Software Engineer',
    org: 'SS&C Technologies, Hyderabad',
    points: [
      'Built a fee engine in Java and Spring Boot that runs 100,000+ transactions at a time through 20+ configurable rules.',
      'Made calculations 27% faster under production load by profiling and optimizing MySQL and PostgreSQL queries.',
      'Containerized services and wired them into CI/CD, cutting deployment issues by 30%.',
    ],
  },
  {
    when: 'Mar 2022 to Mar 2024',
    role: 'Software Engineer',
    org: 'SS&C Technologies, Hyderabad',
    points: [
      'Built NAVI, an assistant that explains code and triages issues across 25+ repositories for 40+ engineers. Reduced developer task time by 20%.',
      'Built REST APIs and configuration screens for an investment platform covering nine product types.',
      'Automated 100+ regression tests with Selenium, TestNG and JUnit, cutting manual effort by 55%.',
    ],
  },
];

// Each group names the projects or jobs that show it. Projects link to their own anchor; a pair gives [label, anchor].
export const tools: { group: string; list: string; seen: (string | [string, string])[] }[] = [
  {
    group: 'AI engineering',
    list: 'AI agents, LangGraph, RAG, LLM evaluation, vector search, MCP, Gemini API, Ollama, ChromaDB, pgvector',
    seen: [
      'DataDesk Studio',
      'Cited RAG',
      'Approval Coding Agent',
      'Eval Regression Check',
      'Silent Agent Failures',
      'Invoice Matching',
    ],
  },
  {
    group: 'Machine learning',
    list: 'PyTorch, graph neural networks, scikit-learn, LightGBM, MLflow, OpenCV, MediaPipe',
    seen: [
      'NYC Taxi Forecast',
      ['DeepPipe', 'deeppipe'],
      ['GEM-X', 'gem-x-motion-service'],
      ['Dental Demand', 'dental-demand-platform'],
    ],
  },
  {
    group: 'Compilers and GPU',
    list: 'WebGPU, WGSL, kernel fusion, performance tuning',
    seen: ['WebGPU LLM Compiler'],
  },
  {
    group: 'Planning and optimization',
    list: 'Constraint programming, OR-Tools CP-SAT, scheduling, discrete-event simulation',
    seen: ['Lab Robot Scheduler'],
  },
  {
    group: 'Backend',
    list: 'Java, Spring Boot, Python, FastAPI, Flask, Node.js, REST, distributed systems',
    seen: ['Usage Billing', 'Invoice Matching', 'Therapist Matching', ['SS&C Technologies', 'work']],
  },
  {
    group: 'Frontend',
    list: 'TypeScript, JavaScript, React, TanStack Query, Vite, HTML, CSS, Streamlit',
    seen: ['Invoice Matching', 'Therapist Matching', 'Voice Agent Timing'],
  },
  {
    group: 'Data and streaming',
    list: 'Kafka, Spark, HDFS, DuckDB, pandas, Great Expectations',
    seen: ['NYC Taxi Forecast', 'DataDesk Studio', ['Research at UNC Charlotte', 'work']],
  },
  {
    group: 'Databases',
    list: 'PostgreSQL, PostGIS, MySQL, MongoDB, SQLite',
    seen: ['Usage Billing', 'Invoice Matching', 'NYC Taxi Forecast', 'DataDesk Studio'],
  },
  {
    group: 'Cloud and delivery',
    list: 'AWS (EC2, S3, Lambda, ECS Fargate, CloudWatch), Docker, Kubernetes, GitHub Actions, Linux',
    seen: [
      ['SS&C Technologies', 'work'],
      ['GEM-X', 'gem-x-motion-service'],
    ],
  },
  {
    group: 'Testing',
    list: 'JUnit, pytest, Selenium, TestNG',
    seen: ['Usage Billing', 'Invoice Matching', ['SS&C Technologies', 'work']],
  },
];
