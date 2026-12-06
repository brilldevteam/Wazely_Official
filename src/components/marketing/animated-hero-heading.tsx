import { Fragment, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

const growthColors = [
  { light: "#08aebc", dark: "#45e4ed" },
  { light: "#20a6ca", dark: "#58d3ef" },
  { light: "#399bd8", dark: "#70bef7" },
  { light: "#568de2", dark: "#8da7fb" },
  { light: "#747be7", dark: "#a790f8" },
  { light: "#9669e3", dark: "#c17aef" },
  { light: "#b25cdb", dark: "#ed8ee7" },
];

type AnimatedHeroHeadingProps = {
  /** The full sentence. It is split on spaces for the animation. */
  text: string;
  gradientWord?: string;
  breakBeforeWord?: string;
  /**
   * Animate letter by letter. Turn this off for Arabic: splitting connected
   * script into separate boxes breaks the joins between letters, so Arabic
   * animates word by word instead.
   */
  splitCharacters?: boolean;
  className?: string;
};

/**
 * Hero H1 with a staggered reveal.
 *
 * Handoff T2: every word ends with a real space character in the markup, so
 * `h1.textContent` and crawlers read the sentence as normal words. The space
 * sits at the end of the word's inline-block, where it collapses to zero
 * width, so the visible gap is still the word margin from globals.css and the
 * English layout is unchanged. aria-label gives screen readers the sentence
 * in one piece.
 */
export function AnimatedHeroHeading({
  text,
  gradientWord,
  breakBeforeWord,
  splitCharacters = true,
  className,
}: AnimatedHeroHeadingProps) {
  const words = text.split(" ").filter(Boolean);
  let characterIndex = 0;

  return (
    <h1
      aria-label={text}
      className={cn(
        "text-navy hero-heading mx-auto mt-6 max-w-[1280px] text-[clamp(2.4rem,5vw,4.5rem)] leading-[.98] font-semibold tracking-[-.05em] text-balance",
        className,
      )}
    >
      {words.map((word, wordIndex) => {
        const isGradient = word === gradientWord;
        const isLast = wordIndex === words.length - 1;

        return (
          <Fragment key={`${word}-${wordIndex}`}>
            {word === breakBeforeWord ? (
              <br aria-hidden="true" className="hidden sm:block" />
            ) : null}
            <span
              aria-hidden="true"
              className={cn(
                "hero-word",
                isGradient && "hero-word-gradient",
                !splitCharacters && "hero-word-whole",
              )}
            >
              {splitCharacters ? (
                [...word].map((character, wordCharacterIndex) => {
                  const index = characterIndex++;
                  const color = isGradient
                    ? growthColors[wordCharacterIndex % growthColors.length]
                    : undefined;

                  return (
                    <span
                      className="hero-char"
                      key={`${word}-${index}`}
                      style={
                        {
                          "--char-delay": `${100 + index * 27}ms`,
                          "--char-color": color?.light,
                          "--char-color-dark": color?.dark,
                        } as CSSProperties
                      }
                    >
                      {character}
                    </span>
                  );
                })
              ) : (
                <span
                  className="hero-char"
                  style={
                    {
                      "--char-delay": `${100 + wordIndex * 110}ms`,
                    } as CSSProperties
                  }
                >
                  {word}
                </span>
              )}
              {isLast ? null : " "}
            </span>
          </Fragment>
        );
      })}
    </h1>
  );
}
