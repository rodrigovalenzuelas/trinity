/**
 * Lunar Calculation Utility
 * Simple algorithm to calculate Moon phase based on a date.
 */

export type MoonPhaseName =
    | "Luna Nueva"
    | "Luna Creciente"
    | "Cuarto Creciente"
    | "Gibosa Creciente"
    | "Luna Llena"
    | "Gibosa Menguante"
    | "Cuarto Menguante"
    | "Luna Menguante";

export interface MoonPhaseInfo {
    phase: number; // 0 to 1
    name: MoonPhaseName;
    illumination: number; // 0 to 100
    age: number; // in days
    emoji: string;
}

export function getMoonPhase(date: Date = new Date()): MoonPhaseInfo {
    const lp = 2551443;
    const now = date.getTime();
    const newMoonRef = new Date(1970, 0, 7, 20, 35, 0).getTime();
    const phase = ((now - newMoonRef) / 1000) % lp;
    const day = phase / (24 * 3600);
    const normalizedPhase = phase / lp;

    let name: MoonPhaseName;
    let emoji: string;
    const illumination = Math.abs(Math.sin(Math.PI * normalizedPhase)) * 100;

    if (day < 1.845) { name = "Luna Nueva"; emoji = "🌑"; }
    else if (day < 5.536) { name = "Luna Creciente"; emoji = "🌒"; }
    else if (day < 9.228) { name = "Cuarto Creciente"; emoji = "🌓"; }
    else if (day < 12.919) { name = "Gibosa Creciente"; emoji = "🌔"; }
    else if (day < 16.610) { name = "Luna Llena"; emoji = "🌕"; }
    else if (day < 20.302) { name = "Gibosa Menguante"; emoji = "🌖"; }
    else if (day < 23.993) { name = "Cuarto Menguante"; emoji = "🌗"; }
    else if (day < 27.684) { name = "Luna Menguante"; emoji = "🌘"; }
    else { name = "Luna Nueva"; emoji = "🌑"; }

    return {
        phase: normalizedPhase,
        name,
        illumination,
        age: day,
        emoji
    };
}
