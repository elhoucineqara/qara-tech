<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import { fmt, dateShort } from '$lib/utils/format';
  import type { CourseRow } from '$lib/server/learn-courses';

  let rows: CourseRow[] = [];
  let loading = true;
  let msg = '';

  async function load() {
    loading = true;
    const res = await fetch('/api/admin/learning/manage');
    if (res.status === 401) return void (await goto('/admin'));
    if (res.ok) rows = (await res.json()).courses;
    loading = false;
  }
  async function toggle(r: CourseRow) {
    await fetch(`/api/admin/learning/manage/${r.slug}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ published: !r.published }) });
    await load();
  }
  async function importJson(e: Event) {
    msg = '';
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const list = Array.isArray(data) ? data : Array.isArray(data.courses) ? data.courses : [data];
      for (const c of list) {
        const res = await fetch('/api/admin/learning/manage', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...c, published: false }) });
        const out = await res.json();
        if (!res.ok) throw new Error(`${c.slug ?? '?'} : ${out.error}`);
      }
      msg = `${list.length} formation${list.length > 1 ? 's' : ''} importée${list.length > 1 ? 's' : ''} (en brouillon)`;
      await load();
    } catch (err) {
      msg = 'Import impossible : ' + (err as Error).message;
    }
    (e.target as HTMLInputElement).value = '';
  }

  onMount(() => {
    adminPageTitle.set('Formations');
    adminPageSubtitle.set('Créer et modifier les cours du site de formations');
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head><title>Gérer les formations - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<div class="flex flex-wrap items-center gap-3 mb-6">
  <a href="/admin/learning" class="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"><i class="fa-solid fa-arrow-left mr-1.5"></i>Statistiques</a>
  <div class="ml-auto flex gap-2">
    <label class="cursor-pointer px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300"><i class="fa-solid fa-file-import mr-1.5"></i>Importer un JSON<input type="file" accept="application/json" class="hidden" on:change={importJson} /></label>
    <a href="/admin/learning/formations/new" class="px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold"><i class="fa-solid fa-plus mr-1.5"></i>Nouvelle formation</a>
  </div>
</div>
{#if msg}<p class="text-sm mb-4 text-slate-600 dark:text-slate-300">{msg}</p>{/if}

<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
  {#if loading}
    <p class="text-slate-500 text-sm">Chargement…</p>
  {:else if rows.length === 0}
    <p class="text-slate-500 text-sm">Aucune formation en base. Créez-en une ou importez un fichier JSON.</p>
  {:else}
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead><tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800"><th class="py-2 pr-4">Formation</th><th class="py-2 pr-4">Modules</th><th class="py-2 pr-4">Leçons</th><th class="py-2 pr-4">Questions</th><th class="py-2 pr-4">Durée</th><th class="py-2 pr-4">Statut</th><th class="py-2 pr-4">Modifiée</th><th class="py-2"></th></tr></thead>
        <tbody>
          {#each rows as r}
            <tr class="border-b border-slate-200 dark:border-slate-800/80 last:border-0 text-slate-700 dark:text-slate-200">
              <td class="py-3 pr-4 font-semibold text-slate-900 dark:text-white"><a href="/admin/learning/formations/{r.slug}">{r.title}</a></td>
              <td class="py-3 pr-4">{r.modules}</td><td class="py-3 pr-4">{r.lessons}</td><td class="py-3 pr-4">{r.questions}</td><td class="py-3 pr-4">{fmt(r.minutes)} min</td>
              <td class="py-3 pr-4"><button class="px-2 py-0.5 rounded-full text-xs {r.published ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}" on:click={() => toggle(r)}>{r.published ? 'Publiée' : 'Brouillon'}</button></td>
              <td class="py-3 pr-4 text-slate-500">{dateShort(r.updatedAt)}</td>
              <td class="py-3 text-right"><a class="text-blue-600 dark:text-blue-400" href="/admin/learning/formations/{r.slug}">Modifier</a> · <a class="text-slate-500" href="/admin/learning/courses/{r.slug}">Stats</a></td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>
