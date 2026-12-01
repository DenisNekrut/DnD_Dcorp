export type WeaponRecord = {
  id: string;
  name: string;
  category: 'simple' | 'martial';
  kind: 'melee' | 'ranged';
  damage: string | null;
  damageType: 'bludgeoning' | 'piercing' | 'slashing' | null;
  cost: { amount: number; currency: 'cp' | 'sp' | 'gp' };
  weightKg: number;
  properties: string[];
  rangeM?: { normal: number; long: number };
  versatileDamage?: string;
};

export const WEAPONS: WeaponRecord[] = [
  { id: 'quarterstaff', name: 'Боевой посох', category: 'simple', kind: 'melee', damage: '1d6', damageType: 'bludgeoning', cost: { amount: 2, currency: 'sp' }, weightKg: 1.81, properties: ['versatile'], versatileDamage: '1d8' },
  { id: 'mace', name: 'Булава', category: 'simple', kind: 'melee', damage: '1d6', damageType: 'bludgeoning', cost: { amount: 5, currency: 'gp' }, weightKg: 1.81, properties: [] },
  { id: 'club', name: 'Дубинка', category: 'simple', kind: 'melee', damage: '1d4', damageType: 'bludgeoning', cost: { amount: 1, currency: 'sp' }, weightKg: 0.91, properties: ['light'] },
  { id: 'dagger', name: 'Кинжал', category: 'simple', kind: 'melee', damage: '1d4', damageType: 'piercing', cost: { amount: 2, currency: 'gp' }, weightKg: 0.45, properties: ['finesse', 'light', 'thrown'], rangeM: { normal: 6, long: 18 } },
  { id: 'spear', name: 'Копьё', category: 'simple', kind: 'melee', damage: '1d6', damageType: 'piercing', cost: { amount: 1, currency: 'gp' }, weightKg: 1.36, properties: ['thrown', 'versatile'], rangeM: { normal: 6, long: 18 }, versatileDamage: '1d8' },
  { id: 'light-hammer', name: 'Лёгкий молот', category: 'simple', kind: 'melee', damage: '1d4', damageType: 'bludgeoning', cost: { amount: 2, currency: 'gp' }, weightKg: 0.91, properties: ['light', 'thrown'], rangeM: { normal: 6, long: 18 } },
  { id: 'javelin', name: 'Метательное копьё', category: 'simple', kind: 'melee', damage: '1d6', damageType: 'piercing', cost: { amount: 5, currency: 'sp' }, weightKg: 0.91, properties: ['thrown'], rangeM: { normal: 9, long: 36 } },
  { id: 'greatclub', name: 'Палица', category: 'simple', kind: 'melee', damage: '1d8', damageType: 'bludgeoning', cost: { amount: 2, currency: 'sp' }, weightKg: 4.54, properties: ['two-handed'] },
  { id: 'handaxe', name: 'Ручной топор', category: 'simple', kind: 'melee', damage: '1d6', damageType: 'slashing', cost: { amount: 5, currency: 'gp' }, weightKg: 0.91, properties: ['light', 'thrown'], rangeM: { normal: 6, long: 18 } },
  { id: 'sickle', name: 'Серп', category: 'simple', kind: 'melee', damage: '1d4', damageType: 'slashing', cost: { amount: 1, currency: 'gp' }, weightKg: 0.91, properties: ['light'] },
  { id: 'light-crossbow', name: 'Арбалет, лёгкий', category: 'simple', kind: 'ranged', damage: '1d8', damageType: 'piercing', cost: { amount: 25, currency: 'gp' }, weightKg: 2.27, properties: ['ammunition', 'two-handed', 'loading'], rangeM: { normal: 24, long: 96 } },
  { id: 'dart', name: 'Дротик', category: 'simple', kind: 'ranged', damage: '1d4', damageType: 'piercing', cost: { amount: 5, currency: 'cp' }, weightKg: 0.11, properties: ['finesse', 'thrown'], rangeM: { normal: 6, long: 18 } },
  { id: 'shortbow', name: 'Короткий лук', category: 'simple', kind: 'ranged', damage: '1d6', damageType: 'piercing', cost: { amount: 25, currency: 'gp' }, weightKg: 0.91, properties: ['ammunition', 'two-handed'], rangeM: { normal: 24, long: 96 } },
  { id: 'sling', name: 'Праща', category: 'simple', kind: 'ranged', damage: '1d4', damageType: 'bludgeoning', cost: { amount: 1, currency: 'sp' }, weightKg: 0, properties: ['ammunition'], rangeM: { normal: 9, long: 36 } },
  { id: 'halberd', name: 'Алебарда', category: 'martial', kind: 'melee', damage: '1d10', damageType: 'slashing', cost: { amount: 20, currency: 'gp' }, weightKg: 2.72, properties: ['heavy', 'reach', 'two-handed'] },
  { id: 'war-pick', name: 'Боевая кирка', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'piercing', cost: { amount: 5, currency: 'gp' }, weightKg: 0.91, properties: [] },
  { id: 'warhammer', name: 'Боевой молот', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'bludgeoning', cost: { amount: 15, currency: 'gp' }, weightKg: 0.91, properties: ['versatile'], versatileDamage: '1d10' },
  { id: 'battleaxe', name: 'Боевой топор', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'slashing', cost: { amount: 10, currency: 'gp' }, weightKg: 1.81, properties: ['versatile'], versatileDamage: '1d10' },
  { id: 'glaive', name: 'Глефа', category: 'martial', kind: 'melee', damage: '1d10', damageType: 'slashing', cost: { amount: 20, currency: 'gp' }, weightKg: 2.72, properties: ['heavy', 'reach', 'two-handed'] },
  { id: 'greatsword', name: 'Двуручный меч', category: 'martial', kind: 'melee', damage: '2d6', damageType: 'slashing', cost: { amount: 50, currency: 'gp' }, weightKg: 2.72, properties: ['heavy', 'two-handed'] },
  { id: 'lance', name: 'Длинное копьё', category: 'martial', kind: 'melee', damage: '1d12', damageType: 'piercing', cost: { amount: 10, currency: 'gp' }, weightKg: 2.72, properties: ['reach', 'special'] },
  { id: 'longsword', name: 'Длинный меч', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'slashing', cost: { amount: 15, currency: 'gp' }, weightKg: 1.36, properties: ['versatile'], versatileDamage: '1d10' },
  { id: 'whip', name: 'Кнут', category: 'martial', kind: 'melee', damage: '1d4', damageType: 'slashing', cost: { amount: 2, currency: 'gp' }, weightKg: 1.36, properties: ['finesse', 'reach'] },
  { id: 'shortsword', name: 'Короткий меч', category: 'martial', kind: 'melee', damage: '1d6', damageType: 'piercing', cost: { amount: 10, currency: 'gp' }, weightKg: 0.91, properties: ['finesse', 'light'] },
  { id: 'maul', name: 'Молот', category: 'martial', kind: 'melee', damage: '2d6', damageType: 'bludgeoning', cost: { amount: 10, currency: 'gp' }, weightKg: 4.54, properties: ['heavy', 'two-handed'] },
  { id: 'morningstar', name: 'Моргенштерн', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'piercing', cost: { amount: 15, currency: 'gp' }, weightKg: 1.81, properties: [] },
  { id: 'pike', name: 'Пика', category: 'martial', kind: 'melee', damage: '1d10', damageType: 'piercing', cost: { amount: 5, currency: 'gp' }, weightKg: 8.16, properties: ['heavy', 'reach', 'two-handed'] },
  { id: 'rapier', name: 'Рапира', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'piercing', cost: { amount: 25, currency: 'gp' }, weightKg: 0.91, properties: ['finesse'] },
  { id: 'greataxe', name: 'Секира', category: 'martial', kind: 'melee', damage: '1d12', damageType: 'slashing', cost: { amount: 30, currency: 'gp' }, weightKg: 3.18, properties: ['heavy', 'two-handed'] },
  { id: 'scimitar', name: 'Скимитар', category: 'martial', kind: 'melee', damage: '1d6', damageType: 'slashing', cost: { amount: 25, currency: 'gp' }, weightKg: 1.36, properties: ['finesse', 'light'] },
  { id: 'trident', name: 'Трезубец', category: 'martial', kind: 'melee', damage: '1d6', damageType: 'piercing', cost: { amount: 5, currency: 'gp' }, weightKg: 1.81, properties: ['thrown', 'versatile'], rangeM: { normal: 6, long: 18 }, versatileDamage: '1d8' },
  { id: 'flail', name: 'Цеп', category: 'martial', kind: 'melee', damage: '1d8', damageType: 'bludgeoning', cost: { amount: 10, currency: 'gp' }, weightKg: 0.91, properties: [] },
  { id: 'hand-crossbow', name: 'Арбалет, ручной', category: 'martial', kind: 'ranged', damage: '1d6', damageType: 'piercing', cost: { amount: 75, currency: 'gp' }, weightKg: 1.36, properties: ['ammunition', 'light', 'loading'], rangeM: { normal: 9, long: 36 } },
  { id: 'heavy-crossbow', name: 'Арбалет, тяжёлый', category: 'martial', kind: 'ranged', damage: '1d10', damageType: 'piercing', cost: { amount: 50, currency: 'gp' }, weightKg: 8.16, properties: ['ammunition', 'heavy', 'two-handed', 'loading'], rangeM: { normal: 30, long: 120 } },
  { id: 'longbow', name: 'Длинный лук', category: 'martial', kind: 'ranged', damage: '1d8', damageType: 'piercing', cost: { amount: 50, currency: 'gp' }, weightKg: 0.91, properties: ['ammunition', 'heavy', 'two-handed'], rangeM: { normal: 45, long: 180 } },
  { id: 'blowgun', name: 'Духовая трубка', category: 'martial', kind: 'ranged', damage: '1', damageType: 'piercing', cost: { amount: 10, currency: 'gp' }, weightKg: 0.45, properties: ['ammunition', 'loading'], rangeM: { normal: 7.5, long: 30 } },
  { id: 'net', name: 'Сеть', category: 'martial', kind: 'ranged', damage: null, damageType: null, cost: { amount: 1, currency: 'gp' }, weightKg: 1.36, properties: ['special', 'thrown'], rangeM: { normal: 1.5, long: 4.5 } },
];

export const ARMOR = [
  { id: 'padded', name: 'Стёганный доспех', category: 'light', cost: { amount: 5, currency: 'gp' }, armorClass: { base: 11, dexterity: 'full' }, strengthRequirement: null, stealthDisadvantage: true, weightKg: 3.63, donMinutes: 1, doffMinutes: 1 },
  { id: 'leather', name: 'Кожаный доспех', category: 'light', cost: { amount: 10, currency: 'gp' }, armorClass: { base: 11, dexterity: 'full' }, strengthRequirement: null, stealthDisadvantage: false, weightKg: 4.54, donMinutes: 1, doffMinutes: 1 },
  { id: 'studded-leather', name: 'Проклёпанная кожа', category: 'light', cost: { amount: 45, currency: 'gp' }, armorClass: { base: 12, dexterity: 'full' }, strengthRequirement: null, stealthDisadvantage: false, weightKg: 5.9, donMinutes: 1, doffMinutes: 1 },
  { id: 'hide', name: 'Шкурный доспех', category: 'medium', cost: { amount: 10, currency: 'gp' }, armorClass: { base: 12, dexterity: 2 }, strengthRequirement: null, stealthDisadvantage: false, weightKg: 5.44, donMinutes: 5, doffMinutes: 1 },
  { id: 'chain-shirt', name: 'Кольчужная рубаха', category: 'medium', cost: { amount: 50, currency: 'gp' }, armorClass: { base: 13, dexterity: 2 }, strengthRequirement: null, stealthDisadvantage: false, weightKg: 9.07, donMinutes: 5, doffMinutes: 1 },
  { id: 'scale-mail', name: 'Чешуйчатый доспех', category: 'medium', cost: { amount: 50, currency: 'gp' }, armorClass: { base: 14, dexterity: 2 }, strengthRequirement: null, stealthDisadvantage: true, weightKg: 20.41, donMinutes: 5, doffMinutes: 1 },
  { id: 'breastplate', name: 'Кираса', category: 'medium', cost: { amount: 400, currency: 'gp' }, armorClass: { base: 14, dexterity: 2 }, strengthRequirement: null, stealthDisadvantage: false, weightKg: 9.07, donMinutes: 5, doffMinutes: 1 },
  { id: 'half-plate', name: 'Полулаты', category: 'medium', cost: { amount: 750, currency: 'gp' }, armorClass: { base: 15, dexterity: 2 }, strengthRequirement: null, stealthDisadvantage: true, weightKg: 18.14, donMinutes: 5, doffMinutes: 1 },
  { id: 'ring-mail', name: 'Колечный доспех', category: 'heavy', cost: { amount: 30, currency: 'gp' }, armorClass: { base: 14, dexterity: 0 }, strengthRequirement: null, stealthDisadvantage: true, weightKg: 18.14, donMinutes: 10, doffMinutes: 5 },
  { id: 'chain-mail', name: 'Кольчуга', category: 'heavy', cost: { amount: 75, currency: 'gp' }, armorClass: { base: 16, dexterity: 0 }, strengthRequirement: 13, stealthDisadvantage: true, weightKg: 24.95, donMinutes: 10, doffMinutes: 5 },
  { id: 'splint', name: 'Наборный доспех', category: 'heavy', cost: { amount: 200, currency: 'gp' }, armorClass: { base: 17, dexterity: 0 }, strengthRequirement: 15, stealthDisadvantage: true, weightKg: 27.22, donMinutes: 10, doffMinutes: 5 },
  { id: 'plate', name: 'Латы', category: 'heavy', cost: { amount: 1500, currency: 'gp' }, armorClass: { base: 18, dexterity: 0 }, strengthRequirement: 15, stealthDisadvantage: true, weightKg: 29.48, donMinutes: 10, doffMinutes: 5 },
  { id: 'shield', name: 'Щит', category: 'shield', cost: { amount: 10, currency: 'gp' }, armorClass: { bonus: 2 }, strengthRequirement: null, stealthDisadvantage: false, weightKg: 2.72, donMinutes: 0, doffMinutes: 0 },
] as const;

export const ADVENTURING_GEAR = [
  { id: 'backpack', name: 'Рюкзак', cost: { amount: 2, currency: 'gp' }, weightKg: 2.27, category: 'container' },
  { id: 'bedroll', name: 'Спальный мешок', cost: { amount: 1, currency: 'gp' }, weightKg: 3.18, category: 'camping' },
  { id: 'rope-hempen-50', name: 'Пеньковая верёвка (15 м)', cost: { amount: 1, currency: 'gp' }, weightKg: 4.54, category: 'utility' },
  { id: 'rope-silk-50', name: 'Шёлковая верёвка (15 м)', cost: { amount: 10, currency: 'gp' }, weightKg: 2.27, category: 'utility' },
  { id: 'torch', name: 'Факел', cost: { amount: 1, currency: 'cp' }, weightKg: 0.45, category: 'light' },
  { id: 'waterskin', name: 'Бурдюк', cost: { amount: 2, currency: 'sp' }, weightKg: 2.27, category: 'container' },
  { id: 'rations-day', name: 'Рацион (1 день)', cost: { amount: 5, currency: 'sp' }, weightKg: 0.91, category: 'food' },
  { id: 'tinderbox', name: 'Трутница', cost: { amount: 5, currency: 'sp' }, weightKg: 0.45, category: 'utility' },
  { id: 'lantern-hooded', name: 'Закрытый фонарь', cost: { amount: 5, currency: 'gp' }, weightKg: 0.91, category: 'light' },
  { id: 'oil-flask', name: 'Фляга масла', cost: { amount: 1, currency: 'sp' }, weightKg: 0.45, category: 'utility' },
  { id: 'crowbar', name: 'Ломик', cost: { amount: 2, currency: 'gp' }, weightKg: 2.27, category: 'tool' },
  { id: 'hammer', name: 'Молоток', cost: { amount: 1, currency: 'gp' }, weightKg: 1.36, category: 'tool' },
  { id: 'piton', name: 'Шлямбур', cost: { amount: 5, currency: 'cp' }, weightKg: 0.11, category: 'utility' },
  { id: 'healers-kit', name: 'Набор целителя', cost: { amount: 5, currency: 'gp' }, weightKg: 1.36, category: 'medical' },
  { id: 'manacles', name: 'Кандалы', cost: { amount: 2, currency: 'gp' }, weightKg: 2.72, category: 'restraint' },
  { id: 'mirror-steel', name: 'Стальное зеркало', cost: { amount: 5, currency: 'gp' }, weightKg: 0.23, category: 'utility' },
  { id: 'spellbook', name: 'Книга заклинаний', cost: { amount: 50, currency: 'gp' }, weightKg: 1.36, category: 'arcane' },
] as const;

export const TOOLS = [
  { id: 'thieves-tools', name: 'Воровские инструменты', cost: { amount: 25, currency: 'gp' }, weightKg: 0.45, category: 'specialist' },
  { id: 'navigators-tools', name: 'Инструменты навигатора', cost: { amount: 25, currency: 'gp' }, weightKg: 0.91, category: 'specialist' },
  { id: 'poisoners-kit', name: 'Инструменты отравителя', cost: { amount: 50, currency: 'gp' }, weightKg: 0.91, category: 'specialist' },
  { id: 'alchemists-supplies', name: 'Инструменты алхимика', cost: { amount: 50, currency: 'gp' }, weightKg: 3.63, category: 'artisan' },
  { id: 'brewers-supplies', name: 'Инструменты пивовара', cost: { amount: 20, currency: 'gp' }, weightKg: 4.08, category: 'artisan' },
  { id: 'calligraphers-supplies', name: 'Инструменты каллиграфа', cost: { amount: 10, currency: 'gp' }, weightKg: 2.27, category: 'artisan' },
  { id: 'carpenters-tools', name: 'Инструменты плотника', cost: { amount: 8, currency: 'gp' }, weightKg: 2.72, category: 'artisan' },
  { id: 'cobblers-tools', name: 'Инструменты сапожника', cost: { amount: 5, currency: 'gp' }, weightKg: 2.27, category: 'artisan' },
  { id: 'cooks-utensils', name: 'Инструменты повара', cost: { amount: 1, currency: 'gp' }, weightKg: 3.63, category: 'artisan' },
  { id: 'leatherworkers-tools', name: 'Инструменты кожевника', cost: { amount: 5, currency: 'gp' }, weightKg: 2.27, category: 'artisan' },
  { id: 'masons-tools', name: 'Инструменты каменщика', cost: { amount: 10, currency: 'gp' }, weightKg: 3.63, category: 'artisan' },
  { id: 'smiths-tools', name: 'Инструменты кузнеца', cost: { amount: 20, currency: 'gp' }, weightKg: 3.63, category: 'artisan' },
  { id: 'woodcarvers-tools', name: 'Инструменты резчика по дереву', cost: { amount: 1, currency: 'gp' }, weightKg: 2.27, category: 'artisan' },
] as const;
