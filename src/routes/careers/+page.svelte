<script lang="ts">
  import SocialMeta from "$lib/components/SocialMeta.svelte";
  import { enhance } from "$app/forms";
  import { showToast } from "$lib/toast.svelte";
  import TurnstileVerification from "$lib/components/TurnstileVerification.svelte";
  import SiteFooter from "$lib/components/SiteFooter.svelte";
  import SiteHeader from "$lib/components/SiteHeader.svelte";
  import OrganicDivider from "$lib/components/OrganicDivider.svelte";
  import IconArrow from "$lib/components/icons/IconArrow.svelte";
  import IconPlus from "$lib/components/icons/IconPlus.svelte";
  import IconChevronDown from "$lib/components/icons/IconChevronDown.svelte";
  import type { PageProps } from "./$types";

  const skeletonRows = [
    { titleWidth: "w-[58%]", departmentWidth: "w-[110px]", locationWidth: "w-[130px]" },
    { titleWidth: "w-[74%]", departmentWidth: "w-[140px]", locationWidth: "w-[110px]" },
    { titleWidth: "w-[48%]", departmentWidth: "w-[95px]", locationWidth: "w-[145px]" },
  ];

  let { data, form }: PageProps = $props();
  let message = $state("");
  let submitting = $state(false);
  let verified = $state(false);
  let challengeVersion = $state(0);
</script>

<svelte:head>
  <title>Be part of it | Renhet Studio</title>
</svelte:head>

<SocialMeta
  title="Be part of it | Renhet Studio"
  description="Make something that stays with people. Join our small international team to make games with curiosity, honest collaboration, and care for the details."
  path="/careers"
/>

<main class="min-h-screen w-full max-w-full bg-[#f6f1e8] text-[#4f5f70]">
  <!-- Floating Site Header (renders solid immediately on non-hero pages) -->
  <SiteHeader />

  <!-- 1. Editorial Split Header -->
  <section
    class="px-5 pt-28 pb-4 sm:px-8 sm:pt-36 sm:pb-6 md:pt-40 md:pb-8 lg:px-10"
    aria-labelledby="careers-title"
  >
    <div class="mx-auto max-w-[1440px]">
      <!-- Dominant Page Title -->
      <h1
        id="careers-title"
        class="text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[0.88] tracking-tight text-[#4f5f70]"
      >
        Be part of it.
      </h1>

      <!-- Asymmetric Editorial Split Manifesto -->
      <div
        class="mt-8 grid grid-cols-1 items-start gap-8 sm:mt-10 sm:gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-16 xl:gap-24"
      >
        <!-- Left: Statement Headline -->
        <div>
          <h2
            class="text-[clamp(2.2rem,4.5vw,4.2rem)] font-black leading-[0.96] tracking-tight text-[#4f5f70]"
          >
            Make something that stays with people.
          </h2>
        </div>

        <!-- Right: Manifesto Description & Direct CTAs -->
        <div class="flex flex-col items-start gap-6 sm:gap-8">
          <p
            class="text-lg font-bold leading-relaxed text-[#627383] sm:text-xl md:text-[22px]"
          >
            We're a small team from different corners of the world, brought
            together by a love for making games. We value curiosity, honest
            collaboration, and caring about the little details. If that sounds
            like your kind of place, we'd love to hear from you.
          </p>

          <div class="flex flex-wrap items-center gap-4">
            <!-- Jump to open positions -->
            <a
              href="#openings"
              class="group inline-flex h-[52px] items-center gap-2.5 rounded-full border-2 border-transparent bg-[#4f5f70] px-7 text-base font-black text-[#fffdf3] shadow-[0_4px_16px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] hover:shadow-[0_8px_24px_rgba(52,66,83,0.25)] active:translate-y-0"
            >
              <span>View open roles</span>
              <IconArrow direction="down" size={16} />
            </a>

            <!-- Jump to open application form -->
            <a
              href="?role=open-application#apply"
              class="group inline-flex h-[52px] items-center gap-2.5 rounded-full border-2 border-[#4f5f70]/30 bg-[#fffdf3] px-7 text-base font-black text-[#4f5f70] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4f5f70] hover:bg-[#f6f1e8] active:translate-y-0"
            >
              <span>Introduce yourself</span>
              <IconArrow direction="right" size={16} />
            </a>
          </div>
        </div>
      </div>

      <!-- Organic section divider -->
      <OrganicDivider randomOnMount class="mt-12 mb-0 sm:mt-16 sm:mb-0" />
    </div>
  </section>

  <!-- 2. Openings Section (Framed by organic divider, zero duplicate borders) -->
  <section
    id="openings"
    class="px-5 pt-4 pb-14 sm:px-8 sm:pt-6 sm:pb-16 md:pt-8 md:pb-20 lg:px-10"
    aria-labelledby="openings-title"
  >
    <div class="mx-auto max-w-[1440px]">
      <div class="mb-8 sm:mb-10 max-w-3xl">
        <h2
          id="openings-title"
          class="text-[clamp(2.6rem,6vw,5.5rem)] font-black leading-[0.92] tracking-tight text-[#4f5f70]"
        >
          Good things take different minds.
        </h2>
      </div>

      <!-- Published Roles List or Clean Empty State -->
      {#await data.positions}
        <!-- Non-blocking pulse skeleton matching blog editorial style -->
        <div
          class="animate-pulse"
          aria-busy="true"
          aria-label="Loading open roles"
        >
          <span class="sr-only">Loading open roles…</span>
          {#each skeletonRows as row (row.titleWidth)}
            <div
              class="grid grid-cols-[2.5rem_minmax(0,1fr)_2rem] sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.6fr)_2.5rem] items-center gap-4 py-6 sm:py-7 border-b border-[#d6d5ca] -mx-2 sm:-mx-4 px-2 sm:px-4"
            >
              <!-- Index placeholder (01, 02, 03) -->
              <div class="h-3.5 w-6 rounded bg-[#4f5f70]/15"></div>

              <!-- Title & department stacked -->
              <div class="flex flex-col gap-2">
                <div
                  class="h-6 sm:h-7 rounded bg-[#4f5f70]/15 {row.titleWidth}"
                ></div>
                <div
                  class="h-3.5 sm:h-4 rounded bg-[#4f5f70]/10 {row.departmentWidth}"
                ></div>
              </div>

              <!-- Location & Type (desktop) -->
              <div class="hidden sm:flex sm:justify-end">
                <div
                  class="h-4 rounded bg-[#4f5f70]/10 {row.locationWidth}"
                ></div>
              </div>

              <!-- Plus toggle icon placeholder -->
              <div class="flex justify-end">
                <div class="h-5 w-5 rounded bg-[#4f5f70]/15"></div>
              </div>
            </div>
          {/each}
        </div>
      {:then positions}
        {#if positions.length === 0}
          <!-- Clean, editorial empty state with direct CTA to open application below -->
          <div>
            <div
              class="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
            >
              <div class="max-w-2xl">
                <h3
                  class="mt-3 text-2xl font-black text-[#4f5f70] sm:text-3xl md:text-4xl"
                >
                  Is yours one of them?
                </h3>
                <p
                  class="mt-3 text-base font-bold leading-relaxed text-[#627383] sm:text-lg"
                >
                  Every person brings something different to the table. We don't
                  have any specific roles open right now, but we're always
                  interested in meeting people who care about what they make.
                </p>
              </div>

              <a
                href="?role=open-application#apply"
                class="group inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-full border-2 border-transparent bg-[#4f5f70] px-7 text-base font-black text-[#fffdf3] shadow-[0_4px_16px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] hover:shadow-[0_8px_24px_rgba(52,66,83,0.25)] active:translate-y-0"
              >
                <span>Introduce yourself</span>
                <IconArrow direction="down" size={16} />
              </a>
            </div>
          </div>
        {:else}
          <!-- Published Roles Accordion -->
          <div>
            {#each positions as position, index}
              <details class="group border-b border-[#d6d5ca]">
                <summary
                  class="grid grid-cols-[2.5rem_minmax(0,1fr)_2rem] sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.6fr)_2.5rem] items-center gap-4 py-6 sm:py-7 cursor-pointer list-none transition-colors duration-200 hover:bg-[#b8d4f0]/15 -mx-2 sm:-mx-4 px-2 sm:px-4 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5f70]/40"
                >
                  <span
                    class="text-xs font-black tracking-widest text-[#718191] uppercase"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span class="flex flex-col gap-1">
                    <strong
                      class="text-xl font-black text-[#4f5f70] transition-colors duration-200 group-hover:text-[#344253] sm:text-2xl md:text-3xl"
                    >
                      {position.title}
                    </strong>
                    <span
                      class="text-xs font-extrabold text-[#718191] sm:text-sm"
                    >
                      {position.department}
                    </span>
                  </span>
                  <span
                    class="hidden text-right text-xs font-extrabold text-[#718191] sm:block sm:text-sm"
                  >
                    {position.location} · {position.type}
                  </span>
                  <span class="flex justify-end" aria-hidden="true">
                    <IconPlus
                      size={20}
                      class="text-[#4f5f70] transition-transform duration-200 group-open:rotate-45"
                    />
                  </span>
                </summary>

                <div
                  class="grid grid-cols-1 gap-8 py-6 pl-10 pr-2 sm:pl-16 sm:pr-6 md:grid-cols-3 border-t border-[#d6d5ca]/60"
                >
                  <p
                    class="col-span-full text-base font-bold leading-relaxed text-[#627383] sm:text-lg"
                  >
                    {position.summary}
                  </p>

                  {#if position.responsibilities.length}
                    <div>
                      <h4
                        class="mb-3 text-sm font-black tracking-wider text-[#344253] uppercase"
                      >
                        What you'll do
                      </h4>
                      <ul
                        class="space-y-2 pl-4 text-sm font-bold leading-relaxed text-[#627383] list-disc marker:text-[#8fb8d8]"
                      >
                        {#each position.responsibilities as item}
                          <li>{item}</li>
                        {/each}
                      </ul>
                    </div>
                  {/if}

                  {#if position.requirements.length}
                    <div>
                      <h4
                        class="mb-3 text-sm font-black tracking-wider text-[#344253] uppercase"
                      >
                        What you bring
                      </h4>
                      <ul
                        class="space-y-2 pl-4 text-sm font-bold leading-relaxed text-[#627383] list-disc marker:text-[#8fb8d8]"
                      >
                        {#each position.requirements as item}
                          <li>{item}</li>
                        {/each}
                      </ul>
                    </div>
                  {/if}

                  {#if position.niceToHave.length}
                    <div>
                      <h4
                        class="mb-3 text-sm font-black tracking-wider text-[#344253] uppercase"
                      >
                        Lovely extras
                      </h4>
                      <ul
                        class="space-y-2 pl-4 text-sm font-bold leading-relaxed text-[#627383] list-disc marker:text-[#8fb8d8]"
                      >
                        {#each position.niceToHave as item}
                          <li>{item}</li>
                        {/each}
                      </ul>
                    </div>
                  {/if}

                  <div class="col-span-full pt-4">
                    <a
                      href={`?role=${position.slug}#apply`}
                      class="group inline-flex h-[44px] items-center gap-2 rounded-full border-2 border-transparent bg-[#4f5f70] px-5 text-sm font-black text-[#fffdf3] shadow-[0_2px_8px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] active:translate-y-0"
                    >
                      <span>Apply for this role</span>
                      <IconArrow direction="down" size={14} />
                    </a>
                  </div>
                </div>
              </details>
            {/each}
          </div>

          <!-- Spontaneous note under published roles (framed by whitespace, zero duplicate borders) -->
          <div
            class="mt-10 sm:mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center"
          >
            <div>
              <div class="flex items-center gap-3">
              </div>
              <h3 class="mt-2 text-xl sm:text-2xl font-black text-[#4f5f70]">
                Is yours one of them?
              </h3>
              <p class="mt-1 text-sm sm:text-base font-bold text-[#627383]">
                Don't see your craft above? We are always eager to meet
                thoughtful creators.
              </p>
            </div>
            <a
              href="?role=open-application#apply"
              class="group inline-flex h-[48px] shrink-0 items-center gap-2 rounded-full border-2 border-[#4f5f70]/30 bg-[#fffdf3] px-6 text-sm font-black text-[#4f5f70] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4f5f70] hover:bg-[#f6f1e8] active:translate-y-0"
            >
              <span>Introduce yourself</span>
              <IconArrow direction="down" size={14} />
            </a>
          </div>
        {/if}
      {/await}

      <!-- Organic section divider -->
      <OrganicDivider randomOnMount />
    </div>
  </section>

  <!-- 3. Application Form Section (Framed by organic divider, Card-free layout) -->
  <section
    id="apply"
    class="px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-16 md:pt-12 md:pb-20 lg:px-10"
    aria-labelledby="apply-title"
  >
    <div
      class="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(18rem,0.55fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24"
    >
      <!-- Left Column: Editorial Sticky Intro -->
      <div class="lg:sticky lg:top-28">
        <h2
          id="apply-title"
          class="text-[clamp(2.6rem,5.5vw,5.5rem)] font-black leading-[0.92] tracking-tight text-[#4f5f70]"
        >
          Let's get to know you.
        </h2>
      </div>

      <!-- Right Column: Card-Free Pure Editorial Form -->
      <div>
        {#if form?.status === "success"}
          <!-- Card-Free Success State -->
          <div
            class="border-l-4 border-[#8fb8d8] bg-[#fffdf3]/80 p-8 sm:p-10 rounded-2xl"
            role="status"
          >
            <p
              class="text-xs font-black tracking-widest text-[#718191] uppercase"
            >
              Sent successfully
            </p>
            <h3 class="mt-2 text-2xl sm:text-3xl font-black text-[#4f5f70]">
              We have your application.
            </h3>
            <p
              class="mt-4 text-base font-bold leading-relaxed text-[#627383] sm:text-lg"
            >
              {form.message}
            </p>
          </div>
        {:else}
          <form
            method="POST"
            novalidate
            aria-busy={submitting}
            use:enhance={({ cancel }) => {
              if (submitting || !verified || !data.applicationsAvailable) {
                cancel();
                return;
              }
              submitting = true;
              return async ({ result, update }) => {
                try {
                  if (result.type === "error") {
                    showToast("We couldn't send your application. Please try again.", false);
                    return;
                  }
                  await update({ reset: false });
                  if (result.type === "success" && result.data?.status === "success") {
                    showToast("Application received");
                  } else if (result.type === "failure") {
                    showToast(typeof result.data?.message === "string" ? result.data.message : "We couldn't send your application. Please try again.", false);
                  }
                } finally {
                  submitting = false;
                  verified = false;
                  challengeVersion += 1;
                }
              };
            }}
            class="flex flex-col"
          >
            <fieldset
              disabled={submitting || !data.applicationsAvailable}
              class="flex min-w-0 flex-col disabled:opacity-70"
            >
              <legend class="sr-only">Your application details</legend>
              <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <!-- Position select (wide) -->
              <label class="flex flex-col gap-2 sm:col-span-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >Applying for</span
                >
                <div class="relative flex items-center">
                  {#await data.positions}
                    <select
                      name="positionId"
                      required
                      class="h-[52px] w-full appearance-none rounded-xl border border-[#d6d5ca] bg-[#fffdf3] pl-4 pr-12 font-bold text-[#344253] outline-none transition-all duration-180 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30 cursor-pointer"
                    >
                      <option value="open-application">Open application</option>
                    </select>
                  {:then positions}
                    <select
                      name="positionId"
                      value={positions.some(
                        (position) => position.slug === data.requestedRole,
                      )
                        ? data.requestedRole
                        : "open-application"}
                      required
                      class="h-[52px] w-full appearance-none rounded-xl border border-[#d6d5ca] bg-[#fffdf3] pl-4 pr-12 font-bold text-[#344253] outline-none transition-all duration-180 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30 cursor-pointer"
                    >
                      <option value="open-application">Open application</option>
                      {#each positions as position}
                        <option value={position.slug}>{position.title}</option>
                      {/each}
                    </select>
                  {/await}
                  <span
                    class="pointer-events-none absolute right-4 flex items-center text-[#4f5f70]"
                  >
                    <IconChevronDown size={18} strokeWidth={2.4} />
                  </span>
                </div>
              </label>

              <!-- Name -->
              <label class="flex flex-col gap-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >Name</span
                >
                <input
                  name="name"
                  autocomplete="name"
                  required
                  maxlength="120"
                  class="h-[52px] rounded-xl border border-[#d6d5ca] bg-[#fffdf3] px-4 font-bold text-[#344253] outline-none transition-all duration-180 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30"
                />
              </label>

              <!-- Email -->
              <label class="flex flex-col gap-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >Email</span
                >
                <input
                  name="email"
                  type="email"
                  autocomplete="email"
                  required
                  maxlength="254"
                  class="h-[52px] rounded-xl border border-[#d6d5ca] bg-[#fffdf3] px-4 font-bold text-[#344253] outline-none transition-all duration-180 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30"
                />
              </label>

              <!-- Location / Timezone (wide) -->
              <label class="flex flex-col gap-2 sm:col-span-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >Location / time zone</span
                >
                <input
                  name="location"
                  autocomplete="address-level2"
                  required
                  maxlength="120"
                  placeholder="e.g. Berlin, CET or Remote, UTC-5"
                  class="h-[52px] rounded-xl border border-[#d6d5ca] bg-[#fffdf3] px-4 font-bold text-[#344253] outline-none transition-all duration-180 placeholder:text-[#718191]/60 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30"
                />
              </label>

              <!-- Portfolio URL -->
              <label class="flex flex-col gap-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >Portfolio URL</span
                >
                <input
                  name="portfolioUrl"
                  type="url"
                  inputmode="url"
                  maxlength="500"
                  placeholder="https://"
                  class="h-[52px] rounded-xl border border-[#d6d5ca] bg-[#fffdf3] px-4 font-bold text-[#344253] outline-none transition-all duration-180 placeholder:text-[#718191]/60 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30"
                />
              </label>

              <!-- CV / Resume URL -->
              <label class="flex flex-col gap-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >CV / résumé URL</span
                >
                <input
                  name="resumeUrl"
                  type="url"
                  inputmode="url"
                  maxlength="500"
                  placeholder="https://"
                  class="h-[52px] rounded-xl border border-[#d6d5ca] bg-[#fffdf3] px-4 font-bold text-[#344253] outline-none transition-all duration-180 placeholder:text-[#718191]/60 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30"
                />
              </label>

              <!-- LinkedIn URL (wide) -->
              <label class="flex flex-col gap-2 sm:col-span-2">
                <span
                  class="flex items-center gap-2 text-xs font-black tracking-wider text-[#344253] uppercase"
                >
                  <span>LinkedIn URL</span>
                  <span class="text-[11px] font-bold text-[#718191] normal-case"
                    >(Optional)</span
                  >
                </span>
                <input
                  name="linkedinUrl"
                  type="url"
                  inputmode="url"
                  maxlength="500"
                  placeholder="https://"
                  class="h-[52px] rounded-xl border border-[#d6d5ca] bg-[#fffdf3] px-4 font-bold text-[#344253] outline-none transition-all duration-180 placeholder:text-[#718191]/60 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30"
                />
              </label>

              <!-- Message (wide) -->
              <label class="flex flex-col gap-2 sm:col-span-2">
                <span
                  class="text-xs font-black tracking-wider text-[#344253] uppercase"
                  >Tell us about yourself</span
                >
                <div class="relative">
                  <textarea
                    name="message"
                    bind:value={message}
                    required
                    minlength="20"
                    maxlength="5000"
                    rows="6"
                    aria-describedby="careers-message-count"
                    placeholder="What do you love making, and why would Renhet Studio be a good fit?"
                    class="block w-full rounded-xl border border-[#d6d5ca] bg-[#fffdf3] p-4 pb-11 font-bold text-[#344253] outline-none transition-[border-color,box-shadow] duration-180 placeholder:text-[#718191]/60 focus:border-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]/30 resize-y"
                  ></textarea>
                  <span
                    id="careers-message-count"
                    class="pointer-events-none absolute right-5 bottom-4 text-xs font-bold tabular-nums text-[#627383]"
                    >{message.length} / 5,000<span class="sr-only">
                      characters. Minimum 20 characters.</span
                    ></span
                  >
                </div>
              </label>
            </div>

            <!-- Consent Checkbox -->
            <label
              class="mt-6 flex items-start gap-3 cursor-pointer select-none"
            >
              <input
                name="consent"
                type="checkbox"
                required
                class="mt-1 h-4 w-4 rounded border border-[#d6d5ca] text-[#4f5f70] accent-[#4f5f70] focus:ring-2 focus:ring-[#8fb8d8]"
              />
              <span
                class="text-xs font-bold leading-relaxed text-[#627383] sm:text-sm"
              >
                I agree that Renhet Studio may store and review my information
                for recruitment.
              </span>
            </label>

            <!-- Honeypot -->
            <label class="hidden" aria-hidden="true">
              Website
              <input name="website" tabindex="-1" autocomplete="off" />
            </label>

            {#if data.applicationsAvailable}
              <div class="mt-6">
                {#key challengeVersion}
                  <TurnstileVerification
                    siteKey={data.turnstileSiteKey}
                    action="careers"
                    errorMessage="The security check could not load. Reload this page and try again."
                    onverified={(value) => (verified = value)}
                  />
                {/key}
              </div>
            {:else}
              <p class="mt-6 text-sm font-bold text-[#627383]">
                Applications are temporarily unavailable. Please check back soon.
              </p>
            {/if}

            <!-- Submit Button (Primary standard 52px button without icon drift animation) -->
            <div class="mt-8">
              <button
                type="submit"
                disabled={!verified || submitting || !data.applicationsAvailable}
                class="group inline-flex h-[52px] items-center gap-2.5 rounded-full border-2 border-transparent bg-[#4f5f70] px-8 text-base font-black text-[#fffdf3] shadow-[0_4px_16px_rgba(79,95,112,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#344253] hover:shadow-[0_8px_24px_rgba(52,66,83,0.25)] active:translate-y-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <span>{submitting ? "Sending application..." : "Send application"}</span>
                <IconArrow direction="right" size={16} />
              </button>
            </div>
            </fieldset>
            <noscript>
              <p class="mt-5 text-sm font-bold">
                Enable JavaScript to complete the security check and submit your application.
              </p>
            </noscript>
          </form>
        {/if}
      </div>
    </div>
  </section>

  <SiteFooter />
</main>
