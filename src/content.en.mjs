// Inglés (secundario). El contenido principal está en content.mjs; aquí solo se traduce lo que cambia.
export const TYPES = { juego: 'Game', ia: 'AI and data', util: 'Tool', motor: 'Template and engine', exp: 'Experiment' };
export const STAGES = { web: 'On the web', release: 'Download', code: 'From source' };
// Webs que se ven en inglés con ?lang=en
export const LANG_PARAM = ['dataminer', 'prisma'];
export const projects = {
  mogub: { stack: ['Local AI', 'MCP', 'OpenAI-compatible API', 'Windows'], sum: 'A local AI studio for Windows: websites, images, video, 3D, voice and documents, all on your computer.',
    why: 'I wanted to use AI without depending on the cloud or on accounts: one program that runs the models on your PC and connects to the tools you already use.',
    tech: ['Builds websites and programs with a live preview, images, video and 3D models', 'Real-time voice and sourced web search', 'Questions about your documents, with the source of each answer', 'OpenAI-compatible API and MCP server (@mogub/mcp) for Claude, Cursor and other clients', 'Chrome and Edge extension', 'Free plan and Pro plan; one-command install'], pend: ['Windows 10 and 11 only; an NVIDIA RTX is recommended', 'The API and MCP are part of the Pro plan'] },
  llmql: { stack: ['Python', 'MySQL', 'Local LLM'], sum: 'Ask a database in Spanish or English and get the SQL query and its result.',
    why: 'A local model writes the SQL, but it is not trusted: the protection is in the database, with a user that can only read.',
    tech: ['Connects to MySQL or MariaDB with a user limited to SELECT', 'Format check in the code as a first layer', 'Log of every generated and executed query', 'The model can be replaced by another one'], pend: ['It does not send the database schema to the model yet', 'No tests or published accuracy evaluation'] },
  'vector-explorer': { sum: 'Extracts the embeddings of a language model and explores them in 3D.',
    why: 'Seeing how a model places words in space helps you understand what it has learned and which biases it has.',
    tech: ['Extracts the full vocabulary of pretrained models', '3D view with TensorBoard', 'Interactive command line'], pend: [] },
  soniditos: { sum: 'Official Soniditos desktop client.', why: 'Takes the music website to its own window, integrated with the system.',
    tech: ['Window without native border and two views: controls and content', 'Follows the light or dark theme of the website', 'Shows the song on Discord', 'Updates itself and prevents a second instance'], pend: [] },
  vxtop: { sum: 'A read-only 3D observatory of your computer.',
    why: 'A file explorer shows where things are. vxtop shows what is going on: what is being written, which program touches it and what an AI reads.',
    tech: ['Each folder is a cube of 27 cells: type × depth × age', 'Five views, including processes and network', 'MCP server for AI agents', 'No dependencies, no connection, only on 127.0.0.1'], pend: ['macOS is untested'] },
  ceniza: { sum: 'First-person wave survival shooter.', why: 'See how far a complete shooter can go without a single downloaded texture or sound.',
    tech: ['Procedural art, sound and music', '32 weapons, 7 classes and a boss in 3 phases', 'Co-op for up to 6 players with a WebSocket server', 'Automated tests'], pend: ['Co-op needs a server: the web version is single player'] },
  myrmex: { sum: 'Real-time strategy with ant colonies.', why: 'Nobody draws the paths: they appear because ants reinforce the trails they use.',
    tech: ['Pheromones and emergent routes', '7 castes, 9 chambers and 28 technologies', 'Rival AI that expands and raids', 'P2P co-op without its own server', 'The whole game fits in one HTML file'], pend: ['Networks with symmetric NAT can prevent co-op'] },
  retro: { sum: '8-bit shoot\'em up with 7 zones and 8 bosses.', why: 'A non-profit homage to the classic genre, with its own art and music.',
    tech: ['Sprites rasterised by code', 'Chiptune music generated from seeds', 'Reversible scrolling, bases and an upgrade shop', 'Remappable keyboard and gamepad', 'No dependencies'], pend: [] },
  isleta: { sum: 'Build and decorate your own island.', why: 'A calm game you just open and play, also on your phone.',
    tech: ['More than 40 things to build', 'Isometric view drawn by code', 'Day and night, missions and several saved islands', 'No dependencies, no build step'], pend: [] },
  neon: { sum: 'Real-time multiplayer 2D PvP shooter.', why: 'Solve, at a small scale, the network problems of a competitive game.',
    tech: ['Authoritative server: 30 Hz physics and 20 Hz snapshots', 'Local prediction with reconciliation', 'About 120 ms of interpolation', 'Bots that leave when people join'], pend: ['It needs a Node server: there is no static web version'] },
  agent: { sum: 'Autonomous web research agent without paid services.', why: 'Research with free models without losing track of the sources: the summary only keeps real links.',
    tech: ['Loop: scout → plan → analyze, execute, create → summarize', 'Switches model when one reaches its limit', 'Runs in the background with SSE events', 'Secret cookie on every start', 'Its own tests and evaluation'], pend: ['The evaluation is indicative: it has few goals', 'Only one run at a time'] },
  atlas: { sum: 'Six fractal graphs with 5,958 sources. Opens on OSINT.', why: 'You cannot walk through a list of thousands of links. You can walk through a map with levels.',
    tech: ['OSINT: 3,500 sources in 21 clusters and 100 subclusters', 'Five more graphs: AI, algorithms, web standards, datasets and games', 'Deterministic TF-IDF and k-means', 'Vogel spiral and circle relaxation', 'No dependencies on the web'], pend: ['Some automatic cluster names are noisy', 'The source lists may have outdated links'] },
  dataminer: { sum: 'Searches up to 45 sources at once, extracts the content and downloads the files.', why: 'From “searching” to “having”: everything ends up on disk, clean and with its origin.',
    tech: ['Clean content in Markdown', 'Respects robots.txt and does not bypass captchas', 'Deduplicates by URL and hash', 'WebGL map of the findings', 'Downloads are never executed'], pend: ['The cloud sync service does not exist yet'] },
  parkour: { sum: 'Third-person parkour template to start your game.', why: 'Start a movement game with the hard part already solved, tested and separated from rendering.',
    tech: ['Deterministic simulation at 60 Hz', 'Vault, mantle, ledges, wall run and roll', 'Procedural animation with two-bone IK', 'Two control variants with A/B comparison', '32 unit and A/B tests, and 5 in the browser'], pend: ['Ramps and meshes in collisions', 'Multiplayer', 'Test gamepad and touch on physical devices'] },
  vision: { sum: 'An interface made only of points.', why: 'Emojis, text and images you can touch and connect, still sharp when you get close. With free demos and a paid studio.',
    tech: ['GPU simulation with transform feedback', 'Points spread over what you see as you get closer', '3D deck: each emoji opens a place', 'Demo in a single HTML file'], pend: [] },
  prisma: { sum: 'Talk and work with Claude in a 3D space.', why: 'It grew out of vxtop, but it is another project: vxtop watches, Prisma talks and, if you let it, edits.',
    tech: ['Observe mode: Claude only looks', 'Work mode: edits in a single folder and runs no programs', 'Every edit can ask for permission with its diff', 'Cubes inside cubes, with one colour per kind of content', '17 server tests and 34 in the browser'], pend: ['macOS is untested'] },
};
// Textos de la interfaz: español → inglés
export const UI = {
  'virtuanista: proyectos': 'virtuanista: projects', 'Juegos de navegador, herramientas, IA y 3D': 'Browser games, tools, AI and 3D', 'proyectos abiertos con su estado, tecnología y cambios': 'open projects with their status, technology and changes',
  'Estado, concepto y tecnología de': 'Status, concept and technology of', 'proyectos abiertos': 'open projects', 'Ir al panel': 'Skip to projects', 'Enlaces': 'Links', 'Desarrollo · Tecnología · Inteligencia Artificial': 'Development · Technology · Artificial Intelligence',
  'El nombre está escrito con las 60.000 partículas de': 'The name is written with the 60,000 particles of', 'Proyectos abiertos': 'Open projects', 'Con web propia': 'With a website', 'Código': 'Code', 'Ejecuciones correctas': 'Passing runs', 'de': 'of', 'Lenguajes': 'Languages',
  'Todos': 'All', 'Tipo': 'Type', 'Vista': 'View', 'Tablero': 'Board', 'Tabla': 'Table', 'Pendientes': 'To do', 'Actividad': 'Activity', 'Estado': 'Status', 'Orden': 'Order', 'Nuevos primero': 'Newest first', 'Antiguos primero': 'Oldest first', 'Buscar': 'Search',
  'Proyecto': 'Project', 'Empezado': 'Started', 'Último cambio': 'Last change', 'Última ejecución': 'Last run', 'Licencia': 'Licence', 'Pendientes y límites conocidos': 'To do and known limits', 'Últimos cambios': 'Latest changes',
  'Ningún proyecto coincide. Prueba con otro tipo o borra la búsqueda.': 'No project matches. Try another type or clear the search.', 'Datos de GitHub del': 'GitHub data from', 'Las fechas de inicio salen del primer commit o del código más antiguo conservado. Las tareas pendientes salen del README de cada proyecto.': 'Start dates come from the first commit or the oldest code kept. To-do items come from each project README. Commit messages are shown as written, mostly in Spanish.',
  'Hecho por': 'Made by', 'Gatito': 'Cat', 'Correcta': 'Passing', 'Con fallo': 'Failing', 'Sin CI': 'No CI', 'Mixta': 'Mixed', 'Sin licencia': 'No licence', 'Cerrar': 'Close', 'captura': 'screenshot', 'Abrir': 'Open', 'Jugar': 'Play', 'Web': 'Website', 'Ver código': 'View code', 'Descargar': 'Download',
  'Concepto': 'Concept', 'Cómo está hecho': 'How it is made', 'Pendiente y límites': 'To do and limits', 'No hay nada anotado.': 'Nothing noted.', 'Ficha técnica': 'Technical sheet', 'Tecnología': 'Technology', 'Repositorio': 'Repository',
};
