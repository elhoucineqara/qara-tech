<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { BLOG_URL } from '$lib/config';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import SiteTraffic from '$lib/components/SiteTraffic.svelte';
  import type { BlogStats } from '$lib/server/site-stats';

  let stats: BlogStats | null = null;
  let loading = true;
  let error = '';
  let traffic: SiteTraffic;

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch('/api/admin/blog');
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (!res.ok) throw new Error('Failed');
      stats = (await res.json()).stats;
    } catch {
      error = 'Impossible de charger les statistiques du blog';
    } finally {
      loading = false;
    }
  }

  const fmt = (n: number) => n.toLocaleString('fr-FR');
  const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });

  onMount(() => {
    adminPageTitle.set('Blog');
    adminPageSubtitle.set('blog.elhoucineqara.com : articles et lectures');
    adminRefresh.set(async () => {
      await Promise.all([load(), traffic?.reload()]);
    });
    load();
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head>
  <title>Blog - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if loading}
  <div class="flex justify-center py-20 text-slate-500">Chargement…</div>
{:else if error}
  <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
{:else if stats}
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: 'Articles publiés', value: stats.published, sub: `${fmt(stats.draft)} brouillons`, icon: 'fa-file-lines', href: '/admin/articles' },
      { label: 'Mots publiés', value: stats.totalWords, sub: 'tous articles confondus', icon: 'fa-font', href: '/admin/articles' },
      { label: 'Sans image', value: stats.noImage, sub: 'à illustrer', icon: 'fa-image', href: '/admin/articles' },
      { label: 'Thèmes', value: stats.tags.length, sub: 'les plus utilisés ci-dessous', icon: 'fa-tags', href: '/admin/articles' }
    ] as k}
      <a href={k.href} class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 hover:border-blue-500/40 transition block">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{k.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {k.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-3xl font-bold text-slate-900 dark:text-white">{fmt(k.value)}</p>
        <p class="text-xs text-slate-500 mt-1">{k.sub}</p>
      </a>
    {/each}
  </div>

  <div class="grid lg:grid-cols-2 gap-6 mb-8">
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
      <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-1">Articles les plus lus</h2>
      <p class="text-xs text-slate-500 mb-4">30 derniers jours, depuis l'activation du suivi sur le blog.</p>
      {#if stats.topArticles.length === 0}
        <p class="text-sm text-slate-500">Pas encore de lectures enregistrées.</p>
      {:else}
        <ul class="divide-y divide-slate-200 dark:divide-slate-800/80">
          {#each stats.topArticles as a}
            <li class="py-2.5 flex items-center justify-between gap-3">
              <a href={`${BLOG_URL}/${a.slug}`} target="_blank" rel="noopener noreferrer" class="text-sm text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-300 truncate">{a.title}</a>
              <span class="text-sm font-semibold text-slate-900 dark:text-white">{fmt(a.views)}</span>
            </li>
          {/each}
        </ul>
      {/if}
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
      <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Thèmes</h2>
      {#if stats.tags.length === 0}
        <p class="text-sm text-slate-500">Aucun thème.</p>
      {:else}
        <div class="flex flex-wrap gap-2 mb-6">
          {#each stats.tags as t}
            <span class="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 text-sm">{t.tag} <b>{t.count}</b></span>
          {/each}
        </div>
      {/if}
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-2">Derniers articles</h3>
      <ul class="space-y-2">
        {#each stats.latest as a}
          <li class="flex items-center justify-between gap-3 text-sm">
            <span class="truncate text-slate-700 dark:text-slate-200">{a.title}</span>
            <span class="text-xs whitespace-nowrap {a.published ? 'text-slate-500' : 'text-amber-600 dark:text-amber-400'}">{a.published ? date(a.date) : 'brouillon'}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
{/if}

<h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Trafic du blog</h2>
<SiteTraffic bind:this={traffic} site="blog" pagesLabel="Pages les plus lues" />
