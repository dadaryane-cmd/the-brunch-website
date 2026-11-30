"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ToneSection } from "@/components/motion/ToneSection";
import { Reveal } from "@/components/motion/Reveal";

type Item = { category: string; name: string; description: string; src: StaticImageData };
type Props = { title: string; cta: string; href: string; items: Item[] };

/**
 * Grid D, the menu card: three fixed columns (category · dish · photo) divided
 * by hairlines, like a printed menu. Hovering or focusing a dish dims the
 * other rows, draws the 7.5° underline under its name and brings its photo
 * forward. On phones the category sits above the dish and the photo shrinks
 * to a thumbnail on the right.
 */
export function MenuIndex({ title, cta, href, items }: Props) {
  return (
    <ToneSection id="menu" tone="noon" aria-labelledby="menu-title" className="px-gutter relative py-28 md:py-40">
      {/* Heading row: nothing in the category column, title in the dish column. */}
      <div className="grid-d">
        <div aria-hidden className="hidden md:block" />
        <Reveal className="col-span-2 md:col-span-1">
          <h2 id="menu-title" className="text-h1">
            {title}
          </h2>
        </Reveal>
      </div>

      <ul className="group/list mt-12 border-b border-line md:mt-16">
        {items.map((item, i) => (
          <li key={i} className="border-t border-line">
            <Link
              href={href}
              className="grid-d group/row items-center py-5 transition-opacity duration-500 md:py-7 [@media(hover:hover)]:group-hover/list:opacity-40 [@media(hover:hover)]:hover:!opacity-100 focus-visible:!opacity-100"
            >
              <span className="hidden text-sm text-muted md:block">{item.category}</span>
              <span className="min-w-0">
                <span className="mb-1 block text-sm text-muted md:hidden">{item.category}</span>
                <span className="text-h3 relative inline-block">
                  {item.name}
                  <span
                    aria-hidden
                    className="absolute -bottom-[0.36em] left-0 h-[1.5px] w-[1.8em] origin-left -rotate-[7.5deg] scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-brunch)] group-hover/row:scale-x-100 group-focus-visible/row:scale-x-100"
                  />
                </span>
                <span className="mt-5 block text-[0.9375rem] text-muted">{item.description}</span>
              </span>
              <span className="relative block aspect-[4/5] overflow-hidden md:aspect-[4/3]">
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(min-width: 48rem) 22vw, 88px"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-brunch)] group-hover/row:scale-[1.06] group-focus-visible/row:scale-[1.06]"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid-d mt-10">
        <div aria-hidden className="hidden md:block" />
        <Link href={href} className="inline-flex min-h-11 w-fit items-center underline decoration-1 underline-offset-[6px] hover:decoration-2">
          {cta}
        </Link>
      </div>
    </ToneSection>
  );
}
