<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import type { VisitorStats } from '$lib/server/visitors';

  let stats: VisitorStats | null = null;
  let loading = true;
  let error = '';
  let days = 30;
  const periods = [
    { v: 7, label: '7 jours' },
    { v: 30, label: '30 jours' },
    { v: 90, label: '90 jours' },
    { v: 0, label: 'Tout' }
  ];
  function setDays(v: number) {
    days = v;
    loadStats();
  }

  async function loadStats() {
    loading = true;
    error = '';
    try {
      const res = await fetch(`/api/admin/visitors?days=${days}`);
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      stats = data.stats;
    } catch {
      error = 'Impossible de charger les statistiques';
    } finally {
      loading = false;
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function flag(code: string) {
    if (!code || code === 'XX' || code.length !== 2) return '🌍';
    return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));
  }

  onMount(() => {
    adminPageTitle.set('Statistiques visiteurs');
    adminPageSubtitle.set('Collection visits');
    adminRefresh.set(loadStats);
    loadStats();
  });

  onDestroy(() => {
    adminRefresh.set(null);
  });
</script>

<svelte:head>
  <title>Visiteurs - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if loading}
      <div class="flex justify-center py-20">
        <svg class="animate-spin h-8 w-8 text-blue-500" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    {:else if error}
      <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
    {:else if stats}
      <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1">
          {#each periods as p}
            <button
              type="button"
              class="px-3.5 py-1.5 text-sm rounded-lg transition {days === p.v ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}"
              on:click={() => setDays(p.v)}>{p.label}</button>
          {/each}
        </div>
        <a
          href={`/api/admin/visitors/export?days=${days}`}
          class="px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          ><i class="fa-solid fa-file-csv mr-2 text-blue-600 dark:text-blue-400"></i>Exporter en CSV</a>
      </div>

      <!-- KPI cards -->
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {#each [
          { label: 'Visites totales', value: stats.totals.visits, icon: 'fa-eye', color: 'from-blue-500 to-blue-500' },
          { label: "Aujourd'hui", value: stats.totals.today, icon: 'fa-calendar-day', color: 'from-blue-500 to-blue-500' },
          { label: 'Visiteurs uniques', value: stats.totals.uniqueVisitors, icon: 'fa-users', color: 'from-blue-500 to-blue-500' },
          { label: 'Pays', value: stats.totals.countries, icon: 'fa-globe', color: 'from-blue-500 to-blue-500' },
          { label: 'Pages par visiteur', value: stats.pagesPerVisitor, icon: 'fa-layer-group', color: 'from-blue-500 to-blue-500' }
        ] as kpi}
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs uppercase tracking-wider text-slate-500">{kpi.label}</span>
              <div class="w-8 h-8 rounded-lg bg-gradient-to-br {kpi.color} flex items-center justify-center">
                <i class="fa-solid {kpi.icon} text-white text-xs"></i>
              </div>
            </div>
            <p class="text-3xl font-bold text-slate-900 dark:text-white">{kpi.value.toLocaleString('fr-FR')}</p>
          </div>
        {/each}
      </div>

      <!-- Daily chart -->
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 mb-8">
        <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
          <i class="fa-solid fa-chart-column text-blue-600 dark:text-blue-400"></i>Visites par jour
        </h2>
        <p class="text-xs text-slate-500 mb-4">Barres : visites. Point : visiteurs uniques du jour.</p>
        {#if stats.daily.length === 0}
          <p class="text-slate-500 text-sm">Aucune donnée pour cette période</p>
        {:else}
          {@const max = Math.max(...stats.daily.map((d) => d.visits), 1)}
          <div class="flex items-end gap-1 h-40 overflow-x-auto pb-1">
            {#each stats.daily as d}
              <div class="group relative flex-1 min-w-[6px] h-full flex flex-col justify-end items-center" title="{d.day} : {d.visits} visites, {d.unique} visiteurs uniques">
                <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 mb-0.5" style="margin-bottom: calc({Math.round((d.unique / max) * 100)}% - 6px)"></div>
                <div class="w-full rounded-t bg-blue-600/80 group-hover:bg-blue-400 transition" style="height: {Math.max(3, Math.round((d.visits / max) * 100))}%"></div>
              </div>
            {/each}
          </div>
          <div class="flex justify-between text-[11px] text-slate-500 mt-2">
            <span>{stats.daily[0].day}</span><span>{stats.daily[stats.daily.length - 1].day}</span>
          </div>
        {/if}
      </div>

      <div class="grid lg:grid-cols-2 gap-6 mb-8">
        <!-- Countries -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <i class="fa-solid fa-earth-africa text-blue-600 dark:text-blue-400"></i>
            Par pays
          </h2>
          {#if stats.byCountry.length === 0}
            <p class="text-slate-500 text-sm">Aucune donnée pour le moment</p>
          {:else}
            <div class="space-y-3">
              {#each stats.byCountry as row}
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="text-lg">{flag(row.countryCode)}</span>
                    <span class="text-slate-700 dark:text-slate-200 truncate">{row.country}</span>
                    <span class="text-xs text-slate-500">{row.countryCode}</span>
                  </div>
                  <div class="flex items-center gap-3 flex-shrink-0">
                    <div class="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        class="h-full rounded-full bg-blue-600"
                        style="width: {Math.round((row.count / stats.totals.visits) * 100)}%"
                      ></div>
                    </div>
                    <span class="text-sm font-semibold text-slate-900 dark:text-white w-8 text-right">{row.count}</span>
                  </div>
                </div>
              {/each}
            </div>
          {/if}
        </div>

        <!-- Pages -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <i class="fa-solid fa-file-lines text-blue-600 dark:text-blue-400"></i>
            Pages visitées
          </h2>
          {#if stats.byPage.length === 0}
            <p class="text-slate-500 text-sm">Aucune donnée pour le moment</p>
          {:else}
            <div class="space-y-2">
              {#each stats.byPage as row}
                <div class="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800/80 last:border-0">
                  <code class="text-sm text-blue-700 dark:text-blue-300">{row.path}</code>
                  <span class="text-sm font-semibold text-slate-600 dark:text-slate-300">{row.count}</span>
                </div>
              {/each}
            </div>
          {/if}
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 mb-8">
        <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <i class="fa-solid fa-arrow-right-to-bracket text-blue-600 dark:text-blue-400"></i>Sources de trafic
        </h2>
        {#if stats.byReferrer.length === 0}
          <p class="text-slate-500 text-sm">Aucune provenance externe enregistrée pour cette période (visites directes ou provenance masquée).</p>
        {:else}
          <div class="grid sm:grid-cols-2 gap-x-8 gap-y-1">
            {#each stats.byReferrer as r}
              <div class="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800/80">
                <span class="text-slate-700 dark:text-slate-200 truncate">{r.host}</span>
                <span class="text-sm font-semibold text-slate-600 dark:text-slate-300 ml-3">{r.count}</span>
              </div>
            {/each}
          </div>
        {/if}
      </div>

      <div class="grid lg:grid-cols-2 gap-6 mb-8">
        <!-- Devices -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Appareils</h2>
          <div class="flex flex-wrap gap-3">
            {#each stats.byDevice as row}
              <div class="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700">
                <div class="text-xs text-slate-500 dark:text-slate-400 capitalize">{row.device}</div>
                <div class="text-xl font-bold text-slate-900 dark:text-white">{row.count}</div>
              </div>
            {/each}
          </div>
        </div>

        <!-- Browsers -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Navigateurs</h2>
          <div class="flex flex-wrap gap-3">
            {#each stats.byBrowser as row}
              <div class="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700">
                <div class="text-xs text-slate-500 dark:text-slate-400">{row.browser}</div>
                <div class="text-xl font-bold text-slate-900 dark:text-white">{row.count}</div>
              </div>
            {/each}
          </div>
        </div>
      </div>

      <!-- Recent visits -->
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white">Visites récentes</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 dark:bg-slate-950/50 text-slate-500 dark:text-slate-400 text-left">
              <tr>
                <th class="px-4 py-3 font-medium">Date</th>
                <th class="px-4 py-3 font-medium">Pays</th>
                <th class="px-4 py-3 font-medium">Page</th>
                <th class="px-4 py-3 font-medium">Appareil</th>
                <th class="px-4 py-3 font-medium">Navigateur</th>
                <th class="px-4 py-3 font-medium">Langue</th>
              </tr>
            </thead>
            <tbody>
              {#each stats.recent as visit}
                <tr class="border-t border-slate-200 dark:border-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800/30">
                  <td class="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">{formatDate(visit.createdAt)}</td>
                  <td class="px-4 py-3 text-slate-700 dark:text-slate-200">
                    {flag(visit.countryCode)} {visit.country}
                    {#if visit.city}
                      <span class="text-slate-500 text-xs">· {(() => { try { return decodeURIComponent(visit.city); } catch { return visit.city; } })()}</span>
                    {/if}
                  </td>
                  <td class="px-4 py-3"><code class="text-blue-700 dark:text-blue-300">{visit.path}</code></td>
                  <td class="px-4 py-3 text-slate-600 dark:text-slate-300 capitalize">{visit.device}</td>
                  <td class="px-4 py-3 text-slate-600 dark:text-slate-300">{visit.browser} / {visit.os}</td>
                  <td class="px-4 py-3 text-slate-500 dark:text-slate-400">{visit.language || '-'}</td>
                </tr>
              {:else}
                <tr>
                  <td colspan="6" class="px-4 py-8 text-center text-slate-500">Aucune visite enregistrée</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>
    {/if}
