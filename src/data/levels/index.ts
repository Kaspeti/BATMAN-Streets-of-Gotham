import { LevelData } from '../../systems/LevelLoader';

import level01 from './level-01.json';
import level02 from './level-02.json';
import level03 from './level-03.json';
import level04 from './level-04.json';
import level05 from './level-05.json';
import level06 from './level-06.json';
import level07 from './level-07.json';
import level08 from './level-08.json';

/**
 * Central registry of all level data, keyed by level ID.
 * This is the single source of truth for level configuration.
 */
export const LEVELS: Record<string, LevelData> = {
  'level-01': { ...level01, name: "Двор фабрики", title: "Операция начинается", narration: ["У фабрики замечена подозрительная партия шоколада.","Пора выяснить, кто подменил пастилу.","Мне непринципиально. Но багажник должен быть полон."] } as unknown as LevelData,
  'level-02': { ...level02, name: "Яблоневый сад", title: "Яблочная тревога", narration: ["В саду неспокойно.","Нужно защитить урожай от незваных гостей."] } as unknown as LevelData,
  'level-03': { ...level03, name: "Производство", title: "Пастильный переполох", narration: ["Кто-то вмешался в работу производства.","Пора навести порядок."] } as unknown as LevelData,
  'level-04': { ...level04, name: "Склад", title: "Карамельный кошмар", narration: ["На складе пропали коробки.","Найдём виновника."] } as unknown as LevelData,
  'level-05': { ...level05, name: "Дорога", title: "Шоколадный конвой", narration: ["Партия пастилы должна добраться до места.","Вперёд, без лишних разговоров."] } as unknown as LevelData,
  'level-06': { ...level06, name: "Лаборатория", title: "Секретный рецепт", narration: ["Здесь скрывается источник подмены.","Нужно остановить эксперимент."] } as unknown as LevelData,
  'level-07': { ...level07, name: "Резиденция", title: "Двойник", narration: ["Кто-то выдаёт себя за Белоконя.","Ты чё, пёс?"] } as unknown as LevelData,
  'level-08': { ...level08, name: "Финал", title: "Шоколадный барон", narration: ["Последняя встреча.","Пора вернуть пастиле её законное место."] } as unknown as LevelData,
};

/** Ordered list of level IDs for iteration (e.g., level select screen). */
export const LEVEL_ORDER = [
  'level-01',
  'level-02',
  'level-03',
  'level-04',
  'level-05',
  'level-06',
  'level-07',
  'level-08',
];
