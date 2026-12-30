<script lang="ts">
  import { onMount } from "svelte";
  import type { HeroReelFrame } from "$lib/games/data";

  interface Props {
    frames: readonly HeroReelFrame[];
  }

  let { frames }: Props = $props();

  const centerIndex = $derived(Math.floor(frames.length / 2));
  const maxOffset = $derived(Math.max(0, centerIndex - 1));

  let reelEl: HTMLDivElement | undefined = $state();
  let frameEls: (HTMLAnchorElement | null)[] = [];

  onMount(() => {
    const reel = reelEl;
    if (!reel) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reduceQuery.matches;

    let position = 0;
    let target = 0;
    let base = 0;
    let raf = 0;
    let previous = 0;
    let frameWidth = frameEls[0]?.offsetWidth || reel.clientWidth * 0.39;
    let viewportWidth = window.innerWidth;
    let isReelVisible = true;
    let suppressClick = false;
    let drag: {
      id: number;
      x: number;
      y: number;
      start: number;
      axis: "x" | "y" | null;
    } | null = null;

    const clamp = (value: number) =>
      Math.max(-maxOffset, Math.min(maxOffset, value));

    const draw = () => {
      const center = centerIndex;
      frameEls.forEach((card, i) => {
        if (!card) return;
        const d = i - center - position;
        const dist = Math.min(1, Math.abs(d));
        const sign = Math.sign(d);
        const angle = sign * dist * 5;
        const tx = d * frameWidth * 0.98;
        const ty = dist * frameWidth * 0.061;
        const scale = 1 - 0.115 * dist;

        card.style.transform = `translate3d(calc(-50% + ${tx}px), ${ty}px, 0) rotate(${angle}deg) scale(${scale})`;
        card.style.zIndex = String(Math.round(4 - dist * 3));
        card.tabIndex = i === Math.round(position) + center ? 0 : -1;
      });
    };

    const tick = (t: number) => {
      const dt = previous ? Math.min(50, t - previous) : 16.67;
      previous = t;
      position += (target - position) * (1 - Math.pow(0.82, dt / 16.67));

      if (Math.abs(target - position) < 0.0008) {
        position = target;
        raf = 0;
        previous = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }

      draw();
    };

    const go = (next: number) => {
      target = clamp(next);
      if (reduceMotion) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
          previous = 0;
        }
        position = target;
        draw();
      } else if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const updateSize = () => {
      viewportWidth = window.innerWidth;
      frameWidth = frameEls[0]?.offsetWidth || reel.clientWidth * 0.39;
      draw();
    };

    const onReduceChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      if (reduceMotion) {
        go(target);
      }
    };

    const onWindowPointerMove = (event: PointerEvent) => {
      if (
        !isReelVisible ||
        drag ||
        reduceMotion ||
        event.pointerType !== "mouse" ||
        viewportWidth <= 0
      ) {
        return;
      }
      const x = event.clientX / viewportWidth;
      go((x - 0.5) * 2.12);
    };

    const onViewportLeave = () => {
      if (!drag) {
        base = 0;
        go(0);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = drag.x - event.clientX;
      const dy = drag.y - event.clientY;

      if (!drag.axis) {
        if (Math.hypot(dx, dy) <= 8) return;
        drag.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        if (drag.axis === "y") {
          drag = null;
          return;
        }
        suppressClick = true;
        try {
          reel.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture may fail on synthetic events.
        }
      }

      if (drag.axis === "x") {
        go(drag.start + dx / frameWidth);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      suppressClick = false;
      if (event.pointerType !== "mouse") {
        drag = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          start: base,
          axis: null,
        };
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = drag.x - event.clientX;
      if (drag.axis === "x") {
        base = clamp(
          drag.start + (Math.abs(dx) > frameWidth * 0.14 ? Math.sign(dx) : 0),
        );
        go(base);
      }
      drag = null;
    };

    const onPointerCancel = () => {
      drag = null;
      go(base);
    };

    const onClick = (event: MouseEvent) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      base = clamp(Math.round(target) + (event.key === "ArrowRight" ? 1 : -1));
      go(base);
      frameEls[base + centerIndex]?.focus({ preventScroll: true });
    };

    updateSize();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateSize)
        : null;
    resizeObserver?.observe(reel);

    const visibilityObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = Boolean(entries[0]?.isIntersecting);
              isReelVisible = visible;
              if (!visible) {
                if (raf) {
                  cancelAnimationFrame(raf);
                  raf = 0;
                  previous = 0;
                }
                position = 0;
                target = 0;
                base = 0;
                draw();
              }
            },
            { threshold: 0, rootMargin: "100px 0px" },
          )
        : null;
    visibilityObserver?.observe(reel);

    reduceQuery.addEventListener("change", onReduceChange);
    window.addEventListener("resize", updateSize, { passive: true });
    window.addEventListener("pointermove", onWindowPointerMove, {
      passive: true,
    });
    window.addEventListener("blur", onViewportLeave);
    document.documentElement.addEventListener("pointerleave", onViewportLeave);
    reel.addEventListener("pointermove", onPointerMove);
    reel.addEventListener("pointerdown", onPointerDown);
    reel.addEventListener("pointerup", onPointerUp);
    reel.addEventListener("pointercancel", onPointerCancel);
    reel.addEventListener("click", onClick, true);
    reel.addEventListener("keydown", onKeyDown);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      reduceQuery.removeEventListener("change", onReduceChange);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("blur", onViewportLeave);
      document.documentElement.removeEventListener(
        "pointerleave",
        onViewportLeave,
      );
      reel.removeEventListener("pointermove", onPointerMove);
      reel.removeEventListener("pointerdown", onPointerDown);
      reel.removeEventListener("pointerup", onPointerUp);
      reel.removeEventListener("pointercancel", onPointerCancel);
      reel.removeEventListener("click", onClick, true);
      reel.removeEventListener("keydown", onKeyDown);
    };
  });
</script>

<div
  class="games-reel"
  role="region"
  aria-label="Featured games gallery"
  aria-roledescription="carousel"
  bind:this={reelEl}
>
  {#each frames as frame, i (i)}
    <a
      draggable="false"
      href={frame.href}
      aria-label={frame.ariaLabel}
      tabindex={i === centerIndex ? 0 : -1}
      class="reel-frame"
      bind:this={frameEls[i]}
    >
      <picture class="block h-full w-full">
        <source
          type="image/avif"
          srcset={frame.image.avifSrcset}
          sizes="(max-width: 760px) 75vw, (max-width: 1100px) 53vw, 39vw"
        />
        <source
          type="image/webp"
          srcset={frame.image.webpSrcset}
          sizes="(max-width: 760px) 75vw, (max-width: 1100px) 53vw, 39vw"
        />
        <img
          draggable="false"
          src={frame.image.src}
          width={frame.image.width}
          height={frame.image.height}
          alt={frame.image.alt}
          loading={Math.abs(i - centerIndex) <= 1 ? "eager" : "lazy"}
          decoding="async"
          class="reel-image"
        />
      </picture>
    </a>
  {/each}

  <svg
    class="reel-wash"
    viewBox="0 0 1600 40"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      fill="#f6f1e8"
      fill-opacity="0.36"
      d="M0 16 Q240 1 415 15T760 14T1200 12T1600 16V40H0Z"
    />
    <path
      fill="#f6f1e8"
      d="M0 21 C200 0 260 30 410 21S620 15 765 22S1040 7 1250 17S1480 9 1600 20V40H0Z"
    />
  </svg>
</div>

<style>
  .games-reel {
    --cw: 39vw;
    position: relative;
    overflow: hidden;
    width: 100%;
    height: calc(var(--cw) * 0.55 + 12px);
    touch-action: pan-y pinch-zoom;
    user-select: none;
    isolation: isolate;
  }

  .reel-frame {
    display: block;
    position: absolute;
    left: 50%;
    top: 6px;
    overflow: hidden;
    width: var(--cw);
    aspect-ratio: 16 / 9;
    border-radius: 37px 48px 44px 42px / 43px 40px 35px 44px;
    transform-origin: 50% 50%;
    will-change: transform;
  }

  /* Resting SSR positions so first paint matches hydrated layout without FOUC. */
  .reel-frame:nth-of-type(1) {
    transform: translate3d(calc(-50% - 1.96 * var(--cw)), calc(0.061 * var(--cw)), 0)
      rotate(-5deg) scale(0.885);
    z-index: 1;
  }

  .reel-frame:nth-of-type(2) {
    transform: translate3d(calc(-50% - 0.98 * var(--cw)), calc(0.061 * var(--cw)), 0)
      rotate(-5deg) scale(0.885);
    z-index: 1;
  }

  .reel-frame:nth-of-type(3) {
    transform: translate3d(-50%, 0, 0) rotate(0deg) scale(1);
    z-index: 4;
  }

  .reel-frame:nth-of-type(4) {
    transform: translate3d(calc(-50% + 0.98 * var(--cw)), calc(0.061 * var(--cw)), 0)
      rotate(5deg) scale(0.885);
    z-index: 1;
  }

  .reel-frame:nth-of-type(5) {
    transform: translate3d(calc(-50% + 1.96 * var(--cw)), calc(0.061 * var(--cw)), 0)
      rotate(5deg) scale(0.885);
    z-index: 1;
  }

  .reel-frame:focus-visible {
    outline: 4px solid #344253;
    outline-offset: -5px;
  }

  .reel-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }

  .reel-wash {
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: clamp(22px, 2.1vw, 48px);
    pointer-events: none;
    z-index: 6;
  }

  @media (max-width: 1100px) {
    .games-reel {
      --cw: 53vw;
    }
  }

  @media (max-width: 760px) {
    .games-reel {
      --cw: 75vw;
    }

    .reel-frame {
      border-radius: 26px 34px 31px 30px / 30px 28px 25px 31px;
    }
  }
</style>
