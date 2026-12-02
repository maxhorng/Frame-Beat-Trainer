import type { AppLang } from './i18n';

type L5 = Record<AppLang, string>;

export const TEKKEN8_STAGE_LABELS: Record<string, L5> = {
  'Arena': {
    'zh-TW': '競技場 (Arena)',
    'zh-CN': '竞技场 (Arena)',
    en: 'Arena',
    ja: 'アリーナ (Arena)',
    ko: '아레나 (Arena)',
  },
  'Arena (Underground)': {
    'zh-TW': '地下競技場 (Underground)',
    'zh-CN': '地下竞技场 (Underground)',
    en: 'Arena (Underground)',
    ja: '地下アリーナ (Underground)',
    ko: '지하 아레나 (Underground)',
  },
  'Urban Square (Evening)': {
    'zh-TW': '城市廣場・黃昏',
    'zh-CN': '城市广场・黄昏',
    en: 'Urban Square (Evening)',
    ja: 'アーバンスクエア（夕）',
    ko: '어반 스퀘어 (저녁)',
  },
  'Urban Square': {
    'zh-TW': '城市廣場',
    'zh-CN': '城市广场',
    en: 'Urban Square',
    ja: 'アーバンスクエア',
    ko: '어반 스퀘어',
  },
  'Yakushima': {
    'zh-TW': '屋久島 (Yakushima)',
    'zh-CN': '屋久岛 (Yakushima)',
    en: 'Yakushima',
    ja: '屋久島',
    ko: '야쿠시마',
  },
  'Coliseum of Fate': {
    'zh-TW': '命運鬥技場',
    'zh-CN': '命运斗技场',
    en: 'Coliseum of Fate',
    ja: 'コロシアム・オブ・フェイト',
    ko: '운명의 콜로세움',
  },
  'Rebel Hangar': {
    'zh-TW': '反抗軍機庫',
    'zh-CN': '反抗军机库',
    en: 'Rebel Hangar',
    ja: 'レベル・ハンガー',
    ko: '반란군 격납고',
  },
  'Fallen Destiny': {
    'zh-TW': '墜落命運',
    'zh-CN': '坠落命运',
    en: 'Fallen Destiny',
    ja: 'フォールン・デスティニー',
    ko: '추락한 운명',
  },
  'Descent into Subconscious': {
    'zh-TW': '潛意識深淵',
    'zh-CN': '潜意识深渊',
    en: 'Descent into Subconscious',
    ja: 'ディセント・イントゥ・サブコンシャス',
    ko: '무의식의 심연',
  },
  'Sanctum': {
    'zh-TW': '聖域 (Sanctum)',
    'zh-CN': '圣域 (Sanctum)',
    en: 'Sanctum',
    ja: 'サンクタム',
    ko: '성소 (Sanctum)',
  },
  'Into the Stratosphere': {
    'zh-TW': '平流層',
    'zh-CN': '平流层',
    en: 'Into the Stratosphere',
    ja: 'イントゥ・ザ・ストラトスフィア',
    ko: '성층권으로',
  },
  'Ortiz Farm': {
    'zh-TW': '奧爾蒂斯農場',
    'zh-CN': '奥尔蒂斯农场',
    en: 'Ortiz Farm',
    ja: 'オルティス農場',
    ko: '오르티즈 농장',
  },
  'Celebration on the Seine': {
    'zh-TW': '塞納河慶典',
    'zh-CN': '塞纳河庆典',
    en: 'Celebration on the Seine',
    ja: 'セーヌ川の祝祭',
    ko: '센강의 축제',
  },
  'Secluded Training Ground': {
    'zh-TW': '秘境修煉場',
    'zh-CN': '秘境修炼场',
    en: 'Secluded Training Ground',
    ja: '秘境の修練場',
    ko: '은둔 수련장',
  },
  'Elegant Palace': {
    'zh-TW': '雅緻宮殿',
    'zh-CN': '雅致宫殿',
    en: 'Elegant Palace',
    ja: 'エレガントパレス',
    ko: '우아한 궁전',
  },
  'Midnight Siege': {
    'zh-TW': '午夜圍城',
    'zh-CN': '午夜围城',
    en: 'Midnight Siege',
    ja: 'ミッドナイト・シージ',
    ko: '한밤의 공성전',
  },
  'Seaside Resort': {
    'zh-TW': '海濱渡假村',
    'zh-CN': '海滨度假村',
    en: 'Seaside Resort',
    ja: 'シーサイドリゾート',
    ko: '해변 리조트',
  },
  'Genmaji Temple': {
    'zh-TW': '玄魔寺',
    'zh-CN': '玄魔寺',
    en: 'Genmaji Temple',
    ja: '玄魔寺',
    ko: '현마사',
  },
  'Phoenix Gate': {
    'zh-TW': '鳳凰門',
    'zh-CN': '凤凰门',
    en: 'Phoenix Gate',
    ja: '鳳凰門',
    ko: '봉황문',
  },
};

export const TEKKEN8_FLOOR_LABELS: Record<string, L5> = {
  '1F': { 'zh-TW': '1 樓 (1F)', 'zh-CN': '1 楼 (1F)', en: '1F', ja: '1階 (1F)', ko: '1층 (1F)' },
  '2F': { 'zh-TW': '2 樓 (2F)', 'zh-CN': '2 楼 (2F)', en: '2F', ja: '2階 (2F)', ko: '2층 (2F)' },
  '3F': { 'zh-TW': '3 樓 (3F)', 'zh-CN': '3 楼 (3F)', en: '3F', ja: '3階 (3F)', ko: '3층 (3F)' },
  'Wall Break': {
    'zh-TW': '破牆 (Wall Break)',
    'zh-CN': '破墙 (Wall Break)',
    en: 'Wall Break',
    ja: 'ウォールブレイク',
    ko: '월 브레이크',
  },
  'Floor Break': {
    'zh-TW': '破地板 (Floor Break)',
    'zh-CN': '破地板 (Floor Break)',
    en: 'Floor Break',
    ja: 'フロアブレイク',
    ko: '플로어 브레이크',
  },
  'Balcony Break': {
    'zh-TW': '破陽台 (Balcony Break)',
    'zh-CN': '破阳台 (Balcony Break)',
    en: 'Balcony Break',
    ja: 'バルコニーブレイク',
    ko: '발코니 브레이크',
  },
  'Hard Floor Break': {
    'zh-TW': '硬地板破壞 (Hard Floor)',
    'zh-CN': '硬地板破坏 (Hard Floor)',
    en: 'Hard Floor Break',
    ja: 'ハードフロアブレイク',
    ko: '하드 플로어 브레이크',
  },
  'Wall Blast': {
    'zh-TW': '牆壁爆破 (Wall Blast)',
    'zh-CN': '墙壁爆破 (Wall Blast)',
    en: 'Wall Blast',
    ja: 'ウォールブラスト',
    ko: '월 블래스트',
  },
  'Floor Blast': {
    'zh-TW': '地板爆破 (Floor Blast)',
    'zh-CN': '地板爆破 (Floor Blast)',
    en: 'Floor Blast',
    ja: 'フロアブラスト',
    ko: '플로어 블래스트',
  },
};

export const TEKKEN8_STAGE_UI: Record<
  AppLang,
  {
    stageAll: string;
    stageLabel: string;
    stageAny: string;
    floorAll: string;
    floorLabel: string;
    floorAny: string;
    openPos: string;
    wallPos: string;
    notSpecified: string;
  }
> = {
  'zh-TW': {
    stageAll: '場地：全部',
    stageLabel: '場地（選填）',
    stageAny: '不限場地',
    floorAll: '層數：全部',
    floorLabel: '樓層 / 破牆（選填）',
    floorAny: '不限層數',
    openPos: '空曠',
    wallPos: '牆邊 / 角落',
    notSpecified: '未指定',
  },
  'zh-CN': {
    stageAll: '场地：全部',
    stageLabel: '场地（选填）',
    stageAny: '不限场地',
    floorAll: '层数：全部',
    floorLabel: '楼层 / 破墙（选填）',
    floorAny: '不限层数',
    openPos: '空旷',
    wallPos: '墙边 / 角落',
    notSpecified: '未指定',
  },
  en: {
    stageAll: 'Stage: All',
    stageLabel: 'Stage (optional)',
    stageAny: 'Any Stage',
    floorAll: 'Floor: All',
    floorLabel: 'Floor / Break (optional)',
    floorAny: 'Any Floor',
    openPos: 'Open',
    wallPos: 'Wall / Corner',
    notSpecified: 'Not specified',
  },
  ja: {
    stageAll: 'ステージ：すべて',
    stageLabel: 'ステージ（任意）',
    stageAny: 'ステージ指定なし',
    floorAll: '階層：すべて',
    floorLabel: '階層 / ギミック（任意）',
    floorAny: '階層指定なし',
    openPos: '中央',
    wallPos: '壁際 / 画面端',
    notSpecified: '指定なし',
  },
  ko: {
    stageAll: '스테이지: 전체',
    stageLabel: '스테이지 (선택)',
    stageAny: '스테이지 무관',
    floorAll: '층수: 전체',
    floorLabel: '층수 / 기믹 (선택)',
    floorAny: '층수 무관',
    openPos: '필드',
    wallPos: '벽 / 구석',
    notSpecified: '미지정',
  },
};

export function getTekkenStageLabel(stage: string, lang: AppLang): string {
  return TEKKEN8_STAGE_LABELS[stage]?.[lang] ?? stage;
}

export function getTekkenFloorLabel(floor: string, lang: AppLang): string {
  return TEKKEN8_FLOOR_LABELS[floor]?.[lang] ?? floor;
}
