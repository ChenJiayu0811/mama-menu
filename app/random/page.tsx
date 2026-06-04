"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";
import { RandomSpinner } from "@/components/RandomSpinner";
import type { Dish } from "@/types";

export default function RandomPage() {
  const [excludeSpicy, setExcludeSpicy] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);
  const [maxCookTime, setMaxCookTime] = useState<number | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const hasFilters = excludeSpicy || vegOnly || !!maxCookTime;
  const handlePick = async (): Promise<Dish> => {
    const params = new URLSearchParams();
    if (excludeSpicy) params.set("excludeSpicy", "true");
    if (vegOnly) params.set("vegOnly", "true");
    if (maxCookTime) params.set("maxCookTime", String(maxCookTime));
    const res = await fetch(`/api/random?${params}`);
    if (!res.ok) throw new Error("没有找到菜品");
    return res.json();
  };
  return (
    <div className="page">
      <header className="mb-4 flex items-center gap-3">
        <Link href="/" className="icon-button tap" aria-label="返回首页"><ArrowLeft size={18} /></Link>
        <div className="flex-1"><p className="eyebrow">LUCKY PICK</p><h1 className="text-xl font-black">今天吃什么</h1></div>
        <button onClick={() => setShowFilter(!showFilter)} className={`icon-button tap ${hasFilters ? "border-[var(--brand-200)] bg-[var(--brand-50)] text-[var(--brand-600)]" : ""}`} aria-label="筛选">
          {showFilter ? <X size={18} /> : <SlidersHorizontal size={18} />}
        </button>
      </header>
      {showFilter && (
        <div className="card animate-rise mb-4 grid grid-cols-2 gap-3 p-4 text-sm">
          <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={excludeSpicy} onChange={(e) => setExcludeSpicy(e.target.checked)} className="accent-[var(--brand-500)]" /> 不要辣</label>
          <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="accent-[var(--brand-500)]" /> 只吃素</label>
          <select value={maxCookTime ?? ""} onChange={(e) => setMaxCookTime(e.target.value ? Number(e.target.value) : null)} className="col-span-2 rounded-md border border-[var(--neutral-200)] bg-white px-3 py-2">
            <option value="">不限烹饪时间</option><option value="15">15 分钟以内</option><option value="30">30 分钟以内</option><option value="45">45 分钟以内</option>
          </select>
        </div>
      )}
      <RandomSpinner onPick={handlePick} filters={{ excludeSpicy, vegOnly, maxCookTime }} />
    </div>
  );
}
