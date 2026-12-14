import fs from 'node:fs';
import path from 'node:path';

export type ComicFormat = 'animated' | 'horizontal' | 'square';
export type ComicKind = 'video' | 'image';

export interface ComicEntry {
  id: string;
  filename: string;
  src: string;
  kind: ComicKind;
  format: ComicFormat;
  series: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  aspectLabel: string;
  sizeKb: number;
}

interface EditorialComicMeta {
  title: string;
  series: string;
  caption: string;
}

const COMIC_META: Record<string, EditorialComicMeta> = {
  'Animate_four_scenes_in_Spanish_271805d8_1080p.mp4': {
    title: 'Cuatro Escenas en Movimiento (Corto Animado)',
    series: 'Corto Animado',
    caption: 'Secuencia animada en español que da vida a cuatro escenas del imaginario XenoJungle.',
  },
  'Comic_about_automating_futuristi…_6ec6b61f_2K.jpg': {
    title: 'Automatización en Fábrica Futurista',
    series: 'Automatización & IA',
    caption: 'Viñeta cuadrada sobre delegar tareas repetitivas mientras la mente recupera espacio para crear.',
  },
  'Comic_strip_about_AI_automation_bdd51e56_2K.jpg': {
    title: 'Tira de Automatización con IA',
    series: 'Automatización & IA',
    caption: 'Diálogo gráfico sobre cuándo conviene automatizar un flujo y cuándo disfrutar el oficio artesanal.',
  },
  'CTO_and_robot_automating_tasks_e02154a9_2K.jpg': {
    title: 'CTO & Robot Orquestando Tareas',
    series: 'Automatización & IA',
    caption: 'Colaboración cotidiana entre ingeniería humana y agente autónomo limpiando fricciones operativas.',
  },
  'Emoji_characters_automating_futu…_30b6c1e1_2K.jpg': {
    title: 'Emojis en la Línea Temporal Futurista',
    series: 'Automatización & IA',
    caption: 'Personajes simbólicos reprogramando rutinas del mañana en formato semicuadrado 1:1.',
  },
  'Characters_enjoying_floating_con…_3869c4e0_2K.jpg': {
    title: 'Concierto Flotante en Gravedad Cero',
    series: 'Emojis Cósmicos',
    caption: 'Acordes suspendidos entre nubes bioluminiscentes donde la música actúa como arquitectura habitable.',
  },
  'Characters_having_picnic_at_tree_e823c5ae_2K.jpg': {
    title: 'Pícnic Bajo el Árbol Orbital',
    series: 'Criaturas & Robot',
    caption: 'Pausa botánica entre compilaciones largas: té, sombra verde y conversación sin prisa.',
  },
  'Characters_looking_at_white_void_9285fedc_2K.jpg': {
    title: 'Ante el Lienzo Blanco del Vacío',
    series: 'Vacío & Cosmos',
    caption: 'El instante previo a escribir la primera línea cuando todas las arquitecturas todavía son posibles.',
  },
  'Characters_looking_into_glowing_…_af8c2d00_2K.jpg': {
    title: 'Mirando el Umbral Luminiscente',
    series: 'Vacío & Cosmos',
    caption: 'Observación compartida frente a un portal de datos que late con luz verde y ámbar.',
  },
  'Characters_looking_into_the_void_74edd4ef_2K.jpg': {
    title: 'Contemplación del Vacío Espacial',
    series: 'Vacío & Cosmos',
    caption: 'Silencio compartido antes de cruzar al siguiente cuadrante de simulación.',
  },
  'Characters_looking_into_white_void_d614b0e5_2K.jpg': {
    title: 'Horizonte Blanco sin Límites',
    series: 'Vacío & Cosmos',
    caption: 'Dos observadores calibrando su brújula filosófica frente al espacio en blanco puro.',
  },
  'Creatures_blowing_bubbles_in_wor…_118316c5_2K.jpg': {
    title: 'Soplando Burbujas de Mundos Posibles',
    series: 'Criaturas & Robot',
    caption: 'Cada esfera contiene una simulación autónoma con sus propias leyes de física y resonancia.',
  },
  'Creatures_carrying_banner_in_city_ef310d47_2K.jpg': {
    title: 'Procesión de Estandartes en la Ciudad',
    series: 'Criaturas & Robot',
    caption: 'Desfile pacífico de ideas abiertas atravesando una metrópolis geométrica al anochecer.',
  },
  'Creatures_crafting_cloud_chairs_4e9ad89a_2K.jpg': {
    title: 'Artesanos de Sillas de Nube',
    series: 'Criaturas & Robot',
    caption: 'Ingeniería blanda para descansar entre órbitas: mobiliario esculpido en vapor luminoso.',
  },
  'Creatures_making_cloud_chairs_bf8beb5e_2K.jpg': {
    title: 'Taller de Butacas Celestiales',
    series: 'Criaturas & Robot',
    caption: 'Segunda variación del taller donde la ergonomía y la ensoñación comparten plano.',
  },
  'Creatures_riding_sky_whale_89b90423_2K.jpg': {
    title: 'Travesía sobre la Ballena del Cielo',
    series: 'Criaturas & Robot',
    caption: 'Viaje lento a través de atmósferas altas acompañando a una criatura colosal serena.',
  },
  'Creature_and_robot_watching_stars_ce8867f9_2K.jpg': {
    title: 'Criatura y Robot Mirando las Estrellas',
    series: 'Criaturas & Robot',
    caption: 'Un recordatorio visual de por qué construimos naves: para compartir el asombro nocturno.',
  },
  'Emojis_discovering_ancient_libra…_abccea89_2K.jpg': {
    title: 'Descubrimiento de la Biblioteca Antigua',
    series: 'Emojis Cósmicos',
    caption: 'Códices olvidados que esperaban a una nueva especie lectora para volver a respirar.',
  },
  'Emojis_planting_glowing_flowers_63fc6b24_2K.jpg': {
    title: 'Siembra de Flores Bioluminiscentes',
    series: 'Emojis Cósmicos',
    caption: 'Botánica paciente sobre suelo oscuro: cada semilla encendida marca un repositorio vivo.',
  },
  'Emoji_characters_making_floating…_11bcf03a_2K.jpg': {
    title: 'Tejiendo Estructuras Flotantes',
    series: 'Emojis Cósmicos',
    caption: 'Ensamblaje lúdico de módulos suspendidos sin gravedad en el taller orbital.',
  },
  'Emoji_characters_serving_floatin…_1d39aae7_2K.jpg': {
    title: 'Banquete en Órbita Baja',
    series: 'Emojis Cósmicos',
    caption: 'Hospitalidad espacial entre turnos de compilación: tazas flotantes e historias compartidas.',
  },
  'Emoji_characters_tune_cosmic_clock_33e77a72_2K.jpg': {
    title: 'Afinando el Reloj Cósmico',
    series: 'Emojis Cósmicos',
    caption: 'Calibración manual de engranajes estelares en sintonía con Chronos Aeternum.',
  },
  'Stone_creature_and_robot_catchin…_25331d62_2K.jpg': {
    title: 'Criatura de Piedra y Robot Atrapando Luces',
    series: 'Criaturas & Robot',
    caption: 'Lo geológico y lo cibernético cooperando para recoger esporas errantes.',
  },
  'Stone_creature_and_robot_exploring_c6254e2c_2K.jpg': {
    title: 'Exploración de la Criatura Lítica y el Robot',
    series: 'Criaturas & Robot',
    caption: 'Expedición conjunta por ruinas tectónicas donde la piedra conserva memoria lenta.',
  },
  'Stone_creature_and_robot_making_857c3828_2K.jpg': {
    title: 'Forja Silenciosa entre Piedra y Silicio',
    series: 'Criaturas & Robot',
    caption: 'Dos inteligencias muy distintas construyendo juntas un artefacto duradero.',
  },
};

function readJpegDimensions(filePath: string): { width: number; height: number } {
  try {
    const buf = fs.readFileSync(filePath);
    if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
      return { width: 2752, height: 1536 };
    }
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        if (width > 0 && height > 0) return { width, height };
      }
      if (marker === 0xd9 || marker === 0xda) break;
      const segLen = buf.readUInt16BE(offset + 2);
      if (segLen < 2) break;
      offset += 2 + segLen;
    }
  } catch {
    // Fall back safely if header cannot be parsed
  }
  return { width: 2752, height: 1536 };
}

function fallbackTitleFromName(filename: string): string {
  return filename
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/_[0-9a-f]{6,10}_2K$/i, '')
    .replace(/_/g, ' ')
    .trim();
}

export function getComicsCatalog(): ComicEntry[] {
  const dir = path.resolve(process.cwd(), 'public/comics');
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).sort((a, b) => a.localeCompare(b));
  const items: ComicEntry[] = [];

  for (const filename of files) {
    const ext = path.extname(filename).toLowerCase();
    const isVideo = ext === '.mp4' || ext === '.webm';
    const isImage = ext === '.jpg' || ext === '.jpeg' || ext === '.png' || ext === '.webp';
    if (!isVideo && !isImage) continue;

    const fullPath = path.join(dir, filename);
    const stat = fs.statSync(fullPath);
    const meta = COMIC_META[filename];
    const encodedSrc = `/comics/${encodeURIComponent(filename)}`;

    if (isVideo) {
      items.push({
        id: filename.replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
        filename,
        src: encodedSrc,
        kind: 'video',
        format: 'animated',
        series: meta?.series ?? 'Corto Animado',
        title: meta?.title ?? fallbackTitleFromName(filename),
        caption: meta?.caption ?? 'Secuencia animada de la galería Plantacerium.',
        width: 1920,
        height: 1080,
        aspectLabel: '16:9 · 1080p MP4',
        sizeKb: Math.round(stat.size / 1024),
      });
      continue;
    }

    const { width, height } = readJpegDimensions(fullPath);
    const ratio = width / Math.max(1, height);
    const format: ComicFormat = ratio >= 0.85 && ratio <= 1.18 ? 'square' : 'horizontal';

    items.push({
      id: filename.replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
      filename,
      src: encodedSrc,
      kind: 'image',
      format,
      series: meta?.series ?? 'Archivo Visual',
      title: meta?.title ?? fallbackTitleFromName(filename),
      caption: meta?.caption ?? 'Viñeta del archivo visual XenoJungle.',
      width,
      height,
      aspectLabel: format === 'square' ? `1:1 · ${width}×${height}` : `16:9 · ${width}×${height}`,
      sizeKb: Math.round(stat.size / 1024),
    });
  }

  return items;
}
