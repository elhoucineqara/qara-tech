<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import BarChart from '$lib/components/BarChart.svelte';
  import StatList from '$lib/components/StatList.svelte';
  import { fmt, dayLabel, flag } from '$lib/utils/format';
  import type { CourseDetail } from '$lib/server/learn-stats';

  const names: Record<string, string> = { python: 'Python', javascript: 'JavaScript', django: 'Django' };
  const nets: Record<string, string> = { whatsapp: 'WhatsApp', facebook: 'Facebook', x: 'X', linkedin: 'LinkedIn', copy: 'Lien copié', other: 'Autre' };
  const deviceNames: Record<string, string> = { mobile: 'Mobile', tablet: 'Tablette', desktop: 'Ordinateur' };

  let d: CourseDetail | null = null;
  let loading = true;
  let error = '';
  $: course = $page.params.course;
  $: label = names[course] ?? course;

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch(`/api/admin/learning/courses/${course}`);
      if (res.status === 401) return void (await goto('/admin'));
      if (!res.ok) throw new Error();
      d = (await res.json()).detail;
    } catch {
      error = 'Impossible de charger les statistiques de la formation';
    } finally {
      loading = false;
    }
  }

  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

  onMount(() => {
    adminPageTitle.set(`Formation : ${label}`);
    adminPageSubtitle.set('Leçons, progression et partages');
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head><title>{label} - Formations - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<a href="/admin/learning" class="inline-block text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white mb-4"><i class="fa-solid fa-arrow-left mr-1.5"></i>Toutes les formations</a>

{#if loading}
  <div class="flex justify-center py-20 text-slate-500 dark:text-slate-400">Chargement…</div>
{:else if error}
  <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
{:else if d}
  <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
    {#each [
      ['Ouvertures', d.totals.views],
      ['Apprenants', d.totals.learners],
      ['Étapes terminées', d.totals.stepsDone],
      ['Partages', d.totals.shares],
      ['Revenus (2 jours ou plus)', d.totals.returning]
    ] as [k, v]}
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
        <span class="text-xs uppercase tracking-wider text-slate-500">{k}</span>
        <p class="text-3xl font-bold text-slate-900 dark:text-white mt-2">{fmt(Number(v))}</p>
      </div>
    {/each}
  </div>

  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 mb-8">
    <h2 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Activité des 30 derniers jours (apprenants par jour)</h2>
    <BarChart values={d.daily.map((x) => x.learners)} labels={d.daily.map((x) => dayLabel(x.day))} />
  </div>

  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 mb-8">
    <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-1">Par leçon</h2>
    <p class="text-xs text-slate-500 mb-4">Lecteurs uniques par leçon et part qui termine l'étape : repère les leçons où les apprenants décrochent.</p>
    {#if d.steps.length === 0}
      <p class="text-slate-500 text-sm">Aucune leçon lue pour le moment.</p>
    {:else}
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <th class="py-2 pr-4">Leçon</th><th class="py-2 pr-4">Lecteurs</th><th class="py-2 pr-4">Lectures</th><th class="py-2 pr-4">Terminée par</th><th class="py-2">Taux</th>
            </tr>
          </thead>
          <tbody>
            {#each d.steps as s}
              <tr class="border-b border-slate-200 dark:border-slate-800/80 last:border-0 text-slate-700 dark:text-slate-200">
                <td class="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{s.step}</td>
                <td class="py-2.5 pr-4">{s.viewers}</td>
                <td class="py-2.5 pr-4">{s.views}</td>
                <td class="py-2.5 pr-4">{s.doners}</td>
                <td class="py-2.5 w-40">
                  <div class="flex items-center gap-2">
                    <div class="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-800"><div class="h-full rounded-full bg-blue-600" style="width:{Math.min(100, pct(s.doners, s.viewers))}%"></div></div>
                    <span class="text-xs w-9 text-right">{pct(s.doners, s.viewers)}%</span>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>

  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
    <StatList title="Partages par réseau" rows={Object.entries(d.sharesByNetwork).map(([k, n]) => ({ label: nets[k] ?? k, n })).sort((a, b) => b.n - a.n)} />
    <StatList title="Pays" rows={d.countries.map((c) => ({ label: `${flag(c.code)} ${c.code}`, n: c.n }))} />
    <StatList title="Appareils" rows={Object.entries(d.devices).map(([k, n]) => ({ label: deviceNames[k] ?? k, n })).sort((a, b) => b.n - a.n)} />
    <StatList title="Langue" rows={Object.entries(d.langs).map(([k, n]) => ({ label: k === 'en' ? 'Anglais' : k === 'fr' ? 'Français' : k, n })).sort((a, b) => b.n - a.n)} />
  </div>
{/if}
