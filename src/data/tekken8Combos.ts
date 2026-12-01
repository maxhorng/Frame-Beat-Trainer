import { ComboData } from '../types/combo';

export interface Tekken8CharacterMeta {
  id: string;
  name: string;
  title: string;
  accent: string;
  /** True when the fighter is announced/upcoming and not yet released */
  locked?: boolean;
  /** Optional short badge shown on locked fighter cards (e.g. '2027 初推出') */
  lockLabel?: string;
}

/**
 * Full Tekken 8 playable roster (44 fighters: 32 Launch + Season 1-3 DLC)
 * plus a Fundamentals category for core Mishima execution drills.
 */
export const TEKKEN8_CHARACTERS: Tekken8CharacterMeta[] = [
  { id: 'fundamentals', name: 'Fundamentals', title: '通用基本功 · 最速風 / 風神步', accent: '#f59e0b' },

  // --- Launch Roster (32 Fighters) ---
  { id: 'alisa', name: 'Alisa', title: '亞莉莎 · Alisa Bosconovitch', accent: '#f472b6' },
  { id: 'asuka', name: 'Asuka', title: '風間飛鳥 · Asuka Kazama', accent: '#38bdf8' },
  { id: 'azucena', name: 'Azucena', title: '阿蘇塞納 · Coffee Queen', accent: '#fbbf24' },
  { id: 'bryan', name: 'Bryan', title: '布萊恩 · Bryan Fury', accent: '#94a3b8' },
  { id: 'claudio', name: 'Claudio', title: '克勞迪奧 · Claudio Serafino', accent: '#60a5fa' },
  { id: 'devil-jin', name: 'Devil Jin', title: '惡魔仁 · Devil Jin', accent: '#dc2626' },
  { id: 'dragunov', name: 'Dragunov', title: '德拉古諾夫 · Sergei Dragunov', accent: '#64748b' },
  { id: 'feng', name: 'Feng', title: '馮威 · Feng Wei', accent: '#f97316' },
  { id: 'hwoarang', name: 'Hwoarang', title: '花郎 · Taekwondo', accent: '#fb923c' },
  { id: 'jack-8', name: 'Jack-8', title: '傑克-8 · Jack-8', accent: '#a3e635' },
  { id: 'jin', name: 'Jin', title: '風間仁 · Jin Kazama', accent: '#ef4444' },
  { id: 'jun', name: 'Jun', title: '風間準 · Jun Kazama', accent: '#e2e8f0' },
  { id: 'kazuya', name: 'Kazuya', title: '三島一八 · Kazuya Mishima', accent: '#a855f7' },
  { id: 'king', name: 'King', title: '豹王 · Pro Wrestling', accent: '#eab308' },
  { id: 'kuma', name: 'Kuma', title: '熊 · Mishima Style', accent: '#b45309' },
  { id: 'lars', name: 'Lars', title: '拉斯 · Lars Alexandersson', accent: '#38bdf8' },
  { id: 'law', name: 'Law', title: '馬歇爾·洛 · Marshall Law', accent: '#facc15' },
  { id: 'lee', name: 'Lee', title: '李超狼 · Lee Chaolan', accent: '#818cf8' },
  { id: 'leo', name: 'Leo', title: '雷歐 · Leo Kliesen', accent: '#34d399' },
  { id: 'leroy', name: 'Leroy', title: '勒羅伊 · Wing Chun', accent: '#fbbf24' },
  { id: 'lili', name: 'Lili', title: '莉莉 · Lili de Rochefort', accent: '#f9a8d4' },
  { id: 'nina', name: 'Nina', title: '妮娜 · Nina Williams', accent: '#c084fc' },
  { id: 'panda', name: 'Panda', title: '熊貓 · Panda', accent: '#cbd5e1' },
  { id: 'paul', name: 'Paul', title: '保羅 · Paul Phoenix', accent: '#ef4444' },
  { id: 'raven', name: 'Raven', title: '雷文 · Ninjutsu', accent: '#6366f1' },
  { id: 'reina', name: 'Reina', title: '麗奈 · Taido / Mishima', accent: '#c084fc' },
  { id: 'shaheen', name: 'Shaheen', title: '沙欣 · Shaheen', accent: '#10b981' },
  { id: 'steve', name: 'Steve', title: '史蒂夫 · Steve Fox', accent: '#3b82f6' },
  { id: 'victor', name: 'Victor', title: '維克多 · Victor Chevalier', accent: '#22d3ee' },
  { id: 'xiaoyu', name: 'Xiaoyu', title: '凌曉雨 · Ling Xiaoyu', accent: '#fb7185' },
  { id: 'yoshimitsu', name: 'Yoshimitsu', title: '吉光 · Manji Ninjutsu', accent: '#2dd4bf' },
  { id: 'zafina', name: 'Zafina', title: '扎菲娜 · Zafina', accent: '#ec4899' },

  // --- Season 1 DLC (4 Fighters) ---
  { id: 'eddy', name: 'Eddy', title: '艾迪 · S1 DLC (Capoeira)', accent: '#22c55e' },
  { id: 'lidia', name: 'Lidia', title: '莉迪亞 · S1 DLC (Karate)', accent: '#f43f5e' },
  { id: 'heihachi', name: 'Heihachi', title: '三島平八 · S1 DLC (Mishima)', accent: '#f59e0b' },
  { id: 'clive', name: 'Clive', title: '克萊夫 · S1 DLC (FFXVI)', accent: '#ea580c' },

  // --- Season 2 DLC (4 Fighters) ---
  { id: 'anna', name: 'Anna', title: '安娜 · S2 DLC (Anna Williams)', accent: '#e11d48' },
  { id: 'fahkumram', name: 'Fahkumram', title: '法庫姆拉姆 · S2 DLC (Muay Thai)', accent: '#fb923c' },
  { id: 'armor-king', name: 'Armor King', title: '裝甲豹王 · S2 DLC', accent: '#94a3b8' },
  { id: 'miary-zo', name: 'Miary Zo', title: '米亞莉·佐 · S2 DLC', accent: '#14b8a6' },

  // --- Season 3 DLC (4 Fighters) ---
  { id: 'kunimitsu', name: 'Kunimitsu', title: '州光 · S3 DLC (Manji Ninjutsu)', accent: '#f43f5e' },
  { id: 'bob', name: 'Bob', title: '鮑勃 · S3 DLC (Freestyle Karate)', accent: '#f59e0b' },
  { id: 'roger-jr', name: 'Roger Jr.', title: '小袋鼠羅傑 · S3 DLC', accent: '#eab308' },
  {
    id: 'yujiro-hanma',
    name: 'Yujiro Hanma',
    title: '範馬勇次郎 · S3 DLC (Baki)',
    accent: '#b91c1c',
    locked: true,
    lockLabel: '2027 初推出',
  },
];

/**
 * Built-in Tekken 8 Fundamentals Drills.
 * Only core EWGF & Wavedash execution drills are bundled; character combos
 * should be captured with real 60fps in-game recordings via the live Recorder.
 */
export const TEKKEN8_BUILTIN_COMBOS: ComboData[] = [
  // =========================================================================
  // 1. EWGF 最速風神拳 (Just-Frame df+2)
  // =========================================================================
  {
    id: 't8-fund-ewgf-drill',
    gameId: 'tekken8',
    characterId: 'fundamentals',
    characterName: 'Fundamentals',
    mode: 'classic',
    title: '最速風神拳 (EWGF) 節奏三連發 · Just-Frame df+2',
    titleEn: 'EWGF Triple Drill (Just-Frame f,n,d,df+2)',
    difficulty: 'Advanced',
    position: 'midscreen',
    description:
      '練習三島家招牌「最速風神拳 (EWGF)」：f → n → d → df+2 必須讓 ↘(df) 與 2 在同一幀輸入！F7 複盤將診斷 df 比 2 早/晚了幾幀。',
    tags: ['EWGF', '最速風', 'Just-Frame', '基本功'],
    notes: [
      {
        id: 't8-ewgf-1',
        frame: 0,
        buttons: ['DOWN', 'RIGHT', 'T2'],
        motion: 'fnddf',
        windowType: 'link',
        justFrame: { dir: '3', button: 'T2' },
        notation: 'f,n,d,df+2',
        moveName: 'EWGF #1 (最速風神拳)',
        x: 0.62,
        y: 0.45,
      },
      {
        id: 't8-ewgf-2',
        frame: 38,
        buttons: ['DOWN', 'RIGHT', 'T2'],
        motion: 'fnddf',
        windowType: 'link',
        justFrame: { dir: '3', button: 'T2' },
        notation: 'f,n,d,df+2',
        moveName: 'EWGF #2 (最速風神拳)',
        x: 0.72,
        y: 0.45,
      },
      {
        id: 't8-ewgf-3',
        frame: 76,
        buttons: ['DOWN', 'RIGHT', 'T2'],
        motion: 'fnddf',
        windowType: 'link',
        justFrame: { dir: '3', button: 'T2' },
        notation: 'f,n,d,df+2',
        moveName: 'EWGF #3 (最速風神拳)',
        x: 0.82,
        y: 0.45,
      },
    ],
    inputHistory: [
      { startFrame: -8, durationFrames: 3, dir: '6', buttons: [] },
      { startFrame: -5, durationFrames: 2, dir: '5', buttons: [] },
      { startFrame: -3, durationFrames: 3, dir: '2', buttons: [] },
      { startFrame: 0, durationFrames: 5, dir: '3', buttons: ['T2'] },
      { startFrame: 5, durationFrames: 25, dir: '5', buttons: [] },
      { startFrame: 30, durationFrames: 3, dir: '6', buttons: [] },
      { startFrame: 33, durationFrames: 2, dir: '5', buttons: [] },
      { startFrame: 35, durationFrames: 3, dir: '2', buttons: [] },
      { startFrame: 38, durationFrames: 5, dir: '3', buttons: ['T2'] },
      { startFrame: 43, durationFrames: 25, dir: '5', buttons: [] },
      { startFrame: 68, durationFrames: 3, dir: '6', buttons: [] },
      { startFrame: 71, durationFrames: 2, dir: '5', buttons: [] },
      { startFrame: 73, durationFrames: 3, dir: '2', buttons: [] },
      { startFrame: 76, durationFrames: 6, dir: '3', buttons: ['T2'] },
    ],
  },

  // =========================================================================
  // 2. Wavedash 風神步取消風神步 (f,n,d,df,f 循環)
  // =========================================================================
  {
    id: 't8-fund-wavedash',
    gameId: 'tekken8',
    characterId: 'fundamentals',
    characterName: 'Fundamentals',
    mode: 'classic',
    title: '風神步取消風神步 (Wavedash 連續波浪步)',
    titleEn: 'Wavedash Cancel Loop (f,n,d,df,f ×3)',
    difficulty: 'Intermediate',
    position: 'midscreen',
    description:
      '三島家招牌壓迫身法「風神步取消風神步 (Wavedash)」：以 f,n,d,df 滑入風神步後，順勢推前 (f) 取消硬直並立刻銜接下一次 n,d,df,f，形成高速連續前衝！開啟「真實模式」可對照精準搖桿軌跡。',
    tags: ['Wavedash', '風神步取消', 'f,n,d,df', '基本功'],
    notes: [
      {
        id: 't8-wd-1',
        frame: 0,
        buttons: ['DOWN', 'RIGHT'],
        motion: 'fnddf',
        windowType: 'link',
        notation: 'f,n,d,df',
        moveName: '風神步 #1 (Crouch Dash)',
        x: 0.58,
        y: 0.48,
      },
      {
        id: 't8-wd-2',
        frame: 6,
        buttons: ['RIGHT'],
        windowType: 'cancel',
        notation: 'f (取消)',
        moveName: '推前取消 #1 (取消風神步)',
        x: 0.64,
        y: 0.48,
      },
      {
        id: 't8-wd-3',
        frame: 18,
        buttons: ['DOWN', 'RIGHT'],
        motion: 'fnddf',
        windowType: 'link',
        notation: 'n,d,df',
        moveName: '風神步 #2 (連續風神步)',
        x: 0.70,
        y: 0.48,
      },
      {
        id: 't8-wd-4',
        frame: 24,
        buttons: ['RIGHT'],
        windowType: 'cancel',
        notation: 'f (取消)',
        moveName: '推前取消 #2 (取消風神步)',
        x: 0.76,
        y: 0.48,
      },
      {
        id: 't8-wd-5',
        frame: 36,
        buttons: ['DOWN', 'RIGHT'],
        motion: 'fnddf',
        windowType: 'link',
        notation: 'n,d,df',
        moveName: '風神步 #3 (連續風神步)',
        x: 0.82,
        y: 0.48,
      },
      {
        id: 't8-wd-6',
        frame: 42,
        buttons: ['RIGHT'],
        windowType: 'cancel',
        notation: 'f (取消)',
        moveName: '推前取消 #3 (完成循環)',
        x: 0.88,
        y: 0.48,
      },
    ],
    inputHistory: [
      { startFrame: -8, durationFrames: 3, dir: '6', buttons: [] },
      { startFrame: -5, durationFrames: 2, dir: '5', buttons: [] },
      { startFrame: -3, durationFrames: 3, dir: '2', buttons: [] },
      { startFrame: 0, durationFrames: 6, dir: '3', buttons: [] },
      { startFrame: 6, durationFrames: 4, dir: '6', buttons: [] },
      { startFrame: 10, durationFrames: 4, dir: '5', buttons: [] },
      { startFrame: 14, durationFrames: 4, dir: '2', buttons: [] },
      { startFrame: 18, durationFrames: 6, dir: '3', buttons: [] },
      { startFrame: 24, durationFrames: 4, dir: '6', buttons: [] },
      { startFrame: 28, durationFrames: 4, dir: '5', buttons: [] },
      { startFrame: 32, durationFrames: 4, dir: '2', buttons: [] },
      { startFrame: 36, durationFrames: 6, dir: '3', buttons: [] },
      { startFrame: 42, durationFrames: 5, dir: '6', buttons: [] },
    ],
  },
];
