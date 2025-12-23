export interface ElementData {
  number: number;
  symbol: string;
  name: string;
  mass: string;
  category: string;
  summary: string;
  examples: string[];
  wiki: string;
  xpos: number;
  ypos: number;
}

export enum ElementCategory {
  ALKALI = 'alkali-metal',
  ALKALINE = 'alkaline-earth-metal',
  TRANSITION = 'transition-metal',
  POST_TRANSITION = 'post-transition-metal',
  METALLOID = 'metalloid',
  NONMETAL = 'polyatomic-nonmetal',
  NOBLE = 'noble-gas',
  LANTHANIDE = 'lanthanide',
  ACTINIDE = 'actinide',
  UNKNOWN = 'unknown',
  DIATOMIC = 'diatomic-nonmetal'
}
