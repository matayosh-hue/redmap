
import { RedListCategory } from './types';

export const RED_LIST_CATEGORIES: Record<RedListCategory, { name: string; color: string }> = {
  [RedListCategory.EX]: { name: '絶滅 (EX)', color: '#000000' },
  [RedListCategory.EW]: { name: '野生絶滅 (EW)', color: '#542a88' },
  [RedListCategory.CR]: { name: '絶滅危惧IA類 (CR)', color: '#d73027' },
  [RedListCategory.EN]: { name: '絶滅危惧IB類 (EN)', color: '#f46d43' },
  [RedListCategory.VU]: { name: '絶滅危惧II類 (VU)', color: '#fdae61' },
  [RedListCategory.NT]: { name: '準絶滅危惧 (NT)', color: '#fee08b' },
  [RedListCategory.DD]: { name: 'データ不足 (DD)', color: '#abd9e9' },
};

export const INITIAL_MAP_CENTER: [number, number] = [35.6895, 139.6917];
export const INITIAL_MAP_ZOOM: number = 5;
