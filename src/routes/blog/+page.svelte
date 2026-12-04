<script lang="ts">
  import { fly, fade } from 'svelte/transition';
  import LoadingSpinner from '$lib/components/LoadingSpinner.svelte';
  import { t, currentLang } from '$lib/i18n/i18n';
  import AnimatedBackground from '$lib/components/AnimatedBackground.svelte';
  import { tilt3d, reveal } from '$lib/actions/motion';
  import { categories, categoryOf } from '$lib/content/blog';
  import CtaBand from '$lib/components/CtaBand.svelte';

  interface BlogPost {
    slug: string;
    title: { en: string; fr: string };
    excerpt: { en: string; fr: string };
    author: string;
    date: string;
    tags: string[];
    readTime: number;
    image: string;
  }

  export let data: { posts: BlogPost[] };

  // Posts come from the server load: render them directly so they are in the HTML.
  let posts: BlogPost[] = data.posts || [];
  let loading = false;
  let selectedCat = 'all';


  $: sorted = [...posts].sort((x, y) => +new Date(y.date) - +new Date(x.date));
  $: filteredPosts = selectedCat === 'all' ? sorted : sorted.filter((p) => categoryOf(p.tags).id === selectedCat);
  $: featured = selectedCat === 'all' ? filteredPosts[0] : undefined;
  $: rest = featured ? filteredPosts.slice(1) : filteredPosts;
  $: counts = Object.fromEntries(categories.map((c) => [c.id, posts.filter((p) => categoryOf(p.tags).id === c.id).length]));

  function formatDate(dateString: string, lang: string): string {
    const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
    return new Date(dateString).toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
</script>

<svelte:head>
  <title>{$currentLang === 'fr' ? 'Blog — Développement web, e-learning et IA' : 'Blog — Web development, e-learning and AI'} | El Houcine QARA</title>
  <meta
    name="description"
    content={$currentLang === 'fr'
      ? "Guides pratiques sur le développement web, les plateformes e-learning, l'IA et le travail en freelance, par El Houcine QARA."
      : 'Practical guides on web development, e-learning platforms, AI and freelancing, by El Houcine QARA.'}
  />
  <link
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
    rel="stylesheet"
  />
</svelte:head>

<!-- Hero -->
<section class="relative pt-32 pb-12 sm:pt-40 overflow-hidden">
  <AnimatedBackground variant="aurora" />

  <div class="container relative z-10 text-center">
      <div class="badge-glass mb-5 fade-in-up">
        <i class="fa-solid fa-pen-nib text-amber-500"></i>
        {$t('blog.badge')}
      </div>
      <h1
        style="animation-delay: 0.1s"
        class="fade-in-up text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05]"
      >
        {$t('blog.titlePart1')} <span class="text-gradient">{$t('blog.titleHighlight')}</span>
      </h1>
      <p
        style="animation-delay: 0.2s"
        class="fade-in-up mt-5 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
      >
        {$t('blog.subtitle')}
      </p>
  </div>
</section>

<!-- Categories -->
<section class="relative pb-8">
  <div class="container">
    <div class="flex flex-wrap justify-center gap-2">
      <button
        on:click={() => (selectedCat = 'all')}
        class="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 {selectedCat === 'all'
          ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
          : 'bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-white/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700/80'}"
      >
        {$t('blog.filterAll')} ({posts.length})
      </button>
      {#each categories.filter((c) => counts[c.id] > 0) as c}
        <button
          on:click={() => (selectedCat = c.id)}
          class="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 {selectedCat === c.id
            ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
            : 'bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-white/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700/80'}"
        >
          <i class="{c.icon} mr-1.5 text-xs"></i>{c.label[$currentLang]} ({counts[c.id]})
        </button>
      {/each}
    </div>
  </div>
</section>

<!-- Posts -->
<section class="relative pb-24">
  <div class="container">
    {#if loading}
      <div class="flex justify-center items-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    {:else if filteredPosts.length === 0}
      <div class="glass-card p-12 text-center max-w-lg mx-auto">
        <i class="fa-solid fa-file-lines text-5xl text-slate-300 dark:text-slate-600 mb-4"></i>
        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">{$t('blog.noPosts')}</h3>
        <p class="text-slate-600 dark:text-slate-300">{$t('blog.noPostsHint')}</p>
      </div>
    {:else}
      {#if featured}
        {@const fc = categoryOf(featured.tags)}
        <a href="/blog/{featured.slug}" class="group glass-card overflow-hidden lift block mb-8 md:grid md:grid-cols-2">
          <div class="relative h-56 md:h-full min-h-[16rem] overflow-hidden bg-gradient-to-br {fc.gradient}">
            {#if featured.image}
              <img src={featured.image} alt={featured.title[$currentLang] || featured.title.en} class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {:else}
              <div class="absolute inset-0 flex items-center justify-center"><i class="{fc.icon} text-white/90 text-6xl"></i></div>
            {/if}
          </div>
          <div class="p-7 sm:p-9 flex flex-col justify-center">
            <span class="badge-glass self-start mb-3"><i class="fa-solid fa-star text-amber-500"></i> {$currentLang === 'fr' ? 'À la une' : 'Featured'}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {featured.title[$currentLang] || featured.title.en}
            </h2>
            <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{featured.excerpt[$currentLang] || featured.excerpt.en}</p>
            <div class="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>{formatDate(featured.date, $currentLang)}</span><span>·</span>
              <span><i class="fa-solid fa-clock"></i> {featured.readTime} {$t('blog.minRead')}</span>
            </div>
            <span class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">{$t('blog.readMore')} <i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </a>
      {/if}

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each rest as post}
          {@const c = categoryOf(post.tags)}
          <a href="/blog/{post.slug}" class="group glass-card overflow-hidden lift block text-left flex flex-col">
            <div class="relative h-44 overflow-hidden bg-gradient-to-br {c.gradient}">
              {#if post.image}
                <img src={post.image} alt={post.title[$currentLang] || post.title.en} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              {:else}
                <div class="absolute inset-0 flex items-center justify-center"><i class="{c.icon} text-white/90 text-5xl"></i></div>
              {/if}
              <span class="absolute top-3 left-3 badge-glass !text-[10px]">{c.label[$currentLang]}</span>
            </div>
            <div class="p-6 flex-1 flex flex-col">
              <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {post.title[$currentLang] || post.title.en}
              </h2>
              <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">{post.excerpt[$currentLang] || post.excerpt.en}</p>
              <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{formatDate(post.date, $currentLang)}</span>
                <span class="flex items-center gap-1"><i class="fa-solid fa-clock"></i> {post.readTime} {$t('blog.minRead')}</span>
              </div>
            </div>
          </a>
        {/each}
      </div>
    {/if}
  </div>
</section>

<CtaBand />

<style>
  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
