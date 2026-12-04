<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  import SEO from '$lib/components/SEO.svelte';
  import AnimatedBackground from '$lib/components/AnimatedBackground.svelte';
  import FaqList from '$lib/components/FaqList.svelte';
  import CtaBand from '$lib/components/CtaBand.svelte';
  import { services, process, faq } from '$lib/content/site';
  import { SITE_URL } from '$lib/config';

  const ui = {
    badge: { en: 'Services', fr: 'Services' },
    title: { en: 'IT services and custom software', fr: 'Services informatiques et logiciels sur mesure' },
    sub: {
      en: 'From a first prototype to a platform used every day: web applications, e-learning, CRM integrations, AI automation, online shops and mobile apps.',
      fr: "D'un premier prototype à une plateforme utilisée tous les jours : applications web, e-learning, intégrations CRM, automatisation IA, boutiques en ligne et applications mobiles."
    },
    includes: { en: 'What you get', fr: 'Ce que vous obtenez' },
    ideal: { en: 'Ideal for', fr: 'Idéal pour' },
    stack: { en: 'Technologies', fr: 'Technologies' },
    quote: { en: 'Ask for a quote', fr: 'Demander un devis' },
    processTitle: { en: 'How we work together', fr: 'Comment nous travaillons ensemble' },
    faqTitle: { en: 'Frequently asked questions', fr: 'Questions fréquentes' }
  };

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      ...services.map((s) => ({
        '@type': 'Service',
        name: s.title.en,
        description: s.description.en,
        url: `${SITE_URL}/services#${s.slug}`,
        provider: { '@type': 'Person', name: 'El Houcine QARA', url: SITE_URL },
        areaServed: 'Worldwide'
      })),
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q.en,
          acceptedAnswer: { '@type': 'Answer', text: f.a.en }
        }))
      }
    ]
  });
</script>

<SEO
  title={$currentLang === 'fr'
    ? 'Services informatiques — Applications web, e-learning, CRM, IA | El Houcine QARA'
    : 'IT Services — Web Apps, E-learning, CRM, AI Automation | El Houcine QARA'}
  description={$currentLang === 'fr'
    ? "Applications web sur mesure, plateformes e-learning et LMS, intégrations CRM et centres d'appels, automatisation IA, sites e-commerce, applications mobiles et maintenance. Devis à prix fixe."
    : 'Custom web applications, e-learning and LMS platforms, CRM and call-center integrations, AI automation, e-commerce websites, mobile apps and maintenance. Fixed-price quotes.'}
  keywords="custom web application development, LMS development, CRM integration, AI automation, e-commerce website, mobile app development, software maintenance"
  locale={$currentLang === 'fr' ? 'fr_FR' : 'en_US'}
/>

<svelte:head>
  <link rel="alternate" hreflang="en" href={`${SITE_URL}/services`} />
  <link rel="alternate" hreflang="fr" href={`${SITE_URL}/fr/services`} />
  <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/services`} />
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />
  {@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

<section class="relative pt-32 pb-12 sm:pt-40 overflow-hidden">
  <AnimatedBackground variant="cube" />
  <div class="container relative z-10 text-center max-w-3xl">
    <div class="badge-glass mb-5 fade-in-up"><i class="fa-solid fa-briefcase text-purple-500"></i> {ui.badge[$currentLang]}</div>
    <h1 class="fade-in-up text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]" style="animation-delay: 0.1s">
      {ui.title[$currentLang]}
    </h1>
    <p class="fade-in-up mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed" style="animation-delay: 0.2s">{ui.sub[$currentLang]}</p>
    <nav class="fade-in-up mt-8 flex flex-wrap gap-2 justify-center" style="animation-delay: 0.3s" aria-label="Services">
      {#each services as s}
        <a href={`#${s.slug}`} class="badge-glass hover:shadow-md transition">{s.title[$currentLang]}</a>
      {/each}
    </nav>
  </div>
</section>

<section class="relative pb-8">
  <div class="container space-y-8">
    {#each services as s}
      <article id={s.slug} class="glass-card p-6 sm:p-9 scroll-mt-28">
        <div class="flex items-start gap-4">
          <div class={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white text-xl shadow-lg`}>
            <i class={s.icon}></i>
          </div>
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{s.title[$currentLang]}</h2>
            <p class="mt-1 text-purple-700 dark:text-purple-300 font-medium">{s.tagline[$currentLang]}</p>
          </div>
        </div>
        <p class="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed">{s.description[$currentLang]}</p>
        <div class="mt-6 grid md:grid-cols-2 gap-6">
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white mb-3">{ui.includes[$currentLang]}</h3>
            <ul class="space-y-2">
              {#each s.deliverables[$currentLang] as d}
                <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <i class="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i><span>{d}</span>
                </li>
              {/each}
            </ul>
          </div>
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white mb-2">{ui.ideal[$currentLang]}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300">{s.idealFor[$currentLang]}</p>
            <h3 class="font-bold text-slate-900 dark:text-white mt-5 mb-2">{ui.stack[$currentLang]}</h3>
            <div class="flex flex-wrap gap-1.5">
              {#each s.tech as tech}<span class="badge-glass text-xs">{tech}</span>{/each}
            </div>
          </div>
        </div>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="/contact" class="btn-primary-gradient shine inline-flex"><i class="fa-solid fa-paper-plane"></i> {ui.quote[$currentLang]}</a>
          <a href={`${$currentLang === 'fr' ? '/fr' : ''}/services/${s.slug}`} class="btn-secondary-light inline-flex">{$currentLang === 'fr' ? 'Voir le détail' : 'Full details'}</a>
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="relative py-16">
  <div class="container">
    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-10">{ui.processTitle[$currentLang]}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {#each process as step, i}
        <div class="glass-card p-6">
          <div class="text-5xl font-extrabold text-gradient opacity-60">0{i + 1}</div>
          <h3 class="mt-2 font-bold text-slate-900 dark:text-white">{step.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{step.text[$currentLang]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="relative py-8">
  <div class="container">
    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-10">{ui.faqTitle[$currentLang]}</h2>
    <FaqList />
  </div>
</section>

<CtaBand />
