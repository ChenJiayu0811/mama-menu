import Image from "next/image";
import Link from "next/link";
import { totalCount } from "@/lib/data";
import { Shuffle, LibraryBig, ShoppingBasket, ClipboardList, ArrowUpRight, Sparkles } from "lucide-react";
import rawDishes from "@/data/dishes.json";

const actions = [
  { href: "/dishes", label: "看看菜品", hint: "全部家常菜", icon: LibraryBig, color: "bg-[#edf8f1] text-[#2f8f5b]" },
  { href: "/shopping", label: "采购清单", hint: "今天买什么", icon: ShoppingBasket, color: "bg-[#fff5df] text-[#a66709]" },
  { href: "/log", label: "吃饭记录", hint: "记下这一餐", icon: ClipboardList, color: "bg-[#eef3ff] text-[#4668a9]" },
];

type Dish = (typeof rawDishes)[number];

export default function HomePage() {
  const featured = (rawDishes as Dish[]).slice(0, 6);
  const hero = featured[0];

  return (
    <div className="page space-y-6">
      <header className="flex items-end justify-between pt-2">
        <div>
          <p className="eyebrow">FAMILY MENU</p>
          <h1 className="mt-1 text-[28px] font-black leading-tight">妈妈的菜</h1>
          <p className="mt-1 text-sm text-[var(--neutral-500)]">认真吃饭，就是家的日常</p>
        </div>
        <div className="rounded-md border border-[var(--neutral-200)] bg-white px-3 py-2 text-right">
          <strong className="block text-lg leading-none text-[var(--brand-500)]">{totalCount}</strong>
          <span className="text-[10px] font-bold text-[var(--neutral-500)]">道家常菜</span>
        </div>
      </header>

      <Link href="/random" className="tap group relative block h-[290px] overflow-hidden rounded-lg bg-[var(--neutral-900)] shadow-xl">
        {hero?.imageUrl && <Image src={hero.imageUrl} alt="" fill priority sizes="(max-width: 768px) 100vw, 640px" className="object-cover opacity-75 transition-transform duration-500 group-hover:scale-105" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <span className="mb-2 inline-flex items-center gap-1 rounded bg-white/15 px-2 py-1 text-[11px] font-bold backdrop-blur-md"><Sparkles size={12} /> 今天吃什么</span>
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">交给运气选一道</h2>
              <p className="mt-1 text-sm text-white/75">不用纠结，点一下就开饭</p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-500)]"><Shuffle size={22} /></span>
          </div>
        </div>
      </Link>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="section-title">常用功能</h2>
          <span className="text-xs text-[var(--neutral-400)]">一家人的菜单助手</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {actions.map(({ href, label, hint, icon: Icon, color }) => (
            <Link key={href} href={href} className="tap card p-3">
              <span className={`mb-4 flex h-9 w-9 items-center justify-center rounded-md ${color}`}><Icon size={18} /></span>
              <strong className="block text-sm">{label}</strong>
              <span className="mt-0.5 block text-[10px] text-[var(--neutral-400)]">{hint}</span>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="section-title">最近上桌</h2>
            <Link href="/dishes" className="flex items-center gap-1 text-xs font-bold text-[var(--brand-600)]">全部菜品 <ArrowUpRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {featured.map((dish: Dish) => (
              <Link href={`/dishes/${dish.id}`} key={dish.id} className="tap group overflow-hidden rounded-lg bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--neutral-100)]">
                  {dish.imageUrl && <Image src={dish.imageUrl} alt={dish.name} fill sizes="(max-width: 768px) 50vw, 220px" className="object-cover transition-transform duration-300 group-hover:scale-105" />}
                </div>
                <div className="flex items-center justify-between p-2.5">
                  <strong className="truncate text-sm">{dish.name}</strong>
                  <ArrowUpRight size={14} className="shrink-0 text-[var(--neutral-300)]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
