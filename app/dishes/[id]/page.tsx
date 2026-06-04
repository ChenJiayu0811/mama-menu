import { notFound } from "next/navigation";
import { getDishById } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, Leaf, Star } from "lucide-react";

const catStyles: Record<string, { label: string; className: string }> = {
  COLD_DISH: { label: "凉菜", className: "bg-blue-50 text-blue-600" },
  STIR_FRY: { label: "炒菜", className: "bg-orange-50 text-orange-600" },
  STEW: { label: "炖菜", className: "bg-red-50 text-red-600" },
  SOUP: { label: "汤羹", className: "bg-green-50 text-green-600" },
  STAPLE: { label: "主食", className: "bg-amber-50 text-amber-600" },
  SNACK: { label: "小吃", className: "bg-purple-50 text-purple-600" },
};

export default async function DishDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dish = getDishById(id);
  if (!dish) notFound();

  const cat = catStyles[dish.category] || { label: dish.category, className: "bg-gray-100 text-gray-600" };
  const hasInfo = dish.cookTime || dish.isSpicy || dish.isVeg || dish.rating;

  return (
    <div className="page">
      <Link href="/dishes" className="icon-button tap mb-3 inline-flex" aria-label="返回菜品库"><ArrowLeft size={18} /></Link>

      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[var(--neutral-100)]">
        {dish.imageUrl ? (
          <Image src={dish.imageUrl} alt={dish.name} fill priority sizes="(max-width: 768px) 100vw, 640px" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">🍽️</div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black">{dish.name}</h1>
          <p className="mt-0.5 text-sm text-[var(--neutral-500)]">{cat.label}</p>
        </div>
        {dish.isFavorite && <span className="shrink-0 text-xl">❤️</span>}
      </div>

      {hasInfo && (
        <div className="mt-4 flex flex-wrap gap-2">
          {dish.cookTime && <span className="tag bg-[var(--neutral-100)] text-[var(--neutral-600)]"><Clock size={12} /> {dish.cookTime} 分钟</span>}
          {dish.isSpicy && <span className="tag bg-red-50 text-red-500"><Flame size={12} /> 辣</span>}
          {dish.isVeg && <span className="tag bg-green-50 text-green-600"><Leaf size={12} /> 素</span>}
          {dish.rating && <span className="tag bg-yellow-50 text-yellow-600"><Star size={12} fill="currentColor" /> {dish.rating.toFixed(1)}</span>}
        </div>
      )}

      {dish.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {dish.tags.map((t: string) => (
            <span key={t} className="rounded bg-[var(--brand-50)] px-2 py-0.5 text-[11px] font-bold text-[var(--brand-600)]">#{t}</span>
          ))}
        </div>
      )}

      {dish.description && (
        <p className="mt-4 rounded-md bg-[var(--neutral-50)] p-4 text-sm leading-relaxed text-[var(--neutral-600)]">
          {dish.description}
        </p>
      )}

      {dish.ingredients.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-sm font-black">📋 食材清单</h2>
          <div className="divide-y divide-[var(--neutral-100)] overflow-hidden rounded-md bg-white">
            {dish.ingredients.map((i: { name: string; amount: string }) => (
              <div key={i.name} className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-medium text-[var(--neutral-700)]">{i.name}</span>
                <span className="text-sm text-[var(--neutral-400)]">{i.amount}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
