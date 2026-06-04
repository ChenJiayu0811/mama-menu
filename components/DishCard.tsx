"use client";

import Image from "next/image";
import Link from "next/link";
import { Flame, Leaf, Clock, Star } from "lucide-react";

interface DishCardData {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  isFavorite: boolean;
  isSpicy: boolean;
  isVeg: boolean;
  cookTime: number | null;
  rating: number | null;
  difficulty: number;
}

const labels: Record<string, string> = {
  COLD_DISH: "凉菜", STIR_FRY: "炒菜", STEW: "炖菜", SOUP: "汤羹", STAPLE: "主食", SNACK: "小吃",
};

export function DishCard({ dish }: { dish: DishCardData }) {
  return (
    <Link href={`/dishes/${dish.id}`} className="tap group overflow-hidden rounded-lg bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--neutral-100)]">
        {dish.imageUrl ? (
          <Image src={dish.imageUrl} alt={dish.name} fill sizes="(max-width: 768px) 50vw, 280px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
        ) : <div className="flex h-full items-center justify-center text-3xl">🍽️</div>}
        {dish.isFavorite && <span className="absolute right-2 top-2 rounded bg-white/90 px-1.5 py-1 text-xs shadow">❤️</span>}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-black">{dish.name}</h3>
          {dish.rating ? <span className="flex items-center gap-0.5 text-[10px] font-bold text-[#a66709]"><Star size={10} fill="currentColor" />{dish.rating.toFixed(1)}</span> : null}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          <span className="tag bg-[var(--neutral-100)] text-[var(--neutral-600)]">{labels[dish.category] || "家常菜"}</span>
          {dish.isSpicy && <span className="tag bg-[var(--brand-50)] text-[var(--brand-600)]"><Flame size={10} /> 辣</span>}
          {dish.isVeg && <span className="tag bg-green-50 text-green-600"><Leaf size={10} /> 素</span>}
          {dish.cookTime && <span className="tag bg-[var(--neutral-100)] text-[var(--neutral-500)]"><Clock size={10} /> {dish.cookTime} 分钟</span>}
        </div>
      </div>
    </Link>
  );
}
