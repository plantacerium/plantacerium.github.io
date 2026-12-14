export type SiteLang = 'es' | 'en';

const LANG_STORAGE_KEY = 'plantacerium:lang';

export const UI_COPY: Record<SiteLang, Record<string, string>> = {
  es: {
    // HUD & Footer
    'hud.eco_title': 'Alternar Modo Eco / 3D Completo',
    'hud.audio_title': 'Paisaje Neuroacústico Generativo (Web Audio API)',
    'hud.cmd_title': 'Abrir Puente de Mando (Ctrl+K)',
    'audio.panel_title': '// MOTOR NEUROACÚSTICO WEB AUDIO',
    'audio.play': '▶ Activar Síntesis',
    'audio.mute': '■ Silenciar Motor',
    'audio.volume': 'Volumen',
    'footer.sub':
      'Observatorio orbital de código abierto, fotografía computacional, bio-simulación y protocolo Agent-First.',
    'footer.copy': 'Plantacerium. Código, botánica y telemetría abierta.',

    // Homepage Hero
    'hero.lead':
      'Desde 2017 forjando herramientas soberanas en Rust, C++20, Python, TypeScript, Godot y literatura especulativa. Escribe cualquier repositorio en el CLI inferior para desplegar su ficha visual única.',
    'hero.cta_cli': 'Abrir CLI ({count} Repos)',
    'hero.cta_comics': 'Comics (25)',
    'hero.cta_blogs': 'Blogs ({count})',
    'hero.cta_palette': '⌘K Paleta',
    'hero.tea_bits': '✦ Brindis: Panda (Té) ↔ Agente ASI (Bits)',

    // CLI & Mandala Deck
    'cli.tag': '// SEARCH & CLI INTERACTIVE DECK · {count} REPOSITORIOS',
    'cli.title_a': 'Comandos de Cabina &',
    'cli.title_b': 'Cards Únicas',
    'cli.placeholder':
      'Escribe un repo (ej. OculaVera, Swarms-Strategists, Mandala-Weaver-VCS) o comando L2 (inspect, tea-bits, asi-think)...',
    'cli.exec': 'Ejecutar ↵',
    'cli.ready':
      '> ready · todos los {count} repositorios visibles abajo · pulsa cualquiera o escribe su nombre + Enter',
    'cli.all_repos': 'Todas ({count})',
    'cli.l1_label':
      'L1 · TODOS LOS REPOSITORIOS ({count}) — pulsa o escribe su nombre para desplegar su card única',
    'cli.l2_prefix': 'L2 · ACCIONES SOBRE',
    'cli.l2_hint_inspect': 'telemetría profunda',
    'cli.l2_hint_asi_talk': 'invocar Agente ASI',
    'cli.l2_hint_tea_bits': 'brindis Panda ↔ ASI',
    'cli.l2_hint_theme_sync': 'sincronizar atmósfera',
    'cli.l2_hint_card_png': 'exportar PNG',
    'cli.l2_hint_copy_md': 'copiar Markdown',
    'cli.l2_hint_pin': 'fijar / comparar',
    'cli.l2_hint_open': 'abrir nodo',
    'cli.l2_hint_panda_tea': 'Panda bebe té',
    'cli.l2_hint_asi_dance': 'ASI celebra',
    'cli.pinned_tag': '// CARDS FIJADAS PARA COMPARACIÓN VISUAL',
    'cli.clear_pinned': 'Limpiar fijadas',
    'mandala.tag': '// CONSTELACIÓN RADIAL MANDALA · {count} NODOS EN 6 ANILLOS',
    'mandala.title': 'Mapa Orbital de Repositorios — Clic en cualquier nodo para desplegar su card arriba',
    'mandala.toggle_hide': 'Ocultar Mapa Mandala',
    'mandala.toggle_show': 'Mostrar Mapa Mandala',

    // YouTube Audiovisual Studio
    'yt.eyebrow': '// ESTUDIO AUDIOVISUAL · DOS ECOSISTEMAS COMPLEMENTARIOS',
    'yt.heading_a': 'Estudio Audiovisual:',
    'yt.lead':
      'Rigor óptico de producción en @Oculaverse y experimentación abierta sin domesticar en @Plantacerium. Dos frecuencias distintas para enseñar el resultado final y el barro creativo del laboratorio.',
    'yt.ch_oculaverse_badge': 'ESTILO PROFESIONAL · SOLO PRODUCCIÓN',
    'yt.ch_oculaverse_tagline': 'Cinematografía Computacional · Pipelines de Estudio · C++20 & WebGPU',
    'yt.ch_oculaverse_focus':
      'Canal estrictamente de producción y acabado profesional. Aquí viven las piezas definitivas: cinematografía móvil determinista con OculaVera (Camera2 NDK + C++20 13-EV), revelado científico en OculaVera Studio Alchemy, secuencias orbitales calibradas de Octochron en 3D y visuales acústicos de alta precisión sin bocetos sin pulir.',
    'yt.ch_oculaverse_h1': 'Capturas RAW/DNG reales de OculaVera Engine con fusión OMAX e IRIS 13-EV.',
    'yt.ch_oculaverse_h2': 'Flujos completos de color y revelado local en WebGPU + Rust/Tauri.',
    'yt.ch_oculaverse_h3': 'Renders finales 3D y visuales armónicos listos para exhibición.',
    'yt.ch_oculaverse_cta': '▶ Explorar @Oculaverse en YouTube',

    'yt.ch_plantacerium_badge': 'TIERRA SALVAJE · LABORATORIO INDÓMITO',
    'yt.ch_plantacerium_tagline': 'Experimentos Crudos · Juegos Godot · Agentes IA · Música Generativa',
    'yt.ch_plantacerium_focus':
      'Una tierra salvaje donde la curiosidad manda sin guion corporativo. Prototipos indómitos en vivo, enfrentamientos IA contra IA en Sylva Tectonica y Swarms Strategists (Godot), cartografía radial en Rust con Mandala-Weaver-VCS, simulaciones bio-inspiradas de Physarum, cómics generativos y paisajes neuroacústicos experimentales.',
    'yt.ch_plantacerium_h1': 'Partidas sin filtro de IA contra IA en Godot y estrategias de enjambres.',
    'yt.ch_plantacerium_h2': 'Hardware doméstico soberano, terrenos PNOA y prototipos salvajes en Rust/Python.',
    'yt.ch_plantacerium_h3': 'Sesiones de código vivo, libros especulativos y exploración sónica.',
    'yt.ch_plantacerium_cta': '▶ Explorar @Plantacerium en YouTube',

    // 8 YouTube Showcase Cards
    'yt.card_0_cat': 'Producción · Óptica',
    'yt.card_0_title': 'OculaVera 13-EV · Cinematografía Computacional',
    'yt.card_0_sum': 'Captura determinista en 2.69 MB con fusión multi-frame OMAX, Drizzle y control manual puro.',
    'yt.card_0_rel': 'Explorar OculaVera',
    'yt.card_1_cat': 'Producción · WebGPU',
    'yt.card_1_title': 'Studio Alchemy · Revelado WebGPU y Color',
    'yt.card_1_sum': 'Pipeline local en Rust, Tauri y shaders WebGPU para transformar negativos RAW con latencia mínima.',
    'yt.card_1_rel': 'Leer Bitácora',
    'yt.card_2_cat': 'Producción · 3D',
    'yt.card_2_title': 'Octochron 3D · Secuencias Orbitales',
    'yt.card_2_sum': 'Trayectorias prismáticas, mudras de ocho brazos y dispersión atmosférica calibrada en 3D.',
    'yt.card_2_rel': 'Lanzar Octochron',
    'yt.card_3_cat': 'Producción · Audio Visual',
    'yt.card_3_title': 'RippleOscilloscope · Fósforo & FFT en WGPU',
    'yt.card_3_sum': 'Trazado armónico en tiempo real que convierte señal de audio en geometría luminosa estable.',
    'yt.card_3_rel': 'Ver Ingeniería',
    'yt.card_4_cat': 'Tierra Salvaje · Godot',
    'yt.card_4_title': 'Swarms & Sylva Tectonica (Godot) — IA vs IA',
    'yt.card_4_sum': 'Enjambres tácticos autónomos y placas tectónicas vivas chocando sin intervención humana.',
    'yt.card_4_rel': 'Entrar en /games',
    'yt.card_5_cat': 'Tierra Salvaje · Rust',
    'yt.card_5_title': 'Mandala-Weaver-VCS & Minería AST en Rust',
    'yt.card_5_sum': 'Versionado radial concéntrico y búsqueda sintáctica a través de todo el árbol histórico de Git.',
    'yt.card_5_rel': 'Leer Bitácora',
    'yt.card_6_cat': 'Tierra Salvaje · Bio-Sim',
    'yt.card_6_title': 'Physarum, TerraNode PNOA & Soberanía Local',
    'yt.card_6_sum': 'Quimiotaxis orgánica y mapas de elevación real ejecutándose en hardware doméstico sin nube.',
    'yt.card_6_rel': 'Leer Crónica',
    'yt.card_7_cat': 'Tierra Salvaje · Mundos',
    'yt.card_7_title': 'Cómics Orbitales, Libros & Paisajes Sonoros',
    'yt.card_7_sum': 'Fábulas visuales de criaturas, robots e improvisación neuroacústica fuera de toda plantilla.',
    'yt.card_7_rel': 'Abrir /comics',

    // Homepage Blogs & Agent-First Strip (titles of blog posts stay in Spanish)
    'blogs.eyebrow': '// BITÁCORAS & FRECUENCIA DE ENJAMBRES',
    'blogs.heading_a': 'Transmisiones para',
    'blogs.heading_b': 'Humanos y Agentes',
    'blogs.lead':
      'Diarios técnicos enlazados a repositorios y ensayos sobre epistemología de enjambres, té, bits y morfogénesis bio-inspirada.',
    'blogs.cta': 'Ver Archivo Completo ({count})',
    'agent.eyebrow': '// PROTOCOLO DE INTEROPERABILIDAD ABIERTA',
    'agent.title': 'Capa Agent-First & Evidencialidad',
    'agent.desc':
      'Todo el catálogo de repositorios y el corpus completo de ensayos se compilan estáticamente en Markdown limpio y JSON semántico con trazabilidad epistémica.',

    // Panda & ASI Companions
    'panda.hint': '8 Poses · Clic en el Panda',
    'panda.act_tea': 'Beber Té',
    'panda.act_meditate': 'Meditar',
    'panda.act_ritual': 'Ritual 64',
    'panda.act_scroll': 'Leer Códice',
    'panda.act_spores': 'Esporas',
    'panda.act_zen': 'Levitar',
    'panda.act_stars': 'Estrellas',
    'asi.btn_panda': 'Té ↔ Bits',
    'asi.btn_bits': 'Beber Bits',
    'asi.btn_think': 'Pensar',
    'asi.btn_dance': 'Celebrar',
    'asi.btn_nonlinear': 'Señal No Lineal',
  },

  en: {
    // HUD & Footer
    'hud.eco_title': 'Toggle Eco Mode / Full 3D',
    'hud.audio_title': 'Generative Neuroacoustic Synth (Web Audio API)',
    'hud.cmd_title': 'Open Command Bridge (Ctrl+K)',
    'audio.panel_title': '// WEB AUDIO NEUROACOUSTIC ENGINE',
    'audio.play': '▶ Start Synthesis',
    'audio.mute': '■ Mute Engine',
    'audio.volume': 'Volume',
    'footer.sub':
      'Orbital open-source observatory for computational photography, bio-simulation, Godot worlds, and Agent-First protocols.',
    'footer.copy': 'Plantacerium. Code, botany, and open telemetry.',

    // Homepage Hero
    'hero.lead':
      'Forging sovereign tools since 2017 across Rust, C++20, Python, TypeScript, Godot, and speculative fiction. Type any repository in the CLI below to deploy its bespoke visual card.',
    'hero.cta_cli': 'Open CLI ({count} Repos)',
    'hero.cta_comics': 'Comics (25)',
    'hero.cta_blogs': 'Blogs ({count})',
    'hero.cta_palette': '⌘K Palette',
    'hero.tea_bits': '✦ Toast: Panda (Tea) ↔ ASI Agent (Bits)',

    // CLI & Mandala Deck
    'cli.tag': '// SEARCH & CLI INTERACTIVE DECK · {count} REPOSITORIES',
    'cli.title_a': 'Bridge Commands &',
    'cli.title_b': 'Bespoke Cards',
    'cli.placeholder':
      'Type a repo (e.g. OculaVera, Swarms-Strategists, Mandala-Weaver-VCS) or L2 command (inspect, tea-bits, asi-think)...',
    'cli.exec': 'Run ↵',
    'cli.ready':
      '> ready · all {count} repositories visible below · click any token or type its name + Enter',
    'cli.all_repos': 'All ({count})',
    'cli.l1_label':
      'L1 · ALL REPOSITORIES ({count}) — click or type a name to deploy its custom card',
    'cli.l2_prefix': 'L2 · ACTIONS ON',
    'cli.l2_hint_inspect': 'deep telemetry',
    'cli.l2_hint_asi_talk': 'summon ASI Agent',
    'cli.l2_hint_tea_bits': 'Panda ↔ ASI toast',
    'cli.l2_hint_theme_sync': 'sync atmosphere',
    'cli.l2_hint_card_png': 'export PNG',
    'cli.l2_hint_copy_md': 'copy Markdown',
    'cli.l2_hint_pin': 'pin / compare',
    'cli.l2_hint_open': 'open node',
    'cli.l2_hint_panda_tea': 'Panda sips tea',
    'cli.l2_hint_asi_dance': 'ASI celebrates',
    'cli.pinned_tag': '// PINNED CARDS FOR VISUAL COMPARISON',
    'cli.clear_pinned': 'Clear pinned',
    'mandala.tag': '// RADIAL MANDALA CONSTELLATION · {count} NODES ACROSS 6 RINGS',
    'mandala.title': 'Orbital Repository Map — Click any node to deploy its card above',
    'mandala.toggle_hide': 'Hide Mandala Map',
    'mandala.toggle_show': 'Show Mandala Map',

    // YouTube Audiovisual Studio
    'yt.eyebrow': '// AUDIOVISUAL STUDIO · TWO COMPLEMENTARY ECOSYSTEMS',
    'yt.heading_a': 'Audiovisual Studio:',
    'yt.lead':
      'Production-grade optical rigor on @Oculaverse and untamed wild experimentation on @Plantacerium. Two distinct frequencies showcasing finished studio output and raw lab alchemy.',
    'yt.ch_oculaverse_badge': 'PROFESSIONAL STYLE · PRODUCTION ONLY',
    'yt.ch_oculaverse_tagline': 'Computational Cinematography · Studio Pipelines · C++20 & WebGPU',
    'yt.ch_oculaverse_focus':
      'Strictly production-focused channel with polished studio standards. Home to deterministic mobile cinematography powered by OculaVera (Camera2 NDK + C++20 13-EV), color alchemy in OculaVera Studio Alchemy, calibrated 3D orbital sequences from Octochron, and high-precision audiovisual renders — zero rough drafts.',
    'yt.ch_oculaverse_h1': 'Real RAW/DNG captures from OculaVera Engine with OMAX fusion and IRIS 13-EV.',
    'yt.ch_oculaverse_h2': 'Local color science and WebGPU + Rust/Tauri film-curve grading workflows.',
    'yt.ch_oculaverse_h3': 'Finished 3D renders and coherent FFT acoustic visuals.',
    'yt.ch_oculaverse_cta': '▶ Explore @Oculaverse on YouTube',

    'yt.ch_plantacerium_badge': 'WILD FRONTIER · UNTAMED LAB',
    'yt.ch_plantacerium_tagline': 'Raw Experiments · Godot Games · AI Swarms · Generative Music',
    'yt.ch_plantacerium_focus':
      'An untamed wild terrain driven purely by curiosity with zero corporate polish filters. Live unscripted prototypes, AI-vs-AI battles in Sylva Tectonica & Swarms Strategists (Godot), concentric Rust VCS mapping in Mandala-Weaver-VCS, Physarum bio-simulations, generative comics, and neuroacoustic jams.',
    'yt.ch_plantacerium_h1': 'Unfiltered AI-vs-AI Godot matches and autonomous swarm tactics.',
    'yt.ch_plantacerium_h2': 'Sovereign local hardware, PNOA elevation maps, and wild Rust/Python prototypes.',
    'yt.ch_plantacerium_h3': 'Live coding sessions, speculative worlds, and sonic exploration.',
    'yt.ch_plantacerium_cta': '▶ Explore @Plantacerium on YouTube',

    // 8 YouTube Showcase Cards
    'yt.card_0_cat': 'Production · Optics',
    'yt.card_0_title': 'OculaVera 13-EV · Computational Cinematography',
    'yt.card_0_sum': 'Deterministic 2.69 MB capture engine with OMAX multi-frame fusion, Drizzle, and pure manual controls.',
    'yt.card_0_rel': 'Explore OculaVera',
    'yt.card_1_cat': 'Production · WebGPU',
    'yt.card_1_title': 'Studio Alchemy · WebGPU & Color Grading',
    'yt.card_1_sum': 'Local Rust, Tauri, and WebGPU shader pipeline transforming raw negatives at minimal latency.',
    'yt.card_1_rel': 'Read Log (ES)',
    'yt.card_2_cat': 'Production · 3D',
    'yt.card_2_title': 'Octochron 3D · Orbital Sequences',
    'yt.card_2_sum': 'Prismatic trajectories, eight-arm mudras, and calibrated atmospheric scattering in 3D.',
    'yt.card_2_rel': 'Launch Octochron',
    'yt.card_3_cat': 'Production · Audio Visual',
    'yt.card_3_title': 'RippleOscilloscope · Phosphor & WGPU FFT',
    'yt.card_3_sum': 'Real-time harmonic tracing converting live sound into crisp glowing geometry.',
    'yt.card_3_rel': 'View Engineering (ES)',
    'yt.card_4_cat': 'Wild Frontier · Godot',
    'yt.card_4_title': 'Swarms & Sylva Tectonica (Godot) — AI vs AI',
    'yt.card_4_sum': 'Autonomous tactical swarms and living tectonic plates clashing without human scripting.',
    'yt.card_4_rel': 'Enter /games',
    'yt.card_5_cat': 'Wild Frontier · Rust',
    'yt.card_5_title': 'Mandala-Weaver-VCS & Rust AST Mining',
    'yt.card_5_sum': 'Concentric radial versioning and structural syntax search across entire Git histories.',
    'yt.card_5_rel': 'Read Log (ES)',
    'yt.card_6_cat': 'Wild Frontier · Bio-Sim',
    'yt.card_6_title': 'Physarum, TerraNode PNOA & Local Sovereignty',
    'yt.card_6_sum': 'Organic chemotaxis and real terrain elevation running locally with zero cloud dependency.',
    'yt.card_6_rel': 'Read Chronicle (ES)',
    'yt.card_7_cat': 'Wild Frontier · Worlds',
    'yt.card_7_title': 'Orbital Comics, Books & Soundscapes',
    'yt.card_7_sum': 'Visual fables of creatures and robots alongside template-free neuroacoustic improvisation.',
    'yt.card_7_rel': 'Open /comics',

    // Homepage Blogs & Agent-First Strip (Blog posts stay in Spanish!)
    'blogs.eyebrow': '// DEVLOGS & SWARM DISPATCHES',
    'blogs.heading_a': 'Transmissions for',
    'blogs.heading_b': 'Humans & Agents',
    'blogs.lead':
      'Engineering logs linked to repositories plus essays on swarm epistemology, tea, bits, and bio-inspired morphogenesis. (Articles remain in their original Spanish edition.)',
    'blogs.cta': 'View Full Archive ({count})',
    'agent.eyebrow': '// OPEN INTEROPERABILITY PROTOCOL',
    'agent.title': 'Agent-First Layer & Evidentiality',
    'agent.desc':
      'The complete repository catalog and full essay corpus compile statically into clean Markdown and semantic JSON with explicit epistemic provenance.',

    // Panda & ASI Companions
    'panda.hint': '8 Poses · Click the Panda',
    'panda.act_tea': 'Sip Tea',
    'panda.act_meditate': 'Meditate',
    'panda.act_ritual': 'Ritual 64',
    'panda.act_scroll': 'Read Codex',
    'panda.act_spores': 'Spores',
    'panda.act_zen': 'Levitate',
    'panda.act_stars': 'Stargaze',
    'asi.btn_panda': 'Tea ↔ Bits',
    'asi.btn_bits': 'Drink Bits',
    'asi.btn_think': 'Think',
    'asi.btn_dance': 'Celebrate',
    'asi.btn_nonlinear': 'Nonlinear Signal',
  },
};

export function getInitialLang(): SiteLang {
  if (typeof window === 'undefined') return 'es';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  return stored === 'en' ? 'en' : 'es';
}

export function setSiteLang(lang: SiteLang): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  applyPageTranslations(lang);
  window.dispatchEvent(new CustomEvent('cabin:lang', { detail: { lang } }));
}

export function applyPageTranslations(lang: SiteLang): void {
  if (typeof document === 'undefined') return;
  const dict = UI_COPY[lang] ?? UI_COPY.es;

  const formatStr = (key: string, countAttr: string | undefined): string => {
    const template = dict[key];
    if (!template) return '';
    return countAttr ? template.replaceAll('{count}', countAttr) : template;
  };

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const text = formatStr(key, el.dataset.i18nCount);
    if (text) el.textContent = text;
  });

  document.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (!key) return;
    const text = formatStr(key, el.dataset.i18nCount);
    if (text) el.placeholder = text;
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (!key) return;
    const text = formatStr(key, el.dataset.i18nCount);
    if (text) el.title = text;
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
