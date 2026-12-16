<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import SiteTraffic from '$lib/components/SiteTraffic.svelte';
  import type { LearnStats, LearnerDetail } from '$lib/server/learn-stats';

  let stats: LearnStats | null = null;
  let loading = true;
  let traffic: SiteTraffic;
  let error = '';
  let openId = '';
  let detail: LearnerDetail | null = null;
  let detailLoading = false;

  const typeLabels: Record<string, string> = {
    course_view: 'A ouvert la formation',
    lesson_view: 'A lu la leçon',
    step_done: 'A terminé l\'étape',
    share: 'A partagé'
  };
  const typeIcons: Record<string, string> = {
    course_view: 'fa-book-open',
    lesson_view: 'fa-eye',
    step_done: 'fa-circle-check',
    share: 'fa-share-nodes'
  };
  const deviceNames: Record<string, string> = { mobile: 'Mobile', tablet: 'Tablette', desktop: 'Ordinateur' };
  const top = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]);

  async function toggle(vid: string) {
    if (openId === vid) {
      openId = '';
      return;
    }
    openId = vid;
    detail = null;
    detailLoading = true;
    try {
      const res = await fetch(`/api/admin/learning/${vid}`);
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (res.ok && openId === vid) detail = (await res.json()).detail;
    } finally {
      detailLoading = false;
    }
  }

  async function removeLearner(vid: string) {
    if (!confirm('Supprimer définitivement toutes les données de cet apprenant ? Cette action est irréversible.')) return;
    const res = await fetch(`/api/admin/learning/${vid}`, { method: 'DELETE' });
    if (res.status === 401) return void (await goto('/admin'));
    if (!res.ok) return void alert('Suppression impossible');
    openId = '';
    detail = null;
    await load();
  }

  const names: Record<string, string> = { python: 'Python', javascript: 'JavaScript', django: 'Django' };
  const nets: Record<string, string> = { whatsapp: 'WhatsApp', facebook: 'Facebook', x: 'X', linkedin: 'LinkedIn', copy: 'Lien copié' };
  const name = (c: string) => names[c] ?? c;

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch('/api/admin/learning');
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (!res.ok) throw new Error('Failed');
      stats = (await res.json()).stats;
    } catch {
      error = 'Impossible de charger les statistiques des formations';
    } finally {
      loading = false;
    }
  }

  const date = (iso: string) =>
    new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const flag = (code: string) =>
    !code || code === 'XX' || code.length !== 2
      ? '🌍'
      : String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));

  onMount(() => {
    adminPageTitle.set('Formations');
    adminPageSubtitle.set('Partages, apprenants et cours suivis');
    adminRefresh.set(async () => {
      await Promise.all([load(), traffic?.reload()]);
    });
    load();
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head>
  <title>Formations - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if loading}
  <div class="flex justify-center py-20 text-slate-500 dark:text-slate-400">Chargement…</div>
{:else if error}
  <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
{:else if stats}
  <div class="flex justify-end mb-4"><a href="/admin/learning/formations" class="px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold"><i class="fa-solid fa-pen-to-square mr-1.5"></i>Gérer les formations</a></div>
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: 'Apprenants', value: stats.totals.learners, icon: 'fa-users' },
      { label: 'Partages', value: stats.totals.shares, icon: 'fa-share-nodes' },
      { label: 'Étapes terminées', value: stats.totals.stepsDone, icon: 'fa-circle-check' },
      { label: 'Formations actives', value: stats.totals.courses, icon: 'fa-graduation-cap' }
    ] as kpi}
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{kpi.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {kpi.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-3xl font-bold text-slate-900 dark:text-white">{kpi.value.toLocaleString('fr-FR')}</p>
      </div>
    {/each}
  </div>

  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 mb-8">
    <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><i class="fa-solid fa-share-nodes text-blue-600 dark:text-blue-400"></i>Par formation</h2>
    {#if stats.courses.length === 0}
      <p class="text-slate-500 text-sm">Aucune donnée pour le moment</p>
    {:else}
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <th class="py-2 pr-4">Formation</th><th class="py-2 pr-4">Vues</th><th class="py-2 pr-4">Apprenants</th><th class="py-2 pr-4">Étapes terminées</th><th class="py-2 pr-4">Partages</th><th class="py-2">Détail des partages</th>
            </tr>
          </thead>
          <tbody>
            {#each stats.courses as c}
              <tr class="border-b border-slate-200 dark:border-slate-800/80 last:border-0 text-slate-700 dark:text-slate-200">
                <td class="py-3 pr-4 font-semibold text-slate-900 dark:text-white"><a href="/admin/learning/courses/{c.course}" class="hover:text-blue-600 dark:hover:text-blue-400">{name(c.course)} <i class="fa-solid fa-chart-column text-[10px] text-slate-400"></i></a></td>
                <td class="py-3 pr-4">{c.views}</td>
                <td class="py-3 pr-4">{c.learners}</td>
                <td class="py-3 pr-4">{c.completions}</td>
                <td class="py-3 pr-4 font-bold text-blue-700 dark:text-blue-300">{c.shares}</td>
                <td class="py-3 text-slate-500 dark:text-slate-400">
                  {#each Object.entries(c.sharesByNetwork) as [n, v], i}{i ? ' · ' : ''}{nets[n] ?? n} {v}{:else}-{/each}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>

  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: 'Actifs aujourd\'hui', value: stats.breakdown.activeToday },
      { label: 'Actifs 7 jours', value: stats.breakdown.active7d },
      { label: 'Revenus (2 jours ou plus)', value: stats.breakdown.returning },
      { label: 'Leçons vues en moyenne', value: stats.breakdown.avgLessons }
    ] as k}
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
        <span class="text-xs uppercase tracking-wider text-slate-500">{k.label}</span>
        <p class="text-3xl font-bold text-slate-900 dark:text-white mt-2">{k.value.toLocaleString('fr-FR')}</p>
      </div>
    {/each}
  </div>

  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3"><i class="fa-solid fa-earth-europe text-blue-600 dark:text-blue-400 mr-2"></i>Pays</h3>
      <ul class="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
        {#each stats.breakdown.countries.slice(0, 8) as c}<li class="flex justify-between"><span>{flag(c.code)} {c.code}</span><span class="font-semibold">{c.n}</span></li>{/each}
      </ul>
    </div>
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3"><i class="fa-solid fa-mobile-screen text-blue-600 dark:text-blue-400 mr-2"></i>Appareils</h3>
      <ul class="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
        {#each top(stats.breakdown.devices) as [k, v]}<li class="flex justify-between"><span>{deviceNames[k] ?? 'Inconnu'}</span><span class="font-semibold">{v}</span></li>{/each}
      </ul>
    </div>
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3"><i class="fa-solid fa-globe text-blue-600 dark:text-blue-400 mr-2"></i>Navigateurs et systèmes</h3>
      <ul class="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
        {#each top(stats.breakdown.browsers).slice(0, 4) as [k, v]}<li class="flex justify-between"><span>{k}</span><span class="font-semibold">{v}</span></li>{/each}
        <li class="border-t border-slate-200 dark:border-slate-800 my-1"></li>
        {#each top(stats.breakdown.systems).slice(0, 4) as [k, v]}<li class="flex justify-between"><span>{k}</span><span class="font-semibold">{v}</span></li>{/each}
      </ul>
    </div>
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3"><i class="fa-solid fa-language text-blue-600 dark:text-blue-400 mr-2"></i>Langue du site</h3>
      <ul class="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
        {#each top(stats.breakdown.langs) as [k, v]}<li class="flex justify-between"><span>{k === 'en' ? 'Anglais' : k === 'fr' ? 'Français' : 'Inconnu'}</span><span class="font-semibold">{v}</span></li>{/each}
      </ul>
      <p class="text-[11px] text-slate-500 mt-4">Appareil, navigateur et ville sont enregistrés depuis la mise à jour : les anciens apprenants n'ont pas ces informations.</p>
    </div>
  </div>

  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
    <div class="flex items-center justify-between gap-3 mb-1"><h2 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-users text-blue-600 dark:text-blue-400"></i>Utilisateurs et formations suivies</h2><a href="/api/admin/learning/export" class="text-sm px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"><i class="fa-solid fa-download text-xs mr-1"></i>CSV</a></div>
    <p class="text-xs text-slate-500 mb-4">Apprenants anonymes : un identifiant par navigateur, aucun nom ni email. Cliquez sur une ligne pour voir tout son parcours.</p>
    {#if stats.learners.length === 0}
      <p class="text-slate-500 text-sm">Aucune donnée pour le moment</p>
    {:else}
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <th class="py-2 pr-4">Apprenant</th><th class="py-2 pr-4">Lieu</th><th class="py-2 pr-4">Appareil</th><th class="py-2 pr-4">Formations suivies</th><th class="py-2 pr-4">Leçons</th><th class="py-2 pr-4">Étapes</th><th class="py-2 pr-4">Partages</th><th class="py-2 pr-4">Jours</th><th class="py-2 pr-4">Première visite</th><th class="py-2">Dernière activité</th>
            </tr>
          </thead>
          <tbody>
            {#each stats.learners as l}
              <tr class="border-b border-slate-200 dark:border-slate-800/80 text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/40 {openId === l.vid ? 'bg-slate-800/40' : ''}" on:click={() => toggle(l.vid)}>
                <td class="py-3 pr-4 whitespace-nowrap"><i class="fa-solid fa-chevron-{openId === l.vid ? 'down' : 'right'} text-[10px] text-slate-500 mr-1.5"></i><code class="text-blue-700 dark:text-blue-300">#{l.id}</code></td>
                <td class="py-3 pr-4 whitespace-nowrap">{flag(l.countryCode)} <span class="text-xs text-slate-500">{l.countryCode}</span>{#if l.city}<span class="text-xs text-slate-500 dark:text-slate-400"> · {l.city}</span>{/if}</td>
                <td class="py-3 pr-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{#if l.device || l.browser}{deviceNames[l.device] ?? ''} {l.browser} {l.os}{:else}-{/if}</td>
                <td class="py-3 pr-4">
                  <div class="flex flex-wrap gap-1.5">
                    {#each l.courses as c}<span class="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 text-xs">{name(c.course)} · {c.lessonsViewed} leçons · {c.stepsDone} étapes</span>{/each}
                  </div>
                </td>
                <td class="py-3 pr-4 font-semibold">{l.lessonsViewed}</td>
                <td class="py-3 pr-4 font-semibold">{l.stepsDone}</td>
                <td class="py-3 pr-4">{l.shares}</td>
                <td class="py-3 pr-4">{l.activeDays}</td>
                <td class="py-3 pr-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">{date(l.firstSeen)}</td>
                <td class="py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">{date(l.lastSeen)}</td>
              </tr>
              {#if openId === l.vid}
                <tr class="border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/50">
                  <td colspan="10" class="px-4 py-4">
                    <div class="grid md:grid-cols-3 gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                      <div>Langue : <span class="text-slate-700 dark:text-slate-200">{l.lang === 'en' ? 'Anglais' : l.lang === 'fr' ? 'Français' : 'Inconnue'}</span></div>
                      <div>Événements enregistrés : <span class="text-slate-700 dark:text-slate-200">{l.events}</span></div>
                      <div>Identifiant complet : <code class="text-slate-600 dark:text-slate-300">{l.vid}</code></div>
                    </div>
                    <div class="flex items-center justify-between mb-2">
                      <h4 class="text-sm font-bold text-slate-900 dark:text-white">Parcours récent</h4>
                      <button class="text-xs px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-500/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10" on:click|stopPropagation={() => removeLearner(l.vid)}><i class="fa-solid fa-trash mr-1"></i>Supprimer cet apprenant</button>
                    </div>
                    {#if detailLoading}
                      <p class="text-slate-500 text-sm">Chargement…</p>
                    {:else if detail && detail.vid === l.vid}
                      <ul class="space-y-1.5 max-h-80 overflow-y-auto pr-2">
                        {#each detail.events as e}
                          <li class="flex items-start gap-3 text-sm">
                            <i class="fa-solid {typeIcons[e.type] ?? 'fa-circle'} text-blue-600 dark:text-blue-400 w-4 mt-0.5"></i>
                            <span class="text-slate-700 dark:text-slate-200">{typeLabels[e.type] ?? e.type}
                              <b class="text-slate-900 dark:text-white">{name(e.course)}</b>{#if e.step} <span class="text-slate-500 dark:text-slate-400">/ {e.step}</span>{/if}{#if e.network} <span class="text-slate-500 dark:text-slate-400">via {nets[e.network] ?? e.network}</span>{/if}</span>
                            <span class="ml-auto text-xs text-slate-500 whitespace-nowrap">{date(e.createdAt)}</span>
                          </li>
                        {/each}
                      </ul>
                      {#if detail.total > detail.events.length}<p class="text-xs text-slate-500 mt-2">{detail.events.length} derniers événements sur {detail.total}</p>{/if}
                    {:else}
                      <p class="text-slate-500 text-sm">Détail indisponible</p>
                    {/if}
                  </td>
                </tr>
              {/if}
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
{/if}

<h2 class="text-lg font-bold text-slate-900 dark:text-white mt-10 mb-4">Trafic du site de formations</h2>
<SiteTraffic bind:this={traffic} site="learn" />
