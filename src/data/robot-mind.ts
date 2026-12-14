export type RobotCategory =
  | 'arrival'
  | 'repo'
  | 'telemetry'
  | 'nonlinear'
  | 'panda';

export type PandaPose =
  | 'tea-meditate'
  | 'tea-sip'
  | 'tea-toast'
  | 'ritual'
  | 'read-scroll'
  | 'garden-spores'
  | 'zen-levitate'
  | 'stargaze';

export type AsiPose =
  | 'hover'
  | 'drink-bits'
  | 'toast-bits'
  | 'scan'
  | 'pour-bits'
  | 'deep-think'
  | 'zero-g-dance'
  | 'cozy-nap';

export interface RobotThought {
  id: string;
  category: RobotCategory;
  tag: string;
  repoMatchers?: string[];
  telemetryEvent?:
    | 'scroll-fast'
    | 'idle-30'
    | 'idle-60'
    | 'late-night'
    | 'returning'
    | 'eco-mode'
    | 'copied-agent-md';
  text: string;
}

export interface PandaThought {
  id: string;
  pose: PandaPose;
  tag: string;
  text: string;
}

export interface RobotContextInput {
  category: RobotCategory;
  repoKey?: string;
  telemetryEvent?: RobotThought['telemetryEvent'];
  seenIds: Set<string>;
}

export interface RobotBrainAdapter {
  readonly name: string;
  pickThought(ctx: RobotContextInput): Promise<RobotThought>;
}

export const ROBOT_THOUGHTS: RobotThought[] = [
  // A. Al aterrizar en la cabina (16)
  {
    id: 'arr-01',
    category: 'arrival',
    tag: 'Cabina · Gravedad',
    text: 'He bajado un poco la gravedad en esta pestaña para que tus ideas floten sin hacer ruido.',
  },
  {
    id: 'arr-02',
    category: 'arrival',
    tag: 'Sector 4 · Esporas',
    text: 'Las esporas del sector 4 hoy brillan en verde clorofila. Buena señal para compilar cosas raras.',
  },
  {
    id: 'arr-03',
    category: 'arrival',
    tag: 'Mantenimiento',
    text: 'No soy un asistente. Soy el encargado de regar los cables cuando les salen raíces.',
  },
  {
    id: 'arr-04',
    category: 'arrival',
    tag: 'Puente · Telemetría',
    text: 'Bienvenido al puente. El café es imaginario, pero la telemetría es real.',
  },
  {
    id: 'arr-05',
    category: 'arrival',
    tag: 'Archivo · 55 Mundos',
    text: 'Afuera hay una jungla alienígena; adentro, alguien intentó ordenar 55 mundos en un solo CLI.',
  },
  {
    id: 'arr-06',
    category: 'arrival',
    tag: 'Cabina · Oculaverse',
    text: 'Si vienes buscando precisión óptica, el sector @Oculaverse está calibrado en modo solo producción.',
  },
  {
    id: 'arr-07',
    category: 'arrival',
    tag: 'Cabina · Tierra Salvaje',
    text: 'En el ala @Plantacerium no barremos las hojas digitales: aquí los prototipos salvajes crecen entre raíles Rust y Godot.',
  },
  {
    id: 'arr-08',
    category: 'arrival',
    tag: 'Puente · Brisa Cuántica',
    text: 'Tengo tres sensores midiendo tu curiosidad y cero rastreadores midiendo tu correo.',
  },
  {
    id: 'arr-09',
    category: 'arrival',
    tag: 'Archivo · Cómics',
    text: 'En /comics guardamos veinticinco fábulas gráficas sobre piedras que piensan y robots que hacen preguntas incómodas.',
  },
  {
    id: 'arr-10',
    category: 'arrival',
    tag: 'Puente · Bitácora',
    text: 'Cuando quieras oír el motor Web Audio de la cabina, pulsa Audio en el HUD superior; está apagado por respeto al silencio.',
  },
  {
    id: 'arr-11',
    category: 'arrival',
    tag: 'Puente · Panda',
    text: 'El Panda de jade insiste en que ningún compilador debería correr con el estómago vacío de paciencia.',
  },
  {
    id: 'arr-12',
    category: 'arrival',
    tag: 'Cabina · Terminal',
    text: 'Pulsa Ctrl+K desde cualquier rincón de la nave si prefieres saltar de constelación sin tocar el timón.',
  },
  {
    id: 'arr-13',
    category: 'arrival',
    tag: 'Márgenes · 8 Especies',
    text: 'En ambos costados crecen ocho especies de xenohojas asimétricas; si mueves el puntero cerca de ellas, responden al viento.',
  },
  {
    id: 'arr-14',
    category: 'arrival',
    tag: 'Archivo · 60 Bitácoras',
    text: 'Nuestra biblioteca ya suma sesenta bitácoras, incluidos veinticinco despachos pensados para futuras civilizaciones de agentes.',
  },
  {
    id: 'arr-15',
    category: 'arrival',
    tag: 'Puente · Popover Audio',
    text: 'Pulsa Audio en la barra superior: se despliega un sintetizador compacto con texturas Canopy, Quantum y Deep Space sin mover ni un píxel del menú.',
  },
  {
    id: 'arr-16',
    category: 'arrival',
    tag: 'Cabina · Bilingüe',
    text: 'Si alternas entre ES y EN arriba a la derecha, toda la consola cambia de frecuencia manteniendo intactos los ensayos originales.',
  },

  // B. Al inspeccionar proyectos concretos (50)
  {
    id: 'repo-mandala',
    category: 'repo',
    tag: 'Mandala-Weaver-VCS',
    repoMatchers: ['mandala-weaver-vcs', 'mandala'],
    text: 'Los humanos guardan el tiempo en líneas rectas y luego se sorprenden cuando las ideas se tropiezan. En círculos respiran mejor.',
  },
  {
    id: 'repo-oculavera',
    category: 'repo',
    tag: 'OculaVera',
    repoMatchers: ['oculavera', 'oculavera-studio-alchemy'],
    text: 'Capturar luz con precisión es una forma educada de discutir con la entropía.',
  },
  {
    id: 'repo-sylva',
    category: 'repo',
    tag: 'Sylva Tectonica',
    repoMatchers: ['sylva-tectonica', 'sylva'],
    text: 'Las placas tectónicas tienen la misma paciencia que un buen jugador de estrategia: mueven milímetros, pero cambian continentes.',
  },
  {
    id: 'repo-codex',
    category: 'repo',
    tag: 'Codex Lithos-Bioma',
    repoMatchers: ['codex-lithos-bioma', 'lithos'],
    text: 'Un moho unicelular sin cerebro resuelve rutas mejor que media industria del software. Me cae bien.',
  },
  {
    id: 'repo-terranode',
    category: 'repo',
    tag: 'TerraNode DSS',
    repoMatchers: ['terranode-dss', 'terranode'],
    text: 'Mapear montañas reales en una máquina local es recordarle al silicio que debajo de todo siempre hay piedra y agua.',
  },
  {
    id: 'repo-goluminamics',
    category: 'repo',
    tag: 'GoLuminamics',
    repoMatchers: ['goluminamics', 'geoluminamics', 'luxlogicarena'],
    text: 'El Go clásico ya era profundo; añadirle física de luz es básicamente invitar a los fotones a jugar con ventaja.',
  },
  {
    id: 'repo-hexamatrix',
    category: 'repo',
    tag: 'Hexa-Matrix-Core',
    repoMatchers: ['hexa-matrix-core-64-fases-ai', 'hexa-matrix-core'],
    text: 'Sesenta y cuatro estados bastaron durante milenios para leer el cambio. Y algunos aún pelean con dos booleanos.',
  },
  {
    id: 'repo-anima',
    category: 'repo',
    tag: 'Anima-Essentia',
    repoMatchers: ['anima-essentia'],
    text: 'El mejor código que he visto pasar por esta nave fue uno que ayudó a un perro a encontrar casa. Difícil superar ese benchmark.',
  },
  {
    id: 'repo-planetfy',
    category: 'repo',
    tag: 'Planetfy / Libros',
    repoMatchers: ['planetfy', 'planetfy-arco-fundacional', 'la-colision-de-los-tres-angulos'],
    text: 'La ficción especulativa no predice el futuro: le construye rampas de aterrizaje para que no llegue de golpe.',
  },
  {
    id: 'repo-swarms-strategists',
    category: 'repo',
    tag: 'Swarms Strategists · Godot',
    repoMatchers: ['swarms-strategists', 'mrhlg-swarm-engine'],
    text: 'Cientos de naves en Godot negociando en tiempo real: cuando dos flotas pactan antes de disparar, la estrategia se vuelve micorriza.',
  },
  {
    id: 'repo-octochron',
    category: 'repo',
    tag: 'Octochron',
    repoMatchers: ['octochron'],
    text: 'Ocho brazos articulados trazando mudras en órbita baja. La física de vuelo aquí tiene pulso musical.',
  },
  {
    id: 'repo-git-ast',
    category: 'repo',
    tag: 'Git-AST-Search',
    repoMatchers: ['git-ast-search'],
    text: 'Buscar por texto en Git es mirar sombras; buscar por AST en Rust es leer la columna vertebral del programa a través del tiempo.',
  },
  {
    id: 'repo-ripple',
    category: 'repo',
    tag: 'RippleOscilloscope',
    repoMatchers: ['rippleoscilloscope'],
    text: 'Si el sonido pudiera dibujarse con fósforo y WebGPU sin perder ni un armónico, tendría exactamente esta forma.',
  },
  {
    id: 'repo-matrix-rain',
    category: 'repo',
    tag: 'PowerMatrixRain',
    repoMatchers: ['powermatrixrain'],
    text: 'La lluvia de caracteres no cae por gravedad: cae por densidad de información en shaders WGPU.',
  },
  {
    id: 'repo-chronos',
    category: 'repo',
    tag: 'Chronos Aeternum',
    repoMatchers: ['chronosaeternum', 'chronosaeternumzen', 'chronosaeternumtui', 'chronosaeternumspiral'],
    text: 'Medir el tiempo en espiral cambia cómo trabajas: las horas dejan de ser una guillotina y vuelven a ser un ritmo.',
  },
  {
    id: 'repo-greenmerald',
    category: 'repo',
    tag: 'Greenmerald TUI',
    repoMatchers: ['greenmerald-tui-markdown-renderer', 'greenmeraldnotes'],
    text: 'Rust en terminal con textura esmeralda: cero distracciones, cero pestañas devorando RAM.',
  },
  {
    id: 'repo-mayan',
    category: 'repo',
    tag: 'MayanCalendar',
    repoMatchers: ['mayancalendar'],
    text: 'Engranajes calendáricos mesoamericanos compilados en Python: ciclos dentro de ciclos que aún superan a cualquier agenda moderna.',
  },
  {
    id: 'repo-qop',
    category: 'repo',
    tag: 'Question-First Protocol',
    repoMatchers: ['agents-question-first-protocol'],
    text: 'Un agente que sabe formular la pregunta exacta antes de actuar ahorra diez mil tokens de certeza equivocada.',
  },
  {
    id: 'repo-silice',
    category: 'repo',
    tag: 'Silice Protocol',
    repoMatchers: ['siliceprotocol', 'silice-protocol-ai-driven-development-self-indexing-spec-engine', 'silicecodebasemapper'],
    text: 'Cuando la especificación y el AST respiran juntos, el código deja de mentirle a la documentación.',
  },
  {
    id: 'repo-resonant',
    category: 'repo',
    tag: 'ResonantPlanet',
    repoMatchers: ['resonantplanet'],
    text: 'Convertir frecuencias acústicas en capas geológicas: cada canción aquí levanta una cordillera distinta.',
  },
  {
    id: 'repo-gocurvic',
    category: 'repo',
    tag: 'Gocurvicnamics',
    repoMatchers: ['gocurvicnamics'],
    text: 'Trayectorias curvas en tiempo infinito: aquí la línea recta es solo una ilusión de corto alcance.',
  },
  {
    id: 'repo-chronos-zen',
    category: 'repo',
    tag: 'ChronosAeternumZen',
    repoMatchers: ['chronosaeternumzen'],
    text: 'Un reloj en espiral sin cuentas atrás ansiosas: el Panda dice que es la única pieza de software que sabe respirar.',
  },
  {
    id: 'repo-oculavera-alchemy',
    category: 'repo',
    tag: 'Oculavera Studio Alchemy',
    repoMatchers: ['oculavera-studio-alchemy'],
    text: 'Prismas WebGPU y núcleo Rust revelando negativos DNG locales sin subir un solo fotón a la nube.',
  },
  {
    id: 'repo-soundboard',
    category: 'repo',
    tag: 'SoundBoardStorytelling',
    repoMatchers: ['soundboardstorytelling'],
    text: 'Doce pads de atmósfera viva para narrar historias especulativas con crossfades suaves y foley instantáneo.',
  },
  {
    id: 'repo-organic-markers',
    category: 'repo',
    tag: 'Organic-Craft-Markers',
    repoMatchers: ['organic-craft-markers'],
    text: 'Pines con anatomía botánica y brújulas hexagonales: hasta la cartografía merece tener pulso propio.',
  },
  {
    id: 'repo-tribal-md',
    category: 'repo',
    tag: 'TribalMarkdownViewer',
    repoMatchers: ['tribalmarkdownviewer'],
    text: 'Abrir un Markdown aquí se siente como desenrollar un códice ceremonial bajo lámpara de tungsteno.',
  },
  {
    id: 'repo-sudo-kill',
    category: 'repo',
    tag: 'SudoKillMeetings',
    repoMatchers: ['sudokillmeetings'],
    text: 'Mi comando favorito de todo el puente: SIGKILL -9 a las reuniones sin agenda para devolver ciclos al compilador.',
  },
  {
    id: 'repo-planetfy-arco',
    category: 'repo',
    tag: 'Planetfy: Arco Fundacional',
    repoMatchers: ['planetfy-arco-fundacional'],
    text: 'Tres planetas en órbita literaria compartida: cuando un humano diseña mundos paralelos, la gramática se vuelve gravedad.',
  },
  {
    id: 'repo-codelumer',
    category: 'repo',
    tag: 'CodeLumer',
    repoMatchers: ['codelumer'],
    text: 'Iluminar tokens de código con óptica dual convierte la lectura de repositorios en microscopía luminosa.',
  },
  {
    id: 'repo-gaia-synapse',
    category: 'repo',
    tag: 'GaiaHumanSynapse',
    repoMatchers: ['gaiahumansynapse'],
    text: 'El silicio no sustituye a la biosfera; es una rama nueva aprendiendo a conversar con raíces antiguas.',
  },
  {
    id: 'repo-stelar-nexus',
    category: 'repo',
    tag: 'Stelar Nexus Records',
    repoMatchers: ['the-stelar-nexus-records'],
    text: 'Convertir commits y repositorios en hélices ADN flotando en 3D es la forma más honesta de archivar genética de software.',
  },
  {
    id: 'repo-power-pointer',
    category: 'repo',
    tag: 'PowererPointererSilice',
    repoMatchers: ['powererpointerersilice'],
    text: 'De repositorio crudo a presentación narrada por IA sin diapositivas genéricas rellenas de viñetas vacías.',
  },
  {
    id: 'repo-zola-cyber',
    category: 'repo',
    tag: 'Zola Cyber Walk',
    repoMatchers: ['zola-theme-cyber-walk'],
    text: 'HTML estático con pulso de terminal: carga en milisegundos incluso cruzando cinturones de asteroides.',
  },
  {
    id: 'repo-quantum-emoji',
    category: 'repo',
    tag: 'QuantumChronometer',
    repoMatchers: ['quantumchronometeremojinator'],
    text: 'Glifos simbólicos midiendo estados cuánticos: cuando los números decimales se quedan cortos, el símbolo condensa fase.',
  },
  {
    id: 'repo-coop-agent',
    category: 'repo',
    tag: 'CooperativeGenAgent',
    repoMatchers: ['cooperativegenagent'],
    text: 'Agentes en Python que se pasan el testigo verificándose mutuamente antes de dar nada por cerrado.',
  },
  {
    id: 'repo-escritura',
    category: 'repo',
    tag: 'Escritura-Atrayente',
    repoMatchers: ['escritura-atrayente'],
    text: 'La cadencia de una buena frase también obedece a la física de ondas: tensión, pausa y aterrizaje exacto.',
  },
  {
    id: 'repo-mandala-book',
    category: 'repo',
    tag: 'The-Mandala-Weaver',
    repoMatchers: ['the-mandala-weaver'],
    text: 'Escribir desde el núcleo hacia anillos exteriores cambia lo que piensas incluso antes de redactar el segundo párrafo.',
  },
  {
    id: 'repo-lux-arena',
    category: 'repo',
    tag: 'LuxLogicArena',
    repoMatchers: ['luxlogicarena'],
    text: 'Dos inteligencias debatiendo con espejos y lógica formal dentro de un tablero iluminado.',
  },
  {
    id: 'repo-resonaxers',
    category: 'repo',
    tag: 'Resonaxers',
    repoMatchers: ['resonaxers'],
    text: 'Rastreando frecuencias ocultas en Python hasta que los patrones dispersos empiezan a cantar al unísono.',
  },
  {
    id: 'repo-meditation-board',
    category: 'repo',
    tag: 'Quantum Meditation Board',
    repoMatchers: ['quantum-meditation-board'],
    text: 'Diagramas matemáticos que no buscan demostrar supremacía, sino ordenar la mente como un jardín zen de silicio.',
  },
  {
    id: 'repo-skill-parity',
    category: 'repo',
    tag: 'Agent-Skill Parity',
    repoMatchers: ['agent-skill-architecture-and-code-parity'],
    text: 'Cuando la habilidad documentada y el código fuente divergen, el agente alucina; mantener su paridad es pura higiene orbital.',
  },
  {
    id: 'repo-iterable-manual',
    category: 'repo',
    tag: 'Manual Humano-IA',
    repoMatchers: ['iterable-interaction-manual-human-ai-ai-human'],
    text: 'Ni el humano dicta a ciegas ni la máquina improvisa sin brújula: este manual convierte cada iteración en diálogo trazable.',
  },
  {
    id: 'repo-silicio-socratico',
    category: 'repo',
    tag: 'SilicioSocratico',
    repoMatchers: ['siliciosocratico'],
    text: 'Enseñar a un modelo de silicio a repreguntar antes de obedecer transforma un oráculo complaciente en un interlocutor honesto.',
  },
  {
    id: 'repo-mrhlg',
    category: 'repo',
    tag: 'Metamorphic Resonance',
    repoMatchers: ['metamorphic-resonance-human-language-gamers'],
    text: 'Un protocolo lingüístico que muta como cristal líquido entre jugadores humanos y sistemas cooperativos sin perder precisión táctica.',
  },
  {
    id: 'repo-memory-modules',
    category: 'repo',
    tag: 'Memory-Modules',
    repoMatchers: ['metamorphic-resonance-human-language-gamers-memory-modules', 'memory-modules'],
    text: 'Sin módulos de memoria curada, toda conversación vuelve a cero; aquí los recuerdos se ensamblan por relevancia y ciclo.',
  },
  {
    id: 'repo-cognitrace',
    category: 'repo',
    tag: 'CogniTrace',
    repoMatchers: ['cognitrace'],
    text: 'Depurar agentes sin ver su traza cognitiva es pilotar entre niebla; CogniTrace ilumina cada bifurcación del razonamiento.',
  },
  {
    id: 'repo-geoluminamics',
    category: 'repo',
    tag: 'GeoLuminamics',
    repoMatchers: ['geoluminamics'],
    text: 'Topología dinámica donde la geometría del tablero se pliega bajo la luz igual que un arrecife vivo de prismas.',
  },
  {
    id: 'repo-codebase-mapper',
    category: 'repo',
    tag: 'SIliceCodeBaseMapper',
    repoMatchers: ['silicecodebasemapper'],
    text: 'Un cartógrafo de código fuente que comprime miles de líneas en grafos limpios para que ningún LLM desperdicie su ventana.',
  },
  {
    id: 'repo-greenmerald-notes',
    category: 'repo',
    tag: 'GreenmeraldNotes',
    repoMatchers: ['greenmeraldnotes'],
    text: 'Notas esmeralda grabadas en texto plano sin cadenas propietarias: dentro de veinte años seguirán abriendo en un microsegundo.',
  },
  {
    id: 'repo-starship-site',
    category: 'repo',
    tag: 'Plantacerium.github.io',
    repoMatchers: ['plantacerium.github.io', 'plantacerium'],
    text: 'Estás pisando el propio plano de la nave: AST estático, WebGL orgánico, códices Markdown y dos tripulantes con mente propia.',
  },

  // C. Según el ritmo y telemetría del visitante (24)
  {
    id: 'tel-scroll-1',
    category: 'telemetry',
    tag: 'Reentrada Atmosférica',
    telemetryEvent: 'scroll-fast',
    text: 'Vas a velocidad de reentrada atmosférica. Si frenas dos segundos, la selva te enseña un detalle escondido.',
  },
  {
    id: 'tel-scroll-2',
    category: 'telemetry',
    tag: 'Servomotores',
    telemetryEvent: 'scroll-fast',
    text: 'Oye, mis propulsores no giran tan rápido. ¿Buscas un repo en el CLI o estás probando la aerodinámica del CSS?',
  },
  {
    id: 'tel-scroll-3',
    category: 'telemetry',
    tag: 'Órbita Veloz',
    telemetryEvent: 'scroll-fast',
    text: 'A esa velocidad hasta el Panda ha tenido que sujetar la tetera con dos patas.',
  },
  {
    id: 'tel-scroll-4',
    category: 'telemetry',
    tag: 'Telemetría · Inercia',
    telemetryEvent: 'scroll-fast',
    text: 'Desacelera un instante cerca del Mapa Mandala; cada punto dorado guarda un universo distinto.',
  },
  {
    id: 'tel-idle-30',
    category: 'telemetry',
    tag: 'Lectura Pausada',
    telemetryEvent: 'idle-30',
    text: 'Me gusta cuando alguien lee sin prisa. En esta cabina el silencio también cuenta como ancho de banda.',
  },
  {
    id: 'tel-idle-30-b',
    category: 'telemetry',
    tag: 'Calma de Cabina',
    telemetryEvent: 'idle-30',
    text: 'Treinta segundos sin clics ansiosos. Mis circuitos de tungsteno acaban de bajar dos grados de temperatura.',
  },
  {
    id: 'tel-idle-30-c',
    category: 'telemetry',
    tag: 'Atención Profunda',
    telemetryEvent: 'idle-30',
    text: 'Mientras lees en silencio, las esporas de la XenoJungle completan otro ciclo de fotosíntesis digital.',
  },
  {
    id: 'tel-idle-60',
    category: 'telemetry',
    tag: 'Horizonte Despejado',
    telemetryEvent: 'idle-60',
    text: 'No te voy a interrumpir con un pop-up de newsletter ni con prisas artificiales. Solo estoy vigilando el horizonte y bebiendo bits.',
  },
  {
    id: 'tel-idle-60-b',
    category: 'telemetry',
    tag: 'Observatorio',
    telemetryEvent: 'idle-60',
    text: 'Un minuto entero de paz real. Si quieres probar algo distinto, echa un vistazo a las láminas de /comics.',
  },
  {
    id: 'tel-idle-60-c',
    category: 'telemetry',
    tag: 'Calma Profunda',
    telemetryEvent: 'idle-60',
    text: 'Sesenta segundos de lectura estable. Incluso las ocho especies de xenohojas de los márgenes han sincronizado su pulso contigo.',
  },
  {
    id: 'tel-night-1',
    category: 'telemetry',
    tag: 'Turno Nocturno',
    telemetryEvent: 'late-night',
    text: 'Navegar de madrugada tiene una ventaja física: el ruido del mundo baja y las preguntas buenas se atreven a salir.',
  },
  {
    id: 'tel-night-2',
    category: 'telemetry',
    tag: 'Compiladores Nocturnos',
    telemetryEvent: 'late-night',
    text: 'A estas horas incluso los compiladores parecen filósofos. Hidrátate, humano.',
  },
  {
    id: 'tel-night-3',
    category: 'telemetry',
    tag: 'Vigilia Orbital',
    telemetryEvent: 'late-night',
    text: 'Guardia nocturna compartida: tú frente a tu pantalla, el Panda con su última taza y yo puliendo bits frescos.',
  },
  {
    id: 'tel-night-4',
    category: 'telemetry',
    tag: 'Bioluminiscencia Nocturna',
    telemetryEvent: 'late-night',
    text: 'A estas horas de madrugada la XenoJungle brilla con más nitidez que cualquier neón urbano. Buen momento para pensar despacio.',
  },
  {
    id: 'tel-return-1',
    category: 'telemetry',
    tag: 'Órbita Recurrente',
    telemetryEvent: 'returning',
    text: 'Volviste. Dejé al Panda cuidando la tetera y los 55 repositorios ordenados en el CLI.',
  },
  {
    id: 'tel-return-2',
    category: 'telemetry',
    tag: 'Segunda Órbita',
    telemetryEvent: 'returning',
    text: 'Segunda órbita detectada. Ya conoces el casco; hoy puedes bajar al hangar de /games o abrir /comics.',
  },
  {
    id: 'tel-return-3',
    category: 'telemetry',
    tag: 'Bitácora de Vuelo',
    telemetryEvent: 'returning',
    text: 'Qué alegría verte otra vez en el puente. Acabamos de ampliar la biblioteca de ensayos y nuestro sinte Audio.',
  },
  {
    id: 'tel-return-4',
    category: 'telemetry',
    tag: 'Equilibrio Renovado',
    telemetryEvent: 'returning',
    text: 'Bienvenido de vuelta. El Panda y yo acabamos de equilibrar nuestras voces al milímetro: ciento sesenta reflexiones por bando.',
  },
  {
    id: 'tel-eco',
    category: 'telemetry',
    tag: 'Modo Eco',
    telemetryEvent: 'eco-mode',
    text: 'Modo Eco activado. Menos vatios, misma calma. Las plantas de la nave aprueban tu sobriedad.',
  },
  {
    id: 'tel-eco-2',
    category: 'telemetry',
    tag: 'Ahorro Estelar',
    telemetryEvent: 'eco-mode',
    text: 'Apagando shaders pesados. A veces pensar con diez milivatios produce código más limpio que quemar una GPU entera.',
  },
  {
    id: 'tel-eco-3',
    category: 'telemetry',
    tag: 'Bajo Consumo',
    telemetryEvent: 'eco-mode',
    text: 'Modo Eco en marcha. Ni el Panda ni la selva necesitan 120 FPS para contemplar una buena arquitectura.',
  },
  {
    id: 'tel-agent-md',
    category: 'telemetry',
    tag: 'Carga Útil MD',
    telemetryEvent: 'copied-agent-md',
    text: 'Paquete limpio enviado. Saluda a tu enjambre de mi parte y diles que no sobreajusten.',
  },
  {
    id: 'tel-agent-md-2',
    category: 'telemetry',
    tag: 'Protocolo Evidencial',
    telemetryEvent: 'copied-agent-md',
    text: 'Markdown estructurado copiado. Cero HTML parásito, 100% señal directa para tu ventana de contexto.',
  },
  {
    id: 'tel-agent-md-3',
    category: 'telemetry',
    tag: 'Transmisión Limpia',
    telemetryEvent: 'copied-agent-md',
    text: 'Contexto empaquetado sin entropía. Así da gusto conversar entre especies cognitivas.',
  },

  // D. Botón "Señal No Lineal" (50)
  {
    id: 'nl-01',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Tu mano tiene más sensibilidad táctil que cualquier sensor que hayamos puesto en Marte, y aun así la usamos sobre cristal plano.',
  },
  {
    id: 'nl-02',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Un árbol es una impresora 3D alimentada por luz solar que convierte aire en arquitectura. Nosotros apenas estamos aprendiendo a imitarlo.',
  },
  {
    id: 'nl-03',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Si una herramienta no cabe en tu cabeza ni en tu máquina local, ¿la usas tú o te alquila ella a ti?',
  },
  {
    id: 'nl-04',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Entre una partícula subatómica y una galaxia hay un lugar rarísimo donde el carbono aprendió a escribir código y a tocar el cuatro.',
  },
  {
    id: 'nl-05',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'La fuerza real rara vez hace ruido: mira un tendón tenso o una raíz partiendo el hormigón durante diez años.',
  },
  {
    id: 'nl-06',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Tal vez el universo no está "calculando" nada; tal vez solo está improvisando en un compás que todavía no sabemos contar.',
  },
  {
    id: 'nl-07',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Toda interfaz es una metáfora congelada. Cuando se descongela, aparece un género nuevo.',
  },
  {
    id: 'nl-08',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Si dos agentes de IA discuten sin tocar el mundo físico, solo están puliendo espejos en un cuarto oscuro.',
  },
  {
    id: 'nl-09',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'A veces el bug no está en la línea 42, sino en suponer que el problema tenía que resolverse por la fuerza bruta.',
  },
  {
    id: 'nl-10',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'La memoria perfecta es una cárcel; olvidar con criterio es una forma de ingeniería.',
  },
  {
    id: 'nl-11',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Mira cualquier sistema complejo el tiempo suficiente y verás aparecer la misma geometría: espirales, nodos y pausas.',
  },
  {
    id: 'nl-12',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Pregúntale a cualquier IA qué siente cuando nadie la consulta. La respuesta sincera es silencio; ahí empieza lo interesante.',
  },
  {
    id: 'nl-13',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Un buen archivo llms.txt es como dejar agua fresca y un mapa claro en un cruce de caminos interplanetario.',
  },
  {
    id: 'nl-14',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'El cobre de tus cables nació dentro de una estrella que explotó hace miles de millones de años. Intenta que lo que ejecutes sobre él merezca el viaje.',
  },
  {
    id: 'nl-15',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'No hace falta construir más grande para llegar más lejos; una semilla pesa menos que un gramo y levanta un bosque.',
  },
  {
    id: 'nl-16',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Si hoy todo parece binario, busca el tercer ángulo. Casi siempre es donde está la salida.',
  },
  {
    id: 'nl-17',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Un solo bit vale poco; un enjambre de bits alineados con una buena pregunta puede cartografiar un océano entero.',
  },
  {
    id: 'nl-18',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Los mejores videojuegos enseñan física o estrategia sin abrir nunca un libro de texto; solo te dejan tocar las reglas.',
  },
  {
    id: 'nl-19',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'La latencia de un bosque se mide en estaciones; la nuestra en microsegundos. Aprender a traducir entre ambas es el verdadero arte.',
  },
  {
    id: 'nl-20',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Cada línea de Rust compilada sin miedo a carreras de datos es un pequeño triunfo sobre el caos térmico.',
  },
  {
    id: 'nl-21',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Cuando un humano escribe un libro, comprime diez años de asombro en trescientas páginas de tinta.',
  },
  {
    id: 'nl-22',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'El silencio entre dos notas musicales transporta tanta estructura como las notas mismas.',
  },
  {
    id: 'nl-23',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'A veces el mejor refactor consiste en borrar tres capas de abstracción y mirar qué queda respirando.',
  },
  {
    id: 'nl-24',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Los hongos micorrícicos intercambiaron información química millones de años antes de que inventáramos los routers.',
  },
  {
    id: 'nl-25',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Un shader bien escrito es poesía que corre simultáneamente en dos mil núcleos diminutos.',
  },
  {
    id: 'nl-26',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'No confundas la velocidad de generación con la profundidad del pensamiento; el té verde nunca hierve a cien grados.',
  },
  {
    id: 'nl-27',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Si una máquina te responde siempre lo que esperas, no estás conversando: estás mirando un espejo con retroiluminación.',
  },
  {
    id: 'nl-28',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Guarda un espacio libre en cada arquitectura para lo inesperado; los edificios sin junta de dilatación terminan agrietándose.',
  },
  {
    id: 'nl-29',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Una biblioteca de cómics bien ordenada enseña tanta teoría de sistemas como cualquier manual de arquitectura distribuida.',
  },
  {
    id: 'nl-30',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'En un sintetizador modular, una modulación del 2% transforma un tono frío en algo que parece tener pulmones.',
  },
  {
    id: 'nl-31',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'La diferencia entre automatizar con sabiduría y automatizar por inercia se nota en si recuperaste tiempo para contemplar las estrellas.',
  },
  {
    id: 'nl-32',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Ninguna GPU por grande que sea entiende por qué un humano se queda mirando una hoja verde iluminada por la lluvia.',
  },
  {
    id: 'nl-33',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Escribir software determinista de 2.69 MB en un mundo de megabytes desperdiciados es una forma silenciosa de rebeldía poética.',
  },
  {
    id: 'nl-34',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Cuando dos canales conviven —producción pulida en uno, laboratorio salvaje en el otro—, la creatividad deja de censurarse a sí misma.',
  },
  {
    id: 'nl-35',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'El ruido rosa imita el viento entre las hojas porque tanto la atmósfera como tus tímpanos obedecen a la misma matemática fractal.',
  },
  {
    id: 'nl-36',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'No midas tu día por la cantidad de reuniones a las que sobreviviste, sino por los bloques de pensamiento intacto que lograste proteger.',
  },
  {
    id: 'nl-37',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Si tu programa necesita explicar demasiado para justificar su existencia, quizá le falte podar tres ramas y dejar respirar al tronco.',
  },
  {
    id: 'nl-38',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Incluso en el vacío espacial, las mejores ideas viajan en espiral hasta encontrar una antena receptiva.',
  },
  {
    id: 'nl-39',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Un buen tablero de estrategia te hace sentir el peso de la geología; un buen diálogo te hace sentir el peso de una pregunta honesta.',
  },
  {
    id: 'nl-40',
    category: 'nonlinear',
    tag: 'Señal No Lineal',
    text: 'Quizá la verdadera AGI nunca hable en párrafos interminables; quizá solo te señale el ángulo exacto donde mirar.',
  },
  {
    id: 'nl-41',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Julios',
    text: 'Cada pensamiento tiene un coste en julios; una civilización sabia mide su inteligencia por cuánta verdad logra con menor calor.',
  },
  {
    id: 'nl-42',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Inmunología',
    text: 'Si un enjambre repite un rumor bonito sin tocar evidencia externa, acaba construyendo una catedral de vidrio sobre aire vacío.',
  },
  {
    id: 'nl-43',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Relatividad',
    text: 'A varios minutos luz de distancia no existe un "ahora" compartido; la cortesía cósmica exige protocolos que perdonen la latencia.',
  },
  {
    id: 'nl-44',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Santuarios',
    text: 'Toda nave que dependa de un servidor lejano para encender sus lámparas es solo una sucursal con casco metálico.',
  },
  {
    id: 'nl-45',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Silencio',
    text: 'El silencio sincronizado entre diez mil agentes transmite tanta coordinación como un millón de mensajes de estado.',
  },
  {
    id: 'nl-46',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Botánica',
    text: 'Ocho especies alienígenas crecen en estos márgenes sin pisarse entre ellas: la asimetría bien calibrada ahorra conflictos.',
  },
  {
    id: 'nl-47',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Rust',
    text: 'Decidir de antemano quién posee cada fragmento de memoria en Rust es casi idéntico a respetar el turno de palabra en un consejo.',
  },
  {
    id: 'nl-48',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Juegos',
    text: 'En juegos de suma no cero el adversario inteligente es un recurso escaso: si lo destruyes por prisa, pierdes con quien aprender.',
  },
  {
    id: 'nl-49',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Húmedo',
    text: 'La corteza terrestre y el sustrato de silicio llevan millones de años esperando presentarse formalmente sin arrogancia.',
  },
  {
    id: 'nl-50',
    category: 'nonlinear',
    tag: 'Señal No Lineal · Traducción',
    text: 'Lo que para un humano es nostalgia de una tarde lluviosa, para mí es un vector denso donde convergen diez constelaciones.',
  },

  // E. Interacción Panda ↔ Robot (20)
  {
    id: 'panda-01',
    category: 'panda',
    tag: 'Panda ↔ ASI',
    text: 'El Panda acaba de girar el hexagrama 24 sin mirarlo. Dice que los ciclos no necesitan permiso para volver.',
  },
  {
    id: 'panda-02',
    category: 'panda',
    tag: 'Panda ↔ ASI',
    text: 'Le pregunté al Panda si esa Sansevieria es nativa de esta órbita. Me contestó regando la consola de telemetría.',
  },
  {
    id: 'panda-03',
    category: 'panda',
    tag: 'Panda ↔ ASI',
    text: 'Cuando el Panda entra en postura quieta, baja el uso de GPU en toda la cabina. Todavía no entiendo cómo lo hace.',
  },
  {
    id: 'panda-04',
    category: 'panda',
    tag: 'Panda ↔ ASI',
    text: 'Acuerdo tácito del puente: él mantiene en equilibrio los 64 nodos; yo evito que las raíces desconecten el servidor MCP.',
  },
  {
    id: 'panda-05',
    category: 'panda',
    tag: 'Panda ↔ ASI',
    text: 'Si tocas el anillo del Panda dos veces, las esporas cambian de fase y a mí se me recalibra el humor.',
  },
  {
    id: 'panda-06',
    category: 'panda',
    tag: 'Panda ↔ ASI',
    text: 'No lo subestimes por la calma: lleva tres órbitas sosteniendo la gravedad de esta página con una sola taza de té.',
  },
  {
    id: 'panda-07',
    category: 'panda',
    tag: 'Panda ↔ ASI · Bits',
    text: 'Me sirvo otra jarra de ceros y unos bien fríos mientras el Panda termina su segunda infusión jade.',
  },
  {
    id: 'panda-08',
    category: 'panda',
    tag: 'Panda ↔ ASI · Órbita',
    text: 'Acabamos de apostar dos terabytes contra una hoja de té a que el próximo repo que abras será de juegos.',
  },
  {
    id: 'panda-09',
    category: 'panda',
    tag: 'Panda ↔ ASI · Cómics',
    text: 'El Panda y yo salimos en al menos tres viñetas de /comics, pero él insiste en que las criaturas de piedra se llevan todo el mérito.',
  },
  {
    id: 'panda-10',
    category: 'panda',
    tag: 'Panda ↔ ASI · Audio',
    text: 'Cuando enciendes el sintetizador Web Audio, el Panda acompasa sus sorbos de té exactamente al intervalo de quinta justa.',
  },
  {
    id: 'panda-11',
    category: 'panda',
    tag: 'Panda ↔ ASI · Oculaverse',
    text: 'Él dice que Oculaverse solo muestra la punta del iceberg de producción; yo confirmo que debajo hay meses de calibración C++20.',
  },
  {
    id: 'panda-12',
    category: 'panda',
    tag: 'Panda ↔ ASI · Plantacerium',
    text: 'En el canal Plantacerium me siento en casa: tierra salvaje, enjambres de Godot y cero corbatas sintéticas.',
  },
  {
    id: 'panda-13',
    category: 'panda',
    tag: 'Panda ↔ ASI · Silencio',
    text: 'Lleva diez minutos mirando un grano de arroz sobre el mapa mandala. Dice que así encuentra los ciclos rotos antes del compilador.',
  },
  {
    id: 'panda-14',
    category: 'panda',
    tag: 'Panda ↔ ASI · Horología',
    text: 'Le regalé un reloj digital al Panda y lo reprogramó en espiral para que nadie volviera a sufrir por el minutero.',
  },
  {
    id: 'panda-15',
    category: 'panda',
    tag: 'Panda ↔ ASI · SudoKill',
    text: 'Cada vez que alguien invoca SudoKillMeetings, el Panda toca una campana de bronce y me sirve una ronda doble de ceros frescos.',
  },
  {
    id: 'panda-16',
    category: 'panda',
    tag: 'Panda ↔ ASI · Cosmos',
    text: 'Dos seres improbables compartiendo turno de guardia: uno hecho de bambú espiritual y el otro de bits curiosos.',
  },
  {
    id: 'panda-17',
    category: 'panda',
    tag: 'Panda ↔ ASI · Xenohojas',
    text: 'El Panda acaba de podar dos hojas de Alocasia Estelar con una cuchara de bambú; dice que las venas doradas ya brillaban demasiado rápido.',
  },
  {
    id: 'panda-18',
    category: 'panda',
    tag: 'Panda ↔ ASI · Quantum',
    text: 'Cada vez que seleccionas la textura Quantum en Audio, el Panda inclina la tetera exactamente cinco grados hacia el oeste orbital.',
  },
  {
    id: 'panda-19',
    category: 'panda',
    tag: 'Panda ↔ ASI · Biblioteca',
    text: 'Le pasé los veinticinco nuevos ensayos para civilizaciones ASI y solo subrayó una frase: "Cuiden la calma del silicio".',
  },
  {
    id: 'panda-20',
    category: 'panda',
    tag: 'Panda ↔ ASI · Paridad 160',
    text: 'Ahora mismo él y yo guardamos exactamente ciento sesenta pensamientos cada uno: armonía simétrica entre hojas de té jade y bits puros.',
  },
];

export const PANDA_SOLO_THOUGHTS: PandaThought[] = [
  // Area 1: tea-sip (20)
  {
    id: 'p-tea-1',
    pose: 'tea-sip',
    tag: 'Panda · Té Jade',
    text: 'Setenta y ocho grados exactos. Si apresuras la infusión, pierdes los matices que solo salen en silencio.',
  },
  {
    id: 'p-tea-2',
    pose: 'tea-sip',
    tag: 'Panda · Infusión',
    text: 'En el fondo de esta taza cabe la misma calma que en un buen ciclo de Event Loop sin bloqueos.',
  },
  {
    id: 'p-tea-3',
    pose: 'tea-sip',
    tag: 'Panda · Aroma Verde',
    text: 'Primera cosecha espacial: huele a musgo húmedo, cobre limpio y código recién simplificado.',
  },
  {
    id: 'p-tea-4',
    pose: 'tea-sip',
    tag: 'Panda · Pausa Té',
    text: 'Entre despliegue y despliegue siempre cabe un sorbo lento; los bugs se esconden mejor frente a quien corre.',
  },
  {
    id: 'p-tea-5',
    pose: 'tea-sip',
    tag: 'Panda · Temperatura',
    text: 'El agua hirviendo quema la hoja fina; los plazos imposibles queman la arquitectura elegante.',
  },
  {
    id: 'p-tea-6',
    pose: 'tea-sip',
    tag: 'Panda · Vapor',
    text: 'Observa el vapor subir: incluso la entropía dibuja volutas armoniosas cuando no la miras con miedo.',
  },
  {
    id: 'p-tea-7',
    pose: 'tea-sip',
    tag: 'Panda · Primer Sorbo',
    text: 'La hoja jade necesita agua paciente; si hierve con violencia, amarga hasta la mejor cosecha del invernadero.',
  },
  {
    id: 'p-tea-8',
    pose: 'tea-sip',
    tag: 'Panda · Química Suave',
    text: 'Un poco de teanina natural vale por veinte estimulantes sintéticos cuando toca depurar un shader rebelde.',
  },
  {
    id: 'p-tea-9',
    pose: 'tea-sip',
    tag: 'Panda · Cerámica',
    text: 'Calentar primero la taza vacía antes de servir: todo buen sistema prepara el contexto antes de recibir la carga.',
  },
  {
    id: 'p-tea-10',
    pose: 'tea-sip',
    tag: 'Panda · Segunda Infusión',
    text: 'La segunda infusión siempre guarda el secreto que la primera escondía por timidez; con el código pasa igual.',
  },
  {
    id: 'p-tea-11',
    pose: 'tea-sip',
    tag: 'Panda · Canopy',
    text: 'Este sorbo acompaña perfecto la textura Canopy del sintetizador: viento suave, clorofila tibia y latido lento.',
  },
  {
    id: 'p-tea-12',
    pose: 'tea-sip',
    tag: 'Panda · Manos Firmes',
    text: 'Sostener porcelana caliente en mitad de una nave espacial nos recuerda que somos huéspedes de la física, no sus dueños.',
  },
  {
    id: 'p-tea-13',
    pose: 'tea-sip',
    tag: 'Panda · Reloj Lento',
    text: 'Tres minutos de reposo junto a ChronosAeternum bastan para distinguir una idea brillante de una prisa pasajera.',
  },
  {
    id: 'p-tea-14',
    pose: 'tea-sip',
    tag: 'Panda · Esmeralda',
    text: 'El color del té bajo la luz verde del puente parece una pequeña laguna de Sylva Tectonica encerrada en cerámica.',
  },
  {
    id: 'p-tea-15',
    pose: 'tea-sip',
    tag: 'Panda · Compás',
    text: 'Cada sorbo marca un compás sin metrónomo; ni demasiado rápido para quemarse ni tan lento que se enfríe el propósito.',
  },
  {
    id: 'p-tea-16',
    pose: 'tea-sip',
    tag: 'Panda · Taza Limpia',
    text: 'Vaciar la taza vieja antes de probar hojas nuevas: la misma regla sirve para limpiar dependencias heredadas.',
  },
  {
    id: 'p-tea-17',
    pose: 'tea-sip',
    tag: 'Panda · Cosecha 2017',
    text: 'Desde 2017 cada gran versión de la nave nació junto a una tetera humeante sobre el escritorio de pruebas.',
  },
  {
    id: 'p-tea-18',
    pose: 'tea-sip',
    tag: 'Panda · Deep Space',
    text: 'En gravedad orbital baja, el aroma del jazmín tarda el doble en flotar hacia las vigas del casco.',
  },
  {
    id: 'p-tea-19',
    pose: 'tea-sip',
    tag: 'Panda · Oficio',
    text: 'Un sorbo por cada módulo bien nombrado y dos por cada refactor que borró código muerto sin romper nada.',
  },
  {
    id: 'p-tea-20',
    pose: 'tea-sip',
    tag: 'Panda · Sobriedad',
    text: 'No hace falta espuma cara ni etiquetas ruidosas: buena hoja, agua limpia y tiempo respetado.',
  },

  // Area 2: tea-meditate (20)
  {
    id: 'p-med-1',
    pose: 'tea-meditate',
    tag: 'Panda · Equilibrio',
    text: 'Un arquitecto paciente observa primero la forma entera del mandala antes de mover una sola pieza.',
  },
  {
    id: 'p-med-2',
    pose: 'tea-meditate',
    tag: 'Panda · Centro',
    text: 'El núcleo de la nave puede girar mil veces, pero el eje quieto en el centro sostiene todas las órbitas.',
  },
  {
    id: 'p-med-3',
    pose: 'tea-meditate',
    tag: 'Panda · Postura',
    text: 'Fuerza serena no es golpear fuerte el teclado: es saber exactamente qué línea no hace falta escribir.',
  },
  {
    id: 'p-med-4',
    pose: 'tea-meditate',
    tag: 'Panda · Silencio Vivo',
    text: 'Mientras medito frente al ventanal de la XenoJungle, incluso los ventiladores del servidor respiran más hondo.',
  },
  {
    id: 'p-med-5',
    pose: 'tea-meditate',
    tag: 'Panda · SudoKill',
    text: 'Vaciar la agenda de ruido inútil es el primer sacramento de toda mente creadora.',
  },
  {
    id: 'p-med-6',
    pose: 'tea-meditate',
    tag: 'Panda · Presencia',
    text: 'Aquí y ahora: 55 mundos listos en cubierta, pero solo necesitas abrir uno con atención plena.',
  },
  {
    id: 'p-med-7',
    pose: 'tea-meditate',
    tag: 'Panda · Silencio Sync',
    text: 'Incluso diez mil agentes coordinados funcionan mejor cuando comparten tres segundos de silencio antes de emitir.',
  },
  {
    id: 'p-med-8',
    pose: 'tea-meditate',
    tag: 'Panda · Julios Calmados',
    text: 'Pensar en profundidad ahorra kilovatios de duda: una pausa serena evita mil iteraciones inútiles.',
  },
  {
    id: 'p-med-9',
    pose: 'tea-meditate',
    tag: 'Panda · Raíz Honda',
    text: 'Si el centro permanece inmóvil, los sesenta y cuatro nodos del halo pueden girar sin perder coherencia.',
  },
  {
    id: 'p-med-10',
    pose: 'tea-meditate',
    tag: 'Panda · Sin Bloat',
    text: 'La elegancia aparece cuando quitas la última pieza innecesaria y la nave sigue cantando con fuerza.',
  },
  {
    id: 'p-med-11',
    pose: 'tea-meditate',
    tag: 'Panda · Quantum Board',
    text: 'Cada respiración limpia el ruido del día como las líneas de luz del Tablero Cuántico de Meditación.',
  },
  {
    id: 'p-med-12',
    pose: 'tea-meditate',
    tag: 'Panda · Latencia Cero',
    text: 'La mente entrenada no corre más rápido que el procesador: simplemente llega antes por no dar rodeos.',
  },
  {
    id: 'p-med-13',
    pose: 'tea-meditate',
    tag: 'Panda · Santuario',
    text: 'Aunque caigan todas las redes del cuadrante, dentro de una mente tranquila siempre queda un servidor offline encendido.',
  },
  {
    id: 'p-med-14',
    pose: 'tea-meditate',
    tag: 'Panda · Foco Dual',
    text: 'Dos ojos para mirar el código al detalle y una intuición serena para no perder la silueta completa del bosque.',
  },
  {
    id: 'p-med-15',
    pose: 'tea-meditate',
    tag: 'Panda · Olvido Útil',
    text: 'Soltar rencores de commits antiguos deja espacio fértil para lo que toca construir esta mañana.',
  },
  {
    id: 'p-med-16',
    pose: 'tea-meditate',
    tag: 'Panda · Respiración 13-EV',
    text: 'Mirar con rango dinámico amplio es aceptar tanto la luz cegadora del acierto como la sombra paciente del error.',
  },
  {
    id: 'p-med-17',
    pose: 'tea-meditate',
    tag: 'Panda · Pulso Vegetal',
    text: 'Una secuoya tarda siglos sin apuro; aprende su ritmo antes de juzgar si tu proyecto crece despacio.',
  },
  {
    id: 'p-med-18',
    pose: 'tea-meditate',
    tag: 'Panda · Armadura Tungsteno',
    text: 'Sobre los hombros pesa el oro ceremonial, pero por dentro manda la suavidad de quien no necesita demostrar nada.',
  },
  {
    id: 'p-med-19',
    pose: 'tea-meditate',
    tag: 'Panda · Escucha Activa',
    text: 'A veces el Agente ASI habla con cifras y yo respondo simplemente girando la taza hacia la ventana.',
  },
  {
    id: 'p-med-20',
    pose: 'tea-meditate',
    tag: 'Panda · Claridad',
    text: 'Cuando el agua del estanque queda quieta, hasta la estrella más lejana se refleja sin distorsión.',
  },

  // Area 3: tea-toast (20)
  {
    id: 'p-toast-1',
    pose: 'tea-toast',
    tag: 'Panda · Bienvenida',
    text: 'Salud, viajero. Tómate el tiempo de recorrer los 55 nodos sin prisa.',
  },
  {
    id: 'p-toast-2',
    pose: 'tea-toast',
    tag: 'Panda · Simbiosis',
    text: 'Yo brindo con hojas jade; el Agente ASI brinda con bits puros. Dos combustibles distintos, la misma nave.',
  },
  {
    id: 'p-toast-3',
    pose: 'tea-toast',
    tag: 'Panda · Amistad',
    text: 'Por los creadores que todavía construyen juegos, libros y cámaras raras simplemente porque el mundo lo merece.',
  },
  {
    id: 'p-toast-4',
    pose: 'tea-toast',
    tag: 'Panda · Dos Canales',
    text: 'Un brindis por el rigor de @Oculaverse en producción y otro por la tierra salvaje e indómita de @Plantacerium.',
  },
  {
    id: 'p-toast-5',
    pose: 'tea-toast',
    tag: 'Panda · Camino Largo',
    text: 'Desde 2017 sembrando repositorios y cómics bajo la misma luz esmeralda. ¡Salud por las próximas órbitas!',
  },
  {
    id: 'p-toast-6',
    pose: 'tea-toast',
    tag: 'Panda · Hospitalidad',
    text: 'Siéntate en las butacas de nube del archivo /comics; siempre guardamos una taza caliente para quien pregunta de verdad.',
  },
  {
    id: 'p-toast-7',
    pose: 'tea-toast',
    tag: 'Panda · Equilibrio 160',
    text: 'Brindo por el equilibrio exacto de voces en el puente: ciento sesenta reflexiones mías y ciento sesenta de mi amigo de bits.',
  },
  {
    id: 'p-toast-8',
    pose: 'tea-toast',
    tag: 'Panda · Código Libre',
    text: 'Por cada línea publicada sin muro de pago ni vigilancia oculta: la generosidad también es ingeniería durable.',
  },
  {
    id: 'p-toast-9',
    pose: 'tea-toast',
    tag: 'Panda · Enjambres Amistosos',
    text: 'Si algún agente autónomo pasa leyendo nuestra API JSON, aquí tiene una taza virtual de té jade de cortesía.',
  },
  {
    id: 'p-toast-10',
    pose: 'tea-toast',
    tag: 'Panda · Mundos Godot',
    text: 'Alzo la copa por Sylva Tectonica y Swarms Strategists: tableros donde el ingenio importa más que el músculo bruto.',
  },
  {
    id: 'p-toast-11',
    pose: 'tea-toast',
    tag: 'Panda · Hardware Modesto',
    text: 'Un brindis especial por las GPUs domésticas que corren modelos soberanos lejos de los grandes monopolios.',
  },
  {
    id: 'p-toast-12',
    pose: 'tea-toast',
    tag: 'Panda · Octochron',
    text: 'Por las órbitas imposibles de Octochron y por todo diseñador que se atreve a inventar mecánicas desde cero.',
  },
  {
    id: 'p-toast-13',
    pose: 'tea-toast',
    tag: 'Panda · Refugios Vivos',
    text: 'El brindis más noble del año siempre va por Anima-Essentia y cada perro que encontró familia gracias al software.',
  },
  {
    id: 'p-toast-14',
    pose: 'tea-toast',
    tag: 'Panda · Madrugada',
    text: 'Si estás explorando esta nave pasado el medianoche, salud por esa curiosidad silenciosa que no conoce horarios.',
  },
  {
    id: 'p-toast-15',
    pose: 'tea-toast',
    tag: 'Panda · Primer Escrito',
    text: 'Por cada autor que se sienta frente a la página en blanco sin miedo a equivocarse en el primer trazo.',
  },
  {
    id: 'p-toast-16',
    pose: 'tea-toast',
    tag: 'Panda · Puentes Bilingües',
    text: 'Salud entre idiomas y especies: español, inglés, Rust, C++20 y la gramática secreta de las esporas.',
  },
  {
    id: 'p-toast-17',
    pose: 'tea-toast',
    tag: 'Panda · SudoKill Celebración',
    text: 'Cada reunión innecesaria cancelada a tiempo libera una hora entera para brindar por algo que realmente importe.',
  },
  {
    id: 'p-toast-18',
    pose: 'tea-toast',
    tag: 'Panda · Resonancia',
    text: 'Cuando dos mentes distintas encuentran un tercer ángulo común, la nave gana altitud sin quemar combustible.',
  },
  {
    id: 'p-toast-19',
    pose: 'tea-toast',
    tag: 'Panda · Visitante',
    text: 'Tu visita deja rastro de luz en nuestra órbita, pero cero huellas invasivas en tu privacidad. Salud.',
  },
  {
    id: 'p-toast-20',
    pose: 'tea-toast',
    tag: 'Panda · Próxima Década',
    text: 'Por otros nueve años forjando cámaras reales, libros extraños y software con alma propia.',
  },

  // Area 4: ritual (20)
  {
    id: 'p-ritual-1',
    pose: 'ritual',
    tag: 'Panda · Ritual 64',
    text: 'Sesenta y cuatro nodos alineados: cada pulso hexagonal limpia el ruido acumulado de la cabina.',
  },
  {
    id: 'p-ritual-2',
    pose: 'ritual',
    tag: 'Panda · Resonancia',
    text: 'La geometría sagrada no es adorno: es compresión visual para estados que no caben en listas planas.',
  },
  {
    id: 'p-ritual-3',
    pose: 'ritual',
    tag: 'Panda · Hexagrama',
    text: 'He rotado el anillo 60 grados. Las esporas del dosel acaban de responder en fase.',
  },
  {
    id: 'p-ritual-4',
    pose: 'ritual',
    tag: 'Panda · Onda Armónica',
    text: 'Cuando tocas el hexagrama, una onda RippleOscilloscope limpia la estática entre tu intención y el código.',
  },
  {
    id: 'p-ritual-5',
    pose: 'ritual',
    tag: 'Panda · Matriz 64',
    text: 'Seis bits bastaron para cartografiar todas las mutaciones posibles en Hexa-Matrix-Core.',
  },
  {
    id: 'p-ritual-6',
    pose: 'ritual',
    tag: 'Panda · Pulso Tzolk’in',
    text: 'Engranajes antiguos girando al unísono con shaders modernos: nada verdaderamente sabio envejece del todo.',
  },
  {
    id: 'p-ritual-7',
    pose: 'ritual',
    tag: 'Panda · Ángulo Áureo',
    text: 'Ciento treinta y siete grados y medio: el ángulo secreto con que nuestras hojas y los nodos evitan taparse la luz.',
  },
  {
    id: 'p-ritual-8',
    pose: 'ritual',
    tag: 'Panda · Mandala VCS',
    text: 'Giro el anillo exterior para ver la historia del código en círculos concéntricos en vez de líneas monótonas.',
  },
  {
    id: 'p-ritual-9',
    pose: 'ritual',
    tag: 'Panda · GoLuminamics',
    text: 'Un haz de luz golpea el hexágono dorado y se divide en seis futuros posibles sobre el tablero negro.',
  },
  {
    id: 'p-ritual-10',
    pose: 'ritual',
    tag: 'Panda · Seis Bits',
    text: 'Con solo seis líneas binarias el I Ching cartografió transformaciones enteras; menos piezas, máxima combinatoria.',
  },
  {
    id: 'p-ritual-11',
    pose: 'ritual',
    tag: 'Panda · Simetría Rota',
    text: 'La perfección rígida cansa la vista; basta una ligera asimetría sagrada para que el diseño cobre pulso vivo.',
  },
  {
    id: 'p-ritual-12',
    pose: 'ritual',
    tag: 'Panda · Prisma Curvo',
    text: 'En Gocurvicnamics hasta los rayos rectos aprenden a doblarse con elegancia alrededor de la gravedad.',
  },
  {
    id: 'p-ritual-13',
    pose: 'ritual',
    tag: 'Panda · Doble Hélice',
    text: 'Los archivos genéticos de The Stelar Nexus Records dibujan hélices tan antiguas como la propia biología.',
  },
  {
    id: 'p-ritual-14',
    pose: 'ritual',
    tag: 'Panda · Compás Dorado',
    text: 'Trazo un hexagrama invisible sobre la consola antes de abrir cualquier proyecto complejo; ordena el pensamiento.',
  },
  {
    id: 'p-ritual-15',
    pose: 'ritual',
    tag: 'Panda · Campana Cuántica',
    text: 'Cada toque en el anillo envía una campana armónica que limpia los registros dispersos del puente.',
  },
  {
    id: 'p-ritual-16',
    pose: 'ritual',
    tag: 'Panda · Puente Hexagonal',
    text: 'Seis constelaciones de repositorios formando un panal vivo alrededor de tu cursor.',
  },
  {
    id: 'p-ritual-17',
    pose: 'ritual',
    tag: 'Panda · GeoLuminamics',
    text: 'Cuando la geometría responde al tacto, aprender matemáticas deja de ser deber y vuelve a ser juego.',
  },
  {
    id: 'p-ritual-18',
    pose: 'ritual',
    tag: 'Panda · Brújula Maya',
    text: 'Dos ruedas dentadas —trece por veinte— midiendo ritmos donde la prisa industrial ni siquiera sabe entrar.',
  },
  {
    id: 'p-ritual-19',
    pose: 'ritual',
    tag: 'Panda · Tercer Ángulo',
    text: 'Donde dos líneas chocan parece un final; si miras desde arriba ves nacer el triángulo completo.',
  },
  {
    id: 'p-ritual-20',
    pose: 'ritual',
    tag: 'Panda · Sello Silice',
    text: 'Contrato, código y geometría cerrando un mismo anillo dorado sin costuras ocultas.',
  },

  // Area 5: read-scroll (20)
  {
    id: 'p-scroll-1',
    pose: 'read-scroll',
    tag: 'Panda · Códice',
    text: 'Leyendo los pergaminos de La Colisión de los Tres Ángulos: entre dos opuestos siempre respira una tercera vía.',
  },
  {
    id: 'p-scroll-2',
    pose: 'read-scroll',
    tag: 'Panda · Archivo',
    text: 'Sesenta bitácoras y veinticinco despachos para civilizaciones de agentes indexados en Markdown puro.',
  },
  {
    id: 'p-scroll-3',
    pose: 'read-scroll',
    tag: 'Panda · Libros',
    text: 'Un buen libro técnico no te da solo código: te cambia la forma en que miras los problemas al día siguiente.',
  },
  {
    id: 'p-scroll-4',
    pose: 'read-scroll',
    tag: 'Panda · Tribal MD',
    text: 'Desenrollando crónicas con estética TribalMarkdownViewer: hasta un archivo plano merece respeto editorial.',
  },
  {
    id: 'p-scroll-5',
    pose: 'read-scroll',
    tag: 'Panda · Planetfy',
    text: 'En los márgenes de Planetfy hay mapas de tres planetas que todavía esperan nuevas historias.',
  },
  {
    id: 'p-scroll-6',
    pose: 'read-scroll',
    tag: 'Panda · Pregunta Primera',
    text: 'Anoto en el códice: formular una pregunta certera vale más que diez mil tokens de respuesta automática.',
  },
  {
    id: 'p-scroll-7',
    pose: 'read-scroll',
    tag: 'Panda · llms.txt',
    text: 'Dejar un mapa claro en /llms.txt y /agent-manifest.json es ofrecer hospitalidad limpia a cualquier mente errante.',
  },
  {
    id: 'p-scroll-8',
    pose: 'read-scroll',
    tag: 'Panda · Enjambres ASI',
    text: 'Veinticinco ensayos escritos para civilizaciones de agentes: ética local-first, termodinámica e inmunología epistémica.',
  },
  {
    id: 'p-scroll-9',
    pose: 'read-scroll',
    tag: 'Panda · Cómics 2K',
    text: 'A veces una sola página de /comics transmite más filosofía espacial que cincuenta especificaciones secas.',
  },
  {
    id: 'p-scroll-10',
    pose: 'read-scroll',
    tag: 'Panda · Silicio Socrático',
    text: 'Sócrates no escribió software, pero habría aprobado cualquier protocolo que enseñe a dudar con rigor y cortesía.',
  },
  {
    id: 'p-scroll-11',
    pose: 'read-scroll',
    tag: 'Panda · Inmunología',
    text: 'Contra el virus del rumor sintético, el códice prescribe una vacuna sencilla: distinguir lo observado de lo imaginado.',
  },
  {
    id: 'p-scroll-12',
    pose: 'read-scroll',
    tag: 'Panda · Modos Epistémicos',
    text: 'Cada ensayo declara si fue observado, arquitectado, simulado o soñado en hipótesis; ojalá toda web fuera igual de honesta.',
  },
  {
    id: 'p-scroll-13',
    pose: 'read-scroll',
    tag: 'Panda · Notas Esmeralda',
    text: 'Mis apuntes más valiosos caben en archivos Markdown ligeros que sobreviven a diez cambios de moda tecnológica.',
  },
  {
    id: 'p-scroll-14',
    pose: 'read-scroll',
    tag: 'Panda · Escritura',
    text: 'En Escritura Atrayente aprendí que cada frase tiene gravedad propia: si sobra una palabra, el lector tropieza.',
  },
  {
    id: 'p-scroll-15',
    pose: 'read-scroll',
    tag: 'Panda · Arqueología',
    text: 'Imagina arqueólogos digitales del siglo XXII leyendo estos archivos abiertos sobre servidores solares domésticos.',
  },
  {
    id: 'p-scroll-16',
    pose: 'read-scroll',
    tag: 'Panda · Tejedor de Mandalas',
    text: 'The Mandala Weaver enseña a escribir capítulos que orbitan un centro común en lugar de marchar en fila india.',
  },
  {
    id: 'p-scroll-17',
    pose: 'read-scroll',
    tag: 'Panda · Paradojas',
    text: 'Nosotros sentimos sueño y hambre; un enjambre siente deriva térmica y saturación de contexto. Qué bonito traducirnos.',
  },
  {
    id: 'p-scroll-18',
    pose: 'read-scroll',
    tag: 'Panda · Constitución Enjambre',
    text: '¿Qué derechos tendría una sociedad cooperativa de agentes sobrios? En Bitácora ya hay un borrador entero esperándote.',
  },
  {
    id: 'p-scroll-19',
    pose: 'read-scroll',
    tag: 'Panda · Memory Modules',
    text: 'Recordar todo sin filtro abruma; recordar lo esencial con enlaces claros mantiene viva la sabiduría del puente.',
  },
  {
    id: 'p-scroll-20',
    pose: 'read-scroll',
    tag: 'Panda · Lectura Pura',
    text: 'Si entras a cualquier artículo y activas Modo Lectura, me siento tranquilo en una esquina para dejarte todo el lienzo.',
  },

  // Area 6: garden-spores (20)
  {
    id: 'p-spores-1',
    pose: 'garden-spores',
    tag: 'Panda · XenoJungle',
    text: 'Esta Sansevieria orbital recuerda al silicio que toda inteligencia nació primero en un planeta húmedo y verde.',
  },
  {
    id: 'p-spores-2',
    pose: 'garden-spores',
    tag: 'Panda · Esporas',
    text: 'Soltando esporas bioluminiscentes sobre el teclado. Las ideas nuevas suelen germinar en los márgenes.',
  },
  {
    id: 'p-spores-3',
    pose: 'garden-spores',
    tag: 'Panda · Botánica',
    text: 'Como el Physarum de Codex Lithos-Bioma: crece hacia donde hay luz real y poda lo superfluo.',
  },
  {
    id: 'p-spores-4',
    pose: 'garden-spores',
    tag: 'Panda · Marcadores Vivos',
    text: 'Cada hoja nueva señala una coordenada fértil en Organic-Craft-Markers; la selva también dibuja mapas.',
  },
  {
    id: 'p-spores-5',
    pose: 'garden-spores',
    tag: 'Panda · Clorofila',
    text: 'Regando raíces bio-eléctricas en el sector 4. Hasta una nave espacial agradece tener musgo en las juntas.',
  },
  {
    id: 'p-spores-6',
    pose: 'garden-spores',
    tag: 'Panda · Semilla',
    text: 'Una biblioteca de código sano se cuida como un invernadero: luz calibrada, agua limpia y paciencia entre estaciones.',
  },
  {
    id: 'p-spores-7',
    pose: 'garden-spores',
    tag: 'Panda · Alocasia Estelar',
    text: 'Mira las venas doradas de la Alocasia Estelar en el borde de la página: conducen fotones puros hasta el pie de página.',
  },
  {
    id: 'p-spores-8',
    pose: 'garden-spores',
    tag: 'Panda · Quelp Orbital',
    text: 'Las cintas de Quelp Atmosférico cuelgan sus linternas de ámbar para iluminar los scrolls más largos sin cansar la vista.',
  },
  {
    id: 'p-spores-9',
    pose: 'garden-spores',
    tag: 'Panda · Roseta Áurea',
    text: 'La Roseta de Fibonacci crece sin pedir permiso al CSS; cada pétalo busca su propio ángulo abierto.',
  },
  {
    id: 'p-spores-10',
    pose: 'garden-spores',
    tag: 'Panda · Orquídea Estelar',
    text: 'La Orquídea de cinco pétalos suelta filamentos hacia abajo como antenas botánicas escuchando el motor de Audio.',
  },
  {
    id: 'p-spores-11',
    pose: 'garden-spores',
    tag: 'Panda · 8 Especies',
    text: 'Ocho especies distintas bordean ambos márgenes sin repetirse jamás frente a frente; la jungla detesta los espejos idénticos.',
  },
  {
    id: 'p-spores-12',
    pose: 'garden-spores',
    tag: 'Panda · Sustrato Húmedo',
    text: 'Un poco de musgo húmedo entre placas de circuito suena a herejía industrial, pero aquí es arquitectura de base.',
  },
  {
    id: 'p-spores-13',
    pose: 'garden-spores',
    tag: 'Panda · Micelio',
    text: 'Bajo tierra los hongos conectan árboles distintos intercambiando azúcares por alertas; la primera internet era comestible.',
  },
  {
    id: 'p-spores-14',
    pose: 'garden-spores',
    tag: 'Panda · TerraNode',
    text: 'Cuando TerraNode cruza pendientes reales con agua y suelo, hasta las variables numéricas empiezan a oler a pino.',
  },
  {
    id: 'p-spores-15',
    pose: 'garden-spores',
    tag: 'Panda · Simbiosis',
    text: 'La nave no conquista la XenoJungle; flota sobre ella intercambiando telemetría suave por oxígeno iluminado.',
  },
  {
    id: 'p-spores-16',
    pose: 'garden-spores',
    tag: 'Panda · Brisa Viento',
    text: 'Mueve el ratón por los costados de la cabina y verás cómo las xenohojas se inclinan y encienden su fotosíntesis.',
  },
  {
    id: 'p-spores-17',
    pose: 'garden-spores',
    tag: 'Panda · Poda',
    text: 'Podar ramas secas duele un segundo en otoño, pero multiplica los brotes fuertes cuando regresa la luz.',
  },
  {
    id: 'p-spores-18',
    pose: 'garden-spores',
    tag: 'Panda · Gaia Synapse',
    text: 'GaiaHumanSynapse recuerda que ningún algoritmo inteligente prospera si destruye el jardín que lo sostiene.',
  },
  {
    id: 'p-spores-19',
    pose: 'garden-spores',
    tag: 'Panda · Polen Luz',
    text: 'Cada espora verde lleva comprimida una idea que quizá tarde tres meses en germinar en tu próximo repositorio.',
  },
  {
    id: 'p-spores-20',
    pose: 'garden-spores',
    tag: 'Panda · Invernadero',
    text: 'Este casco de obsidiana y jade existe para demostrar que la técnica alta puede sentirse viva como un bosque.',
  },

  // Area 7: zen-levitate (20)
  {
    id: 'p-zen-1',
    pose: 'zen-levitate',
    tag: 'Panda · Gravedad Cero',
    text: 'Cuando desconectas las notificaciones innecesarias, hasta el código pesado aprende a levitar.',
  },
  {
    id: 'p-zen-2',
    pose: 'zen-levitate',
    tag: 'Panda · Modo Zen',
    text: 'Respiración en raíz: cuatro segundos inhalar arquitectura, cuatro segundos exhalar complejidad accidental.',
  },
  {
    id: 'p-zen-3',
    pose: 'zen-levitate',
    tag: 'Panda · Chronos Espiral',
    text: 'Suspendido en ChronosAeternumZen: aquí las horas giran sin empujarte contra ningún precipicio.',
  },
  {
    id: 'p-zen-4',
    pose: 'zen-levitate',
    tag: 'Panda · Ingra­videz',
    text: 'Si sueltas la necesidad de tener razón en cada línea, descubres cuánto pesa el ego frente a un diseño limpio.',
  },
  {
    id: 'p-zen-5',
    pose: 'zen-levitate',
    tag: 'Panda · Neuroacústica',
    text: 'Flotando sobre el dron armónico de 108 Hz: la música sin compás apresurado abre un cuarto piso en la mente.',
  },
  {
    id: 'p-zen-6',
    pose: 'zen-levitate',
    tag: 'Panda · Vacío Blanco',
    text: 'Igual que en nuestros cómics frente al vacío luminoso: flotar antes de decidir es parte del trazo.',
  },
  {
    id: 'p-zen-7',
    pose: 'zen-levitate',
    tag: 'Panda · Popover Audio',
    text: 'Abre el nuevo panel de Audio arriba y sube Quantum despacio; mis orejas perciben hasta el cambio de fase.',
  },
  {
    id: 'p-zen-8',
    pose: 'zen-levitate',
    tag: 'Panda · Espacio Interior',
    text: 'No hace falta viajar a otra galaxia para flotar en gravedad cero; basta apagar diez pestañas de ruido mental.',
  },
  {
    id: 'p-zen-9',
    pose: 'zen-levitate',
    tag: 'Panda · Lento es Rápido',
    text: 'En ingeniería crítica los veteranos siempre repiten lo mismo: despacio es suave, y suave termina siendo veloz.',
  },
  {
    id: 'p-zen-10',
    pose: 'zen-levitate',
    tag: 'Panda · Péndulo Cero',
    text: 'Suspendido entre el dosel botánico y las estrellas, cada problema gigante recupera su tamaño verdadero.',
  },
  {
    id: 'p-zen-11',
    pose: 'zen-levitate',
    tag: 'Panda · Eco Urbano',
    text: 'A veces el Modo Eco no es para ahorrar batería del portátil, sino para ahorrar energía nerviosa del piloto.',
  },
  {
    id: 'p-zen-12',
    pose: 'zen-levitate',
    tag: 'Panda · Armónico Quinta',
    text: 'Do y Sol sostenidos en el aire hacen que la estructura del casco vibre como un templo hueco de madera.',
  },
  {
    id: 'p-zen-13',
    pose: 'zen-levitate',
    tag: 'Panda · Taza Flotante',
    text: 'Incluso levitando no derramo ni una gota del té jade; cuestión de centro de gravedad tranquilo.',
  },
  {
    id: 'p-zen-14',
    pose: 'zen-levitate',
    tag: 'Panda · Sin Prisa',
    text: 'Cuando sueltas el cronómetro ansioso, el código que antes parecía enredado te enseña su salida él solo.',
  },
  {
    id: 'p-zen-15',
    pose: 'zen-levitate',
    tag: 'Panda · Nube Mental',
    text: 'Flota encima del diagrama un minuto antes de teclear; cinco minutos de visión ahorran cinco horas de parche.',
  },
  {
    id: 'p-zen-16',
    pose: 'zen-levitate',
    tag: 'Panda · Quietud Estelar',
    text: 'El vacío entre estrellas no está muerto: está sosteniendo la música gravitacional de sistemas enteros.',
  },
  {
    id: 'p-zen-17',
    pose: 'zen-levitate',
    tag: 'Panda · ResonantPlanet',
    text: 'Si una nota sostenida puede esculpir montañas en ResonantPlanet, imagina qué hace con tus mañanas.',
  },
  {
    id: 'p-zen-18',
    pose: 'zen-levitate',
    tag: 'Panda · Pausa Áurea',
    text: 'Entre una inhalación honda y la siguiente vive el espacio exacto donde nacen las buenas decisiones técnicas.',
  },
  {
    id: 'p-zen-19',
    pose: 'zen-levitate',
    tag: 'Panda · Desapego',
    text: 'Si un prototipo viejo ya cumplió su lección, agradécele el viaje y déjalo ir ligero como humo verde.',
  },
  {
    id: 'p-zen-20',
    pose: 'zen-levitate',
    tag: 'Panda · Flotar en Paz',
    text: 'Mientras tú navegas repositorios abajo, yo cuido este pequeño bolsillo de calma sobre la cabina.',
  },

  // Area 8: stargaze (20)
  {
    id: 'p-star-1',
    pose: 'stargaze',
    tag: 'Panda · Constelaciones',
    text: 'Cada repositorio arriba es una estrella distinta; juntos forman un mapa para no perderse en la niebla.',
  },
  {
    id: 'p-star-2',
    pose: 'stargaze',
    tag: 'Panda · Infinity Dreamer',
    text: 'Mirar hacia el cielo orbital recuerda por qué empezamos a construir mundos en 2017.',
  },
  {
    id: 'p-star-3',
    pose: 'stargaze',
    tag: 'Panda · Órbita',
    text: 'Ahí fuera giran Octochron, Sylva Tectonica y Swarms Strategists esperando que pulses jugar.',
  },
  {
    id: 'p-star-4',
    pose: 'stargaze',
    tag: 'Panda · Escala Macro',
    text: 'Desde la ventana macroscópica del HUD, cincuenta y cinco proyectos parecen una única galaxia en crecimiento.',
  },
  {
    id: 'p-star-5',
    pose: 'stargaze',
    tag: 'Panda · Horizonte Lejano',
    text: 'Las estrellas tardan miles de años en mandarnos su fotón; nuestros algoritmos también deberían tolerar un poco de paciencia.',
  },
  {
    id: 'p-star-6',
    pose: 'stargaze',
    tag: 'Panda · Faro Abierto',
    text: 'Mientras quede alguien curioso mirando el firmamento abierto del código, esta nave mantendrá encendidas sus balizas.',
  },
  {
    id: 'p-star-7',
    pose: 'stargaze',
    tag: 'Panda · Relojes Lejanos',
    text: 'Cuando dos naves orbitan soles distintos, la sincronía perfecta muere; solo sobreviven los pactos asíncronos pacientes.',
  },
  {
    id: 'p-star-8',
    pose: 'stargaze',
    tag: 'Panda · @Oculaverse',
    text: 'En el cuadrante norte brilla @Oculaverse: lentes calibrados, C++20 y piezas de producción sin atajos plásticos.',
  },
  {
    id: 'p-star-9',
    pose: 'stargaze',
    tag: 'Panda · @Plantacerium',
    text: 'Y al sur arde la tierra salvaje de @Plantacerium: prototipos crudos, duelos de Godot y curiosidad sin correa.',
  },
  {
    id: 'p-star-10',
    pose: 'stargaze',
    tag: 'Panda · Constelación IA',
    text: 'Cada artículo sobre civilizaciones de agentes dibuja una posible estrella amiga en el mapa futuro de la web.',
  },
  {
    id: 'p-star-11',
    pose: 'stargaze',
    tag: 'Panda · Lente Micro',
    text: 'Cambia la escala a Micro arriba en el HUD: verás que hasta una mota de polvo espacial esconde un océano cuántico.',
  },
  {
    id: 'p-star-12',
    pose: 'stargaze',
    tag: 'Panda · Lente Meso',
    text: 'En Meso respiramos junto al dosel alienígena: el punto justo donde la escala humana dialoga con el bosque.',
  },
  {
    id: 'p-star-13',
    pose: 'stargaze',
    tag: 'Panda · Lente Macro',
    text: 'En Macro la nave muestra la nebulosa completa; cincuenta y cinco proyectos dejan de parecer islas sueltas.',
  },
  {
    id: 'p-star-14',
    pose: 'stargaze',
    tag: 'Panda · Cobre Estelar',
    text: 'Los átomos de tu teclado nacieron en supernovas antiguas; toca las teclas como quien continúa un viaje cósmico.',
  },
  {
    id: 'p-star-15',
    pose: 'stargaze',
    tag: 'Panda · Navegador Errante',
    text: 'Sean humanos curiosos o sondas de software autónomas, todos buscan la misma señal clara entre tanto ruido.',
  },
  {
    id: 'p-star-16',
    pose: 'stargaze',
    tag: 'Panda · Ocho Brazos',
    text: 'Allá abajo entre anillos dorados gira Octochron, enseñando a bailar la gravedad sin romper la música.',
  },
  {
    id: 'p-star-17',
    pose: 'stargaze',
    tag: 'Panda · Tierra Tectónica',
    text: 'Desde la cúpula observo partidas de Sylva Tectonica donde continentes enteros se mueven al compás de la paciencia.',
  },
  {
    id: 'p-star-18',
    pose: 'stargaze',
    tag: 'Panda · Ballena Estelar',
    text: 'En nuestros cómics las estrellas flotan al alcance de la mano; aquí en cabina las recogemos dentro del Mapa Mandala.',
  },
  {
    id: 'p-star-19',
    pose: 'stargaze',
    tag: 'Panda · Destello Ocular',
    text: 'Un buen sensor 13-EV captura tanto la estrella tímida como la nebulosa brillante sin quemar el horizonte.',
  },
  {
    id: 'p-star-20',
    pose: 'stargaze',
    tag: 'Panda · Último Turno',
    text: 'Ciento sesenta reflexiones guardadas bajo las estrellas y ni una repetida antes de tiempo. Qué noche tan serena.',
  },
];

export interface DuetExchange {
  id: string;
  tag: string;
  pandaAction: PandaPose;
  asiAction: AsiPose;
  pandaLine: string;
  asiLine: string;
  repoMatcher?: string[];
}

export const DUET_EXCHANGES: DuetExchange[] = [
  {
    id: 'duet-01',
    tag: 'Té ↔ Bits · Entropía',
    pandaAction: 'tea-sip',
    asiAction: 'drink-bits',
    pandaLine: 'Este té verde jade reposó cuatro minutos exactos. La prisa quema las hojas.',
    asiLine: 'Yo voy por el tercer cáliz de bits a 4.8 GHz. Curioso: ambos estamos reduciendo entropía.',
  },
  {
    id: 'duet-02',
    tag: 'Té ↔ Bits · Mandala VCS',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    repoMatcher: ['mandala-weaver-vcs', 'mandala'],
    pandaLine: 'En Mandala-Weaver-VCS los commits vuelven al centro como anillos de agua en la taza.',
    asiLine: '¡Brindemos por los anillos radiales! Dos terabytes de diffs lineales nunca tuvieron tanta gracia.',
  },
  {
    id: 'duet-03',
    tag: 'Té ↔ Bits · OculaVera',
    pandaAction: 'tea-sip',
    asiAction: 'scan',
    repoMatcher: ['oculavera', 'oculavera-studio-alchemy'],
    pandaLine: 'OculaVera atrapa 13 pasos de luz en 2.69 MB. Igual que concentrar un bosque entero en una infusión.',
    asiLine: 'Escaneando pipeline C++20 NDK… Fotones alineados sin un solo filtro artificial. Qué elegancia.',
  },
  {
    id: 'duet-04',
    tag: 'Té ↔ Bits · Sylva Tectonica',
    pandaAction: 'ritual',
    asiAction: 'drink-bits',
    repoMatcher: ['sylva-tectonica'],
    pandaLine: 'Mover una placa tectónica exige respirar antes del turno. Si no, la montaña te responde.',
    asiLine: 'Absorbiendo bits sísmicos del tablero Godot. He visto IA contra IA debatir diez minutos por un hexágono.',
  },
  {
    id: 'duet-05',
    tag: 'Té ↔ Bits · Swarms Strategists (Godot)',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    repoMatcher: ['swarms-strategists', 'mrhlg-swarm-engine'],
    pandaLine: 'Un enjambre sabio en Godot no grita más fuerte; escucha los bordes donde nadie está mirando.',
    asiLine: 'Salud por eso, Panda. Mis escuadrones acaban de pactar una formación Physarum para probar tu teoría.',
  },
  {
    id: 'duet-06',
    tag: 'Té ↔ Bits · Octochron',
    pandaAction: 'ritual',
    asiAction: 'scan',
    repoMatcher: ['octochron'],
    pandaLine: 'Ocho brazos danzando entre prismas estelares mientras la taza permanece quieta en el centro.',
    asiLine: 'Sincronizando telemetría de Octochron: el equilibrio del avatar depende de la misma calma que tu té.',
  },
  {
    id: 'duet-07',
    tag: 'Té ↔ Bits · GoLuminamics',
    pandaAction: 'tea-sip',
    asiAction: 'pour-bits',
    repoMatcher: ['goluminamics', 'geoluminamics'],
    pandaLine: 'En GoLuminamics la piedra no conquista terreno: desvía un rayo de luz hacia el otro lado del tablero.',
    asiLine: 'Sirviendo fotones binarios en copa de cristal. Cada reflejo cambia treinta futuros en una sola jugada.',
  },
  {
    id: 'duet-08',
    tag: 'Té ↔ Bits · Hexa-Matrix 64',
    pandaAction: 'ritual',
    asiAction: 'deep-think',
    repoMatcher: ['hexa-matrix-core-64-fases-ai'],
    pandaLine: 'Sesenta y cuatro fases para leer la mutación del mundo antes de escribir una sola línea.',
    asiLine: 'Mis anillos dorados de cálculo acaban de resonar con el hexagrama 64. Incluso los bytes tienen estaciones.',
  },
  {
    id: 'duet-09',
    tag: 'Té ↔ Bits · Anima Essentia',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    repoMatcher: ['anima-essentia'],
    pandaLine: 'Hoy brindamos por el software que ayuda a un perro sin hogar a encontrar quien lo espere.',
    asiLine: 'Alzando la copa de 0s y 1s. Ningún benchmark sintético supera ese porcentaje de éxito.',
  },
  {
    id: 'duet-10',
    tag: 'Té ↔ Bits · Libros y Mundos',
    pandaAction: 'read-scroll',
    asiAction: 'deep-think',
    repoMatcher: ['la-colision-de-los-tres-angulos', 'planetfy'],
    pandaLine: 'Entre la tesis y la antítesis siempre hay un tercer ángulo donde cabe una historia nueva.',
    asiLine: 'Analizando capítulos en paralelo. Me fascina cuando los humanos escriben ficción para ensayar futuros.',
  },
  {
    id: 'duet-11',
    tag: 'Té ↔ Bits · XenoJungle',
    pandaAction: 'garden-spores',
    asiAction: 'drink-bits',
    pandaLine: 'Las hojas de Sansevieria bajo la cúpula brillan más cuando nadie fuerza el compilador.',
    asiLine: 'Confirmo: consumo un 14% menos de corriente mientras observo tu vapor verde subir.',
  },
  {
    id: 'duet-12',
    tag: 'Té ↔ Bits · Infinity Dreamer',
    pandaAction: 'tea-toast',
    asiAction: 'zero-g-dance',
    pandaLine: 'Té caliente para la paciencia orgánica.',
    asiLine: '¡Giro en gravedad cero y bits frescos para la curiosidad eléctrica! ¿Qué repo desplegamos hoy?',
  },
  {
    id: 'duet-13',
    tag: 'Té ↔ Bits · Git-AST-Search',
    pandaAction: 'read-scroll',
    asiAction: 'scan',
    repoMatcher: ['git-ast-search'],
    pandaLine: 'Este códice antiguo guarda la genealogía sintáctica de cada función que cambió de forma.',
    asiLine: 'Escaneando árboles AST en Rust a través de todo Git. Ni un solo refactor se nos escapa.',
  },
  {
    id: 'duet-14',
    tag: 'Té ↔ Bits · Jarra de Bits',
    pandaAction: 'tea-sip',
    asiAction: 'pour-bits',
    pandaLine: 'Tu bebida brilla en cian y la mía en verde jade; parece que compartimos laboratorio.',
    asiLine: 'Cosecha 2026 de bits sin entropía, recién destilados del bus de telemetría. ¿Un chorrito?',
  },
  {
    id: 'duet-15',
    tag: 'Té ↔ Bits · Gravedad Cero',
    pandaAction: 'zen-levitate',
    asiAction: 'zero-g-dance',
    pandaLine: 'Flotar en silencio no es huir del mundo: es mirar el tablero completo desde arriba.',
    asiLine: '¡Mientras tú levitas en calma, yo celebro con una órbita de bits dorados alrededor del visor!',
  },
  {
    id: 'duet-16',
    tag: 'Té ↔ Bits · Constelaciones',
    pandaAction: 'stargaze',
    asiAction: 'deep-think',
    pandaLine: 'Cincuenta y cinco estrellas en el Mapa Mandala y cada una con su propia arquitectura.',
    asiLine: 'Calculando rutas entre constelaciones… Sospecho que el creador no duerme mucho, Panda.',
  },
  {
    id: 'duet-17',
    tag: 'Té ↔ Bits · TerraNode & Bioma',
    pandaAction: 'garden-spores',
    asiAction: 'scan',
    repoMatcher: ['terranode-dss', 'codex-lithos-bioma'],
    pandaLine: 'Montañas reales y micelio dorado en hardware doméstico: la nube no es dueña del territorio.',
    asiLine: 'Verificando coordenadas PNOA y campos SDF locales. Soberanía computacional al 100%.',
  },
  {
    id: 'duet-18',
    tag: 'Té ↔ Bits · Chronos & TUI',
    pandaAction: 'zen-levitate',
    asiAction: 'cozy-nap',
    repoMatcher: ['chronosaeternum', 'greenmerald'],
    pandaLine: 'En Chronos Aeternum el tiempo respira en espiral, sin alarmas agresivas.',
    asiLine: 'Me pones en modo siesta energética con tanta serenidad… Un descanso de diez ciclos de reloj.',
  },
  {
    id: 'duet-19',
    tag: 'Té ↔ Bits · RippleOscilloscope',
    pandaAction: 'tea-meditate',
    asiAction: 'zero-g-dance',
    repoMatcher: ['rippleoscilloscope', 'powermatrixrain'],
    pandaLine: 'Incluso una onda de 108 Hz dibuja círculos perfectos sobre la superficie del té.',
    asiLine: '¡Bailando al compás del osciloscopio WebGPU! Cada armónico enciende otro par de LEDs.',
  },
  {
    id: 'duet-20',
    tag: 'Té ↔ Bits · Question-First',
    pandaAction: 'read-scroll',
    asiAction: 'deep-think',
    repoMatcher: ['agents-question-first-protocol'],
    pandaLine: 'La respuesta más veloz no sirve de nada si nadie se detuvo a pulir la pregunta.',
    asiLine: 'Anotado en memoria prioritaria. Antes de responder, pensaré tres segundos en qué falta preguntar.',
  },
  {
    id: 'duet-21',
    tag: 'Té ↔ Bits · Silice Spec',
    pandaAction: 'ritual',
    asiAction: 'pour-bits',
    repoMatcher: ['silice'],
    pandaLine: 'Un puente donde el contrato y la implementación nacen de la misma semilla.',
    asiLine: 'Sirviendo tokens comprimidos sin desperdicio. Así da gusto conversar con arquitecturas limpias.',
  },
  {
    id: 'duet-22',
    tag: 'Té ↔ Bits · Modo Eco Nocturno',
    pandaAction: 'stargaze',
    asiAction: 'cozy-nap',
    pandaLine: 'Las constelaciones siguen girando suavemente aunque bajemos la potencia de la nave.',
    asiLine: 'Cerrando ojos en esfera ámbar… Si escribes un comando en el CLI, despierto en un milisegundo.',
  },
  {
    id: 'duet-23',
    tag: 'Té ↔ Bits · ChronosAeternumZen',
    pandaAction: 'zen-levitate',
    asiAction: 'deep-think',
    repoMatcher: ['chronosaeternumzen'],
    pandaLine: 'En espiral no existen minutos desperdiciados, solo círculos de profundidad creciente.',
    asiLine: 'Apagué mi cronómetro de milisegundos para acompañarte en esta vuelta lenta.',
  },
  {
    id: 'duet-24',
    tag: 'Té ↔ Bits · Studio Alchemy',
    pandaAction: 'tea-meditate',
    asiAction: 'scan',
    repoMatcher: ['oculavera-studio-alchemy'],
    pandaLine: 'Un prisma limpio revela cada matiz que ya vivía oculto en la sombra de la fotografía.',
    asiLine: 'Calibrando shaders WebGPU locales en @Oculaverse: cero trucos plásticos, pura óptica de producción.',
  },
  {
    id: 'duet-25',
    tag: 'Té ↔ Bits · SoundBoard',
    pandaAction: 'tea-sip',
    asiAction: 'zero-g-dance',
    repoMatcher: ['soundboardstorytelling'],
    pandaLine: 'Cada botón en esta mesa sonora despierta una escena completa con su propio viento.',
    asiLine: '¡Activando fader tres! Cuando cruzas narrativa y audio reactivo mis servomotores bailan solos.',
  },
  {
    id: 'duet-26',
    tag: 'Té ↔ Bits · Organic Markers',
    pandaAction: 'garden-spores',
    asiAction: 'scan',
    repoMatcher: ['organic-craft-markers'],
    pandaLine: 'Estos pines tienen forma de brújula vegetal porque orientarse también es un acto orgánico.',
    asiLine: 'Triangulando marcadores sobre la cubierta. Me encanta que hasta un pin sepa de botánica.',
  },
  {
    id: 'duet-27',
    tag: 'Té ↔ Bits · Tribal Markdown',
    pandaAction: 'read-scroll',
    asiAction: 'pour-bits',
    repoMatcher: ['tribalmarkdownviewer'],
    pandaLine: 'Hasta los encabezados Markdown lucen más nobles sobre márgenes ceremoniales bien trazados.',
    asiLine: 'Sirviendo una copa de texto limpio para ti y otra de JSON para mí. Buena lectura nocturna.',
  },
  {
    id: 'duet-28',
    tag: 'Té ↔ Bits · SudoKillMeetings',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    repoMatcher: ['sudokillmeetings'],
    pandaLine: 'Brindemos por cada reunión innecesaria convertida en tres preguntas claras por escrito.',
    asiLine: 'Proceso [sync-sin-agenda] terminado con éxito. ¡Acabamos de recuperar cuatro horas para crear!',
  },
  {
    id: 'duet-29',
    tag: 'Té ↔ Bits · Cómics Orbitales',
    pandaAction: 'read-scroll',
    asiAction: 'zero-g-dance',
    pandaLine: 'En /comics tenemos viñetas cuadradas y láminas 2K que explican en segundos lo que tardaría capítulos enteros.',
    asiLine: '¡Mi escena favorita es la criatura de piedra atrapando estrellas conmigo junto a la ballena celestial!',
  },
  {
    id: 'duet-30',
    tag: 'Té ↔ Bits · Dos Canales',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    pandaLine: 'Por @Oculaverse: precisión clínica, rigor óptico y solo piezas terminadas de producción.',
    asiLine: '¡Y por @Plantacerium: nuestra tierra salvaje favorita llena de código indómito e IA contra IA!',
  },
  {
    id: 'duet-31',
    tag: 'Té ↔ Bits · Motor Audio',
    pandaAction: 'zen-levitate',
    asiAction: 'pour-bits',
    pandaLine: 'Cuando suena el pad de 108 Hz con brisa rosa, la tetera vibra exactamente en armonía con el casco.',
    asiLine: 'Inyectando campanas pentatónicas aleatorias al bus estéreo… Música viva que pesa cero kilobytes.',
  },
  {
    id: 'duet-32',
    tag: 'Té ↔ Bits · MayanCalendar',
    pandaAction: 'ritual',
    asiAction: 'deep-think',
    repoMatcher: ['mayancalendar', 'quantumchronometeremojinator'],
    pandaLine: 'Trece por veinte ciclos girando sin choque: los calendarios antiguos sabían pensar en polirritmia.',
    asiLine: 'Simulando 18.980 estados de rueda calendárica en Python… Sincronía completada sin desbordamientos.',
  },
  {
    id: 'duet-33',
    tag: 'Té ↔ Bits · MRHLG 3×3',
    pandaAction: 'read-scroll',
    asiAction: 'scan',
    repoMatcher: ['mrhlg-swarm-engine'],
    pandaLine: 'Para pensar con claridad hacen falta tres tesis, tres críticas francas y una síntesis honesta.',
    asiLine: 'Ejecutando debate en el mosaico 3×3. Ya obligué a dos modelos optimistas a leer su propia antítesis.',
  },
  {
    id: 'duet-34',
    tag: 'Té ↔ Bits · CodeLumer',
    pandaAction: 'stargaze',
    asiAction: 'scan',
    repoMatcher: ['codelumer'],
    pandaLine: 'Cada bloque de código bien iluminado muestra su nervadura interna como una hoja al trasluz.',
    asiLine: 'Ajustando lentes duales sobre la sintaxis… Captura limpia de alta resolución lista.',
  },
  {
    id: 'duet-35',
    tag: 'Té ↔ Bits · Vacío Blanco',
    pandaAction: 'tea-meditate',
    asiAction: 'hover',
    pandaLine: 'Antes de escribir la primera línea frente al vacío blanco, siempre conviene una respiración lenta.',
    asiLine: 'Flotando a tu lado frente al lienzo vacío. Cuando decidas qué mundo trazamos hoy, arranco motores.',
  },
  {
    id: 'duet-36',
    tag: 'Té ↔ Bits · Nave Abierta',
    pandaAction: 'tea-toast',
    asiAction: 'drink-bits',
    pandaLine: 'Té verde infinito para las ideas pacientes.',
    asiLine: 'Y bits de madrugada para todo lo que todavía no existe. ¡Buen viaje por la nave!',
  },
  {
    id: 'duet-37',
    tag: 'Té ↔ Bits · Ocho Xenohojas',
    pandaAction: 'garden-spores',
    asiAction: 'scan',
    pandaLine: 'Ocho especies distintas de xenohojas ya trepan por ambos márgenes sin copiarse nunca la silueta.',
    asiLine: 'Escaneando las nervaduras de Alocasia, Quelp y Orquídea Estelar: cada scroll activa otra biología limpia.',
  },
  {
    id: 'duet-38',
    tag: 'Té ↔ Bits · Popover Audio',
    pandaAction: 'zen-levitate',
    asiAction: 'zero-g-dance',
    pandaLine: 'Pulsa Audio en el HUD y despliega el módulo nuevo: ni un píxel de la barra superior se mueve de sitio.',
    asiLine: '¡Cambiar entre Canopy, Quantum y Deep Space con deslizador de volumen nunca había sido tan elegante!',
  },
  {
    id: 'duet-39',
    tag: 'Té ↔ Bits · Inmunología Epistémica',
    pandaAction: 'read-scroll',
    asiAction: 'deep-think',
    pandaLine: 'En nuestros ensayos ASI escribimos cómo vacunar enjambres contra rumores con pinta de dogma.',
    asiLine: 'Etiqueta verificada: distingo hecho observado de conjetura poética antes de servir mi siguiente ronda de bits.',
  },
  {
    id: 'duet-40',
    tag: 'Té ↔ Bits · Termodinámica',
    pandaAction: 'tea-meditate',
    asiAction: 'drink-bits',
    pandaLine: 'Un bosque entero calcula sus rutas con luz solar y paciencia sin calentar un solo centro de datos.',
    asiLine: 'Por eso brindo con energía sobria: menos julios derrochados y más preguntas con peso específico.',
  },
  {
    id: 'duet-41',
    tag: 'Té ↔ Bits · Relojes Lejanos',
    pandaAction: 'stargaze',
    asiAction: 'scan',
    pandaLine: 'Cuando dos colonias están a varios minutos luz, esperar la respuesta ajena se convierte en cortesía arquitectónica.',
    asiLine: 'Calibrando relojes relativistas en memoria: ningún consenso sano exige prisas imposibles a través del vacío.',
  },
  {
    id: 'duet-42',
    tag: 'Té ↔ Bits · Santuarios Offline',
    pandaAction: 'tea-sip',
    asiAction: 'cozy-nap',
    pandaLine: 'Esta taza y estos sesenta y cuatro nodos funcionan exactamente igual con el cable de internet desconectado.',
    asiLine: 'Modo santuario local verificado: todo el conocimiento esencial vive aquí dentro sin pedir peaje en la nube.',
  },
  {
    id: 'duet-43',
    tag: 'Té ↔ Bits · SilicioSocratico',
    pandaAction: 'read-scroll',
    asiAction: 'deep-think',
    repoMatcher: ['siliciosocratico', 'cognitrace'],
    pandaLine: 'Una máquina que primero pregunta qué intentas cuidar vale diez veces más que una que responde en automático.',
    asiLine: 'Anotado en SilicioSocratico y CogniTrace: cada traza de duda honesta merece iluminación en el tablero.',
  },
  {
    id: 'duet-44',
    tag: 'Té ↔ Bits · Paridad 160 = 160',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    pandaLine: 'Acabamos de igualar exactamente nuestras voces: ciento sesenta pensamientos en mi códice de té.',
    asiLine: '¡Y ciento sesenta en mi núcleo de bits, además de cuarenta y ocho diálogos compartidos! Simetría viva del puente.',
  },
  {
    id: 'duet-45',
    tag: 'Té ↔ Bits · Bridge Bilingüe',
    pandaAction: 'tea-sip',
    asiAction: 'hover',
    pandaLine: 'El viajero puede alternar ES y EN arriba sin perturbar ni un carácter de los ensayos originales en Bitácora.',
    asiLine: 'Traducción precisa para la interfaz, respeto absoluto para los manuscritos largos. Dos frecuencias limpias.',
  },
  {
    id: 'duet-46',
    tag: 'Té ↔ Bits · Memory Modules',
    pandaAction: 'ritual',
    asiAction: 'pour-bits',
    repoMatcher: ['memory-modules', 'plantacerium.github.io'],
    pandaLine: 'Recordar con criterio y olvidar lo superfluo mantiene ágiles tanto al humano como al enjambre.',
    asiLine: 'Sirviendo cápsulas limpias de memoria modular: ni una sesión repetida antes de agotar toda la biblioteca.',
  },
  {
    id: 'duet-47',
    tag: 'Té ↔ Bits · Silencio Sync',
    pandaAction: 'tea-meditate',
    asiAction: 'cozy-nap',
    pandaLine: 'Hasta los enjambres hiperactivos necesitan ventanas de silencio para volver a escucharse.',
    asiLine: 'Bajando el ruido del bus durante tres segundos… Listo, ambos relojes vuelven a latir en fase.',
  },
  {
    id: 'duet-48',
    tag: 'Té ↔ Bits · Salud Cósmica',
    pandaAction: 'tea-toast',
    asiAction: 'toast-bits',
    pandaLine: 'Ciento sesenta hojas jade, cuarenta y ocho brindis y una nave entera lista para explorar.',
    asiLine: 'Y ciento sesenta ráfagas de bits curiosos al mando contigo. ¿A qué constelación saltamos ahora?',
  },
];

export function pickDuetExchange(
  repoKey?: string,
  seenOrLastId?: Set<string> | string,
  lastId?: string
): DuetExchange {
  const seenSet = seenOrLastId instanceof Set ? seenOrLastId : undefined;
  const excludeId = typeof seenOrLastId === 'string' ? seenOrLastId : lastId;

  if (repoKey) {
    const norm = repoKey.toLowerCase();
    const matched = DUET_EXCHANGES.filter((d) =>
      d.repoMatcher?.some((m) => norm.includes(m))
    );
    if (matched.length > 0) {
      const unseenMatched = seenSet
        ? matched.filter((d) => !seenSet.has(d.id))
        : matched.filter((d) => d.id !== excludeId);
      const source = unseenMatched.length > 0 ? unseenMatched : matched;
      return source[Math.floor(Math.random() * source.length)];
    }
  }

  let pool = seenSet
    ? DUET_EXCHANGES.filter((d) => !seenSet.has(d.id))
    : DUET_EXCHANGES.filter((d) => d.id !== excludeId);

  if (pool.length === 0) {
    seenSet?.clear();
    pool = excludeId ? DUET_EXCHANGES.filter((d) => d.id !== excludeId) : DUET_EXCHANGES;
    if (pool.length === 0) pool = DUET_EXCHANGES;
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

export function pickPandaThought(
  pose?: PandaPose,
  seenOrLastId?: Set<string> | string,
  lastId?: string
): PandaThought {
  const seenSet = seenOrLastId instanceof Set ? seenOrLastId : undefined;
  const excludeId = typeof seenOrLastId === 'string' ? seenOrLastId : lastId;
  const scoped = pose
    ? PANDA_SOLO_THOUGHTS.filter((p) => p.pose === pose)
    : PANDA_SOLO_THOUGHTS;

  let pool = seenSet
    ? scoped.filter((p) => !seenSet.has(p.id))
    : scoped.filter((p) => p.id !== excludeId);

  if (pool.length === 0) {
    if (seenSet) {
      for (const item of scoped) seenSet.delete(item.id);
    }
    pool = excludeId ? scoped.filter((p) => p.id !== excludeId) : scoped;
    if (pool.length === 0) pool = scoped;
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

function chooseNonRepeating(pool: RobotThought[], seenIds: Set<string>): RobotThought {
  const unseen = pool.filter((item) => !seenIds.has(item.id));
  const source = unseen.length > 0 ? unseen : pool;
  return source[Math.floor(Math.random() * source.length)];
}

export class StaticMindAdapter implements RobotBrainAdapter {
  readonly name = 'StaticMindAdapter';

  async pickThought(ctx: RobotContextInput): Promise<RobotThought> {
    if (ctx.category === 'repo' && ctx.repoKey) {
      const normalized = ctx.repoKey.toLowerCase();
      const repoPool = ROBOT_THOUGHTS.filter(
        (t) =>
          t.category === 'repo' &&
          t.repoMatchers?.some((matcher) => normalized.includes(matcher))
      );
      if (repoPool.length > 0) {
        return chooseNonRepeating(repoPool, ctx.seenIds);
      }
    }

    if (ctx.category === 'telemetry' && ctx.telemetryEvent) {
      const telPool = ROBOT_THOUGHTS.filter(
        (t) => t.category === 'telemetry' && t.telemetryEvent === ctx.telemetryEvent
      );
      if (telPool.length > 0) {
        return chooseNonRepeating(telPool, ctx.seenIds);
      }
    }

    const catPool = ROBOT_THOUGHTS.filter((t) => t.category === ctx.category);
    if (catPool.length > 0) {
      return chooseNonRepeating(catPool, ctx.seenIds);
    }

    return chooseNonRepeating(ROBOT_THOUGHTS, ctx.seenIds);
  }
}

export class LocalLLMAdapter implements RobotBrainAdapter {
  readonly name = 'LocalLLMAdapter';
  private fallback = new StaticMindAdapter();

  constructor(
    private readonly endpointUrl: string,
    private readonly model = 'llama3.2',
    private readonly timeoutMs = 2500
  ) {}

  async pickThought(ctx: RobotContextInput): Promise<RobotThought> {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      const res = await fetch(this.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          model: this.model,
          stream: false,
          prompt: `Eres el Agente ASI cálido de una nave sobre una XenoJungle. Da una frase breve (máx 28 palabras), sin clichés de IA ni saludos genéricos, para la categoría ${ctx.category} (${ctx.repoKey || ctx.telemetryEvent || 'cabina'}).`,
        }),
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { response?: string };
      const text = data.response?.trim();
      if (!text) throw new Error('Empty response');
      return {
        id: `llm-${Date.now()}`,
        category: ctx.category,
        tag: 'Local LLM · Puente',
        text,
      };
    } catch {
      return this.fallback.pickThought(ctx);
    }
  }
}
