<script lang="ts">
  import type { GameEntry } from "$lib/games/data";
  import IconArrow from "$lib/components/icons/IconArrow.svelte";

  interface Props {
    game: GameEntry;
  }

  let { game }: Props = $props();
</script>

<a
  href={game.href}
  class="game-cover-link group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344253]"
>
  <div class="game-cover-frame">
    <picture class="block h-full w-full">
      <source
        type="image/avif"
        srcset={game.cover.avifSrcset}
        sizes="(max-width: 1024px) 100vw, 45vw"
      />
      <source
        type="image/webp"
        srcset={game.cover.webpSrcset}
        sizes="(max-width: 1024px) 100vw, 45vw"
      />
      <img
        src={game.cover.src}
        width={game.cover.width}
        height={game.cover.height}
        alt={game.cover.alt}
        loading="lazy"
        decoding="async"
        class="block h-full w-full object-cover"
      />
    </picture>
  </div>

  <span class="mt-3 flex items-center justify-between gap-4">
    <span
      class="text-lg font-black tracking-[-0.025em] text-[#4f5f70] transition-colors duration-200 group-hover:text-[#344253] sm:text-[22px]"
    >
      {game.title}
    </span>
    <span
      class="inline-flex items-center gap-2 text-sm font-bold text-[#4f5f70] sm:text-base"
    >
      <span>{game.priceLabel}</span>
      <IconArrow direction="up-right" size={13} />
    </span>
  </span>
</a>

<style>
  .game-cover-frame {
    width: 100%;
    aspect-ratio: 1000 / 563;
    overflow: hidden;
    isolation: isolate;
    border-radius: 37px 48px 44px 42px / 43px 40px 35px 44px;
    transition: transform 300ms ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .game-cover-link:hover .game-cover-frame {
      transform: translateY(-4px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .game-cover-frame {
      transition: none;
    }

    .game-cover-link:hover .game-cover-frame {
      transform: none;
    }
  }
</style>
