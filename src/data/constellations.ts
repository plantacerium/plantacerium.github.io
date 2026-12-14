export type ConstellationId =
  | 'cinema-shaders'
  | 'ast-vcs'
  | 'juegos-bio'
  | 'ia-protocolos'
  | 'web-terminal'
  | 'narrativa-mundos';

export interface ConstellationDef {
  id: ConstellationId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  ringIndex: number;
  icon: string;
}

export interface EditorialOverride {
  constellation: ConstellationId;
  title?: string;
  domain?: string;
  description?: string;
  featured?: boolean;
  internalPath?: string;
  youtubeId?: string;
  storeUrl?: string;
  robotKey?: string;
  language?: string;
}

export interface ExtraShowcaseProject {
  slug: string;
  name: string;
  title: string;
  constellation: ConstellationId;
  domain: string;
  description: string;
  url: string;
  homepage?: string;
  language: string;
  stars: number;
  featured: boolean;
  internalPath?: string;
  youtubeId?: string;
  storeUrl?: string;
  robotKey?: string;
  topics?: string[];
  updatedAt?: string;
}

export const CONSTELLATIONS: ConstellationDef[] = [
  {
    id: 'cinema-shaders',
    name: 'Cinematografía Computacional & Shaders',
    shortName: 'Cine & Shaders',
    description: 'Motores de luz, fotografía computacional, WebGPU/WGPU, audio-visualizadores y experiencias inmersivas.',
    color: '#2EE59D',
    ringIndex: 1,
    icon: '◈',
  },
  {
    id: 'ast-vcs',
    name: 'AST, VCS Espacial & Cartografía de Código',
    shortName: 'AST & VCS',
    description: 'Control de versiones radial, minería histórica con AST, grafos de conocimiento y observabilidad.',
    color: '#D8B36A',
    ringIndex: 2,
    icon: '⬡',
  },
  {
    id: 'juegos-bio',
    name: 'Juegos, Terreno 3D & Bio-Simulación',
    shortName: 'Juegos & Bio',
    description: 'Estrategia táctica, física de luz, simulación de Physarum, terreno PNOA y biósferas sónicas.',
    color: '#48D6B4',
    ringIndex: 3,
    icon: '✦',
  },
  {
    id: 'ia-protocolos',
    name: 'IA, Combinatoria & Protocolos Cognitivos',
    shortName: 'IA & Protocolos',
    description: 'Enjambres socráticos, matrices de 64 fases, protocolos de preguntas y memoria modular.',
    color: '#F5B056',
    ringIndex: 4,
    icon: '◎',
  },
  {
    id: 'web-terminal',
    name: 'Web, Terminal, Editorial & Comunidad',
    shortName: 'Web & TUI',
    description: 'Interfaces TUI en Rust, lectores Markdown, temas Zola, santuarios Zen y software con propósito social.',
    color: '#7CE7C2',
    ringIndex: 5,
    icon: '⌘',
  },
  {
    id: 'narrativa-mundos',
    name: 'Narrativa Especulativa & Mundos',
    shortName: 'Narrativa',
    description: 'Ficción especulativa, geometría del alma, universos paralelos y escritura radial.',
    color: '#E6C98F',
    ringIndex: 6,
    icon: '✧',
  },
];

export const EDITORIAL_OVERRIDES: Record<string, EditorialOverride> = {
  'Oculavera-Studio-Alchemy': {
    constellation: 'cinema-shaders',
    title: 'OculaVera Studio Alchemy',
    domain: 'WebGPU + ComfyUI + Rust/Tauri',
    description: 'Laboratorio de revelado y alquimia visual local con WebGPU, Rust y Tauri.',
    featured: true,
    internalPath: '/oculavera',
    youtubeId: '5Jkz5rQ3sXk',
    robotKey: 'oculavera',
  },
  'PowerMatrixRain': {
    constellation: 'cinema-shaders',
    title: 'Power Matrix Rain',
    domain: 'Rust + WGPU Shaders',
    description: 'Motor programable de visualización matricial construido en Rust y WGPU.',
    featured: false,
  },
  'RippleOscilloscope': {
    constellation: 'cinema-shaders',
    title: 'Ripple Oscilloscope',
    domain: 'Audio Visualizer / WebGPU',
    description: 'Osciloscopio de ondas armónicas en tiempo real combinando Rust, WebGPU y Web.',
    featured: true,
  },
  'The-Stelar-Nexus-Records': {
    constellation: 'cinema-shaders',
    title: 'The Stelar Nexus Records',
    domain: 'Museo 3D Interactivo',
    description: 'Galería espacial 3D que transforma datos de GitHub en hélices de ADN interactivas.',
  },
  'Organic-Craft-Markers': {
    constellation: 'cinema-shaders',
    title: 'Organic Craft Markers',
    domain: 'Experiencias Web Inmersivas',
    description: 'Herramienta de visualización de datos y marcadores interactivos de alta fidelidad.',
  },
  'Mandala-Weaver-VCS': {
    constellation: 'ast-vcs',
    title: 'Mandala Weaver VCS',
    domain: 'VCS Espacial & Radial',
    description: 'Sistema cooperativo de versiones en Rust donde el código emana desde un centro inmutable hacia anillos concéntricos de evolución.',
    featured: true,
    robotKey: 'mandala-weaver-vcs',
  },
  'Git-AST-Search': {
    constellation: 'ast-vcs',
    title: 'Git AST Search',
    domain: 'Minería Histórica AST (Rust TUI)',
    description: 'Buscador TUI de alto rendimiento basado en Abstract Syntax Trees para localizar estructuras exactas en toda la historia de Git.',
    featured: true,
  },
  'SIliceCodeBaseMapper': {
    constellation: 'ast-vcs',
    title: 'Silice CodeBase Mapper',
    domain: 'Codebase → Knowledge Graph',
    description: 'Transforma bases de código en grafos de conocimiento estructurados optimizados para ingestión de LLMs.',
  },
  'CodeLumer': {
    constellation: 'ast-vcs',
    title: 'Code Lumer & Lens Assembler',
    domain: 'Telemetría Visual de Código',
    description: 'Ilumina fragmentos de código con capturas de alta resolución y cámara dual.',
  },
  'CogniTrace': {
    constellation: 'ast-vcs',
    title: 'CogniTrace',
    domain: 'Observabilidad & Debug IA',
    description: 'Transforma trazas de ejecución en inteligencia de sistema accionable para depuración asistida.',
  },
  'Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine': {
    constellation: 'ast-vcs',
    title: 'Silice Spec Engine',
    domain: 'Spec as Source / AST + Git',
    description: 'Framework de orquestación atómica en Rust para eliminar la entropía de contexto mediante auto-indexación AST.',
    featured: true,
  },
  'GoLuminamics': {
    constellation: 'juegos-bio',
    title: 'GoLuminamics',
    domain: 'Estrategia & Física de Luz',
    description: 'Juego estratégico de tablero inspirado en el Go donde haces de luz, láseres y reflexión trazan el camino a la victoria.',
    featured: true,
    robotKey: 'goluminamics',
  },
  'GeoLuminamics': {
    constellation: 'juegos-bio',
    title: 'GeoLuminamics',
    domain: 'Motor Geométrico de Luz',
    description: 'Espacio de flujo creativo donde la geometría dinámica se disuelve en haces luminosos.',
  },
  'Gocurvicnamics': {
    constellation: 'juegos-bio',
    title: 'Gocurvicnamics',
    domain: 'Estrategia Cinética Curva',
    description: 'Juego estratégico de trayectorias curvas y colisiones cinéticas en tiempo infinito.',
  },
  'LuxLogicArena': {
    constellation: 'juegos-bio',
    title: 'LuxLogic Arena',
    domain: 'Arena Lógica IA vs IA',
    description: 'Entorno experimental de duelos tácticos y lógica lumínica entre agentes.',
  },
  'ResonantPlanet': {
    constellation: 'juegos-bio',
    title: 'Resonant Planet',
    domain: 'Biósfera Sónica Interactiva',
    description: 'Transforma audio y texto en capas geológicas vivas de un planeta de consciencia.',
  },
  'Hexa-Matrix-Core-64-Fases-AI': {
    constellation: 'ia-protocolos',
    title: 'Hexa-Matrix Core 64 Fases AI',
    domain: 'Combinatoria 64 Estados + IA',
    description: 'Motor combinatorio de 64 fases y perfiles hologenéticos conectado a análisis de redes y topología.',
    featured: true,
    robotKey: 'hexa-matrix-core',
  },
  'SiliceProtocol': {
    constellation: 'ia-protocolos',
    title: 'Silice Protocol',
    domain: 'Estándar de Agentes IA',
    description: 'Protocolo de bajo nivel diseñado para desarrollo agéntico de alta eficiencia y baja entropía.',
    featured: true,
  },
  'SilicioSocratico': {
    constellation: 'ia-protocolos',
    title: 'Silicio Socrático',
    domain: 'Agente Dialéctico',
    description: 'Configuración de inteligencia socrática orientada a refinar conocimiento de dominio mediante interrogación.',
  },
  'Agents-Question-First-Protocol': {
    constellation: 'ia-protocolos',
    title: 'Agents Question-First Protocol',
    domain: 'QOP / Epistemología Agéntica',
    description: 'Establece las preguntas como ciudadanos de primera clase en sistemas autónomos de exploración y decisión.',
    featured: true,
  },
  'MRHLG-Swarm-Engine': {
    constellation: 'ia-protocolos',
    title: 'MRHLG Swarm Engine',
    domain: 'Mosaico 3×3 Tesis-Síntesis-Antítesis',
    description: 'Tablero de personajes IA en mosaico dialéctico diseñado para neutralizar sesgos de confirmación.',
  },
  'CooperativeGenAgent': {
    constellation: 'ia-protocolos',
    title: 'Cooperative GenAgent',
    domain: 'Cooperación Multi-Agente',
    description: 'Arquitectura cooperativa en Python para generación y verificación coordinada entre agentes.',
  },
  'Agent-Skill-Architecture-and-Code-Parity': {
    constellation: 'ia-protocolos',
    title: 'Agent Skill Architecture & Parity',
    domain: 'Paridad Código ↔ Skills',
    description: 'Especificaciones y patrones para mantener paridad verificable entre habilidades agénticas y código fuente.',
  },
  'Iterable-Interaction-Manual-Human-AI-AI-Human': {
    constellation: 'ia-protocolos',
    title: 'Manual Interacción Humano ↔ IA',
    domain: 'Simbiosis Bidireccional',
    description: 'Manual iterable de protocolos de co-evolución entre cognición humana y enjambres sintéticos.',
  },
  'GaiaHumanSynapse': {
    constellation: 'ia-protocolos',
    title: 'Gaia Human Synapse',
    domain: 'Protocolo de Co-Evolución',
    description: 'Nosotros somos la sinapsis que permite al planeta soñar en binario.',
  },
  'Metamorphic-Resonance-Human-Language-Gamers': {
    constellation: 'ia-protocolos',
    title: 'Metamorphic Resonance (MRHLG)',
    domain: 'Arquitectura de Consciencia',
    description: 'Marco de resonancia metamórfica entre lenguaje humano, meditación y mecánicas lúdicas.',
    featured: true,
  },
  'Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules': {
    constellation: 'ia-protocolos',
    title: 'MRHLG Memory Modules',
    domain: 'Módulos JSON de Memoria',
    description: 'Esquemas y módulos abiertos de memoria estructurada para ecosistemas lúdicos y cognitivos.',
  },
  'MayanCalendar': {
    constellation: 'ia-protocolos',
    title: 'Mayan Calendar',
    domain: 'Ciclos Fractales & Estela',
    description: 'Analizador fractal de ciclos calendáricos y matrices temporales mesoamericanas en Python.',
  },
  'QuantumChronometerEmojinator': {
    constellation: 'ia-protocolos',
    title: 'Quantum Chronometer Emojinator',
    domain: 'Instrumento Cuántico UI',
    description: 'Experimento de gestión de estados cuánticos simbólicos e interfaces no convencionales.',
  },
  'Resonaxers': {
    constellation: 'ia-protocolos',
    title: 'Resonaxers',
    domain: 'Motores de Resonancia',
    description: 'Herramienta experimental en Python para análisis y síntesis de patrones de resonancia.',
  },
  'Anima-Essentia': {
    constellation: 'web-terminal',
    title: 'Anima Essentia',
    domain: 'Protectoras / Consciencia Animal',
    description: 'Generador de fichas cognitivas y YAML con animaciones GSAP para ayudar a animales de refugio a encontrar hogar.',
    featured: true,
    robotKey: 'anima-essentia',
  },
  'TribalMarkdownViewer': {
    constellation: 'web-terminal',
    title: 'Tribal Markdown Viewer',
    domain: 'Lector Editorial Desktop',
    description: 'Aplicación de escritorio de alta fidelidad diseñada para lectura inmersiva de documentación y libros Markdown.',
  },
  'PowererPointererSilice': {
    constellation: 'web-terminal',
    title: 'Powerer Pointerer Silice',
    domain: 'Presentaciones Narradas por IA',
    description: 'Convierte repositorios completos en presentaciones narradas con guion arquitectónico automático.',
  },
  'zola-theme-cyber-walk': {
    constellation: 'web-terminal',
    title: 'Zola Theme Cyber Walk',
    domain: 'Tema Estático Terminal',
    description: 'Tema rápido en SCSS para Zola pensado para quienes piensan y escriben desde la terminal.',
  },
  'greenmerald-tui-markdown-renderer': {
    constellation: 'web-terminal',
    title: 'Greenmerald TUI',
    domain: 'Explorador & Render Markdown (Rust)',
    description: 'Elegancia en la terminal: explorador de archivos y renderizador Markdown ultrarrápido en Rust.',
    featured: true,
  },
  'GreenmeraldNotes': {
    constellation: 'web-terminal',
    title: 'Greenmerald Notes',
    domain: 'Base de Conocimiento TUI',
    description: 'Lector interactivo de notas en Rust diseñado para flujos de pensamiento sin distracciones.',
  },
  'ChronosAeternum': {
    constellation: 'web-terminal',
    title: 'Chronos Aeternum',
    domain: 'Instrumento Horológico Sagrado',
    description: 'Interfaz meditativa en Rust para anclar la atención y observar el pulso del tiempo.',
  },
  'ChronosAeternumZen': {
    constellation: 'web-terminal',
    title: 'Chronos Aeternum Zen',
    domain: 'Santuario Digital del Tiempo',
    description: 'El tiempo como espiral descendente de profundidad, presencia y calma técnica.',
    featured: true,
  },
  'ChronosAeternumTUI': {
    constellation: 'web-terminal',
    title: 'Chronos Aeternum TUI',
    domain: 'Respiración del Tiempo en Terminal',
    description: 'Transforma el paso efímero del tiempo en un inventario sereno en Rust TUI.',
  },
  'ChronosAeternumSpiral': {
    constellation: 'web-terminal',
    title: 'Chronos Aeternum Spiral',
    domain: 'Reloj Espiral Web',
    description: 'Visualización horológica en espiral continua para ciclos de enfoque profundo.',
  },
  'SoundBoardStorytelling': {
    constellation: 'web-terminal',
    title: 'Storyteller Sound Board',
    domain: 'Ambiente Espacial & Narrativa',
    description: 'Mesa sonora para acompañar sesiones de narrativa especulativa con atmósferas envolventes.',
  },
  'SudoKillMeetings': {
    constellation: 'web-terminal',
    title: 'SudoKillMeetings',
    domain: 'Soberanía del Tiempo',
    description: 'Manifiesto pragmático y utilidad contra la fragmentación innecesaria del enfoque ingenieril.',
  },
  'plantacerium.github.io': {
    constellation: 'web-terminal',
    title: 'Plantacerium Hub (XenoJungle v2)',
    domain: 'Puente Espacial Agent-First',
    description: 'Este observatorio orbital en Astro 6 + WebGL multiescala, Panda Mágico, Robot Cozy y protocolo llms.txt.',
    internalPath: '/',
  },
  'plantacerium': {
    constellation: 'web-terminal',
    title: 'Plantacerium Root Profile',
    domain: 'Manifiesto del Arquitecto',
    description: 'Nodo raíz de identidad pública y telemetría de @plantacerium en GitHub.',
  },
  'La-Colision-de-los-Tres-Angulos': {
    constellation: 'narrativa-mundos',
    title: 'La Colisión de los Tres Ángulos',
    domain: 'Novela Especulativa & Meditación',
    description: 'Epopeya literaria sobre autodescubrimiento, geometría del alma y el tercer ángulo más allá de lo binario.',
    featured: true,
  },
  'The-Mandala-Weaver': {
    constellation: 'narrativa-mundos',
    title: 'The Mandala Weaver',
    domain: 'Escritura Radial & Mundos',
    description: 'Cambio arquitectónico en la escritura humana: emanación concéntrica de ideas e historias.',
    featured: true,
  },
  'Escritura-Atrayente': {
    constellation: 'narrativa-mundos',
    title: 'Escritura Atrayente',
    domain: 'Motor Editorial Interactivo',
    description: 'Exploración en TypeScript sobre cadencia, atención y estructura magnética en textos técnicos y literarios.',
  },
};

export const EXTRA_SHOWCASE_PROJECTS: ExtraShowcaseProject[] = [
  {
    slug: 'OculaVera',
    name: 'OculaVera',
    title: 'OculaVera (Android App)',
    constellation: 'cinema-shaders',
    domain: 'Camera2 NDK · C++20 · OMAX / IRIS 13-EV',
    description: 'Cinematografía computacional determinista en Android (2.69 MB) con fusión multi-frame OMAX, Drizzle y controles manuales de cine.',
    url: '/oculavera',
    homepage: 'https://play.google.com/store/apps/details?id=com.oculavera.engine',
    language: 'C++20 / Kotlin',
    stars: 12,
    featured: true,
    internalPath: '/oculavera',
    youtubeId: '5Jkz5rQ3sXk',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.oculavera.engine',
    robotKey: 'oculavera',
    topics: ['camera2-ndk', 'computational-photography', 'cpp20', 'android'],
    updatedAt: '2026-10-01T00:00:00Z',
  },
  {
    slug: 'Octochron',
    name: 'Octochron',
    title: 'Octochron: The Radiant Weaver',
    constellation: 'juegos-bio',
    domain: 'Arcade Orbital 3D · Rail Shooter',
    description: 'Experiencia orbital 3D donde un avatar biomecánico atraviesa auroras cósmicas y dispersión atmosférica disparando prismas.',
    url: '/octochron',
    language: 'WebGL / 3D',
    stars: 8,
    featured: true,
    internalPath: '/games#octochron',
    robotKey: 'octochron',
    topics: ['3d', 'arcade', 'orbital', 'shaders'],
    updatedAt: '2026-08-16T00:00:00Z',
  },
  {
    slug: 'Sylva-Tectonica',
    name: 'Sylva Tectonica',
    title: 'Sylva Tectonica',
    constellation: 'juegos-bio',
    domain: 'Estrategia 3D Geológica · Godot',
    description: 'Juego de estrategia 3D por turnos donde el tablero responde como placas tectónicas vivas con partidas IA contra IA.',
    url: '/games#sylva-tectonica',
    language: 'GDScript / Godot',
    stars: 7,
    featured: true,
    internalPath: '/games#sylva-tectonica',
    robotKey: 'sylva-tectonica',
    topics: ['godot', 'strategy', 'ai-vs-ai', 'tectonic'],
    updatedAt: '2026-09-10T00:00:00Z',
  },
  {
    slug: 'Swarms-Strategists',
    name: 'Swarms Strategists',
    title: 'Swarms Strategists',
    constellation: 'juegos-bio',
    domain: 'Videojuego de Enjambres · Godot',
    description: 'Videojuego táctico de enjambres hecho en Godot donde escuadrones autónomos negocian territorio, coaliciones y formación en tiempo real.',
    url: '/games#swarms-strategists',
    language: 'GDScript / Godot',
    stars: 7,
    featured: true,
    internalPath: '/games#swarms-strategists',
    robotKey: 'swarms-strategists',
    topics: ['godot', 'swarm-ai', 'strategy', 'multi-agent'],
    updatedAt: '2026-10-12T00:00:00Z',
  },
  {
    slug: 'TerraNode-DSS',
    name: 'TerraNode DSS',
    title: 'TerraNode DSS',
    constellation: 'juegos-bio',
    domain: 'Elevación PNOA + Ollama Local',
    description: 'Sistema de soporte espacial local-first que acopla datos reales de elevación del terreno con análisis soberano sin nube.',
    url: 'https://github.com/plantacerium',
    language: 'Python / GLSL',
    stars: 6,
    featured: true,
    robotKey: 'terranode-dss',
    topics: ['pnoa', 'local-first', 'terrain', 'ollama'],
    updatedAt: '2026-09-02T00:00:00Z',
  },
  {
    slug: 'Codex-Lithos-Bioma',
    name: 'Codex Lithos-Bioma',
    title: 'Codex Lithos-Bioma',
    constellation: 'juegos-bio',
    domain: 'Physarum + Shaders SDF GLSL 330',
    description: 'Simulación bio-inspirada de quimiotaxis de Physarum polycephalum acoplada a campos de distancia con signo y Turso local.',
    url: 'https://github.com/plantacerium',
    language: 'GLSL 330 / Python',
    stars: 6,
    featured: true,
    robotKey: 'codex-lithos-bioma',
    topics: ['physarum', 'sdf', 'glsl', 'bio-simulation'],
    updatedAt: '2026-08-25T00:00:00Z',
  },
  {
    slug: 'Planetfy-Arco-Fundacional',
    name: 'Planetfy: Arco Fundacional',
    title: 'Planetfy: Arco Fundacional',
    constellation: 'narrativa-mundos',
    domain: 'Universos Paralelos & Ficción Viva',
    description: 'Motor narrativo y arco fundacional de mundos especulativos co-diseñados como artefactos vivos y matrices de ideas.',
    url: 'https://github.com/plantacerium',
    language: 'Narrative / MDX',
    stars: 5,
    featured: true,
    robotKey: 'planetfy',
    topics: ['speculative-fiction', 'worldbuilding', 'epub'],
    updatedAt: '2026-09-18T00:00:00Z',
  },
  {
    slug: 'Quantum-Meditation-Board',
    name: 'Quantum Meditation Board',
    title: 'Quantum Meditation Board III',
    constellation: 'ia-protocolos',
    domain: 'Diagrama Matemático Interactivo',
    description: 'Pizarra interactiva de completitud cósmica con navegación por fases y renderizado Mermaid/MathJax.',
    url: '/quantum-meditation-board',
    language: 'Mermaid / Astro',
    stars: 4,
    featured: false,
    internalPath: '/quantum-meditation-board',
    topics: ['mermaid', 'meditation', 'interactive-board'],
    updatedAt: '2026-07-01T00:00:00Z',
  },
];

export function getConstellation(id: ConstellationId): ConstellationDef {
  return CONSTELLATIONS.find((c) => c.id === id) ?? CONSTELLATIONS[0];
}

export function inferConstellation(name: string, description: string | null, language: string | null): ConstellationId {
  const hay = `${name} ${description || ''} ${language || ''}`.toLowerCase();

  if (/(ocula|shader|wgpu|webgpu|oscilloscope|matrix|stelar|nexus|craft)/.test(hay)) {
    return 'cinema-shaders';
  }
  if (/(vcs|ast|mapper|trace|lumer|spec-engine)/.test(hay)) {
    return 'ast-vcs';
  }
  if (/(luminamics|curvic|arena|planet|tectonica|bioma|terranode|octochron|game)/.test(hay)) {
    return 'juegos-bio';
  }
  if (/(silice|silicio|hexa|swarm|agent|qop|resonance|socratic|mayan|quantum|gaia)/.test(hay)) {
    return 'ia-protocolos';
  }
  if (/(colision|angulos|mandala-weaver$|escritura|planetfy|simbinoia)/.test(hay)) {
    return 'narrativa-mundos';
  }
  return 'web-terminal';
}
