<script lang="ts">
  import WaveDivider from "$lib/components/home/WaveDivider.svelte";
  import IconArrowUpRight from "$lib/components/icons/IconArrowUpRight.svelte";
  import IconArrowUp from "$lib/components/icons/IconArrowUp.svelte";
  import IconX from "$lib/components/icons/IconX.svelte";
  import IconInstagram from "$lib/components/icons/IconInstagram.svelte";
  import IconReddit from "$lib/components/icons/IconReddit.svelte";
  import IconTikTok from "$lib/components/icons/IconTikTok.svelte";
  import IconItch from "$lib/components/icons/IconItch.svelte";
  import FooterDecoSplash from "$lib/components/footer/FooterDecoSplash.svelte";
  import { scrollDockState } from "./scrollDock.svelte";
  import NewsletterSignup from "$lib/components/NewsletterSignup.svelte";

  const socialLinks = [
    {
      label: "X",
      href: "https://x.com/renhetstudio",
      icon: IconX,
      size: 16,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/renhet.studio/",
      icon: IconInstagram,
      size: 18,
    },
    {
      label: "Reddit",
      href: "https://www.reddit.com/user/RenhetStudio/",
      icon: IconReddit,
      size: 23,
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@renhetstudio",
      icon: IconTikTok,
      size: 18,
    },
    {
      label: "Itch.io",
      href: "https://renhetstudio.itch.io/",
      icon: IconItch,
      size: 21,
    },
  ];

  let footerRef: HTMLElement | null = $state(null);
  let isEntered = $state(false);

  $effect(() => {
    if (!footerRef) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          isEntered = true;
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(footerRef);
    return () => observer.disconnect();
  });

  const scrollToTop = () => {
    scrollDockState.isScrollingToTop = true;
    scrollDockState.isDocked = false;

    const footerBtn = document.getElementById("footer-scroll-to-top");
    if (footerBtn) {
      footerBtn.style.transition = "";
      footerBtn.style.transform = "";
      footerBtn.style.opacity = "";
      footerBtn.style.pointerEvents = "";
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };
</script>

<footer
  id="contact"
  bind:this={footerRef}
  class="relative overflow-hidden bg-[#4f5f70] text-[#fffdf3]"
>
  <!-- Animated inverted wave transition with pronounced ripples from paper (#f6f1e8) down into footer (#4f5f70) -->
  <div class="pointer-events-none relative z-10 w-full leading-none">
    <WaveDivider fillColor="#f6f1e8" inverted={true} pronounced={true} />
  </div>

  <div class="relative lg:static">
    <!-- On mobile, the splash rises from the newsletter boundary. -->
    <FooterDecoSplash
      class="absolute bottom-0 left-[50%] z-0 w-[270px] -translate-x-1/2 opacity-35 sm:left-[50%] sm:w-[310px] sm:opacity-40 lg:-bottom-6 lg:left-[45%] lg:w-[360px] xl:left-[46%] xl:w-[400px] lg:opacity-55"
    />

    <div
      class="footer-content relative z-10 mx-auto max-w-[1440px] px-6 pt-6 pb-12 transition-all duration-400 ease-out sm:px-8 sm:pt-8 sm:pb-14 lg:px-12 lg:pt-10 lg:pb-14 {isEntered
        ? 'translate-y-0 opacity-100'
        : 'translate-y-2 opacity-0'}"
    >
      <!-- Desktop: 3 zones on single midline. Tablet/Mobile: balanced flow -->
      <div
        class="flex flex-col gap-8 sm:gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
      >
        <!-- Zone 1 & 2: Logo + Vertical Divider + Headline (Always in a row on both mobile and desktop) -->
        <div
          class="grid grid-cols-[1fr_auto_1fr] items-center w-full sm:flex sm:w-auto sm:justify-start lg:mr-auto"
        >
          <div
            class="flex items-center justify-end pr-4 sm:justify-start sm:pr-0"
          >
            <a
              href="/"
              aria-label="Renhet Studio home"
              class="inline-flex shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fffdf3]"
            >
              <picture class="block">
                <source
                  type="image/avif"
                  srcset="/optimized/renhet-logo-white-176.avif 176w, /optimized/renhet-logo-white-360.avif 360w, /optimized/renhet-logo-white-720.avif 720w"
                  sizes="(max-width: 640px) 130px, (max-width: 1024px) 195px, 235px"
                />
                <source
                  type="image/webp"
                  srcset="/optimized/renhet-logo-white-176.webp 176w, /optimized/renhet-logo-white-360.webp 360w, /optimized/renhet-logo-white-720.webp 720w"
                  sizes="(max-width: 640px) 130px, (max-width: 1024px) 195px, 235px"
                />
                <img
                  src="/renhet-logo-white.png"
                  width="235"
                  height="118"
                  alt="Renhet Studio"
                  loading="lazy"
                  class="block h-auto w-[125px] sm:w-[195px] lg:w-[220px] xl:w-[235px] -translate-y-0.5 sm:-translate-y-1 object-contain transition-opacity duration-200 hover:opacity-90"
                />
              </picture>
            </a>
          </div>

          <!-- Vertical divider line (scaled to match logo & headline height) -->
          <div
            class="h-[34px] sm:h-14 lg:h-16 xl:h-20 w-px shrink-0 bg-[#fffdf3]/25 sm:mx-7 lg:mx-8 xl:mx-9"
            aria-hidden="true"
          ></div>

          <!-- Monumental Title -->
          <div class="flex items-center justify-start pl-7 sm:pl-0">
            <h2
              class="font-black text-xl sm:text-4xl lg:text-[40px] xl:text-[44px] leading-[0.98] tracking-tight text-[#fffdf3] shrink-0 text-left"
            >
              Meant to<br />be felt.
            </h2>
          </div>
        </div>

        <!-- Zone 3: Links (Two rows: pills on top, circular icons below) -->
        <div
          class="relative z-10 flex flex-col gap-2.5 sm:gap-3 w-full sm:w-auto lg:shrink-0"
        >
          <!-- Page links aligned with the social links below -->
          <div class="flex flex-col gap-2.5 sm:gap-3 w-full sm:w-[260px]">
            <div class="grid grid-cols-[1.2fr_0.8fr] gap-2.5 sm:gap-3 w-full">
              <a
                href="/games"
                class="group inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-[#fffdf3]/40 bg-[#344253]/90 px-3 text-sm font-semibold text-[#fffdf3] shadow-sm backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#fffdf3] hover:bg-[#fffdf3] hover:text-[#344253] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf3] active:translate-y-0"
              >
                <span class="whitespace-nowrap">Our games</span>
                <span class="inline-block shrink-0">
                  <IconArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>
              <a
                href="/blog"
                class="group inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-[#fffdf3]/40 bg-[#344253]/90 px-3 text-sm font-semibold text-[#fffdf3] shadow-sm backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#fffdf3] hover:bg-[#fffdf3] hover:text-[#344253] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf3] active:translate-y-0"
              >
                <span>Blog</span>
                <span class="inline-block shrink-0">
                  <IconArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>
            </div>
            <div class="grid grid-cols-2 gap-2.5 sm:gap-3 w-full">
              <a
                href="/careers"
                class="group inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full border border-[#fffdf3]/40 bg-[#344253]/90 px-2.5 text-sm font-semibold text-[#fffdf3] shadow-sm backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#fffdf3] hover:bg-[#fffdf3] hover:text-[#344253] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf3] active:translate-y-0"
              >
                <span class="whitespace-nowrap">Take part</span>
                <span class="inline-block shrink-0">
                  <IconArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>
              <a
                href="/contact"
                class="group inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full border border-[#fffdf3]/40 bg-[#344253]/90 px-2.5 text-sm font-semibold text-[#fffdf3] shadow-sm backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#fffdf3] hover:bg-[#fffdf3] hover:text-[#344253] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf3] active:translate-y-0"
              >
                <span class="whitespace-nowrap">Contact</span>
                <span class="inline-block shrink-0">
                  <IconArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>
            </div>
          </div>

          <!-- Row 2: Five circular social icons + Docked Scroll to top button -->
          <div
            class="flex items-center w-full justify-between sm:w-auto sm:justify-start"
          >
            <!-- 5 Social Links Container (display: contents on mobile for perfectly uniform gap distribution) -->
            <div
              class="contents sm:flex sm:items-center sm:justify-between sm:w-[260px] sm:gap-2.5"
            >
              {#each socialLinks as link}
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Renhet Studio on {link.label}"
                  title={link.label}
                  class="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#fffdf3]/40 bg-[#344253]/90 text-[#fffdf3] shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#fffdf3] hover:bg-[#fffdf3] hover:text-[#344253] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf3] active:translate-y-0"
                >
                  <link.icon size={link.size} />
                </a>
              {/each}
            </div>

            <!-- Subtle divider separating external social links from utility scroll action -->
            <div
              class="mx-0 sm:mx-2.5 h-5 w-px shrink-0 bg-[#fffdf3]/35 transition-opacity duration-300 {scrollDockState.isDocked
                ? 'opacity-100'
                : 'opacity-0'}"
              aria-hidden="true"
            ></div>

            <!-- Docked Scroll to top button (FLIP animated target) -->
            <button
              id="footer-scroll-to-top"
              type="button"
              onclick={scrollToTop}
              aria-label="Scroll back to top"
              title="Scroll to top"
              tabindex={scrollDockState.isDocked ? 0 : -1}
              class="group relative z-30 flex size-[var(--floating-control-size)] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#fffdf3]/40 bg-[#344253]/90 text-[#fffdf3] shadow-sm backdrop-blur-md hover:-translate-y-0.5 hover:border-[#fffdf3] hover:bg-[#fffdf3] hover:text-[#344253] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf3] active:translate-y-0 will-change-transform {scrollDockState.isDocked
                ? 'opacity-100 pointer-events-auto transition-all duration-200'
                : 'opacity-0 pointer-events-none transition-none'}"
            >
              <IconArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div
    class="relative z-10 border-t border-[#fffdf3]/15 bg-[#344253]/20 backdrop-blur-[2px]"
  >
    <div class="mx-auto max-w-[1440px] px-6 py-5 sm:px-8 lg:px-12">
      <!-- Match the logo's visible edge and exclude the 65px scroll-button slot. -->
      <div class="lg:pl-[23px] lg:pr-[65px] xl:pl-6">
        <NewsletterSignup />
      </div>
    </div>
  </div>
  <div
    data-newsletter-footer-end
    aria-hidden="true"
    class="pointer-events-none absolute inset-x-0 bottom-0 h-px"
  ></div>
</footer>

<style>
  @media (prefers-reduced-motion: reduce) {
    .footer-content {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
    }
  }
</style>
