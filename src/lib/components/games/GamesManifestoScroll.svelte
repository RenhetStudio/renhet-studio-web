<script lang="ts">
  import { onMount } from "svelte";

  const BEATS = [
    { label: "Show studio introduction", progress: 0.06 },
    { label: "Show: Small doesn't mean rushed.", progress: 0.5 },
    { label: "Show: Culture belongs to everyone.", progress: 0.9 },
  ] as const;

  let activeBeat = $state(0);
  let stageEl: HTMLElement | undefined = $state();
  let stickyEl: HTMLDivElement | undefined = $state();
  let emblemWrapEl: HTMLDivElement | undefined = $state();
  let emblemEl: HTMLElement | undefined = $state();

  const smoothstep = (edge0: number, edge1: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  const scrollToBeat = (targetProgress: number) => {
    if (!stageEl || !stickyEl) return;
    const stickyTop = parseFloat(getComputedStyle(stickyEl).top) || 100;
    const travel = Math.max(0, stageEl.offsetHeight - stickyEl.offsetHeight);
    const stageTopDoc = stageEl.getBoundingClientRect().top + window.scrollY;
    const targetY = Math.max(
      0,
      stageTopDoc - stickyTop + travel * targetProgress,
    );
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: targetY, behavior: reduce ? "auto" : "smooth" });
  };

  onMount(() => {
    const stage = stageEl;
    const sticky = stickyEl;
    if (!stage || !sticky) return;

    let rafId = 0;
    let ticking = false;

    const updateBeat = () => {
      ticking = false;
      const stageRect = stage.getBoundingClientRect();
      const stickyRect = sticky.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(sticky).top) || 100;
      const travel = Math.max(1, stage.offsetHeight - sticky.offsetHeight);
      const scrolled = stickyTop - stageRect.top;
      const rawProgress = scrolled / travel;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const next = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
      if (next !== activeBeat) {
        activeBeat = next;
      }

      if (emblemWrapEl && emblemEl) {
        const availableBottom = Math.min(window.innerHeight, stageRect.bottom);
        const freeSpace = Math.max(0, availableBottom - stickyRect.bottom);
        emblemWrapEl.style.height = `${Math.round(freeSpace)}px`;

        const fadeIn = smoothstep(-0.12, 0.04, rawProgress);
        const fadeOut = 1 - smoothstep(0.78, 0.94, progress);
        const spaceFade = smoothstep(110, 220, freeSpace);
        const vis = fadeIn * fadeOut * spaceFade;
        const opacity = 0.24 * vis;
        const rotation = progress * 90;
        const scale = 0.92 + 0.08 * vis;
        const liftY = (1 - vis) * 10;

        emblemEl.style.opacity = opacity.toFixed(4);
        emblemEl.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rotation.toFixed(2)}deg)`;
      }
    };

    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(updateBeat);
    };

    updateBeat();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  });
</script>

<section
  class="manifesto-stage"
  aria-label="Studio philosophy"
  bind:this={stageEl}
>
  <div class="manifesto-sticky" bind:this={stickyEl}>
    <div class="manifesto-content pt-6 sm:pt-10 lg:pt-12">
      <div class="manifesto-deck">
        <!-- Beat 0: Large opening studio introduction -->
        <div
          class="manifesto-beat"
          data-state={activeBeat === 0 ? "active" : "before"}
        >
          <div class="mx-auto max-w-[880px] text-left sm:text-center">
            <p
              class="text-[clamp(1.4rem,2.6vw,2.35rem)] font-bold leading-[1.36] tracking-[-0.025em] text-[#4f5f70] text-balance"
            >
              We're <strong class="font-black text-[#344253]"
                >Renhet Studio</strong
              >, a small team from different corners of the world. We used to
              spend a long time on a single game. Now we make smaller ones,
              finish them, and put them in your hands while we're still excited
              about them. Some months will get away from us, and that's okay.
            </p>
          </div>
        </div>

        <!-- Beat 1: Small doesn't mean rushed. -->
        <div
          class="manifesto-beat"
          data-state={activeBeat === 1
            ? "active"
            : 1 < activeBeat
              ? "before"
              : "after"}
        >
          <div class="mx-auto max-w-[780px] text-left sm:text-center">
            <h2
              id="small-title"
              class="text-[clamp(2.25rem,4.8vw,4.35rem)] font-black leading-[0.98] tracking-[-0.032em] text-[#344253] text-balance"
            >
              Small doesn't mean rushed.
            </h2>
            <p
              class="mx-auto mt-5 max-w-[58ch] text-[clamp(1.0625rem,1.5vw,1.35rem)] font-semibold leading-[1.64] text-[#627383] text-pretty sm:mt-6"
            >
              Each game starts with one idea we can't stop thinking about. It
              might be a quiet story, a strange mechanic or something very
              silly. If it needs a few more weeks, it gets them. And if one
              really stays with people, we'll let it grow into something bigger.
            </p>
          </div>
        </div>

        <!-- Beat 2: Culture belongs to everyone. -->
        <div
          class="manifesto-beat"
          data-state={activeBeat === 2 ? "active" : "after"}
        >
          <div class="mx-auto max-w-[780px] text-left sm:text-center">
            <h2
              id="culture-title"
              class="text-[clamp(2.25rem,4.8vw,4.35rem)] font-black leading-[0.98] tracking-[-0.032em] text-[#344253] text-balance"
            >
              Culture belongs to everyone.
            </h2>
            <p
              class="mx-auto mt-5 max-w-[60ch] text-[clamp(1.0625rem,1.5vw,1.35rem)] font-semibold leading-[1.62] text-[#4f5f70] text-pretty sm:mt-6"
            >
              A game can keep you company, change your mind, or say something
              you never found the words for. We firmly believe nobody should
              miss out on that because of money.
            </p>
            <p
              class="mx-auto mt-4 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.22rem)] font-semibold leading-[1.64] text-[#627383] text-pretty sm:mt-5"
            >
              That's why our games have been free until now, and why some still
              will be. The rest will have a small price: enough to help us carry
              on, and hopefully never enough to keep you out.
            </p>
          </div>
        </div>
      </div>

      <div
        class="manifesto-dots mt-10 flex items-center justify-center gap-2.5 sm:mt-12"
        role="group"
        aria-label="Philosophy steps"
      >
        {#each BEATS as beat, i (beat.label)}
          <button
            type="button"
            onclick={() => scrollToBeat(beat.progress)}
            aria-label={beat.label}
            aria-current={activeBeat === i ? "step" : undefined}
            class="h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344253] {activeBeat ===
            i
              ? 'w-8 bg-[#4f5f70]'
              : 'w-2.5 bg-[#4f5f70]/25 hover:bg-[#4f5f70]/45'}"
          ></button>
        {/each}
      </div>
    </div>

    <div
      class="manifesto-emblem-wrap"
      aria-hidden="true"
      bind:this={emblemWrapEl}
    >
      <picture
        class="manifesto-emblem block h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32"
        bind:this={emblemEl}
      >
        <source
          type="image/avif"
          srcset="/optimized/renhet-symbol-dark-160.avif 160w, /optimized/renhet-symbol-dark-320.avif 320w"
          sizes="128px"
        />
        <source
          type="image/webp"
          srcset="/optimized/renhet-symbol-dark-160.webp 160w, /optimized/renhet-symbol-dark-320.webp 320w"
          sizes="128px"
        />
        <img
          src="/renhet-symbol-dark.png"
          width="475"
          height="475"
          alt=""
          loading="lazy"
          decoding="async"
          class="block h-full w-full object-contain"
        />
      </picture>
    </div>
  </div>
</section>

<style>
  .manifesto-stage {
    position: relative;
    min-height: clamp(1200px, 200svh, 2000px);
    padding-top: clamp(24px, 3vw, 48px);
  }

  .manifesto-sticky {
    position: sticky;
    top: clamp(88px, 12vh, 136px);
    padding-bottom: clamp(32px, 4vh, 56px);
  }

  .manifesto-deck {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
  }

  .manifesto-beat {
    grid-column: 1;
    grid-row: 1;
    transition:
      opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
      transform 460ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .manifesto-beat[data-state="active"] {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    pointer-events: auto;
  }

  .manifesto-beat[data-state="before"] {
    opacity: 0;
    transform: translate3d(0, -18px, 0);
    pointer-events: none;
  }

  .manifesto-beat[data-state="after"] {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
    pointer-events: none;
  }

  /* Taken out of flow so the sticky stage adds zero empty vertical gap on exit. */
  .manifesto-emblem-wrap {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    user-select: none;
    overflow: hidden;
  }

  .manifesto-emblem {
    opacity: 0;
    transform: translate3d(0, 10px, 0) scale(0.92);
    will-change: transform, opacity;
    pointer-events: none;
    user-select: none;
  }

  @media (prefers-reduced-motion: reduce), (max-height: 620px) {
    .manifesto-stage {
      min-height: auto;
      padding-bottom: 2.5rem;
    }

    .manifesto-sticky {
      position: static;
      padding-bottom: 0;
    }

    .manifesto-deck {
      display: flex;
      flex-direction: column;
      gap: 3.5rem;
    }

    .manifesto-beat {
      opacity: 1 !important;
      transform: none !important;
      pointer-events: auto !important;
      transition: none !important;
    }

    .manifesto-dots,
    .manifesto-emblem-wrap {
      display: none;
    }
  }
</style>
