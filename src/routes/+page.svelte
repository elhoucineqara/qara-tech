<script lang="ts">
  import Portrait from '$lib/components/Portrait.svelte';
  import { currentLang } from '$lib/i18n/i18n';
  import SEO from '$lib/components/SEO.svelte';
  import FaqList from '$lib/components/FaqList.svelte';
  import LivePreview from '$lib/components/LivePreview.svelte';
  import CtaBand from '$lib/components/CtaBand.svelte';
  import HeroArt from '$lib/components/HeroArt.svelte';
  import { services, why, process, work, about, brand } from '$lib/content/site';
  import { BLOG_URL, LEARN_URL, SHOP_URL } from '$lib/config';

  export let data;

  function pick(field: Record<string, string> | undefined, lang: string): string {
    return (field && (field[lang] || field.fr || field.en || Object.values(field)[0])) || '';
  }
  function fmtDate(iso: string, lang: string): string {
    return new Date(iso).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  const ui = {
    servicesBadge: { en: 'Services', fr: 'Services' },
    servicesTitle: { en: 'What I can build for you', fr: 'Ce que je peux réaliser pour vous' },
    servicesSub: {
      en: 'Seven services, one point of contact, from the first call to long-term support.',
      fr: "Sept services, un seul interlocuteur, du premier échange au support à long terme."
    },
    learn: { en: 'Details', fr: 'Détails' },
    whyTitle: { en: 'Why work with me', fr: 'Pourquoi travailler avec moi' },
    processTitle: { en: 'How a project works', fr: 'Comment se déroule un projet' },
    howTitle: { en: 'How I work', fr: 'Comment je travaille' },
    workTitle: { en: 'Recent work', fr: 'Réalisations récentes' },
    visit: { en: 'Visit site', fr: 'Voir le site' },
    allWork: { en: 'See all projects', fr: 'Voir tous les projets' },
    aboutBadge: { en: 'Your contact', fr: 'Votre interlocuteur' },
    moreAbout: { en: 'More about me', fr: 'En savoir plus' },
    faqTitle: { en: 'Frequently asked questions', fr: 'Questions fréquentes' },
    quote: { en: 'Request a quote', fr: 'Demander un devis' },
    seeServices: { en: 'See all services', fr: 'Voir les services' },
    articlesBadge: { en: 'From the blog', fr: 'Du blog' },
    articlesTitle: { en: 'Latest articles', fr: 'Derniers articles' },
    articlesSub: {
      en: 'Practical guides on web projects, e-learning and AI, written from real projects.',
      fr: "Des guides pratiques sur les projets web, l'e-learning et l'IA, issus de projets réels."
    },
    allArticles: { en: 'See all articles', fr: 'Voir tous les articles' },
    minRead: { en: 'min read', fr: 'min de lecture' },
    sitesBadge: { en: 'My sites', fr: 'Mes sites' },
    sitesTitle: { en: 'Blog, courses and shop', fr: 'Blog, formations et boutique' },
    sitesSub: {
      en: 'Each one has its own site, all built and maintained by me.',
      fr: 'Chacun a son propre site, tous conçus et maintenus par moi.'
    },
    sites: [
      {
        href: BLOG_URL,
        icon: 'fa-solid fa-pen-nib',
        tile: 'bg-violet-600',
        title: { en: 'Blog', fr: 'Blog' },
        text: {
          en: 'Practical articles on web development, e-learning and AI.',
          fr: "Articles pratiques sur le développement web, l'e-learning et l'IA."
        },
        cta: { en: 'Read the blog', fr: 'Lire le blog' }
      },
      {
        href: LEARN_URL,
        icon: 'fa-solid fa-graduation-cap',
        tile: 'bg-blue-600',
        title: { en: 'Courses', fr: 'Formations' },
        text: {
          en: 'Free Python, JavaScript, Django and IPv4 courses with exercises and quizzes, plus PowerPoint courses to download.',
          fr: 'Cours gratuits de Python, JavaScript, Django et IPv4 avec exercices et quiz, et formations PowerPoint à télécharger.'
        },
        cta: { en: 'See the courses', fr: 'Voir les formations' }
      },
      {
        href: SHOP_URL,
        icon: 'fa-solid fa-cart-shopping',
        tile: 'bg-amber-600',
        title: { en: 'Shop', fr: 'Boutique' },
        text: {
          en: 'Digital services at clear prices: logo, website, mobile app, systems and automation. Order online or on WhatsApp.',
          fr: 'Des services numériques à prix clair : logo, site web, application mobile, systèmes et automatisation. Commande en ligne ou par WhatsApp.'
        },
        cta: { en: 'Visit the shop', fr: 'Visiter la boutique' }
      }
    ],
    chips: {
      en: ['Remote worldwide', 'English · French · Arabic', 'Fixed-price quotes', 'You own the code'],
      fr: ['À distance', 'Français · Anglais · Arabe', 'Devis à prix fixe', 'Le code vous appartient']
    }
  };
</script>

<SEO
  title="IT Services & Custom Software Development - El Houcine QARA"
  description="Custom web applications, e-learning platforms, CRM integrations, e-commerce sites, mobile apps, AI agents (agentic), AI automation, integrations and maintenance. IT systems and AI specialist working with clients worldwide."
  keywords="IT services, custom software development, web application development, e-learning platform, LMS, CRM integration, e-commerce website, AI automation, IT systems, artificial intelligence, AI agents, agentic AI, system integration, maintenance"
/>

<svelte:head>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
  <div class="absolute inset-0 bg-mesh pointer-events-none" aria-hidden="true"></div>
  <div class="container relative grid lg:grid-cols-5 gap-10 items-center">
    <div class="lg:col-span-3">
      <p class="eyebrow fade-in-up">{brand.tagline[$currentLang]}</p>
      <h1 class="fade-in-up mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]" style="animation-delay: 0.1s">
        {brand.heroTitle[$currentLang]}
      </h1>
      <p class="fade-in-up mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl" style="animation-delay: 0.2s">
        {brand.heroText[$currentLang]}
      </p>
      <div class="fade-in-up mt-8 flex flex-wrap gap-3" style="animation-delay: 0.3s">
        <a href="/contact" class="btn-primary-gradient">{ui.quote[$currentLang]}</a>
        <a href="/about#services" class="btn-secondary-light">{ui.seeServices[$currentLang]}</a>
      </div>
      <ul class="fade-in-up mt-8 flex flex-wrap gap-2" style="animation-delay: 0.4s">
        {#each ui.chips[$currentLang] as chip}
          <li class="inline-flex items-center gap-2 rounded-full bg-white/80 dark:bg-slate-800/70 ring-1 ring-slate-200 dark:ring-slate-700 px-3.5 py-1.5 text-sm text-slate-700 dark:text-slate-200 backdrop-blur">
            <i class="fa-solid fa-circle-check text-blue-600 dark:text-blue-400 text-xs"></i>{chip}
          </li>
        {/each}
      </ul>
    </div>
    <div class="lg:col-span-2 fade-in-up" style="animation-delay: 0.3s">
      <HeroArt />
    </div>
  </div>
</section>

<!-- Services -->
<section class="section-alt">
  <div class="container">
    <div class="mb-10">
      <p class="eyebrow">{ui.servicesBadge[$currentLang]}</p>
      <h2 class="section-title mt-2">{ui.servicesTitle[$currentLang]}</h2>
      <p class="section-sub">{ui.servicesSub[$currentLang]}</p>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each services as s}
        <a href={`/about#${s.slug}`} class="group glass-card p-6 lift block hover:border-blue-300 dark:hover:border-blue-700">
          <div class="w-11 h-11 rounded-lg bg-blue-600 flex items-center justify-center text-white mb-4">
            <i class={s.icon}></i>
          </div>
          <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{s.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.tagline[$currentLang]}</p>
          <span class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
            {ui.learn[$currentLang]} <i class="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
          </span>
        </a>
      {/each}
    </div>
  </div>
</section>

<!-- Work -->
<section class="section">
  <div class="container">
    <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
      <h2 class="section-title">{ui.workTitle[$currentLang]}</h2>
      <a href="/about#projects" class="btn-secondary-light">{ui.allWork[$currentLang]}</a>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      {#each work as w}
        <article class="glass-card overflow-hidden flex flex-col">
          <div class="h-44 border-b border-slate-200 dark:border-slate-800">
            <LivePreview url={w.url} image={w.image} title={w.title} embed={w.embed ?? false} />
          </div>
          <div class="p-6 flex-1 flex flex-col">
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{w.title}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 flex-1 leading-relaxed">{w.text[$currentLang]}</p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              {#each w.tags as tag}<span class="badge-tech">{tag}</span>{/each}
            </div>
            <a href={w.url} target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
              {ui.visit[$currentLang]} <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </a>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<!-- How I work (process + why) -->
<section class="section-alt">
  <div class="container">
    <h2 class="section-title mb-10">{ui.howTitle[$currentLang]}</h2>
    <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each process as step, i}
        <li class="glass-card p-6">
          <div class="w-9 h-9 rounded-full bg-blue-600 text-white font-semibold flex items-center justify-center">{i + 1}</div>
          <h3 class="mt-4 font-semibold text-slate-900 dark:text-white">{step.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.text[$currentLang]}</p>
        </li>
      {/each}
    </ol>

    <h3 class="mt-14 mb-6 text-lg font-semibold text-slate-900 dark:text-white">{ui.whyTitle[$currentLang]}</h3>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
      {#each why as w}
        <div class="border-t-2 border-blue-600 pt-4">
          <i class={`${w.icon} text-xl text-blue-600 dark:text-blue-400 mb-3`}></i>
          <h3 class="font-semibold text-slate-900 dark:text-white">{w.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{w.text[$currentLang]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- About (short) + my sites -->
<section class="section">
  <div class="container grid md:grid-cols-3 gap-10 items-center">
    <div class="flex justify-center">
      <Portrait size="w-44 h-44 sm:w-52 sm:h-52" loading="lazy" />
    </div>
    <div class="md:col-span-2">
      <p class="eyebrow">{ui.aboutBadge[$currentLang]}</p>
      <h2 class="section-title mt-2 !text-2xl sm:!text-3xl">{about.title[$currentLang]}</h2>
      <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{about.intro[$currentLang]}</p>
      <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{about.current[$currentLang]}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        {#each ['Laravel', 'Node.js', 'SvelteKit', 'React', 'MySQL', 'MongoDB', 'OpenAI'] as tech}
          <span class="badge-tech">{tech}</span>
        {/each}
      </div>
      <a href="/about" class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
        {ui.moreAbout[$currentLang]} <i class="fa-solid fa-arrow-right text-xs"></i>
      </a>
    </div>
  </div>
  <div class="container mt-16">
    <div class="mb-8">
      <p class="eyebrow">{ui.sitesBadge[$currentLang]}</p>
      <h2 class="section-title mt-2 !text-2xl sm:!text-3xl">{ui.sitesTitle[$currentLang]}</h2>
      <p class="section-sub">{ui.sitesSub[$currentLang]}</p>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      {#each ui.sites as s}
        <a href={s.href} class="group glass-card p-6 lift block hover:border-blue-300 dark:hover:border-blue-700">
          <div class="w-11 h-11 rounded-lg {s.tile} flex items-center justify-center text-white mb-4">
            <i class={s.icon}></i>
          </div>
          <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{s.title[$currentLang]}</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.text[$currentLang]}</p>
          <span class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
            {s.cta[$currentLang]} <i class="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
          </span>
        </a>
      {/each}
    </div>
  </div>
</section>

<!-- Latest articles (content from the blog, visible on the main domain) -->
{#if data.posts && data.posts.length}
  <section class="section-alt">
    <div class="container">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="eyebrow">{ui.articlesBadge[$currentLang]}</p>
          <h2 class="section-title mt-2 !text-2xl sm:!text-3xl">{ui.articlesTitle[$currentLang]}</h2>
          <p class="section-sub">{ui.articlesSub[$currentLang]}</p>
        </div>
        <a href={BLOG_URL} class="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
          {ui.allArticles[$currentLang]} <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each data.posts as post}
          <a href={`${BLOG_URL}/${post.slug}`} class="group glass-card overflow-hidden lift flex flex-col hover:border-blue-300 dark:hover:border-blue-700">
            {#if post.image}
              <img src={`${BLOG_URL}${post.image}`} alt="" loading="lazy" class="w-full h-40 object-cover" />
            {/if}
            <div class="p-6 flex flex-col flex-1">
              <h3 class="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">{pick(post.title, $currentLang)}</h3>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{pick(post.excerpt, $currentLang)}</p>
              <p class="mt-4 text-xs text-slate-500 dark:text-slate-400">{fmtDate(post.date, $currentLang)} · {post.readTime} {ui.minRead[$currentLang]}</p>
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>
{/if}

<!-- FAQ -->
<section class="section">
  <div class="container max-w-3xl">
    <h2 class="section-title mb-8">{ui.faqTitle[$currentLang]}</h2>
    <FaqList limit={4} />
  </div>
</section>

<CtaBand />
