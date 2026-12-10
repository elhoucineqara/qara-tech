<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import type { LearnStats } from '$lib/server/learn-stats';

  let stats: LearnStats | null = null;
  let loading = true;
  let error = '';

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
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head>
  <title>Formations - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if loading}
  <div class="flex justify-center py-20 text-slate-400">Chargement…</div>
{:else if error}
  <div class="text-center py-16 text-blue-400">{error}</div>
{:else if stats}
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: 'Apprenants', value: stats.totals.learners, icon: 'fa-users' },
      { label: 'Partages', value: stats.totals.shares, icon: 'fa-share-nodes' },
      { label: 'Étapes terminées', value: stats.totals.stepsDone, icon: 'fa-circle-check' },
      { label: 'Formations actives', value: stats.totals.courses, icon: 'fa-graduation-cap' }
    ] as kpi}
      <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{kpi.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {kpi.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-3xl font-bold text-white">{kpi.value.toLocaleString('fr-FR')}</p>
      </div>
    {/each}
  </div>

  <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 mb-8">
    <h2 class="text-lg font-bold text-white mb-4 flex items-center gap-2"><i class="fa-solid fa-share-nodes text-blue-400"></i>Par formation</h2>
    {#if stats.courses.length === 0}
      <p class="text-slate-500 text-sm">Aucune donnée pour le moment</p>
    {:else}
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-800">
              <th class="py-2 pr-4">Formation</th><th class="py-2 pr-4">Vues</th><th class="py-2 pr-4">Apprenants</th><th class="py-2 pr-4">Étapes terminées</th><th class="py-2 pr-4">Partages</th><th class="py-2">Détail des partages</th>
            </tr>
          </thead>
          <tbody>
            {#each stats.courses as c}
              <tr class="border-b border-slate-800/80 last:border-0 text-slate-200">
                <td class="py-3 pr-4 font-semibold text-white">{name(c.course)}</td>
                <td class="py-3 pr-4">{c.views}</td>
                <td class="py-3 pr-4">{c.learners}</td>
                <td class="py-3 pr-4">{c.completions}</td>
                <td class="py-3 pr-4 font-bold text-blue-300">{c.shares}</td>
                <td class="py-3 text-slate-400">
                  {#each Object.entries(c.sharesByNetwork) as [n, v], i}{i ? ' · ' : ''}{nets[n] ?? n} {v}{:else}-{/each}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>

  <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
    <h2 class="text-lg font-bold text-white mb-1 flex items-center gap-2"><i class="fa-solid fa-users text-blue-400"></i>Utilisateurs et formations suivies</h2>
    <p class="text-xs text-slate-500 mb-4">Apprenants anonymes : un identifiant par navigateur, aucun nom ni email.</p>
    {#if stats.learners.length === 0}
      <p class="text-slate-500 text-sm">Aucune donnée pour le moment</p>
    {:else}
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-800">
              <th class="py-2 pr-4">Apprenant</th><th class="py-2 pr-4">Pays</th><th class="py-2 pr-4">Formations suivies</th><th class="py-2 pr-4">Étapes</th><th class="py-2 pr-4">Première visite</th><th class="py-2">Dernière activité</th>
            </tr>
          </thead>
          <tbody>
            {#each stats.learners as l}
              <tr class="border-b border-slate-800/80 last:border-0 text-slate-200">
                <td class="py-3 pr-4"><code class="text-blue-300">#{l.id}</code></td>
                <td class="py-3 pr-4">{flag(l.countryCode)} <span class="text-xs text-slate-500">{l.countryCode}</span></td>
                <td class="py-3 pr-4">
                  <div class="flex flex-wrap gap-1.5">
                    {#each l.courses as c}<span class="px-2 py-0.5 rounded-full bg-blue-600/20 text-blue-300 text-xs">{name(c.course)} · {c.stepsDone}</span>{/each}
                  </div>
                </td>
                <td class="py-3 pr-4 font-semibold">{l.stepsDone}</td>
                <td class="py-3 pr-4 text-slate-400">{date(l.firstSeen)}</td>
                <td class="py-3 text-slate-400">{date(l.lastSeen)}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
{/if}
