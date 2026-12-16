<script lang="ts">
  import Portrait from '$lib/components/Portrait.svelte';
  import { reveal } from '$lib/actions/motion';
  import { t } from '$lib/i18n/i18n';
  import { currentLang } from '$lib/i18n/i18n';
  import { about } from '$lib/content/site';
  import CtaBand from '$lib/components/CtaBand.svelte';
  import ServicesSection from '$lib/components/ServicesSection.svelte';
  import ProjectsSection from '$lib/components/ProjectsSection.svelte';
  import { services } from '$lib/content/site';
  import { SITE_URL } from '$lib/config';

  const aboutUi = {
    bio: { en: 'Background', fr: 'Parcours' },
    exp: { en: 'Experience', fr: 'Expérience' },
    edu: { en: 'Education', fr: 'Formation' },
    skills: { en: 'Skills', fr: 'Compétences' },
    langs: { en: 'Languages', fr: 'Langues' }
  };
  const secUi = {
    nav: { en: 'On this page', fr: 'Sur cette page' },
    about: { en: 'About', fr: 'À propos' },
    services: { en: 'Services', fr: 'Services' },
    projects: { en: 'Projects', fr: 'Projets' },
    background: { en: 'Background and skills', fr: 'Parcours et compétences' },
    contact: { en: 'Contact', fr: 'Contact' },
    servicesTitle: { en: 'IT services and custom software', fr: 'Services informatiques et logiciels sur mesure' },
    servicesSub: {
      en: 'From a first prototype to a platform used every day: web applications, e-learning, CRM integrations, AI automation, online shops and mobile apps.',
      fr: "D'un premier prototype à une plateforme utilisée tous les jours : applications web, e-learning, intégrations CRM, automatisation IA, boutiques en ligne et applications mobiles."
    },
    projectsTitle: { en: 'Projects and recent work', fr: 'Projets et réalisations récentes' },
    projectsSub: {
      en: 'Platforms I designed and built: contact centers, e-learning, HR automation and e-commerce.',
      fr: "Des plateformes que j'ai conçues et réalisées : centres de contact, e-learning, automatisation RH et e-commerce."
    },
    quote: { en: 'Ask for a quote', fr: 'Demander un devis' },
    seeServices: { en: 'See my services', fr: 'Voir mes services' }
  };
  $: sectionLinks = [
    { id: 'about', label: secUi.about[$currentLang], icon: 'fa-solid fa-user' },
    { id: 'services', label: secUi.services[$currentLang], icon: 'fa-solid fa-code' },
    { id: 'projects', label: secUi.projects[$currentLang], icon: 'fa-solid fa-folder-open' },
    { id: 'background', label: secUi.background[$currentLang], icon: 'fa-solid fa-graduation-cap' },
    { id: 'contact', label: secUi.contact[$currentLang], icon: 'fa-solid fa-envelope' }
  ];
  const experience = [
    {
      date: { en: 'Feb 2024 - present', fr: 'Fév. 2024 - aujourd’hui' },
      title: { en: 'Systems and AI specialist - HARX Contact Center', fr: 'Spécialiste systèmes et IA - HARX Contact Center' },
      text: {
        en: 'Cloud contact-center platform: real-time calls (WebRTC, VoIP, ACD), CRM integrations (Zoho, Google), AI call and sentiment analysis with OpenAI, React admin dashboard. Stack: Laravel, React, Svelte, Node.js, MySQL, MongoDB.',
        fr: "Plateforme de centre de contact cloud : appels temps réel (WebRTC, VoIP, ACD), intégrations CRM (Zoho, Google), analyse d'appels et de sentiment par OpenAI, tableau de bord React. Stack : Laravel, React, Svelte, Node.js, MySQL, MongoDB."
      }
    },
    {
      date: { en: 'Feb - Oct 2024', fr: 'Fév. - oct. 2024' },
      title: { en: 'Web platforms - Dar Al-Ilm LMS', fr: 'Plateformes web - LMS Dar Al-Ilm' },
      text: {
        en: 'Multi-company learning management system: courses with video lessons, assessments and certifications, role-based access, progress dashboards and learner reporting.',
        fr: "Learning Management System multi-entreprises : cours avec leçons vidéo, évaluations et certifications, accès par rôles, tableaux de bord de progression et reporting des apprenants."
      }
    },
    {
      date: { en: 'Mar - Apr 2023', fr: 'Mars - avr. 2023' },
      title: { en: 'Systems - HR automation project', fr: 'Systèmes - projet d’automatisation RH' },
      text: {
        en: 'HR system automating onboarding, leave approval workflows, payroll calculation and performance reviews.',
        fr: "Système RH automatisant l'onboarding, les demandes et approbations de congés, le calcul de la paie et l'évaluation des performances."
      }
    }
  ];
  const education = [
    {
      date: '2025 - 2026',
      title: { en: 'Master’s degree in Digital Transformation of Educational Processes and Skills Engineering', fr: 'Master en Transformation Numérique des Processus Éducatifs et Ingénierie des Compétences' },
      text: { en: 'ENSET Mohammedia (École Normale Supérieure de l’Enseignement Technique), Hassan II University of Casablanca.', fr: 'ENSET Mohammedia (École Normale Supérieure de l’Enseignement Technique), Université Hassan II de Casablanca.' }
    },
    {
      date: '2023 - 2024',
      title: { en: 'Professional bachelor’s degree in Computer Systems Engineering and Web Technologies', fr: 'Licence professionnelle en Ingénierie des Systèmes Informatiques et Technologies Web' },
      text: { en: 'EST Sidi Bennour (École Supérieure de Technologie), Chouaib Doukkali University, El Jadida.', fr: 'EST Sidi Bennour (École Supérieure de Technologie), Université Chouaib Doukkali, El Jadida.' }
    },
    {
      date: '2021 - 2023',
      title: { en: 'Specialised technician diploma in Digital Development, Web Full Stack', fr: 'Diplôme de technicien spécialisé en Développement Digital, option Web Full Stack' },
      text: { en: 'OFPPT, ISTA Taourirt (Institut Spécialisé de Technologie Appliquée).', fr: 'OFPPT, ISTA Taourirt (Institut Spécialisé de Technologie Appliquée).' }
    },
    {
      date: '2019 - 2020',
      title: { en: 'Fundamental bachelor’s degree in Physical Sciences, option Electronics', fr: 'Licence fondamentale en Sciences de la Matière Physique, option Électronique' },
      text: { en: 'Faculty of Sciences Aïn Chock, Hassan II University of Casablanca.', fr: 'Faculté des Sciences Aïn Chock, Université Hassan II de Casablanca.' }
    },
    {
      date: '2015 - 2016',
      title: { en: 'Baccalaureate in Physical Sciences', fr: 'Baccalauréat Sciences Physiques' },
      text: { en: 'Lycée Ibn Khaldoun, Bouknika.', fr: 'Lycée Ibn Khaldoun, Bouknika.' }
    }
  ];

  $: contacts = [
    {
      icon: 'fa-solid fa-envelope',
      label: $t('about.page.labels.email'),
      value: 'elhoucineqara114@gmail.com',
      href: 'mailto:elhoucineqara114@gmail.com',
      color: 'from-blue-400 to-blue-500'
    },
    {
      icon: 'fa-solid fa-phone',
      label: $t('about.page.labels.phone'),
      value: '+212 637 446 431',
      href: 'tel:+212637446431',
      color: 'from-blue-400 to-blue-500'
    },
    {
      icon: 'fa-brands fa-whatsapp',
      label: $t('about.page.labels.whatsapp'),
      value: $t('about.page.labels.whatsappValue'),
      href: 'https://wa.me/212637446431',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'fa-brands fa-linkedin-in',
      label: $t('about.page.labels.linkedin'),
      value: 'el-houcine-qara',
      href: 'https://www.linkedin.com/in/el-houcine-qara-927b07302/',
      color: 'from-blue-400 to-blue-500'
    },
    {
      icon: 'fa-brands fa-github',
      label: $t('about.page.labels.github'),
      value: '@elhoucineqara',
      href: 'https://github.com/elhoucineqara',
      color: 'from-slate-600 to-slate-800'
    },
    {
      icon: 'fa-solid fa-location-dot',
      label: $t('about.page.labels.location'),
      value: $t('about.page.remote'),
      href: '#',
      color: 'from-blue-400 to-blue-500'
    }
  ];

  $: highlights = [
    { icon: 'fa-solid fa-code', label: $t('about.page.highlights.cleanCode'), value: $t('about.page.highlights.cleanCodeValue') },
    { icon: 'fa-solid fa-rocket', label: $t('about.page.highlights.performance'), value: $t('about.page.highlights.performanceValue') },
    { icon: 'fa-solid fa-users', label: $t('about.page.highlights.teamWork'), value: $t('about.page.highlights.teamWorkValue') },
    { icon: 'fa-solid fa-graduation-cap', label: $t('about.page.highlights.learning'), value: $t('about.page.highlights.learningValue') }
  ];
</script>

<svelte:head>
  <title>{$currentLang === 'fr' ? 'À propos, services et projets | El Houcine QARA' : 'About, services and projects | El Houcine QARA'}</title>
  <meta
    name="description"
    content={$currentLang === 'fr'
      ? "El Houcine QARA, systèmes et IA : parcours, services (applications web, e-learning, CRM, IA, e-commerce), projets réalisés et contact."
      : 'El Houcine QARA, systems and AI: background, services (web apps, e-learning, CRM, AI, e-commerce), delivered projects and contact.'}
  />
  <link rel="alternate" hreflang="en" href={`${SITE_URL}/about`} />
  <link rel="alternate" hreflang="fr" href={`${SITE_URL}/fr/about`} />
  <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/about`} />
  <link
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
    rel="stylesheet"
  />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': services.map((s) => ({
      '@type': 'Service',
      name: s.title.en,
      description: s.description.en,
      url: `${SITE_URL}/about#services`,
      provider: { '@type': 'Person', name: 'El Houcine QARA', url: SITE_URL },
      areaServed: 'Worldwide'
    }))
  })}<\/script>`}
</svelte:head>

<!-- Hero -->
<section id="about" class="relative pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden scroll-mt-24">
  <div class="absolute inset-0 bg-mesh pointer-events-none" aria-hidden="true"></div>

  <div class="container relative z-10">
    <div class="grid lg:grid-cols-5 gap-12 items-center">
      <!-- Avatar -->
      <div class="lg:col-span-2 flex justify-center">
        <div class="fade-in-up flex flex-col items-center gap-4">
          <Portrait />
          <div class="mt-8 text-center">
            <p class="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
              <span class="text-slate-900 dark:text-white">El Houcine</span>
              <span class="bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">QARA</span>
            </p>
            <div class="mt-3 flex items-center justify-center gap-2" aria-hidden="true">
              <span class="h-px w-8 bg-gradient-to-r from-transparent to-blue-500/60"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span class="h-px w-8 bg-gradient-to-l from-transparent to-blue-500/60"></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="lg:col-span-3 text-center lg:text-left">
          <p class="eyebrow fade-in-up">{$t('about.page.badge')}</p>

          <h1
            style="animation-delay: 0.1s"
            class="fade-in-up whitespace-nowrap text-[clamp(1.3rem,6.2vw,2.75rem)] lg:text-[clamp(1.75rem,3.4vw,3.25rem)] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05]"
          >
            {$t('about.page.titlePart1')} <span class="text-gradient">{$t('about.page.titlePart2')}</span>
          </h1>

          <p
            style="animation-delay: 0.2s"
            class="fade-in-up mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            {$t('about.page.introPart2')}
          </p>

          <div
            style="animation-delay: 0.4s"
            class="fade-in-up mt-6 flex flex-wrap gap-2 justify-center lg:justify-start"
          >
            <span class="badge-glass"><i class="fa-solid fa-language text-blue-500"></i> {$t('about.page.languages')}</span>
            <span class="badge-glass"><i class="fa-solid fa-briefcase text-blue-500"></i> {$t('about.page.remote')}</span>
          </div>

          <div
            style="animation-delay: 0.5s"
            class="fade-in-up mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <a href="/contact" class="btn-primary-gradient shine">
              <i class="fa-solid fa-paper-plane"></i>
              {$t('common.getInTouch')}
            </a>
            <a href="#services" class="btn-secondary-light">
              <i class="fa-solid fa-code"></i>
              {secUi.seeServices[$currentLang]}
            </a>
            <a href="#projects" class="btn-secondary-light">
              <i class="fa-solid fa-folder-open"></i>
              {$t('common.viewProjects')}
            </a>
          </div>
      </div>
    </div>
  </div>
</section>

<!-- Highlights -->
<section class="relative py-12">
  <div class="container">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {#each highlights as h, i}
        <div
          class="glass-card p-5 text-center reveal-scale lift cursor-default"
          use:reveal={{ delay: i * 100 }}
        >
          <i class="{h.icon} text-3xl text-gradient mb-2"></i>
          <div class="text-sm font-bold text-slate-900 dark:text-white mt-2">{h.label}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-1">{h.value}</div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Section navigation -->
<div class="sticky top-[4.5rem] z-30 border-y border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
  <nav class="container flex gap-2 overflow-x-auto py-2.5" aria-label={secUi.nav[$currentLang]}>
    {#each sectionLinks as l}
      <a href={`#${l.id}`} class="shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition">
        <i class="{l.icon} text-xs text-blue-500"></i>{l.label}
      </a>
    {/each}
  </nav>
</div>

<!-- Services -->
<section id="services" class="relative pt-16 scroll-mt-32">
  <div class="container max-w-4xl mb-10">
    <p class="eyebrow">{secUi.services[$currentLang]}</p>
    <h2 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{secUi.servicesTitle[$currentLang]}</h2>
    <p class="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{secUi.servicesSub[$currentLang]}</p>
    <nav class="mt-6 flex flex-wrap gap-2" aria-label="Services">
      {#each services as s}
        <a href={`#${s.slug}`} class="badge-glass hover:shadow-md transition">{s.title[$currentLang]}</a>
      {/each}
    </nav>
  </div>
  <ServicesSection />
</section>

<!-- Projects -->
<section id="projects" class="relative pt-8 scroll-mt-32">
  <div class="container max-w-4xl mb-6">
    <p class="eyebrow">{secUi.projects[$currentLang]}</p>
    <h2 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{secUi.projectsTitle[$currentLang]}</h2>
    <p class="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{secUi.projectsSub[$currentLang]}</p>
  </div>
  <ProjectsSection />
</section>

<!-- Background, experience, skills, education (server-rendered) -->
<section id="background" class="relative py-12 scroll-mt-32">
  <div class="container grid lg:grid-cols-2 gap-8">
    <div class="glass-card p-7">
      <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">{aboutUi.bio[$currentLang]}</h2>
      <p class="text-slate-600 dark:text-slate-300 leading-relaxed">{about.intro[$currentLang]}</p>
      <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{about.current[$currentLang]}</p>
      <h3 class="mt-5 font-bold text-slate-900 dark:text-white">{aboutUi.langs[$currentLang]}</h3>
      <p class="text-sm text-slate-600 dark:text-slate-300">{about.languages[$currentLang]}</p>
    </div>
    <div class="glass-card p-7">
      <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">{aboutUi.skills[$currentLang]}</h2>
      <div class="space-y-3">
        {#each about.skills as g}
          <div>
            <div class="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">{g.group[$currentLang]}</div>
            <div class="mt-1 flex flex-wrap gap-1.5">
              {#each g.items as item}<span class="badge-glass text-xs">{item}</span>{/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
    <div class="glass-card p-7">
      <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">{aboutUi.exp[$currentLang]}</h2>
      <ol class="space-y-4">
        {#each experience as e}
          <li>
            <div class="text-xs font-semibold text-blue-600 dark:text-blue-400">{e.date[$currentLang]}</div>
            <div class="font-bold text-slate-900 dark:text-white">{e.title[$currentLang]}</div>
            <p class="text-sm text-slate-600 dark:text-slate-300">{e.text[$currentLang]}</p>
          </li>
        {/each}
      </ol>
    </div>
    <div class="glass-card p-7">
      <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">{aboutUi.edu[$currentLang]}</h2>
      <ol class="space-y-4">
        {#each education as e}
          <li>
            <div class="text-xs font-semibold text-blue-600 dark:text-blue-400">{e.date}</div>
            <div class="font-bold text-slate-900 dark:text-white">{e.title[$currentLang]}</div>
            <p class="text-sm text-slate-600 dark:text-slate-300">{e.text[$currentLang]}</p>
          </li>
        {/each}
      </ol>
    </div>
  </div>
</section>

<!-- Contact Methods -->
<section id="contact" class="relative py-16 scroll-mt-32">
  <div class="container">
    <div class="text-center mb-10">
      <span class="badge-glass mb-4">
        <i class="fa-solid fa-address-card text-blue-500"></i>
        {$t('about.page.contactBadge')}
      </span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
        {$t('about.page.contactTitle')} <span class="text-gradient">{$t('about.page.contactTitleHighlight')}</span>
      </h2>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {#each contacts as c, i}
        <a
          href={c.href}
          target={c.href.startsWith('http') ? '_blank' : null}
          rel="noopener noreferrer"
          class="group glass-card p-5 flex items-center gap-4 reveal lift transition-all"
          use:reveal={{ delay: i * 80 }}
        >
          <div
            class="w-12 h-12 rounded-xl bg-gradient-to-br {c.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform"
          >
            <i class="{c.icon} text-lg"></i>
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">{c.label}</div>
            <div class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{c.value}</div>
          </div>
          <i
            class="fa-solid fa-arrow-right text-slate-400 dark:text-slate-500 group-hover:text-blue-500 group-hover:translate-x-1 transition-all"
          ></i>
        </a>
      {/each}
    </div>
  </div>
</section>

<CtaBand />

<style>
  .typewriter {
    position: relative;
    display: inline-block;
    padding-right: 2px;
    animation: typing 0.9s steps(8) 0.5s both;
  }
  .typewriter::after {
    content: '';
    position: absolute;
    right: 0;
    top: 10%;
    bottom: 10%;
    border-right: 2px solid #2563eb;
    animation: blink 0.75s step-end 0.5s 4 both;
    opacity: 0;
  }
  @keyframes typing {
    from { clip-path: inset(0 100% 0 0); }
    to   { clip-path: inset(0 0 0 0); }
  }
  @keyframes blink {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
  }

  /* Rotating conic gradient ring behind the photo */
  .avatar-conic {
    background: conic-gradient(
      from 0deg,
      rgba(37, 99, 235, 0.0)  0%,
      rgba(37, 99, 235, 0.5)  10%,
      rgba(37, 99, 235, 0.7)  30%,
      rgba(37, 99, 235, 0.7)  50%,
      rgba(6, 182, 212, 0.6)   70%,
      rgba(37, 99, 235, 0.0) 100%
    );
    -webkit-mask: radial-gradient(circle, transparent 58%, black 60%, black 70%, transparent 72%);
            mask: radial-gradient(circle, transparent 58%, black 60%, black 70%, transparent 72%);
    animation: spin-cw 10s linear infinite;
    filter: drop-shadow(0 0 12px rgba(37, 99, 235, 0.45));
  }

  @keyframes spin-cw {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }

  .rotate-cw-slow  { animation: spin-cw 22s linear infinite; }
  .rotate-ccw-slow { animation: spin-ccw 22s linear infinite; }

  @keyframes spin-ccw {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }

  /* Sparkle dots that pop in/out */
  .sparkle {
    box-shadow: 0 0 8px currentColor;
    animation: sparkle 2.4s ease-in-out infinite;
  }
  @keyframes sparkle {
    0%, 100% { transform: scale(0.4); opacity: 0.3; }
    50%      { transform: scale(1.1); opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) {
    .typewriter,
    .typewriter::after,
    .avatar-conic,
    .rotate-cw-slow,
    .rotate-ccw-slow,
    .sparkle { animation: none !important; }
  }
</style>
