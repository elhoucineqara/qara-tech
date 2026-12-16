<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import ArticleEditor from '$lib/components/ArticleEditor.svelte';
  import BarChart from '$lib/components/BarChart.svelte';
  import StatList from '$lib/components/StatList.svelte';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';
  import type { ArticleStats } from '$lib/server/articles';
  import type { EditableArticle } from '$lib/utils/articles';

  export let data: { article: EditableArticle };

  let tab: 'edit' | 'stats' = 'edit';
  let stats: ArticleStats | null = null;
  let loading = false;
  let error = '';

  const fmt = (n: number) => n.toLocaleString('fr-FR');
  const day = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
  const when = (iso: string) => new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const devices: Record<string, string> = { mobile: 'Mobile', tablet: 'Tablette', desktop: 'Ordinateur' };
  const flag = (code: string) =>
    !code || code === 'XX' || code.length !== 2 ? '🌍' : String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));

  async function loadStats() {
    loading = true;
    error = '';
    try {
      const res = await fetch(`/api/admin/articles/${data.article.slug}/stats`);
      if (res.status === 401) return goto('/admin');
      if (!res.ok) throw new Error();
      stats = (await res.json()).stats;
    } catch {
      error = 'Impossible de charger les statistiques';
    } finally {
      loading = false;
    }
  }

  function open(t: 'edit' | 'stats') {
    tab = t;
    if (t === 'stats' && !stats) loadStats();
  }

  onMount(() => {
    adminPageTitle.set('Article');
    adminPageSubtitle.set(data.article.title.fr);
  });
</script>

<svelte:head><title>{data.article.title.fr} - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<div class="flex flex-wrap items-center justify-between gap-3 mb-5">
  <a href="/admin/articles" class="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"><i class="fa-solid fa-arrow-left"></i> Articles</a>
  <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1 text-sm">
    {#each [['edit', 'Édition', 'fa-pen'], ['stats', 'Statistiques', 'fa-chart-column']] as [k, name, icon]}
      <button type="button" class="px-3 py-1.5 rounded-lg transition {tab === k ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}" on:click={() => open(k === 'stats' ? 'stats' : 'edit')}><i class="fa-solid {icon}"></i> {name}</button>
    {/each}
  </div>
</div>

<div class:hidden={tab !== 'edit'}><ArticleEditor article={data.article} /></div>

{#if tab === 'stats'}
  {#if loading}
    <div class="flex justify-center py-20 text-slate-500">Chargement…</div>
  {:else if error}
    <div class="text-center py-16 text-red-600 dark:text-red-400">{error}</div>
  {:else if stats}
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {#each [
        ['Lectures (total)', stats.views, 'depuis le début'],
        ['30 jours', stats.views30, 'lectures'],
        ['7 jours', stats.views7, 'lectures'],
        ['Lecteurs', stats.readers, 'visiteurs distincts'],
        ['Reviennent', stats.returning, 'ont lu 2 fois ou plus']
      ] as [name, value, sub]}
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
          <span class="text-xs uppercase tracking-wider text-slate-500">{name}</span>
          <p class="text-3xl font-bold text-slate-900 dark:text-white mt-2">{fmt(Number(value))}</p>
          <p class="text-xs text-slate-500 mt-1">{sub}</p>
        </div>
      {/each}
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 mb-6">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Lectures par jour (30 derniers jours)</h3>
      <BarChart values={stats.daily.map((d) => d.views)} labels={stats.daily.map((d) => day(d.day))} unit=" lecture(s)" />
      <div class="flex justify-between text-xs text-slate-500 mt-1"><span>{day(stats.daily[0].day)}</span><span>{day(stats.daily[stats.daily.length - 1].day)}</span></div>
    </div>

    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
      <StatList title="Pays" rows={stats.countries.map((c) => ({ label: `${flag(c.code)} ${c.name}`, n: c.n }))} />
      <StatList title="Sources du trafic" rows={stats.referrers.map((r) => ({ label: r.name, n: r.n }))} />
      <StatList title="Appareils" rows={stats.devices.map((d) => ({ label: devices[d.name] ?? d.name, n: d.n }))} />
      <StatList title="Navigateurs" rows={stats.browsers.map((b) => ({ label: b.name, n: b.n }))} />
      <StatList title="Langue du lecteur" rows={stats.languages.map((l) => ({ label: l.name.toUpperCase(), n: l.n }))} />
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Dernières lectures</h3>
      {#if stats.recent.length === 0}
        <p class="text-sm text-slate-500">Cet article n'a pas encore de lecture enregistrée.</p>
      {:else}
        <ul class="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
          {#each stats.recent as r}
            <li class="py-2 flex flex-wrap items-center justify-between gap-2">
              <span class="text-slate-700 dark:text-slate-200">{flag(r.countryCode)} {r.country}{r.city ? `, ${r.city}` : ''}</span>
              <span class="text-xs text-slate-500">{devices[r.device] ?? r.device} · {r.browser} · {r.referrer} · {when(r.at)}</span>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}
{/if}
