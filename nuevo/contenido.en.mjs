// English texts. Same shape as contenido.mjs; every fact comes from that file.
export { CUADRILLA, DIRECTOR, PERSONA } from './contenido.mjs';

export const PORTADA = {
  desc: 'Pepe Alvar, Data & AI Engineer in Madrid, remote. Ten years at a large company, six in BI; today I build MOGUB, a local AI studio, with agents and MCP.',
  aviso: 'Open to remote roles · data and applied AI',
  titular: ['Pepe Alvar,', 'data and AI', 'with agents.'],
  lema: 'I build MOGUB, a local AI studio, and I build it working with agents.',
  sub: 'Ten years at a large company, six of them in BI (SQL, ETL and dashboards); today, local models, MCP and tools to direct agents with method.',
  cifras: [
    ['10', 'years in industry', 'six in BI: SQL, PySpark and KPIs for management'],
    ['75', 'projects', 'public and private, in the showcase'],
    ['7', 'MCP tools', 'in @mogub/mcp, published on npm'],
    ['€1.5M', 'saved a year', 'by a corporate programme I measured with my KPIs'],
  ],
  pie: 'Below: who I am, what I have done and how I work',
};

export const SOBRE_MI = {
  titulo: 'From the data of a large company to an AI studio of my own.',
  parrafos: [
    'I am Pepe Alvar, from Madrid. I spent ten years at a company of more than 30,000 employees: I started with web portals, moved on to systems and databases and ended up in BI, with data models, SQL over large volumes, ETL pipelines with PySpark and dashboards for management.',
    'Since 2025 I apply that base to language models. Text-to-SQL with local models, MCP servers, agents that research with sources and, above all, MOGUB: an AI studio for Windows that I took on my own from idea to sale (design, code, release and billing).',
    'Now I am looking for a 100% remote role in data or data-focused AI, where I can bring both together: the rigour of corporate BI and fluency with agents.',
    'I work with coding agents every day, which is why I am obsessed with everything being checkable: read-only users, logs, automated tests, evidence in every task and nothing marked as done without having seen it work.',
  ],
  datos: [['Experience', '10 years in industry (6 in BI); since 2025, my own product'], ['Looking for', '100% remote role: data, analytics engineering or applied AI'], ['Where', 'Madrid · remote'], ['Languages', 'Spanish native · English B1-B2 (fluent technical reading)'], ['Training', 'Platzi: Data Science and AI, business analytics and maths for data (2023)']],
  ahora: 'Right now: Mogub is live (November 2026) with a free plan and Pro, and I am opening Mogub Cloud.',
};

export const CAPACIDADES = [
  ['Model data and write SQL that holds up', 'Relational and multidimensional models, and complex queries optimised over large volumes.', ['SQL', 'MySQL', 'Dimensional modelling']],
  ['Automate ETL', 'Pipelines with SQL and PySpark that replaced manual reports and made the data more reliable.', ['PySpark', 'Python', 'ETL']],
  ['Measure with KPIs for management', 'The territorial KPI framework of a corporate programme that saves about €1.5M a year.', ['MicroStrategy', 'KPIs', 'Dashboards']],
  ['Bring LLMs to the data, locally', 'LLMQL turns questions into SQL with an Ollama model and a user that can only run SELECT.', ['Ollama', 'Text-to-SQL', 'RAG']],
  ['Connect agents over MCP', 'MCP is the standard for giving tools to AI agents. MCP servers in Mogub (npm), vxtop, ECOS and Soniditos, and an OpenAI-compatible API.', ['MCP', 'Node.js', 'OpenAI API']],
  ['Direct coding agents with method', 'Tasks with evidence, automated checks, live logs and verified deployment.', ['Claude Code', 'Skills', 'Hooks']],
  ['Ship a whole product on my own', 'Mogub: desktop app, website, extension, CLI in Rust, payments, installer and documentation.', ['Rust', 'Tauri', 'Python', 'JavaScript']],
];

export const TRAYECTORIA = [
  { anio: '2025', donde: 'On my own · Madrid', puesto: 'Creator of MOGUB (own product)', fechas: '2025 – today',
    bloques: [['2026', 'MOGUB and the Mogubs', ['I launch Mogub in November 2026: models on the user\'s machine, desktop, extension for Chrome and Edge, CLI in Rust and an MCP connector on npm.', 'Skills for Claude Code (Jaspe, Walktra and Hyperlapse) and Mogub Cloud, live at cloud.mogub.app.'], ['Rust', 'Tauri', 'Python', 'MCP', 'Ollama']],
      ['AI', 'Data with language models', ['LLMQL (read-only, audited text-to-SQL), ECOS (local memory of AI conversations) and vxtop (a 3D observatory open to agents).'], ['Python', 'SQLite FTS5', 'three.js']]] },
  { anio: '2019', donde: 'Large company (30,000+ employees) · Madrid', puesto: 'Data Analyst (BI and Strategy)', fechas: 'Feb 2019 – Jul 2025',
    bloques: [['BI', 'Data for management', ['Analytical framework and territorial KPIs of a corporate programme (about €1.5M saved a year).', 'Multidimensional dashboards of financial and operational KPIs for every territory.', 'ETL pipelines with SQL and PySpark; daily work with Finance, Operations and IT.'], ['SQL', 'PySpark', 'MicroStrategy']]] },
  { anio: '2015', donde: 'Large company (30,000+ employees) · Madrid', puesto: 'IT specialist and web content', fechas: 'May 2015 – Feb 2019',
    bloques: [['IT', 'IT specialist (2017 – 2019)', ['Database environments and reliability of corporate systems; access, permissions and application support.'], ['Databases', 'Systems']],
      ['Web', 'Web content technician (2015 – 2017)', ['Corporate portals on CMS and coordination with vendors.'], ['CMS']]] },
];

export const CASOS = [
  { id: 'mogub', ficha: 'mogub', nombre: 'MOGUB', tipo: 'Own product', frase: 'An AI studio that lives on your machine.',
    resumen: 'A Windows application that runs models on the user\'s machine: websites and programs, image, video and 3D, voice, search with sources and questions to your documents.',
    datos: [['Status', 'Live since November 2026, free and Pro'], ['Role', 'Everything: design, code, website and distribution'], ['Parts', 'Desktop, extension, CLI, MCP, skills and cloud']],
    enlaces: [['mogub.app', 'https://mogub.app'], ['Code', 'https://github.com/mogubstudio/mogub']],
    secciones: [
      ['The idea', ['Mogub brings into one app chatting with models, creating websites, images, video, 3D and voice, searching with sources and asking your documents.', 'Each capability has its Mogub: an orb with a name, a colour and a trade (Tecla for code and web, Rubí for image, Topacio for video, Zafiro for search…).']],
      ['How it is built', ['The engine is a local server in Python; the desktop, its own window in Rust and Tauri with a dock, programs and a browser; the «Ópalo» extension takes the Mogubs to any website in Chrome and Edge.', 'For other apps there is an OpenAI-compatible API that only listens on 127.0.0.1 and an MCP connector, @mogub/mcp, published on npm with no dependencies.']],
      ['Decisions', ['An orb is always the real orb (WebGL, with a CSS fallback), never a circle with a gradient: an automated test watches over it.', 'No promising what is not delivered: if a feature uses the cloud, it says so.']],
      ['Limits', ['Today it is Windows only.']],
    ] },
  { id: 'mogubs-claude-code', ficha: 'mogubskill', nombre: 'Mogubs for Claude Code', tipo: 'Agents · skills', frase: 'Orbs that work inside your project.',
    resumen: 'Skills for Claude Code that put a floating orb inside the interface of any project: Jaspe codes, Walktra translates locally and Hyperlapse records the progress.',
    datos: [['Mogubs', 'Jaspe, Walktra, Hyperlapse'], ['Price', 'Jaspe, entirely free'], ['Requires', 'Claude Code, signed in']],
    enlaces: [['Developers', 'https://mogub.app/desarrolladores']],
    secciones: [
      ['The idea', ['Working with a coding agent usually means going back and forth between the terminal and the website. Jaspe stays inside your site: it sees your screen, the address and the console errors, and you ask for changes right there.']],
      ['What each one does', ['Jaspe: day-to-day actions (Continue, Next pending, What is failing?, Review the latest, Polish the interface, Wrap up for today, Autopilot).', 'Walktra: finds the language files and translates with a local Ollama model chosen for your machine, with no third-party APIs.', 'Hyperlapse: one screenshot per finished change (with a Stop hook) and time-lapse videos in 16:9, 1:1 and 9:16 with ffmpeg.']],
      ['How they are installed', ['From the Mogub app: you pick the project, tick the Mogubs and they are installed.']],
      ['Limits', ['They need Claude Code and a paid Claude account or an API key; the skills and Mogub are free.']],
    ] },
  { id: 'mogub-cli', ficha: 'mogubcli', nombre: 'Mogub CLI', tipo: 'Agents · terminal', frase: 'An assistant in a single binary.',
    resumen: 'Mogub\'s terminal in Rust: a mogub.exe with no installation that connects to Claude, Ollama and any OpenAI-compatible server and works in your folder.',
    datos: [['Language', 'Rust'], ['Providers', 'Claude, Ollama, llama.cpp, LM Studio'], ['Permissions', 'y · n · all (this session)']],
    enlaces: [],
    secciones: [
      ['The idea', ['An agent in the terminal that asks you to install nothing and switches between a local model and Claude with one command (/model).']],
      ['How it works', ['With Claude it can read, list, write and run commands in your folder. Writing and running ask for permission each time, or for the whole session.', 'Inside the Mogub desktop it opens in its Terminal program (ConPTY and xterm.js), with no separate console window.']],
      ['Tests', ['A fake server imitates the Claude API (streaming text and one tool) to test the agent without spending or depending on the network.']],
      ['Limits', ['With Ollama and llama.cpp, for now it only chats: tools work with Claude.']],
    ] },
  { id: 'ecos', ficha: 'ecos', nombre: 'ECOS', tipo: 'Data · observability', frase: 'The memory of all your AI conversations.',
    resumen: 'It gathers the conversations from Claude Code, Copilot, Cursor, LM Studio and the ChatGPT and Claude.ai exports to search, measure costs and ask your own memory with a local model.',
    datos: [['Search', 'SQLite FTS5 + BM25'], ['Requires', 'Python 3.10 or later, no other libraries'], ['Privacy', 'Everything stays on the machine']],
    enlaces: [],
    secciones: [
      ['The idea', ['After hundreds of sessions with agents, what was learned is scattered across files nobody opens again. ECOS brings it together and makes it searchable.']],
      ['What it measures', ['Conversations, tokens, estimated cost per model and per day, streaks, tools with their error rate and the files agents touch the most.', 'The prompts you repeat are listed apart: they are candidates to become skills.']],
      ['How it is built', ['Full-text search with SQLite FTS5, a graph of similar conversations by TF-IDF and natural-language questions answered by Ollama with citations that lead to the original message.', 'It opens as an application window with no console, and offers its memory to agents over MCP.']],
      ['Limits', ['If Ollama is not running, everything works except «Ask».']],
    ] },
  { id: 'llmql', ficha: 'llmql', nombre: 'LLMQL', tipo: 'Data · LLM', frase: 'Ask your database, without letting the model touch anything.',
    resumen: 'Questions in Spanish or English that a local model turns into SQL; safety does not depend on the model but on the database: a user that can only run SELECT.',
    datos: [['Model', 'Ollama (qwen2:7b by default)'], ['Database', 'MySQL or MariaDB'], ['Code', 'Open']],
    enlaces: [['Code', 'https://github.com/virtuanista/llmql']],
    secciones: [
      ['The idea', ['That someone without SQL can ask a database, without opening a door to wiping it.']],
      ['Why checking for SELECT is not enough', ['Some queries start with SELECT and still do harm (SELECT … INTO OUTFILE, functions with side effects). That is why MySQL permissions have the last word: the code filters as a first layer, but it is not the guarantee.']],
      ['Audit', ['Every question and the accepted SQL are logged for later review; credentials are never logged.']],
      ['Limits', ['The quality of the SQL depends on the model; changing the model does not change the risk.']],
    ] },
  { id: 'vxtop', ficha: 'vxtop', nombre: 'vxtop', tipo: 'Tool · 3D', frase: 'See what an agent does on your machine, in 3D.',
    resumen: 'A read-only 3D observatory: each folder is a cube of 27 cells, each program another cube, and whatever is in use right now lights up, including what Claude Code reads or edits.',
    datos: [['Stack', 'Node.js and three.js, no dependencies'], ['Views', 'Space, System, Tasks, Tree and viewer'], ['Code', 'Open']],
    enlaces: [['Code', 'https://github.com/vxtop/vxtop'], ['Website', 'https://vxtop.github.io']],
    secciones: [
      ['The idea', ['A file explorer shows where things are; vxtop shows what is happening: which folders are written, which program touches them and what an AI agent is doing.']],
      ['How to read it', ['Each travelling dot is a file really touched: amber if it is Claude, turquoise if it is you and blue-grey if it is another program. A folder goes dark after 8 s without activity.']],
      ['For agents', ['An MCP server lets an AI open and watch folders. It only watches: it never creates, changes or deletes anything.']],
      ['Limits', ['Windows is the most complete platform; Linux works and macOS is untested.']],
    ] },
];

export const LAB = [
  { id: 'seguridad-no-la-pone-el-modelo', nombre: 'Safety does not come from the model', tipo: 'LLM · data', frase: 'What I learned building LLMQL.',
    cuerpo: [
      ['The tempting mistake', ['Asking the model to «only generate SELECT» and checking it with a regular expression. It works in the demo and fails at the worst moment.']],
      ['What I do', ['Move the guarantee to where it cannot be bypassed: a database user with read-only permissions, limited to the exposed tables. The filter in the code stays as a first layer, not as a wall.', 'Log every question and every accepted query, without credentials, so it can be audited.']],
      ['The general rule', ['The same goes for agents: real permissions (read-only in vxtop, «ask for permission» in Mogub CLI, 127.0.0.1 in the Mogub API) are worth more than an instruction in the prompt.']],
    ] },
  { id: 'siete-herramientas-mcp', nombre: 'Seven tools over MCP', tipo: 'Agents · MCP', frase: 'How I opened Mogub to other agents without opening the machine.',
    cuerpo: [
      ['What it offers', ['@mogub/mcp exposes listar_modelos, chatear, generar_imagen, buscar_web, transcribir, listar_mogubs and pedir_mogub. It is on npm, with no dependencies, and also exists in Python.']],
      ['What it does not do', ['pedir_mogub hands a text to a Mogub, which your Claude or your local model thinks through, but it does not read files or publish anything. Everything goes through the local server on 127.0.0.1, with a key.']],
      ['Why this way', ['A small connector with no dependencies installs with one npx and brings no third-party risk. The Mogub panel shows the configuration block already filled in.']],
    ] },
  { id: 'medir-a-los-agentes', nombre: 'Measuring what agents do', tipo: 'Observability', frase: 'ECOS and vxtop: costs, errors and files touched.',
    cuerpo: [
      ['The problem', ['When an agent works for hours, the hard part is not that it does things, but knowing what it did, how much it cost and where it went wrong.']],
      ['Afterwards: ECOS', ['Tokens and cost per model and day, error rate of each tool, most edited files and repeated prompts. All local, with full-text search.']],
      ['Live: vxtop', ['What a Claude Code session reads, searches and writes, file by file, in 3D and without touching anything.']],
      ['What changed in the way I work', ['Tasks are closed with evidence (screenshots, tests, logs), and only what has been checked is marked as done.']],
    ] },
  { id: 'traducir-sin-terceros', nombre: 'Translating without third-party APIs', tipo: 'Local LLM', frase: 'Walktra: a model on your machine instead of a translation service.',
    cuerpo: [
      ['The problem', ['Putting a project into several languages usually ends in a paid API or in sending every text to a third party.']],
      ['What Walktra does', ['It finds the project\'s usual language files, translates from the main language to the others with an Ollama model chosen for your machine and shows a preview of the translated page.']],
      ['The detail that matters', ['After translating it checks the placeholders in each text, the parts the program fills in when showing it: if they break, the page fails, not just the sentence.']],
      ['Limits', ['Quality depends on the model: free with the light one and, in Pro, with the larger one.']],
    ] },
];

export const METODO = [
  ['01', 'Everything in one place', 'An idea comes in as a card; a project keeps its requirements at the root, read on the way in and updated on the way out.'],
  ['02', 'Few fronts at a time', 'I am trying a limit of three jobs in progress: before starting something new, I look at what goes out.'],
  ['03', 'Done means checked', 'Only what has been seen working gets ticked: exact URL, screenshot and version stamp.'],
  ['04', 'The way its user would open it', 'Shortcuts with no flashing consoles, installer, start with Windows: all of that is tested before delivery.'],
];

export const STACK = [
  ['Data', ['SQL', 'MySQL', 'PySpark', 'Pandas', 'SQLite FTS5', 'MicroStrategy', 'Power BI', 'Dimensional modelling']],
  ['AI', ['Ollama', 'llama.cpp', 'MCP', 'Claude Code', 'Embeddings', 'Whisper']],
  ['Development', ['Python', 'Rust', 'Tauri', 'JavaScript', 'TypeScript', 'Node.js', 'React', 'Laravel', 'Docker', 'Git']],
  ['Graphics', ['WebGL', 'three.js', 'TensorFlow.js', 'MediaPipe']],
];

export const AHORA = {
  fecha: 'December 2026',
  puntos: [
    ['Mogub', 'Live since November with a free plan and Pro. Now, Mogub Cloud: file storage, at cloud.mogub.app.'],
    ['Method', 'Trying a way of managing ideas and projects with states and at most three fronts at a time.'],
    ['LinkedIn', 'Publishing one post per project, from the oldest to the newest.'],
    ['Work', 'Open to remote roles in data, analytics engineering or applied AI.'],
  ],
};
