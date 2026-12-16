<script lang="ts">
  import { page } from '$app/stores';
  /** Tabs of a sub-site section (shop, learning). */
  export let tabs: Array<{ href: string; label: string; icon: string }> = [];
  $: path = $page.url.pathname;
  const active = (href: string, i: number) => (i === 0 ? path === href : path.startsWith(href));
</script>

<nav class="flex flex-wrap gap-1 mb-6 border-b border-slate-200 dark:border-slate-800" aria-label="Sections">
  {#each tabs as t, i}
    <a
      href={t.href}
      class="px-4 py-2.5 -mb-px text-sm font-medium border-b-2 transition {active(t.href, i)
        ? 'border-blue-600 text-blue-700 dark:text-blue-300'
        : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}"
    >
      <i class="fa-solid {t.icon} mr-1.5"></i>{t.label}
    </a>
  {/each}
</nav>
