import { ComboData } from '../types/combo';

export interface GgstCharacterMeta {
  id: string;
  name: string;
  title: string;
  accent: string;
}

/**
 * Full Guilty Gear -Strive- playable roster (Base 15 + Season 1-5 / Ver 2.00 = 34 characters).
 */
export const GGST_CHARACTERS: GgstCharacterMeta[] = [
  // Base Roster (15)
  { id: 'sol', name: 'Sol Badguy', title: '索爾 · Base', accent: '#ef4444' },
  { id: 'ky', name: 'Ky Kiske', title: '凱 · Base', accent: '#38bdf8' },
  { id: 'may', name: 'May', title: '梅 · Base', accent: '#fb923c' },
  { id: 'axl', name: 'Axl Low', title: '阿克賽爾 · Base', accent: '#facc15' },
  { id: 'chipp', name: 'Chipp Zanuff', title: '奇普 · Base', accent: '#e2e8f0' },
  { id: 'potemkin', name: 'Potemkin', title: '波喬姆金 · Base', accent: '#84cc16' },
  { id: 'faust', name: 'Faust', title: '浮士德 · Base', accent: '#22d3ee' },
  { id: 'millia', name: 'Millia Rage', title: '米莉亞 · Base', accent: '#fde047' },
  { id: 'zato', name: 'Zato-1', title: '札特=1 · Base', accent: '#64748b' },
  { id: 'ramlethal', name: 'Ramlethal', title: '拉姆雷薩爾 · Base', accent: '#4ade80' },
  { id: 'leo', name: 'Leo Whitefang', title: '雷歐 · Base', accent: '#f59e0b' },
  { id: 'nagoriyuki', name: 'Nagoriyuki', title: '名殘雪 · Base', accent: '#dc2626' },
  { id: 'giovanna', name: 'Giovanna', title: '喬凡娜 · Base', accent: '#34d399' },
  { id: 'anji', name: 'Anji Mito', title: '御津闇慈 · Base', accent: '#60a5fa' },
  { id: 'ino', name: 'I-No', title: '伊諾 · Base', accent: '#f43f5e' },

  // Season 1 (5)
  { id: 'goldlewis', name: 'Goldlewis', title: '戈德路易斯 · Season 1', accent: '#eab308' },
  { id: 'jacko', name: "Jack-O'", title: '潔克·歐 · Season 1', accent: '#fb7185' },
  { id: 'happychaos', name: 'Happy Chaos', title: '飛鳥幻影 / 混沌 · Season 1', accent: '#38bdf8' },
  { id: 'baiken', name: 'Baiken', title: '梅喧 · Season 1', accent: '#f43f5e' },
  { id: 'testament', name: 'Testament', title: '泰斯塔蒙特 · Season 1', accent: '#c084fc' },

  // Season 2 (4)
  { id: 'bridget', name: 'Bridget', title: '布麗姬特 · Season 2', accent: '#60a5fa' },
  { id: 'sin', name: 'Sin Kiske', title: '辛 · Season 2', accent: '#0ea5e9' },
  { id: 'bedman', name: 'Bedman?', title: '床男？ · Season 2', accent: '#f97316' },
  { id: 'asuka', name: 'Asuka R♯', title: '飛鳥 R♯ · Season 2', accent: '#818cf8' },

  // Season 3 (4)
  { id: 'johnny', name: 'Johnny', title: '喬尼 · Season 3', accent: '#fbbf24' },
  { id: 'elphelt', name: 'Elphelt', title: '艾爾菲特 · Season 3', accent: '#f472b6' },
  { id: 'aba', name: 'A.B.A', title: 'A.B.A · Season 3', accent: '#10b981' },
  { id: 'slayer', name: 'Slayer', title: '斯雷亞 · Season 3', accent: '#a855f7' },

  // Season 4 (4)
  { id: 'dizzy', name: 'Queen Dizzy', title: '迪茲女王 · Season 4', accent: '#38bdf8' },
  { id: 'venom', name: 'Venom', title: '維諾姆 · Season 4', accent: '#8b5cf6' },
  { id: 'unika', name: 'Unika', title: '尤妮卡 · Season 4', accent: '#ec4899' },
  { id: 'lucy', name: 'Lucy', title: '露西 (Edgerunners) · Season 4', accent: '#22d3ee' },

  // Season 5 / Ver 2.00 (2)
  { id: 'jam', name: 'Jam Kuradoberi', title: '藏土緣紗夢 · Season 5', accent: '#ef4444' },
  { id: 'roboky', name: 'Robo-Ky', title: '機器凱 · Season 5', accent: '#94a3b8' },
];

/**
 * Intentionally empty — no unrecorded synthetic combos.
 * Players can record real 60fps combos directly under any character card.
 */
export const GGST_BUILTIN_COMBOS: ComboData[] = [];
