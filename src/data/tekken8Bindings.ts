import { ActionButtonId, ButtonMeta, KeyBinding, TekkenAttackId } from '../types/combo';

export const STORAGE_KEY_T8_BINDINGS = 'fbt_t8_bindings_v1';
export const STORAGE_KEY_T8_COMBOS = 'fbt_t8_combos_v1';
export const STORAGE_KEY_T8_LAST_COMBO = 'fbt_t8_last_combo_id_v1';

/**
 * Tekken 8 arcade 4-button color scheme + system buttons:
 *  1 (LP) = Sky Blue, 2 (RP) = Gold Yellow
 *  3 (LK) = Emerald Green, 4 (RK) = Crimson Red
 *  HEAT (2+3) = Amber Orange, RAGE (Rage Art) = Bright Red
 */
export const TEKKEN8_BUTTON_META: Record<Exclude<TekkenAttackId, 'RESET'>, ButtonMeta> = {
  T1: { id: 'T1', label: '1 左拳 (LP)', shortLabel: '1', color: '#38bdf8', category: 'attack' },
  T2: { id: 'T2', label: '2 右拳 (RP)', shortLabel: '2', color: '#facc15', category: 'attack' },
  T3: { id: 'T3', label: '3 左腳 (LK)', shortLabel: '3', color: '#4ade80', category: 'attack' },
  T4: { id: 'T4', label: '4 右腳 (RK)', shortLabel: '4', color: '#f43f5e', category: 'attack' },
  HEAT: { id: 'HEAT', label: '一鍵 HEAT (2+3)', shortLabel: 'HEAT', color: '#fb923c', category: 'system' },
  RAGE: { id: 'RAGE', label: '一鍵大招 RAGE (df+1+2)', shortLabel: 'RAGE', color: '#ef4444', category: 'system' },
};

export const TEKKEN8_BUTTONS: ActionButtonId[] = [
  'UP',
  'DOWN',
  'LEFT',
  'RIGHT',
  'T1',
  'T2',
  'T3',
  'T4',
  'HEAT',
  'RAGE',
  'RESET',
];

export const TEKKEN8_DEFAULT_BINDINGS: Record<
  'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | TekkenAttackId,
  KeyBinding
> = {
  // WASD + D-Pad
  UP: { keyboardCode: 'KeyW', gamepadButton: 12 },
  DOWN: { keyboardCode: 'KeyS', gamepadButton: 13 },
  LEFT: { keyboardCode: 'KeyA', gamepadButton: 14 },
  RIGHT: { keyboardCode: 'KeyD', gamepadButton: 15 },

  // Standard Tekken 8 4-button layout (U/I = 1/2, J/K = 3/4) + Xbox/PS face buttons
  T1: { keyboardCode: 'KeyU', gamepadButton: 2 },   // X / Square (1)
  T2: { keyboardCode: 'KeyI', gamepadButton: 3 },   // Y / Triangle (2)
  T3: { keyboardCode: 'KeyJ', gamepadButton: 0 },   // A / Cross (3)
  T4: { keyboardCode: 'KeyK', gamepadButton: 1 },   // B / Circle (4)

  // System shortcuts (RB / R1 = Heat Burst 2+3, RT / R2 = Rage Art)
  HEAT: { keyboardCode: 'KeyO', gamepadButton: 5 },
  RAGE: { keyboardCode: 'KeyL', gamepadButton: 7 },
  RESET: { keyboardCode: 'F8', gamepadButton: 8 },
};
