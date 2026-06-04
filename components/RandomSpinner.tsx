"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, RotateCcw, Check } from "lucide-react";
import type { Dish } from "@/types";

interface Props { onPick: () => Promise<Dish>; filters: { excludeSpicy: boolean; vegOnly: boolean; maxCookTime: number | null } }

export function RandomSpinner({ onPick, filters }: Props) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<Dish | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const spin = async () => {
    setIsSpinning(true); setResult(null);
    await new Promise((r) => setTimeout(r, 650));
    try { const dish = await onPick(); setResult(dish); setHistory((p) => [dish.name, ...p].slice(0, 5)); } finally { setIsSpinning(false); }
  };
  const labels = [filters.excludeSpicy && "不辣", filters.vegOnly && "素食", filters.maxCookTime && `${filters.maxCookTime} 分钟内`].filter(Boolean);
  return (
    <div className="flex flex-col items-center gap-6 pt-5">
      {labels.length > 0 && <div className="flex gap-1">{labels.map((x) => <span key={String(x)} className="tag bg-[var(--brand-50)] text-[var(--brand-600)]">{x}</span>)}</div>}
      {!result && (
        <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
          <p className="mb-7 max-w-[240px] text-sm leading-6 text-[var(--neutral-500)]">选择困难的时候，让今天的菜单自己出现。</p>
          <button onClick={spin} disabled={isSpinning} className="tap relative flex h-48 w-48 items-center justify-center rounded-full bg-[var(--neutral-900)] text-white shadow-[0_18px_50px_rgba(23,28,22,.25)]">
            <span className="absolute inset-3 rounded-full border border-dashed border-white/25" />
            <motion.div animate={isSpinning ? { rotate: 360 } : { rotate: 0 }} transition={{ repeat: isSpinning ? Infinity : 0, duration: .65, ease: "linear" }} className="flex flex-col items-center">
              <Shuffle size={34} className="mb-3 text-[var(--brand-200)]" />
              <strong className="text-xl">{isSpinning ? "正在选菜" : "帮我选一道"}</strong>
              <span className="mt-1 text-[10px] tracking-widest text-white/50">TAP TO PICK</span>
            </motion.div>
          </button>
        </div>
      )}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div key={result.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-xl">
            <div className="relative aspect-[4/3] bg-[var(--neutral-100)]">
              {result.imageUrl ? <Image src={result.imageUrl} alt={result.name} fill priority sizes="(max-width: 768px) 100vw, 440px" className="object-cover" /> : <div className="flex h-full items-center justify-center text-5xl">🍽️</div>}
              <span className="absolute left-3 top-3 rounded bg-black/65 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">今天就吃</span>
            </div>
            <div className="p-5 text-center">
              <h2 className="text-2xl font-black">{result.name}</h2>
              <p className="mt-1 text-xs text-[var(--neutral-400)]">{result.cookTime ? `${result.cookTime} 分钟 · ` : ""}{result.isSpicy ? "香辣口味" : "家常口味"}</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button onClick={spin} className="btn btn-outline"><RotateCcw size={16} /> 换一道</button>
                <button onClick={() => setResult(null)} className="btn btn-primary"><Check size={16} /> 就吃这个</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {history.length > 0 && !result && <p className="text-xs text-[var(--neutral-400)]">刚才选过：{history.join("、")}</p>}
    </div>
  );
}
