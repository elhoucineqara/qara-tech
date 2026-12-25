<script lang="ts">
  import { page } from '$app/stores';
  import { SITE_URL } from '$lib/config';

  // Props avec valeurs par défaut
  export let title = 'El Houcine QARA - Software Engineer';
  export let description = 'Software Engineer specializing in Laravel, React, Svelte, Node.js. Building scalable web applications with modern technologies. 2+ years experience in enterprise solutions. IT systems, AI, autonomous AI agents (agentic), automation, integrations and maintenance.';
  export let keywords = 'Web Developer, Laravel Developer, React Developer, Node.js, Svelte, TypeScript, Software Engineer, Web Applications, IT Systems, Artificial Intelligence, AI Agents, Agentic AI, Automation, System Integration, Maintenance';
  export let author = 'El Houcine QARA';
  export let image = '/images/og-image.jpg'; // 1200x630, réseaux sociaux
  export let type = 'website';
  export let twitterHandle = '@elhoucineqara';
  export let locale = 'en_US';
  export let noindex = false;
  
  // URL canonique : toujours le domaine principal + le chemin (sans query string),
  // calculée côté serveur pour que Google la voie dans le HTML initial.
  $: currentUrl = `${SITE_URL}${$page.url.pathname === '/' ? '/' : $page.url.pathname}`;
  $: fullImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
</script>

<svelte:head>
  <!-- Primary Meta Tags -->
  <title>{title}</title>
  <meta name="title" content={title} />
  <meta name="description" content={description} />
  <meta name="keywords" content={keywords} />
  <meta name="author" content={author} />
  <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />
  <meta name="language" content={locale.startsWith('fr') ? 'French' : 'English'} />
  <meta name="revisit-after" content="7 days" />
  <meta name="theme-color" content="#2563eb" />
  
  <!-- Open Graph / Facebook / LinkedIn / WhatsApp -->
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={fullImageUrl} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={title} />
  <meta property="og:site_name" content="El Houcine QARA" />
  <meta property="og:locale" content={locale} />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content={twitterHandle} />
  <meta name="twitter:creator" content={twitterHandle} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={fullImageUrl} />
  <meta name="twitter:image:alt" content={title} />
  
  <!-- Instagram / Pinterest -->
  <meta property="og:image:secure_url" content={fullImageUrl} />
  <meta property="og:image:type" content="image/jpeg" />
  
  <!-- Telegram -->
  <meta property="telegram:channel" content={twitterHandle} />
  
  
  <!-- Site name for Google (shown instead of the bare domain), home page only -->
  {#if $page.url.pathname === '/'}
    {@html `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'El Houcine QARA',
      alternateName: ['El Houcine QARA Portfolio', 'QARA', 'elhoucineqara.com'],
      url: `${SITE_URL}/`
    })}</script>`}
  {/if}

  <!-- Structured Data (JSON-LD) -->
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "El Houcine QARA",
    "url": SITE_URL,
    "image": `${SITE_URL}/images/el-houcine-qara.jpg`,
    "jobTitle": "Software Engineer",
    "description": description,
    "alumniOf": "ENSET Mohammedia",
    "knowsAbout": [
      "Laravel",
      "React",
      "Svelte",
      "Node.js",
      "TypeScript",
      "Software Engineering",
      "Web Development",
      "IT Systems",
      "Artificial Intelligence",
      "AI Agents",
      "Agentic AI",
      "Automation",
      "System Integration",
      "E-learning",
      "PHP",
      "JavaScript",
      "MySQL",
      "PostgreSQL"
    ],
    "sameAs": [
      "https://www.linkedin.com/in/el-houcine-qara-927b07302/",
      "https://github.com/elhoucineqara",
      "https://wa.me/212637446431"
    ]
  })}</script>`}
</svelte:head>

