<script lang="ts">
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import ThemeToggle from '$lib/components/ThemeToggle.svelte';

  import { onDestroy } from 'svelte';

  let auto = false;
  let timer: ReturnType<typeof setInterval> | undefined;
  function toggleAuto() {
    auto = !auto;
    clearInterval(timer);
    if (auto) timer = setInterval(() => document.visibilityState === 'visible' && $adminRefresh?.(), 60000);
  }
  onDestroy(() => clearInterval(timer));

  export let mobileOpen = false;
  export let onLogout: () => void;
</script>

<header
  class="sticky top-0 z-30 h-16 border-b border-white/60 dark:border-slate-800/60
         bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl
         shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)] dark:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.6)]
         flex items-center justify-between gap-4 px-4 sm:px-6"
>
  <div class="flex items-center gap-3 min-w-0">
    <button
      type="button"
      class="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
      aria-label="Ouvrir le menu"
      on:click={() => (mobileOpen = !mobileOpen)}
    >
      <i class="fa-solid fa-bars"></i>
    </button>
    <div class="min-w-0">
      <h1 class="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white truncate">
        {$adminPageTitle || 'Administration'}
      </h1>
      {#if $adminPageSubtitle}
        <p class="text-xs text-slate-500 dark:text-slate-400 truncate hidden sm:block">{$adminPageSubtitle}</p>
      {/if}
    </div>
  </div>

  <div class="flex items-center gap-2 flex-shrink-0">
    {#if $adminRefresh}
      <button
        type="button"
        on:click={toggleAuto}
        class="hidden sm:flex h-10 px-3 rounded-xl items-center gap-2 text-xs font-semibold transition {auto ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}"
        title="Actualiser automatiquement toutes les 60 secondes"
        aria-pressed={auto}
      >
        <i class="fa-solid fa-clock-rotate-left"></i>Auto {auto ? 'activé' : ''}
      </button>
      <button
        type="button"
        on:click={() => $adminRefresh?.()}
        class="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        title="Actualiser"
        aria-label="Actualiser"
      >
        <i class="fa-solid fa-rotate-right"></i>
      </button>
    {/if}
    <ThemeToggle />
    <button
      type="button"
      on:click={onLogout}
      class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600
             shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
    >
      <i class="fa-solid fa-right-from-bracket text-xs"></i>
      <span class="hidden sm:inline">Déconnexion</span>
    </button>
  </div>
</header>
