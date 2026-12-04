<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  import SEO from '$lib/components/SEO.svelte';
  import AnimatedBackground from '$lib/components/AnimatedBackground.svelte';
  import FaqList from '$lib/components/FaqList.svelte';
  import CtaBand from '$lib/components/CtaBand.svelte';
  import { services, why, process, work, about, brand } from '$lib/content/site';
  import { tilt3d } from '$lib/actions/motion';

  const ui = {
    servicesBadge: { en: 'Services', fr: 'Services' },
    servicesTitle: { en: 'What I can build for you', fr: 'Ce que je peux réaliser pour vous' },
    servicesSub: {
      en: 'Seven services, one developer, from the first call to long-term support.',
      fr: "Sept services, un seul développeur, du premier échange au support à long terme."
    },
    learn: { en: 'Details', fr: 'Détails' },
    whyTitle: { en: 'Why work with me', fr: 'Pourquoi travailler avec moi' },
    processTitle: { en: 'How a project works', fr: 'Comment se déroule un projet' },
    workTitle: { en: 'Recent work', fr: 'Réalisations récentes' },
    visit: { en: 'Visit site', fr: 'Voir le site' },
    allWork: { en: 'See all projects', fr: 'Voir tous les projets' },
    aboutBadge: { en: 'Your developer', fr: 'Votre développeur' },
    moreAbout: { en: 'More about me', fr: 'En savoir plus' },
    faqTitle: { en: 'Frequently asked questions', fr: 'Questions fréquentes' },
    quote: { en: 'Request a quote', fr: 'Demander un devis' },
    seeServices: { en: 'See all services', fr: 'Voir les services' },
    chips: {
      en: ['Remote worldwide', 'English · French · Arabic', 'Fixed-price quotes', 'You own the code'],
      fr: ['À distance', 'Français · Anglais · Arabe', 'Devis à prix fixe', 'Le code vous appartient']
    }
  };
</script>

<SEO
  title="IT Services & Custom Software Development — El Houcine QARA"
  description="Custom web applications, e-learning platforms, CRM integrations, e-commerce sites, mobile apps and AI automation. Full stack developer in Morocco working with clients worldwide."
  keywords="IT services, custom software development, web application development, e-learning platform, LMS, CRM integration, e-commerce website, AI automation, Morocco"
/>

<svelte:head>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />
</svelte:head>

<!-- Hero -->
<section class="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
  <AnimatedBackground variant="cube" />
  <div class="container relative z-10 text-center max-w-4xl">
    <div class="badge-glass mb-5 fade-in-up">
      <i class="fa-solid fa-laptop-code text-purple-500"></i>
      {brand.tagline[$currentLang]}
    </div>
    <h1 class="fade-in-up text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]" style="animation-delay: 0.1s">
      {brand.heroTitle[$currentLang]}
    </h1>
    <p class="fade-in-up mt-5 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto" style="animation-delay: 0.2s">
      {brand.heroText[$currentLang]}
    </p>
    <div class="fade-in-up mt-8 flex flex-wrap gap-3 justify-center" style="animation-delay: 0.3s">
      <a href="/contact" class="btn-primary-gradient shine"><i class="fa-solid fa-paper-plane"></i> {ui.quote[$currentLang]}</a>
      <a href="/services" class="btn-secondary-light"><i class="fa-solid fa-layer-group"></i> {ui.seeServices[$currentLang]}</a>
    </div>
    <div class="fade-in-up mt-8 flex flex-wrap gap-2 justify-center" style="animation-delay: 0.4s">
      {#each ui.chips[$currentLang] as chip}
        <span class="badge-glass">{chip}</span>
      {/each}
    </div>
  </div>
</section>

<!-- Services -->
<section class="relative py-16">
  <div class="container">
    <div class="text-center mb-12">
      <span class="badge-glass mb-4"><i class="fa-solid fa-briefcase text-indigo-500"></i> {ui.servicesBadge[$currentLang]}</span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">{ui.servicesTitle[$currentLang]}</h2>
      <p class="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">{ui.servicesSub[$currentLang]}</p>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each services as s}
        <a href={`/services#${s.slug}`} class="group glass-card p-6 lift block" use:tilt3d>
          <div class={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white shadow-lg mb-4`}>
            <i class={s.icon}></i>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">{s.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.tagline[$currentLang]}</p>
          <span class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
            {ui.learn[$currentLang]} <i class="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
          </span>
        </a>
      {/each}
    </div>
  </div>
</section>

<!-- Why -->
<section class="relative py-16">
  <div class="container">
    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-10">{ui.whyTitle[$currentLang]}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {#each why as w}
        <div class="glass-card p-6 text-center lift">
          <i class={`${w.icon} text-3xl text-gradient mb-3`}></i>
          <h3 class="font-bold text-slate-900 dark:text-white">{w.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{w.text[$currentLang]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Process -->
<section class="relative py-16">
  <div class="container">
    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-10">{ui.processTitle[$currentLang]}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {#each process as step, i}
        <div class="glass-card p-6 relative overflow-hidden">
          <div class="text-5xl font-extrabold text-gradient opacity-60">0{i + 1}</div>
          <h3 class="mt-2 font-bold text-slate-900 dark:text-white">{step.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{step.text[$currentLang]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Work -->
<section class="relative py-16">
  <div class="container">
    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-10">{ui.workTitle[$currentLang]}</h2>
    <div class="grid md:grid-cols-3 gap-6">
      {#each work as w}
        <article class="glass-card overflow-hidden lift flex flex-col">
          <img src={w.image} alt={w.title} loading="lazy" class="w-full h-44 object-cover object-top bg-slate-100 dark:bg-slate-800" />
          <div class="p-6 flex-1 flex flex-col">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 flex-1">{w.text[$currentLang]}</p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              {#each w.tags as tag}<span class="badge-glass text-xs">{tag}</span>{/each}
            </div>
            <a href={w.url} target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
              {ui.visit[$currentLang]} <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>
        </article>
      {/each}
    </div>
    <div class="text-center mt-8"><a href="/projects" class="btn-secondary-light">{ui.allWork[$currentLang]}</a></div>
  </div>
</section>

<!-- About (short) -->
<section class="relative py-16">
  <div class="container">
    <div class="glass-card p-8 sm:p-10 grid md:grid-cols-3 gap-8 items-center">
      <div class="flex justify-center">
        <img src="/images/el-houcine-qara.jpg" alt="El Houcine QARA" width="220" height="220" loading="lazy" class="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover ring-4 ring-purple-300/40" />
      </div>
      <div class="md:col-span-2">
        <span class="badge-glass mb-3"><i class="fa-solid fa-user text-purple-500"></i> {ui.aboutBadge[$currentLang]}</span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{about.title[$currentLang]}</h2>
        <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{about.intro[$currentLang]}</p>
        <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{about.current[$currentLang]}</p>
        <div class="mt-4 flex flex-wrap gap-2">
          {#each ['Laravel', 'Node.js', 'SvelteKit', 'React', 'MySQL', 'MongoDB', 'OpenAI'] as tech}
            <span class="badge-glass text-xs">{tech}</span>
          {/each}
        </div>
        <a href="/about" class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
          {ui.moreAbout[$currentLang]} <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="relative py-16">
  <div class="container">
    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-10">{ui.faqTitle[$currentLang]}</h2>
    <FaqList limit={4} />
  </div>
</section>

<CtaBand />
