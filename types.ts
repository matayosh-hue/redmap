
export enum RedListCategory {
  EX = 'EX', // 絶滅
  EW = 'EW', // 野生絶滅
  CR = 'CR', // 絶滅危惧IA類
  EN = 'EN', // 絶滅危惧IB類
  VU = 'VU', // 絶滅危惧II類
  NT = 'NT', // 準絶滅危惧
  DD = 'DD', // データ不足
}

export interface Species {
  id: number;
  name: string;
  scientificName: string;
  category: RedListCategory;
  lat: number;
  lng: number;
  description: string;
  imageUrl: string;
}

export type NewSpecies = Omit<Species, 'id'>;
