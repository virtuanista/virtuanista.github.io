// Textos de la web. Cada dato sale de la documentación de su proyecto; no se inventan cifras.
export const CUADRILLA = {
  opalo: { nombre: 'Ópalo', oficio: 'navegador', colores: '#2a1145,#ff9ad5,#c8f7ff', semilla: 2 },
  tecla: { nombre: 'Tecla', oficio: 'código y web', colores: '#1f3d0a,#8fd633,#f0ffd0', semilla: 11 },
  perla: { nombre: 'Perla', oficio: 'texto', colores: '#3a2f52,#c9b8f0,#fff7fb', semilla: 4 },
  rubi: { nombre: 'Rubí', oficio: 'imagen', colores: '#36104f,#d46bf5,#fae6ff', semilla: 6 },
  topacio: { nombre: 'Topacio', oficio: 'vídeo', colores: '#4a2a00,#ffa733,#ffe9bd', semilla: 8 },
  zafiro: { nombre: 'Zafiro', oficio: 'búsqueda', colores: '#071a5a,#3f7bff,#cfe0ff', semilla: 15 },
  onix: { nombre: 'Ónix', oficio: 'documentos', colores: '#15131c,#8d86a8,#e6e2f5', semilla: 14 },
  obsidiana: { nombre: 'Obsidiana', oficio: 'pruebas y calidad', colores: '#0b0b10,#6d5bd0,#bfb4ff', semilla: 18 },
};
// Quien diseña la obra (la visita de la portada): no coloca piezas, las reparte y da el visto bueno. Colores de Azabache en Mogub.
export const DIRECTOR = { id: 'azabache', nombre: 'Azabache', oficio: 'diseño', colores: '#050507,#3d3858,#c9c2ee', semilla: 31 };

export const PERSONA = {
  nombre: 'Pepe Alvar', rol: 'Data & AI Engineer', lugar: 'Madrid · en remoto',
  linkedin: 'https://www.linkedin.com/in/pepe-alvar/', github: 'https://github.com/virtuanista', mogub: 'https://mogub.app',
  correo: 'molla.alvar@hotmail.com',
};

export const PORTADA = {
  desc: 'Pepe Alvar, Data & AI Engineer en Madrid, en remoto. Diez años en una gran empresa, seis en BI; hoy construyo MOGUB, un estudio de IA local, con agentes y MCP.',
  aviso: 'Escucho ofertas en remoto · datos e IA aplicada',
  titular: ['Pepe Alvar,', 'datos e IA', 'con agentes.'],
  lema: 'Construyo MOGUB, un estudio de IA local, y lo construyo trabajando con agentes.',
  sub: 'Diez años en una gran empresa, seis de ellos en BI (SQL, ETL y cuadros de mando); hoy, modelos locales, MCP y herramientas para dirigir agentes con método.',
  cifras: [
    ['10', 'años en empresa', 'seis en BI: SQL, PySpark y KPIs para dirección'],
    ['75', 'proyectos', 'públicos y privados, en el escaparate'],
    ['7', 'herramientas MCP', 'en @mogub/mcp, publicado en npm'],
    ['1,5 M€', 'de ahorro al año', 'en un programa corporativo que medí con mis KPIs'],
  ],
  pie: 'Abajo: quién soy, qué he hecho y cómo trabajo',
};

export const SOBRE_MI = {
  titulo: 'De los datos de una gran empresa a un estudio de IA propio.',
  parrafos: [
    'Soy Pepe Alvar, de Madrid. Pasé diez años en una gran empresa de más de 30.000 empleados: empecé con portales web, seguí con sistemas y bases de datos y terminé en BI, con modelos de datos, SQL sobre grandes volúmenes, pipelines ETL con PySpark y cuadros de mando para dirección.',
    'Desde 2025 aplico esa base a los modelos de lenguaje. Texto a SQL con modelos locales, servidores MCP, agentes que investigan con fuentes y, sobre todo, MOGUB: un estudio de IA para Windows que he llevado yo solo de la idea a la venta (diseño, código, publicación y cobro).',
    'Ahora busco un puesto 100 % remoto en datos o en IA orientada a datos, donde sumar las dos cosas: el rigor del BI corporativo y la soltura con agentes.',
    'Trabajo con agentes de código todos los días, y por eso me obsesiona que todo se pueda comprobar: usuarios de solo lectura, registros, pruebas automáticas, evidencias en cada tarea y nada marcado como hecho sin haberlo visto funcionar.',
  ],
  datos: [['Experiencia', '10 años en empresa (6 en BI); desde 2025, producto propio'], ['Busco', 'Puesto 100 % remoto: datos, analytics engineering o IA aplicada'], ['Dónde', 'Madrid · en remoto'], ['Idiomas', 'Español nativo · inglés B1-B2 (lectura técnica fluida)'], ['Formación', 'Platzi: Data Science e IA, análisis de negocio y matemáticas para datos (2023)']],
  ahora: 'Ahora mismo: Mogub está publicado (noviembre de 2026) con plan gratuito y Pro, y estoy abriendo Mogub Cloud.',
};

// Lo que hago: cada tarjeta con una prueba concreta y sus herramientas.
export const CAPACIDADES = [
  ['Modelar datos y escribir SQL que aguanta', 'Modelos relacionales y multidimensionales, y consultas complejas optimizadas sobre grandes volúmenes.', ['SQL', 'MySQL', 'Modelado dimensional']],
  ['Automatizar ETL', 'Pipelines con SQL y PySpark que sustituyeron informes manuales y mejoraron la fiabilidad del dato.', ['PySpark', 'Python', 'ETL']],
  ['Medir con KPIs para dirección', 'El marco de KPIs territoriales de un programa corporativo que ahorra unos 1,5 M€ al año.', ['MicroStrategy', 'KPIs', 'Cuadros de mando']],
  ['Llevar LLMs a los datos, en local', 'LLMQL traduce preguntas a SQL con un modelo de Ollama y un usuario que solo puede hacer SELECT.', ['Ollama', 'Text-to-SQL', 'RAG']],
  ['Conectar agentes por MCP', 'MCP es el estándar para dar herramientas a los agentes de IA. Servidores MCP en Mogub (npm), vxtop, ECOS y Soniditos, y una API compatible con OpenAI.', ['MCP', 'Node.js', 'API OpenAI']],
  ['Dirigir agentes de código con método', 'Tareas con evidencias, comprobaciones automáticas, registros en vivo y despliegue verificado.', ['Claude Code', 'Skills', 'Hooks']],
  ['Sacar un producto entero yo solo', 'Mogub: app de escritorio, web, extensión, CLI en Rust, pagos, instalador y documentación.', ['Rust', 'Tauri', 'Python', 'JavaScript']],
];

// Trayectoria. A propósito sin el nombre de la empresa (decisión del 05-12-2026).
export const TRAYECTORIA = [
  { anio: '2025', donde: 'Por mi cuenta · Madrid', puesto: 'Creador de MOGUB (producto propio)', fechas: '2025 – hoy',
    bloques: [['2026', 'MOGUB y los Mogubs', ['Lanzo Mogub en noviembre de 2026: modelos en el equipo del usuario, escritorio, extensión para Chrome y Edge, CLI en Rust y conector MCP en npm.', 'Skills para Claude Code (Jaspe, Walktra y Hyperlapse) y Mogub Cloud, publicada en cloud.mogub.app.'], ['Rust', 'Tauri', 'Python', 'MCP', 'Ollama']],
      ['IA', 'Datos con modelos de lenguaje', ['LLMQL (texto a SQL de solo lectura y auditado), ECOS (memoria local de conversaciones con IA) y vxtop (observatorio 3D abierto a agentes).'], ['Python', 'SQLite FTS5', 'three.js']]] },
  { anio: '2019', donde: 'Gran empresa (+30.000 empleados) · Madrid', puesto: 'Analista de Datos (BI y Estrategia)', fechas: 'feb 2019 – jul 2025',
    bloques: [['BI', 'Datos para dirección', ['Marco analítico y KPIs territoriales de un programa corporativo (unos 1,5 M€ de ahorro al año).', 'Cuadros de mando multidimensionales de KPIs financieros y operativos para todos los territorios.', 'Pipelines ETL con SQL y PySpark; trabajo diario con Finanzas, Operaciones y TI.'], ['SQL', 'PySpark', 'MicroStrategy']]] },
  { anio: '2015', donde: 'Gran empresa (+30.000 empleados) · Madrid', puesto: 'Especialista en TI y contenidos web', fechas: 'may 2015 – feb 2019',
    bloques: [['TI', 'Especialista en TI (2017 – 2019)', ['Entornos de bases de datos y fiabilidad de sistemas corporativos; accesos, permisos y soporte de aplicaciones.'], ['Bases de datos', 'Sistemas']],
      ['Web', 'Técnico de contenidos web (2015 – 2017)', ['Portales corporativos en CMS y coordinación con proveedores.'], ['CMS']]] },
];

// Seis casos de estudio (orden del explorador).
export const CASOS = [
  { id: 'mogub', ficha: 'mogub', nombre: 'MOGUB', tipo: 'Producto propio', frase: 'Un estudio de IA que vive en tu equipo.',
    resumen: 'Aplicación para Windows que ejecuta modelos en el equipo del usuario: webs y programas, imagen, vídeo y 3D, voz, búsqueda con fuentes y preguntas a tus documentos.',
    datos: [['Estado', 'Publicado en noviembre de 2026, gratis y Pro'], ['Papel', 'Todo: diseño, código, web y distribución'], ['Piezas', 'Escritorio, extensión, CLI, MCP, skills y nube']],
    enlaces: [['mogub.app', 'https://mogub.app'], ['Código', 'https://github.com/mogubstudio/mogub']],
    secciones: [
      ['La idea', ['Mogub reúne en una sola app chatear con modelos, crear webs, imágenes, vídeo, 3D y voz, buscar con fuentes y preguntar a tus documentos.', 'Cada capacidad tiene su Mogub: un orbe con nombre, color y oficio (Tecla para código y web, Rubí para imagen, Topacio para vídeo, Zafiro para buscar…).']],
      ['Cómo está hecho', ['El motor es un servidor local en Python; el escritorio, una ventana propia en Rust y Tauri con dock, programas y navegador; la extensión «Ópalo» lleva los Mogubs a cualquier web en Chrome y Edge.', 'Para otras apps hay una API compatible con OpenAI que solo escucha en 127.0.0.1 y un conector MCP, @mogub/mcp, publicado en npm sin dependencias.']],
      ['Decisiones', ['Un orbe es siempre el orbe de verdad (WebGL, con reserva en CSS), nunca un círculo con degradado: hay una prueba automática que lo vigila.', 'Nada de prometer lo que no se cumple: si una función usa la nube, se dice.']],
      ['Límites', ['Hoy es solo para Windows.']],
    ] },
  { id: 'mogubs-claude-code', ficha: 'mogubskill', nombre: 'Mogubs para Claude Code', tipo: 'Agentes · skills', frase: 'Orbes que trabajan dentro de tu proyecto.',
    resumen: 'Skills para Claude Code que ponen un orbe flotante dentro de la interfaz de cualquier proyecto: Jaspe programa, Walktra traduce en local y Hyperlapse graba el avance.',
    datos: [['Mogubs', 'Jaspe, Walktra, Hyperlapse'], ['Precio', 'Jaspe, gratis entero'], ['Requisito', 'Claude Code con sesión iniciada']],
    enlaces: [['Desarrolladores', 'https://mogub.app/desarrolladores']],
    secciones: [
      ['La idea', ['Trabajar con un agente de código suele obligar a ir y venir entre la terminal y la web. Jaspe se queda dentro de tu web: ve tu pantalla, la dirección y los errores de consola, y le pides los cambios ahí mismo.']],
      ['Qué hace cada uno', ['Jaspe: acciones del día a día (Continúa, Siguiente pendiente, ¿Qué falla?, Revisa lo último, Pule la interfaz, Cerrar por hoy, Autopiloto).', 'Walktra: busca los archivos de idiomas y traduce con un modelo local de Ollama elegido según el equipo, sin APIs de terceros.', 'Hyperlapse: una captura por cada cambio terminado (con un hook Stop) y vídeos acelerados en 16:9, 1:1 y 9:16 con ffmpeg.']],
      ['Cómo se instalan', ['Desde la app de Mogub: eliges el proyecto, marcas los Mogubs y quedan instalados.']],
      ['Límites', ['Necesitan Claude Code y una cuenta de pago de Claude o una clave de API; las skills y Mogub sí son gratis.']],
    ] },
  { id: 'mogub-cli', ficha: 'mogubcli', nombre: 'Mogub CLI', tipo: 'Agentes · terminal', frase: 'Un asistente en un solo binario.',
    resumen: 'La terminal de Mogub en Rust: un mogub.exe sin instalación que conecta con Claude, Ollama y cualquier servidor compatible con OpenAI y trabaja en tu carpeta.',
    datos: [['Lenguaje', 'Rust'], ['Proveedores', 'Claude, Ollama, llama.cpp, LM Studio'], ['Permisos', 's · n · t (todo esta sesión)']],
    enlaces: [],
    secciones: [
      ['La idea', ['Un agente en la terminal que no pide instalar nada y que cambia entre un modelo local y Claude con una orden (/model).']],
      ['Cómo trabaja', ['Con Claude puede leer, listar, escribir y ejecutar órdenes en tu carpeta. Escribir y ejecutar piden permiso cada vez, o para toda la sesión.', 'Dentro del escritorio de Mogub se abre en su programa Terminal (ConPTY y xterm.js), sin ventana de consola aparte.']],
      ['Pruebas', ['Un servidor falso imita la API de Claude (texto en streaming y una herramienta) para probar el agente sin gastar ni depender de la red.']],
      ['Límites', ['Con Ollama y llama.cpp, de momento solo conversa: las herramientas van con Claude.']],
    ] },
  { id: 'ecos', ficha: 'ecos', nombre: 'ECOS', tipo: 'Datos · observabilidad', frase: 'La memoria de todas tus conversaciones con IA.',
    resumen: 'Reúne las conversaciones de Claude Code, Copilot, Cursor, LM Studio y los exports de ChatGPT y Claude.ai para buscar, medir costes y preguntar a tu propia memoria con un modelo local.',
    datos: [['Búsqueda', 'SQLite FTS5 + BM25'], ['Requisitos', 'Python 3.10 o superior, sin más librerías'], ['Privacidad', 'Todo se queda en el equipo']],
    enlaces: [],
    secciones: [
      ['La idea', ['Después de cientos de sesiones con agentes, lo que se aprendió está repartido en archivos que nadie vuelve a abrir. ECOS lo junta y lo hace consultable.']],
      ['Qué mide', ['Conversaciones, tokens, coste estimado por modelo y por día, rachas, herramientas con su tasa de error y los archivos que más tocan los agentes.', 'Los prompts que repites aparecen aparte: son candidatos a convertirse en skills.']],
      ['Cómo está hecho', ['Búsqueda de texto completo con SQLite FTS5, grafo de conversaciones parecidas por TF-IDF y preguntas en lenguaje natural respondidas por Ollama con citas que llevan al mensaje original.', 'Se abre como ventana de aplicación sin consola, y ofrece su memoria a los agentes por MCP.']],
      ['Límites', ['Si Ollama no está abierto, todo funciona menos «Pregunta».']],
    ] },
  { id: 'llmql', ficha: 'llmql', nombre: 'LLMQL', tipo: 'Datos · LLM', frase: 'Pregunta a tu base de datos, sin dejar que el modelo toque nada.',
    resumen: 'Preguntas en español o inglés que un modelo local convierte en SQL; la seguridad no depende del modelo sino de la base de datos: un usuario que solo puede hacer SELECT.',
    datos: [['Modelo', 'Ollama (qwen2:7b por defecto)'], ['Base de datos', 'MySQL o MariaDB'], ['Código', 'Abierto']],
    enlaces: [['Código', 'https://github.com/virtuanista/llmql']],
    secciones: [
      ['La idea', ['Que alguien sin SQL pueda preguntar a una base de datos, sin abrir una puerta a borrarla.']],
      ['Por qué no basta con mirar el SELECT', ['Hay consultas que empiezan por SELECT y aun así hacen daño (SELECT … INTO OUTFILE, funciones con efectos). Por eso la última palabra la tienen los permisos de MySQL: el código filtra como primera capa, pero no es la garantía.']],
      ['Auditoría', ['Cada pregunta y el SQL aceptado quedan en un registro para revisarlos después; las credenciales nunca se registran.']],
      ['Límites', ['La calidad del SQL depende del modelo; cambiar de modelo no cambia el riesgo.']],
    ] },
  { id: 'vxtop', ficha: 'vxtop', nombre: 'vxtop', tipo: 'Herramienta · 3D', frase: 'Ver qué hace un agente en tu equipo, en 3D.',
    resumen: 'Un observatorio 3D de solo lectura: cada carpeta es un cubo de 27 celdas, cada programa otro cubo, y lo que se usa ahora mismo se enciende, también lo que lee o edita Claude Code.',
    datos: [['Stack', 'Node.js y three.js, sin dependencias'], ['Vistas', 'Espacio, Sistema, Tareas, Árbol y visor'], ['Código', 'Abierto']],
    enlaces: [['Código', 'https://github.com/vxtop/vxtop'], ['Web', 'https://vxtop.github.io']],
    secciones: [
      ['La idea', ['Un explorador de archivos enseña dónde están las cosas; vxtop enseña qué está pasando: qué carpetas se escriben, qué programa las toca y qué hace un agente de IA.']],
      ['Cómo se lee', ['Cada punto que viaja es un archivo tocado de verdad: ámbar si es Claude, turquesa si eres tú y gris azulado si es otro programa. Una carpeta se apaga a los 8 s sin actividad.']],
      ['Para agentes', ['Un servidor MCP deja que una IA abra y observe carpetas. Solo observa: nunca crea, cambia ni borra nada.']],
      ['Límites', ['Windows es la plataforma más completa; Linux funciona y macOS no está probado.']],
    ] },
];

// Laboratorio: notas cortas con lo aprendido, cada una apoyada en un proyecto.
export const LAB = [
  { id: 'seguridad-no-la-pone-el-modelo', nombre: 'La seguridad no la pone el modelo', tipo: 'LLM · datos', frase: 'Lo que aprendí haciendo LLMQL.',
    cuerpo: [
      ['El error tentador', ['Pedirle al modelo que «solo genere SELECT» y comprobarlo con una expresión regular. Funciona en la demo y falla en el peor momento.']],
      ['Lo que hago', ['Mover la garantía a donde no se puede saltar: un usuario de base de datos con permisos de solo lectura y limitado a las tablas expuestas. El filtro del código queda como primera capa, no como muro.', 'Registrar cada pregunta y cada consulta aceptada, sin credenciales, para poder auditar.']],
      ['La regla general', ['Con agentes pasa igual: los permisos de verdad (solo lectura en vxtop, «pedir permiso» en Mogub CLI, 127.0.0.1 en la API de Mogub) valen más que una instrucción en el prompt.']],
    ] },
  { id: 'siete-herramientas-mcp', nombre: 'Siete herramientas por MCP', tipo: 'Agentes · MCP', frase: 'Cómo abrí Mogub a otros agentes sin abrir el equipo.',
    cuerpo: [
      ['Qué ofrece', ['@mogub/mcp expone listar_modelos, chatear, generar_imagen, buscar_web, transcribir, listar_mogubs y pedir_mogub. Está en npm, sin dependencias, y también existe en Python.']],
      ['Lo que no hace', ['pedir_mogub encarga un texto a un Mogub, que lo piensa tu Claude o tu modelo local, pero no lee archivos ni publica nada. Todo pasa por el servidor local en 127.0.0.1 y con clave.']],
      ['Por qué así', ['Un conector pequeño y sin dependencias se instala con un npx y no arrastra riesgos de terceros. El panel de Mogub enseña el bloque de configuración ya relleno.']],
    ] },
  { id: 'medir-a-los-agentes', nombre: 'Medir lo que hacen los agentes', tipo: 'Observabilidad', frase: 'ECOS y vxtop: costes, errores y archivos tocados.',
    cuerpo: [
      ['El problema', ['Cuando un agente trabaja horas, lo difícil no es que haga cosas, sino saber qué hizo, cuánto costó y dónde se equivocó.']],
      ['Después: ECOS', ['Tokens y coste por modelo y día, tasa de error de cada herramienta, archivos más editados y prompts repetidos. Todo en local, con búsqueda de texto completo.']],
      ['En vivo: vxtop', ['Qué lee, busca y escribe una sesión de Claude Code, archivo a archivo, en 3D y sin tocar nada.']],
      ['Lo que cambió en mi forma de trabajar', ['Las tareas se cierran con evidencias (capturas, pruebas, registros), y solo se marca como hecho lo comprobado.']],
    ] },
  { id: 'traducir-sin-terceros', nombre: 'Traducir sin APIs de terceros', tipo: 'LLM local', frase: 'Walktra: un modelo en tu equipo en lugar de un servicio de traducción.',
    cuerpo: [
      ['El problema', ['Poner un proyecto en varios idiomas suele acabar en una API de pago o en mandar todos los textos a un tercero.']],
      ['Lo que hace Walktra', ['Busca los archivos de idiomas habituales del proyecto, traduce del idioma principal a los demás con un modelo de Ollama elegido según el equipo y enseña una vista previa de la página traducida.']],
      ['El detalle que importa', ['Después de traducir revisa los marcadores de cada texto, las partes que el programa rellena al mostrarlo: si se rompen, falla la página, no solo la frase.']],
      ['Límites', ['La calidad depende del modelo: gratis con el ligero y, en Pro, con el más grande.']],
    ] },
];

// Cómo trabajo: el método (MOGUB/docs/metodologia.md y las normas de trabajo con agentes).
export const METODO = [
  ['01', 'Cada cosa en un solo sitio', 'Una idea entra como ficha; un proyecto lleva sus requisitos en la raíz y se leen al entrar y se actualizan al salir.'],
  ['02', 'Pocos frentes a la vez', 'Estoy probando un límite de tres trabajos en marcha: antes de empezar algo nuevo, se mira qué sale.'],
  ['03', 'Hecho es comprobado', 'Solo se marca lo que se ha visto funcionar: URL exacta, captura y sello de versión.'],
  ['04', 'Como lo abriría quien lo usa', 'Accesos sin consolas que parpadeen, instalador, arranque con Windows: se prueba todo eso antes de entregar.'],
];

export const STACK = [
  ['Datos', ['SQL', 'MySQL', 'PySpark', 'Pandas', 'SQLite FTS5', 'MicroStrategy', 'Power BI', 'Modelado dimensional']],
  ['IA', ['Ollama', 'llama.cpp', 'MCP', 'Claude Code', 'Embeddings', 'Whisper']],
  ['Desarrollo', ['Python', 'Rust', 'Tauri', 'JavaScript', 'TypeScript', 'Node.js', 'React', 'Laravel', 'Docker', 'Git']],
  ['Gráficos', ['WebGL', 'three.js', 'TensorFlow.js', 'MediaPipe']],
];

export const AHORA = {
  fecha: 'diciembre de 2026',
  puntos: [
    ['Mogub', 'Publicado en noviembre con plan gratuito y Pro. Ahora, Mogub Cloud: la nube de archivos, en cloud.mogub.app.'],
    ['Método', 'Probando una forma de gestionar ideas y proyectos con estados y un máximo de tres frentes a la vez.'],
    ['LinkedIn', 'Publicando un post por proyecto, del más antiguo al más nuevo.'],
    ['Trabajo', 'Escucho ofertas en remoto de datos, analytics engineering o IA aplicada.'],
  ],
};
