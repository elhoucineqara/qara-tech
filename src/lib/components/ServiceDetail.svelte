<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  import SEO from '$lib/components/SEO.svelte';
  import CtaBand from '$lib/components/CtaBand.svelte';
  import { services, process, type Service } from '$lib/content/site';
  import { serviceDetails } from '$lib/content/service-details';
  import { SITE_URL } from '$lib/config';

  export let service: Service;
  $: detail = serviceDetails[service.slug];
  $: faq = detail?.faq ?? [];
  $: fr = $currentLang === 'fr';
  $: prefix = fr ? '/fr' : '';

  const ui = {
    includes: { en: 'What you get', fr: 'Ce que vous obtenez' },
    ideal: { en: 'Ideal for', fr: 'Idéal pour' },
    stack: { en: 'Technologies', fr: 'Technologies' },
    process: { en: 'How we work together', fr: 'Comment nous travaillons ensemble' },
    faq: { en: 'Frequently asked questions', fr: 'Questions fréquentes' },
    others: { en: 'Other services', fr: 'Autres services' },
    quote: { en: 'Ask for a quote', fr: 'Demander un devis' },
    all: { en: 'All services', fr: 'Tous les services' }
  };

  $: jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title.en,
        description: service.description.en,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: { '@type': 'Person', name: 'El Houcine QARA', url: SITE_URL },
        areaServed: 'Worldwide'
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q.en, acceptedAnswer: { '@type': 'Answer', text: f.a.en } }))
      }
    ]
  });
</script>

<SEO
  title={fr ? `${service.title.fr} - El Houcine QARA` : `${service.title.en} - El Houcine QARA`}
  description={(fr ? service.description.fr : service.description.en).slice(0, 158)}
  keywords={service.tech.join(', ')}
  locale={fr ? 'fr_FR' : 'en_US'}
/>

<svelte:head>
  <link rel="alternate" hreflang="en" href={`${SITE_URL}/services/${service.slug}`} />
  <link rel="alternate" hreflang="fr" href={`${SITE_URL}/fr/services/${service.slug}`} />
  <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/services/${service.slug}`} />
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />
  {@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

<section class="relative pt-32 pb-10 sm:pt-40 overflow-hidden">
  <div class="container relative z-10 max-w-4xl">
    <a href={`${prefix}/about#services`} class="eyebrow inline-block mb-5 fade-in-up hover:underline">← {ui.all[$currentLang]}</a>
    <div class={`w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white text-2xl fade-in-up`}><i class={service.icon}></i></div>
    <h1 class="fade-in-up mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]" style="animation-delay: 0.1s">{service.title[$currentLang]}</h1>
    <p class="fade-in-up mt-4 text-lg text-blue-700 dark:text-blue-300 font-medium" style="animation-delay: 0.2s">{service.tagline[$currentLang]}</p>
  </div>
</section>

<section class="relative pb-8">
  <div class="container max-w-4xl">
    <div class="glass-card p-6 sm:p-9">
      <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">{service.description[$currentLang]}</p>
      <div class="mt-7 grid md:grid-cols-2 gap-7">
        <div>
          <h2 class="font-bold text-slate-900 dark:text-white mb-3">{ui.includes[$currentLang]}</h2>
          <ul class="space-y-2">
            {#each service.deliverables[$currentLang] as d}
              <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><i class="fa-solid fa-circle-check text-blue-500 mt-0.5"></i><span>{d}</span></li>
            {/each}
          </ul>
        </div>
        <div>
          <h2 class="font-bold text-slate-900 dark:text-white mb-2">{ui.ideal[$currentLang]}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300">{service.idealFor[$currentLang]}</p>
          <h2 class="font-bold text-slate-900 dark:text-white mt-5 mb-2">{ui.stack[$currentLang]}</h2>
          <div class="flex flex-wrap gap-1.5">{#each service.tech as t}<span class="badge-glass text-xs">{t}</span>{/each}</div>
        </div>
      </div>
      <a href="/contact" class="btn-primary-gradient shine mt-8 inline-flex"><i class="fa-solid fa-paper-plane"></i> {ui.quote[$currentLang]}</a>
    </div>
  </div>
</section>

{#if detail}
<section class="relative py-8">
  <div class="container max-w-4xl">
    <div class="grid md:grid-cols-2 gap-6">
      <div class="glass-card p-6 sm:p-8">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">{detail.signsTitle[$currentLang]}</h2>
        <ul class="mt-4 space-y-3">
          {#each detail.signs[$currentLang] as sign}
            <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"><i class="fa-solid fa-circle-exclamation text-amber-500 mt-0.5"></i><span>{sign}</span></li>
          {/each}
        </ul>
      </div>
      <div class="glass-card p-6 sm:p-8">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">{detail.examplesTitle[$currentLang]}</h2>
        <ul class="mt-4 space-y-4">
          {#each detail.examples as ex}
            <li><h3 class="font-semibold text-slate-900 dark:text-white text-sm">{ex.title[$currentLang]}</h3><p class="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{ex.text[$currentLang]}</p></li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="relative py-8">
  <div class="container max-w-4xl">
    <div class="glass-card p-6 sm:p-9">
      <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">{detail.approachTitle[$currentLang]}</h2>
      {#each detail.approach[$currentLang] as para}
        <p class="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">{para}</p>
      {/each}
      <h2 class="mt-8 text-xl font-bold text-slate-900 dark:text-white">{detail.timelineTitle[$currentLang]}</h2>
      <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{detail.timeline[$currentLang]}</p>
      <ul class="mt-4 grid sm:grid-cols-2 gap-2">
        {#each detail.factors[$currentLang] as factor}
          <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><i class="fa-solid fa-arrow-right text-blue-500 mt-1 text-xs"></i><span>{factor}</span></li>
        {/each}
      </ul>
    </div>
  </div>
</section>
{/if}

<section class="relative py-12">
  <div class="container">
    <h2 class="section-title mb-8">{ui.process[$currentLang]}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {#each process as step, i}
        <div class="glass-card p-6"><div class="text-5xl font-extrabold text-gradient opacity-60">0{i + 1}</div><h3 class="mt-2 font-bold text-slate-900 dark:text-white">{step.title[$currentLang]}</h3><p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{step.text[$currentLang]}</p></div>
      {/each}
    </div>
  </div>
</section>

<section class="relative py-12">
  <div class="container">
    <h2 class="section-title mb-8">{ui.faq[$currentLang]}</h2>
    <div class="max-w-3xl mx-auto space-y-3">
      {#each faq as item}
        <details class="group glass-card p-5 open:shadow-lg">
          <summary class="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white">
            <h3 class="text-base sm:text-lg font-semibold">{item.q[$currentLang]}</h3>
            <i class="fa-solid fa-chevron-down text-xs text-slate-400 transition-transform group-open:rotate-180"></i>
          </summary>
          <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{item.a[$currentLang]}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<section class="relative py-8">
  <div class="container max-w-4xl">
    <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">{ui.others[$currentLang]}</h2>
    <div class="grid sm:grid-cols-2 gap-3">
      {#each services.filter((s) => s.slug !== service.slug) as s}
        <a href={`${prefix}/services/${s.slug}`} class="glass-card p-4 lift flex items-center gap-3"><i class={`${s.icon} text-blue-500`}></i><span class="font-semibold text-slate-800 dark:text-slate-100">{s.title[$currentLang]}</span></a>
      {/each}
    </div>
  </div>
</section>

<CtaBand />
