import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Job } from "@/sites/types";

/** Case-study card used on /work and the "More work" strip on detail pages. */
export default function WorkCard({ item, large = false }: { item: Job; large?: boolean }) {
  return (
    <Link href={`/work/${item.slug}`} className="group flex h-full flex-col overflow-hidden rounded-card bg-white">
      <div className={`relative overflow-hidden ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[420px] lg:flex-1" : "aspect-[4/3]"}`}>
        <Image
          src={item.image}
          alt={`${item.car} — ${item.title}`}
          fill
          sizes={large ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="mono-label absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur">{item.category}</span>
        <span className="absolute bottom-4 right-4 grid size-12 translate-y-3 place-items-center rounded-full bg-brand text-lg text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <div className="mono-label text-gray-3">
          {[item.car, item.year ?? item.when].filter(Boolean).join(" · ")}
        </div>
        <h3 className={large ? "text-[clamp(1.5rem,2.4vw,2.25rem)]" : "text-[22px]"}>{item.title}</h3>
        {large && <p className="max-w-xl">{item.summary}</p>}
        {(item.time || item.paid) && (
        <div className="mt-auto flex items-center gap-5 border-t border-line pt-4 text-sm">
          <span>
            <span className="text-gray-4">Time </span>
            <strong className="font-medium text-ink">{item.time}</strong>
          </span>
          <span>
            <span className="text-gray-4">Paid </span>
            <strong className="font-medium text-ink">{item.paid}</strong>
          </span>
          {item.quoted && item.quoted === item.paid && (
            <span className="ml-auto rounded-full bg-[#e8f7e5] px-2.5 py-1 text-xs font-medium text-[#24632a]">= quote</span>
          )}
        </div>
        )}
      </div>
    </Link>
  );
}
