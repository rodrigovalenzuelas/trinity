/**
 * AstroTrinity - Motor de Numerología GG33
 * 
 * Cálculos basados en la metodología GG33 de Gary Grinberg.
 * Preserva Master Numbers (11, 22, 33) en componentes intermedios.
 * Incluye sistema de números amigos/enemigos y significados GG33.
 * Prioridad 1 en el sistema Trinity.
 */

/**
 * Paso de reducción intermedio para mostrar al usuario
 */
export interface ReductionStep {
    input: string;
    sum: number;
    result: number;
    isMaster: boolean;
}

/**
 * Detalle completo de un cálculo numerológico
 */
export interface CalculationBreakdown {
    method: string;           // Explicación del método
    rawValues: string;        // Los valores crudos usados
    steps: ReductionStep[];   // Pasos intermedios de reducción
    finalNumber: number;
}

/**
 * Reduce un número a un solo dígito (excepto números maestros: 11, 22, 33)
 */
export function reduceToSingleDigit(num: number, keepMasterNumbers = true): number {
    if (keepMasterNumbers && [11, 22, 33].includes(num)) {
        return num;
    }

    while (num > 9) {
        num = String(num)
            .split('')
            .reduce((acc, digit) => acc + parseInt(digit), 0);

        if (keepMasterNumbers && [11, 22, 33].includes(num)) {
            return num;
        }
    }

    return num;
}

/**
 * Reduce con pasos de reducción incluidos
 */
function reduceWithSteps(num: number, keepMasterNumbers = true): ReductionStep[] {
    const steps: ReductionStep[] = [];

    if (keepMasterNumbers && [11, 22, 33].includes(num)) {
        steps.push({ input: String(num), sum: num, result: num, isMaster: true });
        return steps;
    }

    while (num > 9) {
        const input = String(num);
        const sum = input.split('').reduce((acc, digit) => acc + parseInt(digit), 0);

        if (keepMasterNumbers && [11, 22, 33].includes(sum)) {
            steps.push({ input, sum, result: sum, isMaster: true });
            return steps;
        }

        steps.push({ input, sum, result: sum, isMaster: false });
        num = sum;
    }

    return steps;
}

/**
 * Convierte una letra a su valor numérico (A=1, B=2, ..., Z=26, luego reduce)
 */
export function letterToNumber(letter: string): number {
    const upper = letter.toUpperCase();
    if (!/[A-Z]/.test(upper)) return 0;

    const value = upper.charCodeAt(0) - 64; // A = 1
    return reduceToSingleDigit(value, false);
}

/**
 * Calcula el Número de Vida (Life Path Number) - Método GG33
 * Es el número más importante en numerología.
 * GG33: Preserva Master Numbers (11, 22, 33) en componentes intermedios.
 * Ejemplo: 4/11/2000 → 4 + 11 + 2 = 17 → 8 (el 11 NO se reduce a 2)
 */
export function calculateLifePathNumber(birthDate: Date): number {
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;
    const year = birthDate.getFullYear();

    // GG33: Preservar Master Numbers en día y mes
    const dayReduced = reduceToSingleDigit(day); // keepMasterNumbers = true
    const monthReduced = reduceToSingleDigit(month); // keepMasterNumbers = true

    // GG33: Sumar dígitos del año pero NO reducir todavía, para permitir formar 33
    // Ej: 1978 -> 1+9+7+8 = 25. 
    // 1 (Ene) + 7 (Día) + 25 (Año) = 33 (Master)
    // Si redujéramos el año (25->7): 1+7+7=15->6 (Incorrecto para GG33)
    const yearSum = String(year).split('').reduce((acc, d) => acc + parseInt(d), 0);

    return reduceToSingleDigit(dayReduced + monthReduced + yearSum);
}

/**
 * Calcula Life Path con breakdown detallado - Método GG33
 * Preserva Master Numbers en componentes intermedios
 */
export function calculateLifePathBreakdown(birthDate: Date): CalculationBreakdown {
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;
    const year = birthDate.getFullYear();

    // GG33: Preservar Master Numbers en componentes intermedios
    const dayReduced = reduceToSingleDigit(day); // keepMasterNumbers = true
    const monthReduced = reduceToSingleDigit(month); // keepMasterNumbers = true
    // GG33: Sumar dígitos del año pero NO reducir todavía
    const yearSum = String(year).split('').reduce((acc, d) => acc + parseInt(d), 0);
    // Para visualización mostramos el reducido opcionalmente, pero el cálculo usa yearSum
    const yearReduced = reduceToSingleDigit(yearSum);

    // IMPORTANTE: GG33 usa yearSum sin reducir para la suma final
    const totalSum = dayReduced + monthReduced + yearSum;
    const finalNumber = reduceToSingleDigit(totalSum);

    const steps: ReductionStep[] = [];
    // Step: day (GG33: marca como Master si es 11 o 22)
    if (day > 9) {
        const isMaster = [11, 22].includes(dayReduced);
        steps.push({ input: String(day), sum: dayReduced, result: dayReduced, isMaster });
    }
    // Step: month (GG33: 11 se preserva como Master)
    if (month > 9) {
        const isMaster = [11].includes(monthReduced);
        steps.push({ input: String(month), sum: monthReduced, result: monthReduced, isMaster });
    }
    // Step: year breakdown
    const yearIsMaster = [11, 22, 33].includes(yearReduced);
    steps.push({ input: String(year), sum: yearSum, result: yearReduced, isMaster: yearIsMaster });

    // Step: total breakdown
    // Mostramos la suma con yearSum: day + month + yearSum
    steps.push({
        input: `${dayReduced} + ${monthReduced} + ${yearSum}`,
        sum: totalSum,
        result: totalSum,
        isMaster: [11, 22, 33].includes(totalSum)
    });

    if (totalSum !== finalNumber) {
        steps.push(...reduceWithSteps(totalSum));
    }

    return {
        method: `Método Maestro: ${day}/${month}/${year} → ${dayReduced} + ${monthReduced} + ${yearSum} = ${totalSum}`,
        rawValues: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
        steps,
        finalNumber,
    };
}

/**
 * Calcula el Número del Día de Nacimiento
 * Representa talentos naturales y habilidades.
 */
export function calculateBirthDayNumber(birthDate: Date): number {
    return reduceToSingleDigit(birthDate.getDate());
}

/**
 * Calcula el Número de Expresión (Destiny Number)
 * Se calcula usando el nombre completo.
 */
export function calculateExpressionNumber(fullName: string): number {
    const sum = fullName
        .split('')
        .reduce((acc, char) => acc + letterToNumber(char), 0);

    return reduceToSingleDigit(sum);
}

/**
 * Calcula Expression con breakdown
 */
export function calculateExpressionBreakdown(fullName: string): CalculationBreakdown {
    const letters = fullName.toUpperCase().split('').filter(c => /[A-Z]/.test(c));
    const values = letters.map(c => ({ letter: c, value: letterToNumber(c) }));
    const sum = values.reduce((acc, v) => acc + v.value, 0);
    const finalNumber = reduceToSingleDigit(sum);

    const letterMap = values.map(v => `${v.letter}=${v.value}`).join(', ');

    return {
        method: letterMap,
        rawValues: fullName,
        steps: sum > 9 ? reduceWithSteps(sum) : [],
        finalNumber,
    };
}

/**
 * Calcula el Número del Alma (Soul Urge / Heart's Desire)
 * Se calcula usando solo las vocales del nombre.
 */
export function calculateSoulNumber(fullName: string): number {
    const vowels = 'AEIOU';
    const sum = fullName
        .toUpperCase()
        .split('')
        .filter(char => vowels.includes(char))
        .reduce((acc, char) => acc + letterToNumber(char), 0);

    return reduceToSingleDigit(sum);
}

/**
 * Calcula Soul con breakdown
 */
export function calculateSoulBreakdown(fullName: string): CalculationBreakdown {
    const vowels = 'AEIOU';
    const letters = fullName.toUpperCase().split('').filter(c => vowels.includes(c));
    const values = letters.map(c => ({ letter: c, value: letterToNumber(c) }));
    const sum = values.reduce((acc, v) => acc + v.value, 0);
    const finalNumber = reduceToSingleDigit(sum);

    const letterMap = values.map(v => `${v.letter}=${v.value}`).join(', ');

    return {
        method: letterMap,
        rawValues: letters.join(''),
        steps: sum > 9 ? reduceWithSteps(sum) : [],
        finalNumber,
    };
}

/**
 * Calcula el Número de Personalidad
 * Se calcula usando solo las consonantes del nombre.
 */
export function calculatePersonalityNumber(fullName: string): number {
    const vowels = 'AEIOU';
    const sum = fullName
        .toUpperCase()
        .split('')
        .filter(char => /[A-Z]/.test(char) && !vowels.includes(char))
        .reduce((acc, char) => acc + letterToNumber(char), 0);

    return reduceToSingleDigit(sum);
}

/**
 * Calcula Personality con breakdown
 */
export function calculatePersonalityBreakdown(fullName: string): CalculationBreakdown {
    const vowels = 'AEIOU';
    const letters = fullName.toUpperCase().split('').filter(c => /[A-Z]/.test(c) && !vowels.includes(c));
    const values = letters.map(c => ({ letter: c, value: letterToNumber(c) }));
    const sum = values.reduce((acc, v) => acc + v.value, 0);
    const finalNumber = reduceToSingleDigit(sum);

    const letterMap = values.map(v => `${v.letter}=${v.value}`).join(', ');

    return {
        method: letterMap,
        rawValues: letters.join(''),
        steps: sum > 9 ? reduceWithSteps(sum) : [],
        finalNumber,
    };
}

/**
 * Calcula el Año Personal
 * Ciclo de 9 años que indica la energía del año actual.
 */
export function calculatePersonalYear(birthDate: Date, currentYear?: number): number {
    const year = currentYear || new Date().getFullYear();
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;

    const sum = reduceToSingleDigit(day, false) +
        reduceToSingleDigit(month, false) +
        reduceToSingleDigit(
            String(year).split('').reduce((acc, d) => acc + parseInt(d), 0),
            false
        );

    return reduceToSingleDigit(sum, false);
}

/**
 * Significados de los números de vida - Metodología GG33 (Gary Grinberg)
 */
export const lifePathMeanings: Record<number, {
    title: string;
    keywords: string[];
    description: string;
}> = {
    1: {
        title: 'El Líder',
        keywords: ['energía masculina', 'liderazgo', 'independencia', 'agresividad', 'pionero'],
        description: 'Energía masculina pura. Eres un líder nato, agresivo y determinado. Puedes ser argumentativo, pero tu impulso te convierte en un pionero que abre caminos. Las personas nacidas con este número son los iniciadores.',
    },
    2: {
        title: 'La Diplomática',
        keywords: ['energía femenina', 'cooperación', 'sensibilidad', 'inteligencia emocional'],
        description: 'Energía femenina. Posees una inteligencia emocional extraordinaria, cooperación natural y sensibilidad profunda. Independientemente de tu género, canalizas la energía receptiva y empática. Te hieren fácilmente pero también sanas a otros.',
    },
    3: {
        title: 'El Comunicador',
        keywords: ['comunicación', 'humor', 'comediante', 'ventas', 'fe', 'optimismo'],
        description: 'El número de los comediantes y comunicadores. Tienes una fe profunda en la vida y un optimismo contagioso. Eres divertido, juguetón y excelente en ventas y comunicación. Tu energía alegre inspira a todo el que te rodea.',
    },
    4: {
        title: 'Ley y Orden',
        keywords: ['ley', 'orden', 'estabilidad', 'disciplina', 'confianza', 'trabajo duro'],
        description: 'El número de la ley y el orden. Eres estable, confiable, disciplinado y trabajador. Puedes ser rígido, pero esa rigidez te convierte en los cimientos sobre los que otros construyen. Las estructuras y los sistemas son tu dominio.',
    },
    5: {
        title: 'El Aventurero',
        keywords: ['belleza', 'viajes', 'libertad', 'energía sexual', 'dinamismo'],
        description: 'El número de la belleza, los viajes y la energía sexual. Muchos modelos top nacen con este número. Los días con energía 5 son favorables para viajar. Eres dinámico, adaptable y tus conexiones pueden ser intensas pero efímeras.',
    },
    6: {
        title: 'Hogar y Familia',
        keywords: ['hogar', 'familia', 'hijos', 'lealtad', 'responsabilidad', 'protector'],
        description: 'El número del hogar y la familia. Tu prioridad es la familia y los hijos. Eres leal, responsable y protector. Tu hogar es tu templo y encuentras tu mayor propósito en cuidar y nutrir a los tuyos.',
    },
    7: {
        title: 'El Genio',
        keywords: ['genio', 'alto IQ', 'analítico', 'solitario', 'espiritual', 'introvertido'],
        description: 'El número del genio. "Genius" comienza con G, la séptima letra. Posees un IQ superior y una mente analítica excepcional. Tiendes a ser solitario e introvertido, pero tu profundidad espiritual y búsqueda de la verdad te distinguen.',
    },
    8: {
        title: 'El Poderoso',
        keywords: ['dinero', 'karma', 'riqueza', 'poder', 'ambición', 'altibajos'],
        description: 'El número del dinero y el karma. El 8 de lado es el símbolo del infinito (∞), representando un flujo constante de dinero y karma. Puedes experimentar períodos de pobreza antes de alcanzar la riqueza. Los altibajos son parte de tu camino hacia el poder.',
    },
    9: {
        title: 'El Adaptable',
        keywords: ['adaptabilidad', 'manifestación', 'inteligencia', 'ego', 'humanitario'],
        description: 'El número más adaptable. Puedes navegar cualquier desafío significativo. Posees una capacidad única de manifestación. Tu inteligencia es notable, pero cuidado con el ego. El entorno juega un papel crucial en cómo se manifiesta tu energía.',
    },
    11: {
        title: 'El Carismático Intuitivo',
        keywords: ['carisma', 'energía emocional', 'intuición', 'camino espiritual', 'almas antiguas'],
        description: 'Número maestro. Posees un carisma magnético y una energía emocional poderosa. Como alma antigua, probablemente has recorrido caminos espirituales antes. Tu intuición es tu superpoder y tu presencia inspira sin esfuerzo.',
    },
    22: {
        title: 'El Maestro Constructor',
        keywords: ['constructor maestro', 'estabilidad', 'apoyo', 'visión', 'legado'],
        description: 'Número maestro. El constructor supremo. Ayudas a otros a construir sus sueños mientras edificas los tuyos. Eres estable, solidario y tu visión abarca generaciones. Tu legado se construye ladrillo a ladrillo.',
    },
    33: {
        title: 'El Maestro Influencer',
        keywords: ['maestro teacher', 'influencia', 'mínimo sueño', 'presión', 'familia primero', 'iluminado'],
        description: 'El número maestro más poderoso. El maestro teacher e influencer. Necesitas mínimo sueño y prosperas bajo presión. La familia es siempre lo primero. Tu propósito es enseñar, guiar e influenciar a las masas con sabiduría iluminada.',
    },
};

/**
 * Sistema de Números Amigos y Enemigos - Metodología GG33
 * Define qué Life Path Numbers son compatibles (friendly) o antagónicos (enemy)
 */
export const gg33FriendlyEnemyNumbers: Record<number, {
    friendly: number[];
    enemy: number[];
}> = {
    1: { friendly: [5, 8], enemy: [4, 9] },
    2: { friendly: [4, 6, 11], enemy: [] },
    3: { friendly: [5, 6, 9], enemy: [4] },
    4: { friendly: [2, 8, 9], enemy: [1, 3, 5] },
    5: { friendly: [1, 3, 7], enemy: [2, 4, 9] },
    6: { friendly: [2, 3, 9, 33], enemy: [] },
    7: { friendly: [5], enemy: [33] },
    8: { friendly: [1, 4, 33], enemy: [9] },
    9: { friendly: [3, 6, 33], enemy: [1, 4, 5, 7, 8] },
    11: { friendly: [2, 6, 8], enemy: [9] },
    22: { friendly: [4, 6, 7, 8, 9], enemy: [] },
    33: { friendly: [1, 6, 8, 9], enemy: [7] },
};

/**
 * Significados del Birthday Number según GG33
 * El día de nacimiento reducido indica talentos naturales e instintos
 */
export const gg33BirthdayMeanings: Record<number, {
    title: string;
    description: string;
}> = {
    1: {
        title: 'Líder Nato',
        description: 'Nacido con energía de liderazgo y capacidad de iniciativa. Tu instinto es tomar el mando.',
    },
    2: {
        title: 'Empático Natural',
        description: 'Tu talento innato es la empatía y la cooperación. Sientes las emociones de los demás profundamente.',
    },
    3: {
        title: 'Comediante Natural',
        description: 'Nacido con el don de la comunicación y el humor. Tu presencia alegra cualquier ambiente.',
    },
    4: {
        title: 'Constructor Disciplinado',
        description: 'Tu talento innato es crear orden del caos. Eres el pilar en el que otros se apoyan.',
    },
    5: {
        title: 'Magnético & Aventurero',
        description: 'Nacido con atractivo físico y sed de aventura. Los viajes y la libertad son tu esencia.',
    },
    6: {
        title: 'Guardián del Hogar',
        description: 'Tu instinto es proteger y nutrir. El hogar y la familia son tu mayor tesoro natural.',
    },
    7: {
        title: 'Mente Brillante',
        description: 'Nacido con un intelecto superior. Tu mente analítica descifra lo que otros no pueden ver.',
    },
    8: {
        title: 'Imán de Riqueza',
        description: 'Tu talento innato es atraer abundancia. El dinero fluye hacia ti cuando alineas tu energía.',
    },
    9: {
        title: 'Adaptador Universal',
        description: 'Nacido con la habilidad de adaptarte a cualquier situación. Tu versatilidad es tu superpoder.',
    },
    11: {
        title: 'Intuitivo Maestro',
        description: 'Birthday Master Number. Tu intuición desde el nacimiento es extraordinaria. Confía en tus corazonadas.',
    },
    22: {
        title: 'Constructor Maestro',
        description: 'Birthday Master Number. Nacido con la capacidad de materializar visiones grandiosas.',
    },
};

/**
 * Genera un análisis numerológico completo - GG33
 */
export interface NumerologyAnalysis {
    lifePath: {
        number: number;
        meaning: typeof lifePathMeanings[1];
        breakdown: CalculationBreakdown;
    };
    birthDay: number;
    birthdayMeaning: typeof gg33BirthdayMeanings[1];
    friendlyNumbers: number[];
    enemyNumbers: number[];
    expression: number;
    expressionBreakdown: CalculationBreakdown;
    soul: number;
    soulBreakdown: CalculationBreakdown;
    personality: number;
    personalityBreakdown: CalculationBreakdown;
    personalYear: number;
}

export function generateNumerologyAnalysis(
    birthDate: Date,
    fullName: string
): NumerologyAnalysis {
    const lifePathNumber = calculateLifePathNumber(birthDate);
    const lifePathBreakdown = calculateLifePathBreakdown(birthDate);
    const expressionBreakdown = calculateExpressionBreakdown(fullName);
    const soulBreakdown = calculateSoulBreakdown(fullName);
    const personalityBreakdown = calculatePersonalityBreakdown(fullName);
    const birthDayNumber = calculateBirthDayNumber(birthDate);

    // GG33: Para buscar en la tabla de amigos/enemigos, usar la reducción single-digit de Master Numbers
    const lpLookup = [11, 22, 33].includes(lifePathNumber)
        ? lifePathNumber
        : reduceToSingleDigit(lifePathNumber, false);
    const friendlyEnemy = gg33FriendlyEnemyNumbers[lpLookup] || { friendly: [], enemy: [] };

    return {
        lifePath: {
            number: lifePathNumber,
            meaning: lifePathMeanings[lifePathNumber] || lifePathMeanings[reduceToSingleDigit(lifePathNumber, false)],
            breakdown: lifePathBreakdown,
        },
        birthDay: birthDayNumber,
        birthdayMeaning: gg33BirthdayMeanings[birthDayNumber] || gg33BirthdayMeanings[reduceToSingleDigit(birthDayNumber, false)],
        friendlyNumbers: friendlyEnemy.friendly,
        enemyNumbers: friendlyEnemy.enemy,
        expression: calculateExpressionNumber(fullName),
        expressionBreakdown,
        soul: calculateSoulNumber(fullName),
        soulBreakdown,
        personality: calculatePersonalityNumber(fullName),
        personalityBreakdown,
        personalYear: calculatePersonalYear(birthDate),
    };
}
