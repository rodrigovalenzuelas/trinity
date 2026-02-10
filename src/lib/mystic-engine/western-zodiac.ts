/**
 * AstroTrinity - Motor de Astrología Occidental
 * 
 * Cálculos basados en el zodíaco solar occidental.
 * Prioridad 3 en el sistema Trinity.
 */

/**
 * Los 12 signos del zodíaco occidental
 */
export const westernZodiacSigns = [
    'Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo',
    'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis'
] as const;

export type WesternZodiacSign = typeof westernZodiacSigns[number];

/**
 * Elementos del zodíaco occidental
 */
export const westernElements = ['Fuego', 'Tierra', 'Aire', 'Agua'] as const;
export type WesternElement = typeof westernElements[number];

/**
 * Modalidades del zodíaco
 */
export const modalities = ['Cardinal', 'Fijo', 'Mutable'] as const;
export type Modality = typeof modalities[number];

/**
 * Rangos de fechas para cada signo (mes, día inicio - mes, día fin)
 */
const zodiacDateRanges: Array<{
    sign: WesternZodiacSign;
    startMonth: number;
    startDay: number;
    endMonth: number;
    endDay: number;
}> = [
        { sign: 'Aries', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
        { sign: 'Tauro', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
        { sign: 'Géminis', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
        { sign: 'Cáncer', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
        { sign: 'Leo', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
        { sign: 'Virgo', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
        { sign: 'Libra', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
        { sign: 'Escorpio', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
        { sign: 'Sagitario', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 },
        { sign: 'Capricornio', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
        { sign: 'Acuario', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
        { sign: 'Piscis', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
    ];

/**
 * Calcula el signo solar basado en la fecha de nacimiento
 */
export function calculateWesternZodiac(birthDate: Date): WesternZodiacSign {
    const month = birthDate.getMonth() + 1;
    const day = birthDate.getDate();

    for (const range of zodiacDateRanges) {
        // Caso especial para Capricornio (cruza el año)
        if (range.sign === 'Capricornio') {
            if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
                return 'Capricornio';
            }
        } else {
            if (
                (month === range.startMonth && day >= range.startDay) ||
                (month === range.endMonth && day <= range.endDay)
            ) {
                return range.sign;
            }
        }
    }

    return 'Aries'; // Fallback
}

/**
 * Obtiene el elemento del signo
 */
export function getSignElement(sign: WesternZodiacSign): WesternElement {
    const fireSign: WesternZodiacSign[] = ['Aries', 'Leo', 'Sagitario'];
    const earthSigns: WesternZodiacSign[] = ['Tauro', 'Virgo', 'Capricornio'];
    const airSigns: WesternZodiacSign[] = ['Géminis', 'Libra', 'Acuario'];
    const waterSigns: WesternZodiacSign[] = ['Cáncer', 'Escorpio', 'Piscis'];

    if (fireSign.includes(sign)) return 'Fuego';
    if (earthSigns.includes(sign)) return 'Tierra';
    if (airSigns.includes(sign)) return 'Aire';
    if (waterSigns.includes(sign)) return 'Agua';

    return 'Fuego';
}

/**
 * Obtiene la modalidad del signo
 */
export function getSignModality(sign: WesternZodiacSign): Modality {
    const cardinalSigns: WesternZodiacSign[] = ['Aries', 'Cáncer', 'Libra', 'Capricornio'];
    const fixedSigns: WesternZodiacSign[] = ['Tauro', 'Leo', 'Escorpio', 'Acuario'];
    const mutableSigns: WesternZodiacSign[] = ['Géminis', 'Virgo', 'Sagitario', 'Piscis'];

    if (cardinalSigns.includes(sign)) return 'Cardinal';
    if (fixedSigns.includes(sign)) return 'Fijo';
    if (mutableSigns.includes(sign)) return 'Mutable';

    return 'Cardinal';
}

/**
 * Obtiene el planeta regente del signo
 */
export function getSignRuler(sign: WesternZodiacSign): string {
    const rulers: Record<WesternZodiacSign, string> = {
        'Aries': 'Marte',
        'Tauro': 'Venus',
        'Géminis': 'Mercurio',
        'Cáncer': 'Luna',
        'Leo': 'Sol',
        'Virgo': 'Mercurio',
        'Libra': 'Venus',
        'Escorpio': 'Plutón',
        'Sagitario': 'Júpiter',
        'Capricornio': 'Saturno',
        'Acuario': 'Urano',
        'Piscis': 'Neptuno',
    };

    return rulers[sign];
}

/**
 * Información detallada de cada signo
 */
export const signMeanings: Record<WesternZodiacSign, {
    emoji: string;
    symbol: string;
    dateRange: string;
    characteristics: string[];
    strengths: string[];
    challenges: string[];
    compatibility: WesternZodiacSign[];
}> = {
    'Aries': {
        emoji: '♈',
        symbol: 'El Carnero',
        dateRange: '21 Mar - 19 Abr',
        characteristics: ['pionero', 'dinámico', 'competitivo', 'impulsivo'],
        strengths: ['coraje', 'determinación', 'entusiasmo'],
        challenges: ['impaciencia', 'agresividad', 'egoísmo'],
        compatibility: ['Leo', 'Sagitario', 'Géminis', 'Acuario'],
    },
    'Tauro': {
        emoji: '♉',
        symbol: 'El Toro',
        dateRange: '20 Abr - 20 May',
        characteristics: ['estable', 'sensual', 'paciente', 'terco'],
        strengths: ['confiabilidad', 'practicidad', 'lealtad'],
        challenges: ['posesividad', 'terquedad', 'materialismo'],
        compatibility: ['Virgo', 'Capricornio', 'Cáncer', 'Piscis'],
    },
    'Géminis': {
        emoji: '♊',
        symbol: 'Los Gemelos',
        dateRange: '21 May - 20 Jun',
        characteristics: ['versátil', 'comunicativo', 'curioso', 'adaptable'],
        strengths: ['inteligencia', 'elocuencia', 'flexibilidad'],
        challenges: ['inconsistencia', 'nerviosismo', 'superficialidad'],
        compatibility: ['Libra', 'Acuario', 'Aries', 'Leo'],
    },
    'Cáncer': {
        emoji: '♋',
        symbol: 'El Cangrejo',
        dateRange: '21 Jun - 22 Jul',
        characteristics: ['protector', 'intuitivo', 'emocional', 'hogareño'],
        strengths: ['empatía', 'lealtad', 'intuición'],
        challenges: ['susceptibilidad', 'melancolía', 'posesividad'],
        compatibility: ['Escorpio', 'Piscis', 'Tauro', 'Virgo'],
    },
    'Leo': {
        emoji: '♌',
        symbol: 'El León',
        dateRange: '23 Jul - 22 Ago',
        characteristics: ['carismático', 'generoso', 'dramático', 'orgulloso'],
        strengths: ['creatividad', 'liderazgo', 'calidez'],
        challenges: ['arrogancia', 'egocentrismo', 'terquedad'],
        compatibility: ['Aries', 'Sagitario', 'Géminis', 'Libra'],
    },
    'Virgo': {
        emoji: '♍',
        symbol: 'La Virgen',
        dateRange: '23 Ago - 22 Sep',
        characteristics: ['analítico', 'servicial', 'perfeccionista', 'modesto'],
        strengths: ['precisión', 'dedicación', 'inteligencia'],
        challenges: ['hipercrítica', 'ansiedad', 'timidez'],
        compatibility: ['Tauro', 'Capricornio', 'Cáncer', 'Escorpio'],
    },
    'Libra': {
        emoji: '♎',
        symbol: 'La Balanza',
        dateRange: '23 Sep - 22 Oct',
        characteristics: ['diplomático', 'romántico', 'equilibrado', 'sociable'],
        strengths: ['armonía', 'justicia', 'refinamiento'],
        challenges: ['indecisión', 'superficialidad', 'dependencia'],
        compatibility: ['Géminis', 'Acuario', 'Leo', 'Sagitario'],
    },
    'Escorpio': {
        emoji: '♏',
        symbol: 'El Escorpión',
        dateRange: '23 Oct - 21 Nov',
        characteristics: ['intenso', 'apasionado', 'misterioso', 'determinado'],
        strengths: ['pasión', 'intuición', 'profundidad'],
        challenges: ['celos', 'obsesión', 'resentimiento'],
        compatibility: ['Cáncer', 'Piscis', 'Virgo', 'Capricornio'],
    },
    'Sagitario': {
        emoji: '♐',
        symbol: 'El Arquero',
        dateRange: '22 Nov - 21 Dic',
        characteristics: ['aventurero', 'optimista', 'filosófico', 'honesto'],
        strengths: ['entusiasmo', 'generosidad', 'libertad'],
        challenges: ['exageración', 'impaciencia', 'falta de tacto'],
        compatibility: ['Aries', 'Leo', 'Libra', 'Acuario'],
    },
    'Capricornio': {
        emoji: '♑',
        symbol: 'La Cabra',
        dateRange: '22 Dic - 19 Ene',
        characteristics: ['ambicioso', 'disciplinado', 'práctico', 'reservado'],
        strengths: ['responsabilidad', 'perseverancia', 'sabiduría'],
        challenges: ['pesimismo', 'rigidez', 'frialdad'],
        compatibility: ['Tauro', 'Virgo', 'Escorpio', 'Piscis'],
    },
    'Acuario': {
        emoji: '♒',
        symbol: 'El Aguador',
        dateRange: '20 Ene - 18 Feb',
        characteristics: ['innovador', 'independiente', 'humanitario', 'excéntrico'],
        strengths: ['originalidad', 'visión', 'humanitarismo'],
        challenges: ['distancia emocional', 'terquedad', 'impredecibilidad'],
        compatibility: ['Géminis', 'Libra', 'Aries', 'Sagitario'],
    },
    'Piscis': {
        emoji: '♓',
        symbol: 'Los Peces',
        dateRange: '19 Feb - 20 Mar',
        characteristics: ['intuitivo', 'compasivo', 'artístico', 'soñador'],
        strengths: ['empatía', 'creatividad', 'espiritualidad'],
        challenges: ['escapismo', 'victimismo', 'confusión'],
        compatibility: ['Cáncer', 'Escorpio', 'Tauro', 'Capricornio'],
    },
};

/**
 * Información de los elementos occidentales
 */
export const westernElementMeanings: Record<WesternElement, {
    keywords: string[];
    description: string;
}> = {
    'Fuego': {
        keywords: ['pasión', 'energía', 'acción', 'inspiración'],
        description: 'Los signos de fuego son dinámicos, entusiastas y líderes naturales. Irradian energía y calidez.',
    },
    'Tierra': {
        keywords: ['estabilidad', 'practicidad', 'materialismo', 'sensualidad'],
        description: 'Los signos de tierra son prácticos, confiables y conectados con el mundo material.',
    },
    'Aire': {
        keywords: ['comunicación', 'intelecto', 'social', 'ideas'],
        description: 'Los signos de aire son intelectuales, comunicativos y orientados a las relaciones.',
    },
    'Agua': {
        keywords: ['emoción', 'intuición', 'sensibilidad', 'profundidad'],
        description: 'Los signos de agua son emocionales, intuitivos y profundamente conectados con el subconsciente.',
    },
};

/**
 * Genera un análisis completo del zodíaco occidental
 */
export interface WesternZodiacAnalysis {
    sign: WesternZodiacSign;
    signInfo: typeof signMeanings['Aries'];
    element: WesternElement;
    elementInfo: typeof westernElementMeanings['Fuego'];
    modality: Modality;
    ruler: string;
}

export function generateWesternZodiacAnalysis(birthDate: Date): WesternZodiacAnalysis {
    const sign = calculateWesternZodiac(birthDate);
    const element = getSignElement(sign);

    return {
        sign,
        signInfo: signMeanings[sign],
        element,
        elementInfo: westernElementMeanings[element],
        modality: getSignModality(sign),
        ruler: getSignRuler(sign),
    };
}
