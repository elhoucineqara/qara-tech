<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  import SEO from '$lib/components/SEO.svelte';
  import AnimatedBackground from '$lib/components/AnimatedBackground.svelte';
  import CtaBand from '$lib/components/CtaBand.svelte';
  import { services, process, type Service } from '$lib/content/site';
  import { cities, sectors, useCase, localFaq, type City } from '$lib/content/local';
  import { SITE_URL } from '$lib/config';

  export let service: Service;
  export let city: City;

  $: title = service.title.fr;
  $: faqItems = localFaq(service, city);
  $: citySectors = city.sectors.map((id) => sectors[id]);

  $: jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${title} ${city.in}`,
        description: service.description.fr,
        url: `${SITE_URL}/fr/services/${service.slug}/${city.slug}`,
        provider: { '@type': 'Person', name: 'El Houcine QARA', url: SITE_URL },
        areaServed: { '@type': 'City', name: city.name }
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/fr/services` },
          { '@type': 'ListItem', position: 3, name: title, item: `${SITE_URL}/fr/services/${service.slug}` },
          { '@type': 'ListItem', position: 4, name: city.name }
        ]
      }
    ]
  });
</script>

<SEO
  title={`${title} ${city.in} — El Houcine QARA`}
  description={`${title} ${city.in} : ${service.tagline.fr} Devis écrit gratuit, travail à distance en français, arabe et anglais.`.slice(0, 158)}
  keywords={`${title.toLowerCase()} ${city.name}, développeur ${city.name}, ${service.tech.join(', ')}`}
  locale="fr_FR"
/>

<svelte:head>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />
  {@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

<section class="relative pt-32 pb-10 sm:pt-40 overflow-hidden">
  <AnimatedBackground variant="cube" />
  <div class="container relative z-10 max-w-4xl text-center">
    <nav class="fade-in-up text-sm text-slate-500 dark:text-slate-400 mb-5" aria-label="Fil d'Ariane">
      <a href="/fr/services" class="hover:text-purple-600">Services</a> ·
      <a href={`/fr/services/${service.slug}`} class="hover:text-purple-600">{title}</a> · {city.name}
    </nav>
    <div class={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white text-2xl shadow-lg fade-in-up`}><i class={service.icon}></i></div>
    <h1 class="fade-in-up mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]" style="animation-delay: 0.1s">
      {title} <span class="text-gradient">{city.in}</span>
    </h1>
    <p class="fade-in-up mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed" style="animation-delay: 0.2s">{city.blurb}</p>
    <div class="fade-in-up mt-7 flex flex-wrap gap-3 justify-center" style="animation-delay: 0.3s">
      <a href="/contact" class="btn-primary-gradient shine"><i class="fa-solid fa-paper-plane"></i> Demander un devis</a>
      <a href={`/fr/services/${service.slug}`} class="btn-secondary-light">Détails du service</a>
    </div>
  </div>
</section>

<section class="relative py-10">
  <div class="container max-w-4xl">
    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{title} : cas d'usage {city.in}</h2>
    <p class="text-slate-600 dark:text-slate-300 mb-6">Voici comment ce service s'applique aux secteurs les plus présents {city.in}.</p>
    <div class="space-y-4">
      {#each citySectors as s}
        <div class="glass-card p-6">
          <h3 class="font-bold text-slate-900 dark:text-white first-letter:uppercase">{s.label}</h3>
          <p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">{useCase(service.slug, s)}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="relative py-10">
  <div class="container max-w-4xl grid md:grid-cols-2 gap-6">
    <div class="glass-card p-6">
      <h2 class="font-bold text-slate-900 dark:text-white mb-3">Ce que vous obtenez</h2>
      <ul class="space-y-2">
        {#each service.deliverables.fr as d}
          <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><i class="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i><span>{d}</span></li>
        {/each}
      </ul>
    </div>
    <div class="glass-card p-6">
      <h2 class="font-bold text-slate-900 dark:text-white mb-3">Déroulement</h2>
      <ol class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
        {#each process as step, i}<li><span class="font-semibold text-slate-800 dark:text-slate-100">{i + 1}. {step.title.fr}</span> — {step.text.fr}</li>{/each}
      </ol>
    </div>
  </div>
</section>

<section class="relative py-10">
  <div class="container max-w-3xl">
    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white text-center mb-6">Questions fréquentes {city.in}</h2>
    <div class="space-y-3">
      {#each faqItems as item}
        <details class="group glass-card p-5">
          <summary class="cursor-pointer list-none flex items-center justify-between gap-4"><h3 class="font-semibold text-slate-900 dark:text-white">{item.q}</h3><i class="fa-solid fa-chevron-down text-xs text-slate-400 group-open:rotate-180 transition-transform"></i></summary>
          <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{item.a}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<section class="relative py-8">
  <div class="container max-w-4xl space-y-6">
    <div>
      <h2 class="text-xl font-extrabold text-slate-900 dark:text-white mb-3">{title} dans d'autres villes</h2>
      <div class="flex flex-wrap gap-2">
        {#each cities.filter((c) => c.slug !== city.slug) as c}<a href={`/fr/services/${service.slug}/${c.slug}`} class="badge-glass hover:shadow-md transition">{c.name}</a>{/each}
      </div>
    </div>
    <div>
      <h2 class="text-xl font-extrabold text-slate-900 dark:text-white mb-3">Autres services {city.in}</h2>
      <div class="flex flex-wrap gap-2">
        {#each services.filter((s) => s.slug !== service.slug) as s}<a href={`/fr/services/${s.slug}/${city.slug}`} class="badge-glass hover:shadow-md transition">{s.title.fr}</a>{/each}
      </div>
    </div>
  </div>
</section>

<CtaBand />
