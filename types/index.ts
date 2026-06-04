export const CATEGORIES = {
  COLD_DISH: "凉菜",
  STIR_FRY: "炒菜",
  STEW: "炖菜",
  SOUP: "汤",
  STAPLE: "主食",
  SNACK: "小吃/点心",
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

export interface Dish {
  id: string;
  name: string;
  category: CategoryKey;
  imageUrl: string;
  description: string | null;
  difficulty: number;
  cookTime: number | null;
  isSpicy: boolean;
  isVeg: boolean;
  isFavorite: boolean;
  isActive: boolean;
  tags: string[];
  rating: number | null;
  createdAt: string;
  updatedAt: string;
  ingredients?: DishIngredient[];
}

export interface DishIngredient {
  name: string;
  amount: string;
  unit: string;
}

export interface EatingLog {
  id: string;
  date: string;
  mealType: string;
  notes: string | null;
  dishes: {
    dishId: string;
    dishName: string;
    rating: number | null;
  }[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  amount: string;
  unit: string;
  checked: boolean;
}

export interface DishNote {
  id: string;
  dishId: string | null;
  title: string;
  content: string;
  imageUrl: string | null;
  createdAt: string;
}
