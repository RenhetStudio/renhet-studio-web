<script lang="ts">
  import SocialMeta from "$lib/components/SocialMeta.svelte";
  import SiteHeader from "$lib/components/SiteHeader.svelte";
  import SiteFooter from "$lib/components/SiteFooter.svelte";
  import OrganicDivider from "$lib/components/OrganicDivider.svelte";
  import GamesHeroReel from "$lib/components/games/GamesHeroReel.svelte";
  import GamesManifestoScroll from "$lib/components/games/GamesManifestoScroll.svelte";
  import GameShowcaseItem from "$lib/components/games/GameShowcaseItem.svelte";
  import IconArrow from "$lib/components/icons/IconArrow.svelte";
  import { GAMES, HERO_REEL_FRAMES } from "$lib/games/data";
</script>

<svelte:head>
  <title>Our Games | Renhet Studio</title>
</svelte:head>

<SocialMeta
  title="Our Games | Renhet Studio"
  description="Made with care. Roughly one small game a month, if life behaves. Explore Beelze Pub and upcoming indie games from Renhet Studio."
  path="/games"
/>

<main class="games-page min-h-screen w-full text-[#4f5f70]">
  <SiteHeader />

  <!-- Hero -->
  <header
    class="w-full pt-[116px] text-center md:pt-[clamp(136px,8.5vw,176px)]"
    data-hero
  >
    <div class="px-5 sm:px-8">
      <h1
        class="text-[clamp(2.2rem,10.6vw,4.0625rem)] font-black leading-none tracking-[-0.043em] text-[#344253] md:text-[clamp(3.75rem,4.55vw,5.5rem)]"
      >
        Made with care.
      </h1>
      <p
        class="mx-auto mt-3.5 text-[clamp(1.125rem,4.7vw,1.4375rem)] font-bold leading-[1.28] tracking-[-0.027em] text-[#4f5f70] text-balance md:text-[clamp(1.375rem,1.58vw,1.9375rem)]"
      >
        Roughly one small game a month, if life behaves.
      </p>
    </div>

    <div class="mt-8 sm:mt-10 lg:mt-[clamp(32px,3vw,64px)]">
      <GamesHeroReel frames={HERO_REEL_FRAMES} />
    </div>
  </header>

  <!-- Editorial Content -->
  <div class="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
    <!-- 3-beat scroll-reveal studio manifesto -->
    <GamesManifestoScroll />

    <OrganicDivider seed="games-chapter-catalog" class="my-4 sm:my-6 lg:my-8" />

    <!-- Section 3: Take one home. (Title LEFT, Showcase RIGHT) -->
    <section
      id="games"
      class="grid grid-cols-1 items-start gap-6 py-10 sm:py-12 lg:grid-cols-2 lg:gap-[clamp(48px,7vw,96px)] lg:py-16"
      aria-labelledby="catalog-title"
    >
      <div>
        <h2
          id="catalog-title"
          class="text-[clamp(2.2rem,4.5vw,4.2rem)] font-black leading-[0.96] tracking-[-0.025em] text-[#4f5f70] text-balance"
        >
          Take one home.
        </h2>
        <p
          class="mt-5 max-w-[54ch] text-[clamp(1.0625rem,1.35vw,1.25rem)] font-semibold leading-[1.68] text-[#627383]"
        >
          All our games live on itch.io, where you can pick up just the one you
          like. itch.io lets creators choose how much of each sale to share with
          them, even if that's nothing. We share 5%, because they gave our games
          a home and we'd like to help look after it.
        </p>
        <div class="mt-6 sm:mt-7">
          <a
            href="https://renhetstudio.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-2 border-transparent bg-[#4f5f70] px-6 text-[15px] font-black text-[#fffdf3] shadow-[0_4px_16px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] hover:shadow-[0_8px_24px_rgba(52,66,83,0.25)] active:translate-y-0 sm:px-7 sm:text-base"
          >
            <span>Find us on itch.io</span>
            <IconArrow direction="up-right" size={16} />
          </a>
        </div>
      </div>

      <div class="flex flex-col gap-10">
        {#each GAMES as game (game.slug)}
          <GameShowcaseItem {game} />
        {/each}
      </div>
    </section>

    <!-- Section 4: Or stay for the next one. (Sticky Title RIGHT, Tiers LEFT) -->
    <section
      id="patreon"
      class="grid grid-cols-1 items-start gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:gap-[clamp(48px,7vw,96px)] lg:py-20"
      aria-labelledby="patreon-title"
    >
      <div class="lg:order-2 lg:sticky lg:top-28">
        <h2
          id="patreon-title"
          class="text-[clamp(2.2rem,4.5vw,4.2rem)] font-black leading-[0.96] tracking-[-0.025em] text-[#4f5f70] text-balance"
        >
          Or stay for the next one.
        </h2>
        <p
          class="mt-5 max-w-[54ch] text-[clamp(1.0625rem,1.35vw,1.25rem)] font-semibold leading-[1.68] text-[#627383]"
        >
          Some people come for one game. Others want to be there for the next,
          and the one after that. If that's you, there's a place for you on our
          Patreon.
        </p>
      </div>

      <div class="lg:order-1">
        <!-- Editorial Typographic Ledger -->
        <div class="border-t border-[#d6d5ca]">
          <!-- Tier 1 -->
          <div class="border-b border-[#d6d5ca]">
            <a
              href="https://www.patreon.com/cw/RenhetStudio/membership"
              target="_blank"
              rel="noopener noreferrer"
              class="group block rounded-lg py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344253] sm:py-8"
            >
              <div
                class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5"
              >
                <h3
                  class="text-[clamp(1.45rem,2.1vw,2rem)] font-black leading-[1.1] tracking-[-0.025em] text-[#4f5f70] transition-colors duration-200 group-hover:text-[#344253]"
                >
                  Stay a while
                </h3>
                <p class="inline-flex items-baseline gap-1.5 tabular-nums">
                  <strong
                    class="text-2xl font-black leading-none tracking-[-0.03em] text-[#344253] underline decoration-[#8fb8d8]/60 decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover:decoration-[#8fb8d8] sm:text-[28px]"
                    >2.99€</strong
                  >
                  <span class="text-xs font-bold text-[#718191] sm:text-sm"
                    >a month</span
                  >
                  <IconArrow
                    direction="up-right"
                    size={13}
                    class="ml-1 shrink-0 text-[#4f5f70]/35 transition-colors duration-200 group-hover:text-[#344253]/85"
                  />
                </p>
              </div>
              <p
                class="mt-3.5 max-w-[54ch] text-[clamp(1rem,1.25vw,1.15rem)] font-semibold leading-[1.68] text-[#627383]"
              >
                Every new game we release while you're with us is yours to keep,
                even if you leave one day. You'll play it before everyone else,
                see how it came together, and have a say in what we make next.
              </p>
            </a>
          </div>

          <!-- Tier 2 -->
          <div class="border-b border-[#d6d5ca]">
            <a
              href="https://www.patreon.com/cw/RenhetStudio/membership"
              target="_blank"
              rel="noopener noreferrer"
              class="group block rounded-lg py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344253] sm:py-8"
            >
              <div
                class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5"
              >
                <h3
                  class="text-[clamp(1.45rem,2.1vw,2rem)] font-black leading-[1.1] tracking-[-0.025em] text-[#4f5f70] transition-colors duration-200 group-hover:text-[#344253]"
                >
                  Here for all of it
                </h3>
                <p class="inline-flex items-baseline gap-1.5 tabular-nums">
                  <strong
                    class="text-2xl font-black leading-none tracking-[-0.03em] text-[#344253] underline decoration-[#8fb8d8]/60 decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover:decoration-[#8fb8d8] sm:text-[28px]"
                    >6.99€</strong
                  >
                  <span class="text-xs font-bold text-[#718191] sm:text-sm"
                    >a month</span
                  >
                  <IconArrow
                    direction="up-right"
                    size={13}
                    class="ml-1 shrink-0 text-[#4f5f70]/35 transition-colors duration-200 group-hover:text-[#344253]/85"
                  />
                </p>
              </div>
              <p
                class="mt-3.5 max-w-[54ch] text-[clamp(1rem,1.25vw,1.15rem)] font-semibold leading-[1.68] text-[#627383]"
              >
                For those who'd like to give a little more. You get all of the
                above, your name in the credits and on our website, and the
                soundtrack and artwork to take home.
              </p>
            </a>
          </div>
        </div>

        <p
          class="mt-7 max-w-[54ch] text-[clamp(1.02rem,1.28vw,1.18rem)] font-semibold leading-[1.68] text-[#4f5f70]"
        >
          And when a game is free for everyone, that's thanks to our members,
          too. Someone out there gets to play because you stayed.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <a
            href="https://www.patreon.com/RenhetStudio"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-2 border-transparent bg-[#4f5f70] px-6 text-[15px] font-black text-[#fffdf3] shadow-[0_4px_16px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] hover:shadow-[0_8px_24px_rgba(52,66,83,0.25)] active:translate-y-0 sm:px-7 sm:text-base"
          >
            <span>Join us on Patreon</span>
            <IconArrow direction="up-right" size={16} />
          </a>
          <span class="text-xs font-bold text-[#718191] sm:text-sm">
            prices plus VAT
          </span>
        </div>
      </div>
    </section>

    <OrganicDivider seed="games-chapter-closing" class="my-4 sm:my-6 lg:my-8" />

    <!-- Section 5: Not sure yet? (Title LEFT, Skelly RIGHT) -->
    <section
      id="closing"
      class="grid grid-cols-1 items-center gap-6 py-10 pb-14 sm:py-12 sm:pb-16 lg:grid-cols-2 lg:gap-[clamp(48px,7vw,96px)] lg:py-16 lg:pb-24"
      aria-labelledby="closing-title"
    >
      <div>
        <h2
          id="closing-title"
          class="text-[clamp(2.2rem,4.5vw,4.2rem)] font-black leading-[0.96] tracking-[-0.025em] text-[#4f5f70] text-balance"
        >
          Not sure yet?
        </h2>
        <p
          class="mt-5 max-w-[54ch] text-[clamp(1.0625rem,1.35vw,1.25rem)] font-semibold leading-[1.68] text-[#627383]"
        >
          Beelze Pub is free, and Skelly could use the company.
        </p>
        <div class="mt-6 sm:mt-7">
          <a
            href="https://renhetstudio.itch.io/beelze-pub"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-2 border-transparent bg-[#4f5f70] px-6 text-[15px] font-black text-[#fffdf3] shadow-[0_4px_16px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] hover:shadow-[0_8px_24px_rgba(52,66,83,0.25)] active:translate-y-0 sm:px-7 sm:text-base"
          >
            <span>Play Beelze Pub</span>
            <IconArrow direction="up-right" size={16} />
          </a>
        </div>
      </div>

      <div class="flex items-center justify-center">
        <a
          href="/games/beelze-pub"
          class="group inline-flex items-center justify-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344253] sm:gap-5"
        >
          <span
            class="skelly-closing-mask relative block h-[104px] w-[115px] shrink-0 overflow-hidden sm:h-[132px] sm:w-[143px]"
          >
            <img
              src="/beelze-pub/skelly-anim.gif"
              alt="Skelly"
              width="706"
              height="211"
              loading="lazy"
              class="skelly-closing-img block h-full w-auto max-w-none"
            />
          </span>
          <span
            class="inline-flex items-center gap-1.5 border-b border-[#8fb8d8] pb-0.5 text-sm font-bold text-[#4f5f70] transition-colors duration-200 group-hover:border-[#344253] group-hover:text-[#344253] sm:text-base"
          >
            <span>About Beelze Pub</span>
            <IconArrow direction="up-right" size={13} />
          </span>
        </a>
      </div>
    </section>
  </div>

  <SiteFooter />
</main>

<style>
  .games-page {
    overflow-x: clip;
    background: linear-gradient(180deg, #e2edf2 0%, #f6f1e8 min(48vw, 890px))
        no-repeat,
      #f6f1e8;
  }

  .skelly-closing-mask {
    -webkit-mask-image: linear-gradient(
      to bottom,
      black 75%,
      transparent 100%
    );
    mask-image: linear-gradient(to bottom, black 75%, transparent 100%);
  }

  .skelly-closing-img {
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
  }

  @media (max-width: 1100px) {
    .games-page {
      background: linear-gradient(180deg, #e2edf2 0%, #f6f1e8 680px) no-repeat,
        #f6f1e8;
    }
  }

  @media (max-width: 760px) {
    .games-page {
      background: linear-gradient(180deg, #e2edf2 0%, #f6f1e8 500px) no-repeat,
        #f6f1e8;
    }
  }
</style>
