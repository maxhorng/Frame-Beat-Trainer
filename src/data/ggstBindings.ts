import { ActionButtonId, ButtonMeta, GgstAttackId, KeyBinding } from '../types/combo';

export const STORAGE_KEY_GGST_BINDINGS = 'fbt_ggst_bindings_v1';
export const STORAGE_KEY_GGST_COMBOS = 'fbt_ggst_combos_v1';
export const STORAGE_KEY_GGST_LAST_COMBO = 'fbt_ggst_last_combo_id_v1';

/**
 * Guilty Gear -Strive- iconic 5-button color scheme + system macros:
 *  P (Punch)       = Pink (#f472b6)
 *  K (Kick)        = Sky Blue (#38bdf8)
 *  S (Slash)       = Emerald Green (#4ade80)
 *  HS (HeavySlash) = Crimson Red (#ef4444)
 *  D (Dust)        = Amber Orange (#fb923c)
 *  DASH (前衝巨集)  = Cyan (#22d3ee)
 *  RC (RomanCancel)= Violet Purple (#c084fc)
 *  FD (Faultless)  = Teal (#2dd4bf)
 */
export const GGST_BUTTON_META: Record<Exclude<GgstAttackId, 'RESET'>, ButtonMeta> = {
  P: { id: 'P', label: '拳 (P)', shortLabel: 'P', color: '#f472b6', category: 'attack' },
  K: { id: 'K', label: '腳 (K)', shortLabel: 'K', color: '#38bdf8', category: 'attack' },
  S: { id: 'S', label: '斬 (S)', shortLabel: 'S', color: '#4ade80', category: 'attack' },
  HS: { id: 'HS', label: '重斬 (HS)', shortLabel: 'HS', color: '#ef4444', category: 'attack' },
  D: { id: 'D', label: '塵擊 (D)', shortLabel: 'D', color: '#fb923c', category: 'attack' },
  DASH: { id: 'DASH', label: '前衝巨集 (DASH)', shortLabel: 'DASH', color: '#22d3ee', category: 'system' },
  RC: { id: 'RC', label: '浪漫取消 (RC / P+K+S)', shortLabel: 'RC', color: '#c084fc', category: 'system' },
  FD: { id: 'FD', label: '無瑕防禦 (FD)', shortLabel: 'FD', color: '#2dd4bf', category: 'system' },
};

export const GGST_BUTTONS: ActionButtonId[] = [
  'UP',
  'DOWN',
  'LEFT',
  'RIGHT',
  'P',
  'K',
  'S',
  'HS',
  'D',
  'DASH',
  'RC',
  'FD',
  'RESET',
];

export const GGST_DEFAULT_BINDINGS: Record<
  'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | GgstAttackId,
  KeyBinding
> = {
  // WASD + D-Pad
  UP: { keyboardCode: 'KeyW', gamepadButton: 12 },
  DOWN: { keyboardCode: 'KeyS', gamepadButton: 13 },
  LEFT: { keyboardCode: 'KeyA', gamepadButton: 14 },
  RIGHT: { keyboardCode: 'KeyD', gamepadButton: 15 },

  // GGST Type-A / Leverless layout:
  // Top row: U(P) / I(S) / O(HS) / P(RC)
  // Bottom row: J(K) / K(D) / L(DASH) / H(FD)
  // Pad default: Square(2)=P, Cross(0)=K, Triangle(3)=S, Circle(1)=HS, R1(5)=D, L1(4)=DASH, R2(7)=RC, L2(6)=FD
  P: { keyboardCode: 'KeyU', gamepadButton: 2 },      // X / Square
  K: { keyboardCode: 'KeyJ', gamepadButton: 0 },      // A / Cross
  S: { keyboardCode: 'KeyI', gamepadButton: 3 },      // Y / Triangle
  HS: { keyboardCode: 'KeyO', gamepadButton: 1 },     // B / Circle
  D: { keyboardCode: 'KeyK', gamepadButton: 5 },      // RB / R1
  DASH: { keyboardCode: 'KeyL', gamepadButton: 4 },   // LB / L1
  RC: { keyboardCode: 'KeyP', gamepadButton: 7 },     // RT / R2
  FD: { keyboardCode: 'KeyH', gamepadButton: 6 },     // LT / L2
  RESET: { keyboardCode: 'F8', gamepadButton: 8 },    // F8 / Back
};
