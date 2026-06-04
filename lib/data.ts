/**
 * 静态数据层 —— 从 data/dishes.json 读取菜品数据。
 * 替代 Prisma/SQLite，用于 Vercel 无服务器部署。
 */

import rawDishes from "@/data/dishes.json";

export interface DishRecord {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  description: string | null;
  difficulty: number;
  cookTime: number | null;
  isSpicy: boolean;
  isVeg: boolean;
  isFavorite: boolean;
  tags: string[];
  rating: number | null;
  createdAt: string;
  updatedAt: string;
  ingredients: { name: string; amount: string; unit: string }[];
}

const dishes = rawDishes as DishRecord[];

export function getAllDishes(): DishRecord[] {
  return dishes;
}

export function getDishById(id: string): DishRecord | undefined {
  return dishes.find((d) => d.id === id);
}

export function getFilteredDishes(opts: {
  category?: string;
  tag?: string;
  search?: string;
}): DishRecord[] {
  let result = dishes;
  if (opts.category) result = result.filter((d) => d.category === opts.category);
  if (opts.tag) result = result.filter((d) => d.tags.includes(opts.tag!));
  if (opts.search) result = result.filter((d) => d.name.includes(opts.search!));
  return result;
}

export function getRandomDish(filters?: {
  excludeSpicy?: boolean;
  vegOnly?: boolean;
  maxCookTime?: number | null;
}): DishRecord | undefined {
  let pool = dishes;
  if (filters?.excludeSpicy) pool = pool.filter((d) => !d.isSpicy);
  if (filters?.vegOnly) pool = pool.filter((d) => d.isVeg);
  if (filters?.maxCookTime) pool = pool.filter((d) => d.cookTime != null && d.cookTime <= filters.maxCookTime!);
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getCategoryCounts(): { category: string; count: number }[] {
  const map = new Map<string, number>();
  for (const d of dishes) {
    map.set(d.category, (map.get(d.category) || 0) + 1);
  }
  return Array.from(map.entries()).map(([category, count]) => ({ category, count }));
}

export const totalCount = dishes.length;
export const vegCount = dishes.filter((d) => d.isVeg).length;
export const spicyCount = dishes.filter((d) => d.isSpicy).length;
