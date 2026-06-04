import Link from "next/link";
import { DishCard } from "@/components/DishCard";
import { getFilteredDishes } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

const tabs = [
  { key: "", label: "全部" }, { key: "STIR_FRY", label: "炒菜" }, { key: "STEW", label: "炖煮" },
  { key: "COLD_DISH", label: "凉菜" }, { key: "SOUP", label: "汤羹" }, { key: "STAPLE", label: "主食" },
];

export default async function DishesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const params = await searchParams;
  const category = params.category || "";
  const search = params.search || "";
  const filtered = getFilteredDishes({ category, search });

  return (
    <div className="page">
      <header className="mb-5 flex items-center gap-3">
        <Link href="/" className="icon-button tap" aria-label="返回首页"><ArrowLeft size={18} /></Link>
        <div className="flex-1">
          <p className="eyebrow">DISH LIBRARY</p>
          <h1 className="text-xl font-black">菜品库 <span className="ml-1 text-sm font-bold text-[var(--neutral-400)]">{filtered.length} 道</span></h1>
        </div>
      </header>
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {tabs.map(({ key, label }) => (
          <Link key={key} href={key ? `/dishes?category=${key}` : "/dishes"} className={`shrink-0 rounded-md px-4 py-2 text-xs font-bold ${category === key ? "bg-[var(--neutral-900)] text-white" : "border border-[var(--neutral-200)] bg-white text-[var(--neutral-600)]"}`}>{label}</Link>
        ))}
      </div>
      {filtered.length ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {filtered.map((dish) => <DishCard key={dish.id} dish={dish} />)}
        </div>
      ) : (
        <div className="py-24 text-center text-sm text-[var(--neutral-500)]">暂时没有符合条件的菜品</div>
      )}
    </div>
  );
}
