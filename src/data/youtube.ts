export interface YoutubeChannel {
  handle: '@Plantacerium' | '@Oculaverse';
  name: string;
  identityBadge: string;
  tagline: string;
  url: string;
  focus: string;
  highlights: string[];
  avatarUrl: string;
  accentColor: string;
  topics: string[];
}

export interface YoutubeTransmission {
  id: string;
  posterUrl: string;
  title: string;
  channelHandle: '@Oculaverse' | '@Plantacerium';
  channelUrl: string;
  category: string;
  summary: string;
  relatedRoute?: string;
  relatedLabel?: string;
}

export const YOUTUBE_CHANNELS: YoutubeChannel[] = [
  {
    handle: '@Oculaverse',
    name: 'Oculaverse Visual Studio',
    identityBadge: 'ESTILO PROFESIONAL · SOLO PRODUCCIÓN',
    tagline: 'Cinematografía Computacional · Pipelines de Estudio · C++20 & WebGPU',
    url: 'https://www.youtube.com/@Oculaverse',
    focus:
      'Canal estrictamente de producción y acabado profesional. Aquí viven las piezas definitivas: cinematografía móvil determinista con OculaVera (Camera2 NDK + C++20 13-EV), revelado científico en OculaVera Studio Alchemy, secuencias orbitales calibradas de Octochron en 3D y visuales acústicos de alta precisión sin bocetos sin pulir.',
    highlights: [
      'Capturas RAW/DNG reales de OculaVera Engine con fusión OMAX e IRIS 13-EV.',
      'Flujos completos de color y revelado local en WebGPU + Rust/Tauri.',
      'Renders finales 3D y visuales armónicos listos para exhibición.',
    ],
    avatarUrl: '/assets/oculavera/OCULAVERA_1786619513062.jpg',
    accentColor: '#F5B056',
    topics: ['Solo Producción', 'OculaVera 13-EV', 'C++20 NDK', 'WebGPU Studio', 'Renders 3D'],
  },
  {
    handle: '@Plantacerium',
    name: 'Plantacerium Wild Lab',
    identityBadge: 'TIERRA SALVAJE · LABORATORIO INDÓMITO',
    tagline: 'Experimentos Crudos · Juegos Godot · Agentes IA · Música Generativa',
    url: 'https://www.youtube.com/@Plantacerium',
    focus:
      'Una tierra salvaje donde la curiosidad manda sin guion corporativo. Prototipos indómitos en vivo, enfrentamientos IA contra IA en Sylva Tectonica y Swarms Strategists (Godot), cartografía radial en Rust con Mandala-Weaver-VCS, simulaciones bio-inspiradas de Physarum, cómics generativos y paisajes neuroacústicos experimentales.',
    highlights: [
      'Partidas sin filtro de IA contra IA en Godot y estrategias de enjambres.',
      'Hardware doméstico soberano, terrenos PNOA y prototipos salvajes en Rust/Python.',
      'Sesiones de código vivo, libros especulativos y exploración sónica.',
    ],
    avatarUrl: '/Plantacerium.png',
    accentColor: '#2EE59D',
    topics: ['Tierra Salvaje', 'Godot IA vs IA', 'Rust & AST', 'Physarum & Terreno', 'Neuroacústica'],
  },
];

export const YOUTUBE_TRANSMISSIONS: YoutubeTransmission[] = [
  // Fila 1: @Oculaverse — Estilo Profesional · Solo Producción
  {
    id: 'oculavera-13ev-prod',
    posterUrl: '/assets/oculavera/OCULAVERA_1786624102903.jpg',
    title: 'OculaVera 13-EV · Cinematografía Computacional',
    channelHandle: '@Oculaverse',
    channelUrl: 'https://www.youtube.com/@Oculaverse',
    category: 'Producción · Óptica',
    summary: 'Captura determinista en 2.69 MB con fusión multi-frame OMAX, Drizzle y control manual puro.',
    relatedRoute: '/oculavera',
    relatedLabel: 'Explorar OculaVera',
  },
  {
    id: 'oculavera-alchemy-prod',
    posterUrl: '/assets/repos/Oculavera-Studio-Alchemy.svg',
    title: 'Studio Alchemy · Revelado WebGPU y Color',
    channelHandle: '@Oculaverse',
    channelUrl: 'https://www.youtube.com/@Oculaverse',
    category: 'Producción · WebGPU',
    summary: 'Pipeline local en Rust, Tauri y shaders WebGPU para transformar negativos RAW con latencia mínima.',
    relatedRoute: '/blog/oculavera-studio-alchemy-webgpu-revelado',
    relatedLabel: 'Leer Bitácora',
  },
  {
    id: 'octochron-orbital-prod',
    posterUrl: '/assets/Octochron/Avatar_flying_through_deep_space_202608161404.jpeg',
    title: 'Octochron 3D · Secuencias Orbitales',
    channelHandle: '@Oculaverse',
    channelUrl: 'https://www.youtube.com/@Oculaverse',
    category: 'Producción · 3D',
    summary: 'Trayectorias prismáticas, mudras de ocho brazos y dispersión atmosférica calibrada en 3D.',
    relatedRoute: '/octochron',
    relatedLabel: 'Lanzar Octochron',
  },
  {
    id: 'ripple-oscilloscope-prod',
    posterUrl: '/assets/repos/RippleOscilloscope.svg',
    title: 'RippleOscilloscope · Fósforo & FFT en WGPU',
    channelHandle: '@Oculaverse',
    channelUrl: 'https://www.youtube.com/@Oculaverse',
    category: 'Producción · Audio Visual',
    summary: 'Trazado armónico en tiempo real que convierte señal de audio en geometría luminosa estable.',
    relatedRoute: '/blog/ripple-oscilloscope-power-matrix-rain-webgpu',
    relatedLabel: 'Ver Ingeniería',
  },

  // Fila 2: @Plantacerium — Tierra Salvaje · Laboratorio Indómito
  {
    id: 'swarms-sylva-wild',
    posterUrl: '/assets/generated/game-swarms-strategists.jpg',
    title: 'Swarms & Sylva Tectonica (Godot) — IA vs IA',
    channelHandle: '@Plantacerium',
    channelUrl: 'https://www.youtube.com/@Plantacerium',
    category: 'Tierra Salvaje · Godot',
    summary: 'Enjambres tácticos autónomos y placas tectónicas vivas chocando sin intervención humana.',
    relatedRoute: '/games',
    relatedLabel: 'Entrar en /games',
  },
  {
    id: 'mandala-ast-wild',
    posterUrl: '/assets/generated/card-mandala-vcs.jpg',
    title: 'Mandala-Weaver-VCS & Minería AST en Rust',
    channelHandle: '@Plantacerium',
    channelUrl: 'https://www.youtube.com/@Plantacerium',
    category: 'Tierra Salvaje · Rust',
    summary: 'Versionado radial concéntrico y búsqueda sintáctica a través de todo el árbol histórico de Git.',
    relatedRoute: '/blog/mandala-weaver-vcs-arquitectura-radial',
    relatedLabel: 'Leer Bitácora',
  },
  {
    id: 'bioma-terranode-wild',
    posterUrl: '/assets/generated/card-codex-bioma.jpg',
    title: 'Physarum, TerraNode PNOA & Soberanía Local',
    channelHandle: '@Plantacerium',
    channelUrl: 'https://www.youtube.com/@Plantacerium',
    category: 'Tierra Salvaje · Bio-Sim',
    summary: 'Quimiotaxis orgánica y mapas de elevación real ejecutándose en hardware doméstico sin nube.',
    relatedRoute: '/blog/terranode-dss-soberania-topografica-pnoa-ollama',
    relatedLabel: 'Leer Crónica',
  },
  {
    id: 'comics-neuro-wild',
    posterUrl: '/comics/Creatures_riding_sky_whale_89b90423_2K.jpg',
    title: 'Cómics Orbitales, Libros & Paisajes Sonoros',
    channelHandle: '@Plantacerium',
    channelUrl: 'https://www.youtube.com/@Plantacerium',
    category: 'Tierra Salvaje · Mundos',
    summary: 'Fábulas visuales de criaturas, robots e improvisación neuroacústica fuera de toda plantilla.',
    relatedRoute: '/comics',
    relatedLabel: 'Abrir /comics',
  },
];
