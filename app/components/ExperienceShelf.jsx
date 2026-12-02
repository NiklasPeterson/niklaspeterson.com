"use client";

import { useId, useState } from "react";
import { BLUSH_PRODUCTS, EXPERIENCE } from "../lib/experience";
import BlushExperience from "./BlushExperience";
import ExperienceLogo from "./ExperienceLogo";

const CHAPTERS = EXPERIENCE;
const ROTATIONS = [-10, 8, -8, 7, -9];
const STORIES = CHAPTERS.flatMap((entry) =>
  entry.id === "blush"
    ? BLUSH_PRODUCTS.map((product) => ({
        id: product.id,
        company: entry.company,
        role: entry.role,
        productName: product.id === "blush" ? null : product.name,
        summary: product.summary,
      }))
    : [entry],
);

export default function ExperienceShelf() {
  const [selected, setSelected] = useState("lottiefiles");
  const [keyboardSelection, setKeyboardSelection] = useState(false);
  const panelId = useId();
  const instructionsId = useId();
  const isProduct = BLUSH_PRODUCTS.some((product) => product.id === selected);
  const activeCompany = isProduct ? "blush" : selected;
  const activeProduct = isProduct ? selected : "blush";

  const selectItem = (id, keyboard = false) => {
    setSelected(id);
    setKeyboardSelection(keyboard);
  };

  const selectHoveredItem = (id, event) => {
    if (
      (event.pointerType === "mouse" || event.pointerType === "pen") &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      selectItem(id);
    }
  };

  return (
    <div
      className="experience-content mt-4 md:mt-6"
      data-input={keyboardSelection ? "keyboard" : "pointer"}
    >
      <p id={instructionsId} className="sr-only">
        Choose a company badge to explore a chapter. Blush’s smaller product
        badges are tucked above its logo. Hover, focus, or tap a badge to select
        it. The last selected item stays visible when you move away.
      </p>
      <div className="relative">
        <ol
          aria-label="Career chapters"
          aria-describedby={instructionsId}
          className="mx-auto flex flex-wrap items-stretch justify-center gap-y-4 pt-12 lg:flex-nowrap lg:px-6 lg:pt-20"
        >
          {CHAPTERS.map((entry, index) => {
            const active = activeCompany === entry.id;
            const label = entry.id === "blush" ? "Blush" : entry.company;

            return (
              <li
                key={entry.id}
                className={`experience-chapter relative flex w-1/3 shrink-0 flex-col items-center lg:w-44 ${active ? "z-10" : ""}`}
              >
                <button
                  id={`${panelId}-${entry.id}`}
                  type="button"
                  aria-label={`Explore ${entry.company}`}
                  aria-pressed={active}
                  aria-controls={panelId}
                  data-active={active}
                  className="experience-chapter-button flex w-full cursor-pointer flex-col items-center rounded-2xl px-2 pt-2 text-center outline-offset-2 focus-visible:outline-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
                  onFocus={(event) =>
                    selectItem(
                      entry.id,
                      event.currentTarget.matches(":focus-visible"),
                    )
                  }
                  onPointerEnter={(event) => {
                    selectHoveredItem(entry.id, event);
                  }}
                  onClick={(event) => {
                    selectItem(entry.id, event.detail === 0);
                  }}
                >
                  <span
                    style={{
                      transform: `translateY(${active ? -3 : 0}px) rotate(${active ? 0 : ROTATIONS[index]}deg) scale(${active ? 1.06 : 1})`,
                    }}
                    className={`experience-company-logo block ${entry.id === "blush" ? "relative z-10" : ""}`}
                  >
                    <span className="experience-badge block">
                      <ExperienceLogo {...entry} size="large" />
                    </span>
                  </span>
                </button>
                <label
                  htmlFor={`${panelId}-${entry.id}`}
                  className="mt-3 flex min-h-12 cursor-pointer flex-col text-center md:mt-5"
                >
                  <span
                    className={`text-base leading-snug font-medium ${active ? "text-primary" : "text-muted"}`}
                  >
                    {label}
                  </span>
                  {entry.dates ? (
                    <span className="mt-0.5 text-sm leading-normal text-muted">
                      {entry.dates}
                    </span>
                  ) : null}
                </label>
                {entry.id === "blush" ? (
                  <BlushExperience
                    active={activeCompany === "blush" ? activeProduct : null}
                    panelId={panelId}
                    onHover={selectHoveredItem}
                    onSelect={selectItem}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
      {/* Overlaid panels reserve the longest story's height without moving the footer. */}
      <div
        id={panelId}
        aria-label="Selected career chapter"
        className="mx-auto mt-6 grid w-full md:mt-8 md:max-w-160 md:text-center"
      >
        {STORIES.map((story) => (
          <article
            key={story.id}
            aria-label={story.company}
            aria-hidden={selected !== story.id}
            inert={selected !== story.id}
            data-active={selected === story.id}
            className="experience-summary col-start-1 row-start-1 min-w-0"
          >
            <h3 className="text-xl font-semibold wrap-anywhere text-primary">
              {story.company === "Blush Design Inc." ? "Blush" : story.company}
              <span className="font-normal text-muted">{" · "}</span>
              {story.role}
              {story.productName ? (
                <>
                  <span className="font-normal text-muted">{" · "}</span>
                  {story.productName}
                </>
              ) : null}
            </h3>
            <p className="mt-1 text-base leading-relaxed md:text-lg md:text-balance">
              {story.summary}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
