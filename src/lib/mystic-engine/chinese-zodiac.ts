/**
 * AstroTrinity - Motor de Astrología China
 * 
 * Cálculos basados en el calendario lunar chino.
 * Prioridad 2 en el sistema Trinity.
 */

/**
 * Los 12 animales del zodíaco chino
 */
export const chineseZodiacAnimals = [
    'Rata', 'Buey', 'Tigre', 'Conejo', 'Dragón', 'Serpiente',
    'Caballo', 'Cabra', 'Mono', 'Gallo', 'Perro', 'Cerdo'
] as const;

export type ChineseZodiacAnimal = typeof chineseZodiacAnimals[number];

/**
 * Los 5 elementos del zodíaco chino
 */
export const chineseElements = ['Madera', 'Fuego', 'Tierra', 'Metal', 'Agua'] as const;
export type ChineseElement = typeof chineseElements[number];

/**
 * Polaridad Yin/Yang
 */
export type YinYang = 'Yin' | 'Yang';

/**
 * Fechas del Año Nuevo Chino (aproximadas para cálculos)
 * El año nuevo chino ocurre entre el 21 de enero y el 20 de febrero
 */
const chineseNewYearDates: Record<number, { month: number; day: number }> = {
    1924: { month: 2, day: 5 },
    1925: { month: 1, day: 24 },
    1926: { month: 2, day: 13 },
    1927: { month: 2, day: 2 },
    1928: { month: 1, day: 23 },
    1929: { month: 2, day: 10 },
    1930: { month: 1, day: 30 },
    1931: { month: 2, day: 17 },
    1932: { month: 2, day: 6 },
    1933: { month: 1, day: 26 },
    1934: { month: 2, day: 14 },
    1935: { month: 2, day: 4 },
    1936: { month: 1, day: 24 },
    1937: { month: 2, day: 11 },
    1938: { month: 1, day: 31 },
    1939: { month: 2, day: 19 },
    1940: { month: 2, day: 8 },
    1941: { month: 1, day: 27 },
    1942: { month: 2, day: 15 },
    1943: { month: 2, day: 5 },
    1944: { month: 1, day: 25 },
    1945: { month: 2, day: 13 },
    1946: { month: 2, day: 2 },
    1947: { month: 1, day: 22 },
    1948: { month: 2, day: 10 },
    1949: { month: 1, day: 29 },
    1950: { month: 2, day: 17 },
    1951: { month: 2, day: 6 },
    1952: { month: 1, day: 27 },
    1953: { month: 2, day: 14 },
    1954: { month: 2, day: 3 },
    1955: { month: 1, day: 24 },
    1956: { month: 2, day: 12 },
    1957: { month: 1, day: 31 },
    1958: { month: 2, day: 18 },
    1959: { month: 2, day: 8 },
    1960: { month: 1, day: 28 },
    1961: { month: 2, day: 15 },
    1962: { month: 2, day: 5 },
    1963: { month: 1, day: 25 },
    1964: { month: 2, day: 13 },
    1965: { month: 2, day: 2 },
    1966: { month: 1, day: 21 },
    1967: { month: 2, day: 9 },
    1968: { month: 1, day: 30 },
    1969: { month: 2, day: 17 },
    1970: { month: 2, day: 6 },
    1971: { month: 1, day: 27 },
    1972: { month: 2, day: 15 },
    1973: { month: 2, day: 3 },
    1974: { month: 1, day: 23 },
    1975: { month: 2, day: 11 },
    1976: { month: 1, day: 31 },
    1977: { month: 2, day: 18 },
    1978: { month: 2, day: 7 },
    1979: { month: 1, day: 28 },
    1980: { month: 2, day: 16 },
    1981: { month: 2, day: 5 },
    1982: { month: 1, day: 25 },
    1983: { month: 2, day: 13 },
    1984: { month: 2, day: 2 },
    1985: { month: 2, day: 20 },
    1986: { month: 2, day: 9 },
    1987: { month: 1, day: 29 },
    1988: { month: 2, day: 17 },
    1989: { month: 2, day: 6 },
    1990: { month: 1, day: 27 },
    1991: { month: 2, day: 15 },
    1992: { month: 2, day: 4 },
    1993: { month: 1, day: 23 },
    1994: { month: 2, day: 10 },
    1995: { month: 1, day: 31 },
    1996: { month: 2, day: 19 },
    1997: { month: 2, day: 7 },
    1998: { month: 1, day: 28 },
    1999: { month: 2, day: 16 },
    2000: { month: 2, day: 5 },
    2001: { month: 1, day: 24 },
    2002: { month: 2, day: 12 },
    2003: { month: 2, day: 1 },
    2004: { month: 1, day: 22 },
    2005: { month: 2, day: 9 },
    2006: { month: 1, day: 29 },
    2007: { month: 2, day: 18 },
    2008: { month: 2, day: 7 },
    2009: { month: 1, day: 26 },
    2010: { month: 2, day: 14 },
    2011: { month: 2, day: 3 },
    2012: { month: 1, day: 23 },
    2013: { month: 2, day: 10 },
    2014: { month: 1, day: 31 },
    2015: { month: 2, day: 19 },
    2016: { month: 2, day: 8 },
    2017: { month: 1, day: 28 },
    2018: { month: 2, day: 16 },
    2019: { month: 2, day: 5 },
    2020: { month: 1, day: 25 },
    2021: { month: 2, day: 12 },
    2022: { month: 2, day: 1 },
    2023: { month: 1, day: 22 },
    2024: { month: 2, day: 10 },
    2025: { month: 1, day: 29 },
    2026: { month: 2, day: 17 },
    2027: { month: 2, day: 6 },
    2028: { month: 1, day: 26 },
    2029: { month: 2, day: 13 },
    2030: { month: 2, day: 3 },
};

/**
 * Obtiene el año chino basado en la fecha de nacimiento
 */
export function getChineseYear(birthDate: Date): number {
    const year = birthDate.getFullYear();
    const month = birthDate.getMonth() + 1;
    const day = birthDate.getDate();

    const newYearDate = chineseNewYearDates[year];

    if (!newYearDate) {
        // Si no tenemos la fecha exacta, usamos una aproximación
        if (month < 2 || (month === 2 && day < 10)) {
            return year - 1;
        }
        return year;
    }

    // Si la fecha es antes del año nuevo chino, pertenece al año anterior
    if (month < newYearDate.month ||
        (month === newYearDate.month && day < newYearDate.day)) {
        return year - 1;
    }

    return year;
}

/**
 * Calcula el animal del zodíaco chino
 */
export function calculateChineseZodiac(birthDate: Date): ChineseZodiacAnimal {
    const chineseYear = getChineseYear(birthDate);
    // El ciclo comienza en 1900 con la Rata
    const index = (chineseYear - 1900) % 12;
    return chineseZodiacAnimals[index >= 0 ? index : index + 12];
}

/**
 * Calcula el elemento del zodíaco chino
 * Cada elemento gobierna 2 años consecutivos
 */
export function calculateChineseElement(birthDate: Date): ChineseElement {
    const chineseYear = getChineseYear(birthDate);
    const index = Math.floor(((chineseYear - 1900) % 10) / 2);
    return chineseElements[index >= 0 ? index : index + 5];
}

/**
 * Calcula la polaridad Yin/Yang
 * Los años pares son Yang, los impares son Yin
 */
export function calculateYinYang(birthDate: Date): YinYang {
    const chineseYear = getChineseYear(birthDate);
    return chineseYear % 2 === 0 ? 'Yang' : 'Yin';
}

/**
 * Información detallada de cada animal
 */
export const animalMeanings: Record<ChineseZodiacAnimal, {
    emoji: string;
    characteristics: string[];
    strengths: string[];
    challenges: string[];
    compatibility: ChineseZodiacAnimal[];
    incompatibility: ChineseZodiacAnimal[];
}> = {
    Rata: {
        emoji: '🐀',
        characteristics: ['astuta', 'ingeniosa', 'adaptable', 'encantadora'],
        strengths: ['inteligencia', 'versatilidad', 'carisma'],
        challenges: ['avaricia', 'manipulación', 'nerviosismo'],
        compatibility: ['Dragón', 'Mono', 'Buey'],
        incompatibility: ['Caballo', 'Cabra'],
    },
    Buey: {
        emoji: '🐂',
        characteristics: ['confiable', 'paciente', 'metódico', 'honesto'],
        strengths: ['determinación', 'lealtad', 'estabilidad'],
        challenges: ['terquedad', 'rigidez', 'materialismo'],
        compatibility: ['Rata', 'Serpiente', 'Gallo'],
        incompatibility: ['Tigre', 'Dragón', 'Cabra'],
    },
    Tigre: {
        emoji: '🐅',
        characteristics: ['valiente', 'competitivo', 'impredecible', 'confiado'],
        strengths: ['coraje', 'pasión', 'liderazgo'],
        challenges: ['impulsividad', 'arrogancia', 'impaciencia'],
        compatibility: ['Dragón', 'Caballo', 'Perro'],
        incompatibility: ['Buey', 'Mono', 'Serpiente'],
    },
    Conejo: {
        emoji: '🐇',
        characteristics: ['gentil', 'elegante', 'diplomático', 'sensible'],
        strengths: ['compasión', 'refinamiento', 'intuición'],
        challenges: ['timidez', 'conservadurismo', 'pesimismo'],
        compatibility: ['Cabra', 'Perro', 'Cerdo'],
        incompatibility: ['Gallo', 'Rata'],
    },
    Dragón: {
        emoji: '🐉',
        characteristics: ['poderoso', 'carismático', 'afortunado', 'ambicioso'],
        strengths: ['energía', 'entusiasmo', 'inteligencia'],
        challenges: ['arrogancia', 'intolerancia', 'imprudencia'],
        compatibility: ['Rata', 'Tigre', 'Mono'],
        incompatibility: ['Buey', 'Perro'],
    },
    Serpiente: {
        emoji: '🐍',
        characteristics: ['sabia', 'misteriosa', 'elegante', 'intuitiva'],
        strengths: ['sabiduría', 'elegancia', 'determinación'],
        challenges: ['desconfianza', 'posesividad', 'frialdad'],
        compatibility: ['Buey', 'Gallo', 'Dragón'],
        incompatibility: ['Tigre', 'Cerdo'],
    },
    Caballo: {
        emoji: '🐴',
        characteristics: ['energético', 'independiente', 'impaciente', 'aventurero'],
        strengths: ['libertad', 'energía', 'honestidad'],
        challenges: ['impulsividad', 'egocentrismo', 'inquietud'],
        compatibility: ['Tigre', 'Cabra', 'Perro'],
        incompatibility: ['Rata', 'Buey'],
    },
    Cabra: {
        emoji: '🐐',
        characteristics: ['artística', 'compasiva', 'gentil', 'creativa'],
        strengths: ['creatividad', 'empatía', 'adaptabilidad'],
        challenges: ['indecisión', 'dependencia', 'pesimismo'],
        compatibility: ['Conejo', 'Caballo', 'Cerdo'],
        incompatibility: ['Rata', 'Buey'],
    },
    Mono: {
        emoji: '🐒',
        characteristics: ['ingenioso', 'juguetón', 'curioso', 'versátil'],
        strengths: ['ingenio', 'sociabilidad', 'flexibilidad'],
        challenges: ['engaño', 'superficialidad', 'inestabilidad'],
        compatibility: ['Rata', 'Dragón', 'Serpiente'],
        incompatibility: ['Tigre', 'Cerdo'],
    },
    Gallo: {
        emoji: '🐓',
        characteristics: ['observador', 'trabajador', 'valiente', 'práctico'],
        strengths: ['honestidad', 'diligencia', 'confianza'],
        challenges: ['crítica', 'vanidad', 'terquedad'],
        compatibility: ['Buey', 'Serpiente', 'Dragón'],
        incompatibility: ['Conejo', 'Perro'],
    },
    Perro: {
        emoji: '🐕',
        characteristics: ['leal', 'honesto', 'protector', 'confiable'],
        strengths: ['lealtad', 'justicia', 'sinceridad'],
        challenges: ['ansiedad', 'pesimismo', 'terquedad'],
        compatibility: ['Tigre', 'Conejo', 'Caballo'],
        incompatibility: ['Dragón', 'Gallo'],
    },
    Cerdo: {
        emoji: '🐷',
        characteristics: ['generoso', 'diligente', 'compasivo', 'sincero'],
        strengths: ['generosidad', 'paciencia', 'honestidad'],
        challenges: ['ingenuidad', 'materialismo', 'indulgencia'],
        compatibility: ['Cabra', 'Conejo', 'Tigre'],
        incompatibility: ['Serpiente', 'Mono'],
    },
};

/**
 * Información de los elementos
 */
export const elementMeanings: Record<ChineseElement, {
    color: string;
    season: string;
    direction: string;
    characteristics: string[];
}> = {
    Madera: {
        color: 'Verde',
        season: 'Primavera',
        direction: 'Este',
        characteristics: ['crecimiento', 'creatividad', 'expansión', 'flexibilidad'],
    },
    Fuego: {
        color: 'Rojo',
        season: 'Verano',
        direction: 'Sur',
        characteristics: ['pasión', 'dinamismo', 'entusiasmo', 'transformación'],
    },
    Tierra: {
        color: 'Amarillo',
        season: 'Cambio de estaciones',
        direction: 'Centro',
        characteristics: ['estabilidad', 'nutrición', 'pragmatismo', 'receptividad'],
    },
    Metal: {
        color: 'Blanco/Dorado',
        season: 'Otoño',
        direction: 'Oeste',
        characteristics: ['fuerza', 'determinación', 'orden', 'claridad'],
    },
    Agua: {
        color: 'Negro/Azul',
        season: 'Invierno',
        direction: 'Norte',
        characteristics: ['sabiduría', 'adaptabilidad', 'intuición', 'fluidez'],
    },
};

/**
 * Genera un análisis completo del zodíaco chino
 */
export interface ChineseZodiacAnalysis {
    animal: ChineseZodiacAnimal;
    animalInfo: typeof animalMeanings['Rata'];
    element: ChineseElement;
    elementInfo: typeof elementMeanings['Madera'];
    yinYang: YinYang;
    chineseYear: number;
}

export function generateChineseZodiacAnalysis(birthDate: Date): ChineseZodiacAnalysis {
    const animal = calculateChineseZodiac(birthDate);
    const element = calculateChineseElement(birthDate);

    return {
        animal,
        animalInfo: animalMeanings[animal],
        element,
        elementInfo: elementMeanings[element],
        yinYang: calculateYinYang(birthDate),
        chineseYear: getChineseYear(birthDate),
    };
}
