<script lang="ts">
  /** Ranked list with proportional bars: countries, devices, sources... */
  export let title: string;
  export let rows: Array<{ label: string; n: number }> = [];
  export let empty = 'Pas encore de données.';

  $: max = Math.max(1, ...rows.map((r) => r.n));
  $: total = rows.reduce((a, r) => a + r.n, 0) || 1;
</script>

<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
  <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
  {#if rows.length === 0}
    <p class="text-sm text-slate-500">{empty}</p>
  {:else}
    <ul class="space-y-2">
      {#each rows as r}
        <li>
          <div class="flex justify-between gap-3 text-sm">
            <span class="truncate text-slate-700 dark:text-slate-200">{r.label}</span>
            <span class="text-slate-500 whitespace-nowrap">{r.n.toLocaleString('fr-FR')} <span class="text-xs">· {Math.round((r.n / total) * 100)}%</span></span>
          </div>
          <div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 mt-1">
            <div class="h-1.5 rounded-full bg-blue-600" style="width:{(r.n / max) * 100}%"></div>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>
