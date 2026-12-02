"use client";

import { BLUSH_PRODUCTS } from "../lib/experience";
import ExperienceLogo from "./ExperienceLogo";

export default function BlushExperience({
  active,
  panelId,
  onHover,
  onSelect,
}) {
  return (
    <div
      role="group"
      aria-label="Blush products"
      className="experience-blush-products absolute -top-7 left-1/2 isolate z-0 h-16 w-34 -translate-x-1/2"
    >
      {BLUSH_PRODUCTS.slice(1).map((product, index) => {
        const isActive = active === product.id;
        const x = 16 + index * 28;
        const rotation = (isActive ? [-6, 2, 7] : [-12, 4, 14])[index];

        return (
          <button
            key={product.id}
            type="button"
            title={product.name}
            aria-label={`Show ${product.name} experience`}
            aria-pressed={active === product.id}
            aria-controls={panelId}
            data-active={active === product.id}
            style={{
              // Keep the overlap order stable while the active badge moves.
              zIndex: index + 1,
              left: x,
            }}
            className="experience-product group absolute top-0 size-12 overflow-visible rounded-xl focus-visible:outline-none"
            onPointerEnter={(event) => {
              onHover(product.id, event);
            }}
            onFocus={(event) =>
              onSelect(
                product.id,
                event.currentTarget.matches(":focus-visible"),
              )
            }
            onClick={(event) => onSelect(product.id, event.detail === 0)}
          >
            {/* Keep the hit area still; only the artwork lifts out of the stack. */}
            <span
              className="experience-product-artwork block rounded-xl shadow-sm shadow-zinc-950/10 outline-offset-4 group-focus-visible:outline-2 group-focus-visible:outline-zinc-950 dark:shadow-black/20 dark:group-focus-visible:outline-zinc-50"
              style={{
                transform: `translateY(${isActive ? -12 : active ? -3 : 0}px) rotate(${rotation}deg) scale(${isActive ? 0.86 : 0.8})`,
              }}
            >
              <span className="experience-badge block">
                <ExperienceLogo {...product} />
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
