<script lang="ts">
  import { goto } from '$app/navigation';
  import ThemeToggle from '$lib/components/ThemeToggle.svelte';

  let password = '';
  let error = '';
  let loading = false;

  async function handleLogin() {
    error = '';
    loading = true;

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      if (res.ok) {
        await goto('/admin/dashboard');
      } else {
        error = 'Mot de passe incorrect';
      }
    } catch {
      error = 'Erreur de connexion';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Admin - El Houcine QARA</title>
  <meta name="robots" content="noindex, nofollow" />
  <link
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
    rel="stylesheet"
  />
</svelte:head>

<div class="min-h-screen relative flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
  <div class="absolute inset-0 bg-mesh pointer-events-none" aria-hidden="true"></div>
  <div class="absolute top-4 right-4 z-10"><ThemeToggle /></div>
  <div
    class="relative w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-xl shadow-blue-500/10"
  >
    <div class="text-center mb-8">
      <img src="/images/logo-header.png" alt="El Houcine QARA" width="64" height="64" class="mx-auto mb-4 w-16 h-16 object-contain" />
      <h1 class="text-2xl font-extrabold tracking-tight">
        <span class="text-slate-800 dark:text-slate-100">El Houcine </span><span class="text-gradient">QARA</span>
      </h1>
      <p class="text-sm text-slate-500 dark:text-slate-400 mt-2">Administration, accès réservé</p>
    </div>

    <form class="space-y-4" on:submit|preventDefault={handleLogin}>
      <div>
        <label for="password" class="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
          Mot de passe
        </label>
        <input
          id="password"
          type="password"
          bind:value={password}
          autocomplete="current-password"
          placeholder="••••••••"
          class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white
                 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
        />
      </div>

      {#if error}
        <p class="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
          <i class="fa-solid fa-circle-exclamation"></i>
          {error}
        </p>
      {/if}

      <button
        type="submit"
        disabled={loading || !password}
        class="w-full py-3 rounded-xl font-semibold text-white bg-blue-600
               shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5
               disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-300"
      >
        {#if loading}
          Connexion...
        {:else}
          <i class="fa-solid fa-right-to-bracket mr-2"></i>
          Se connecter
        {/if}
      </button>
    </form>

    <p class="text-center mt-6 text-xs text-slate-500">
      <a href="/" class="hover:text-blue-600 dark:hover:text-blue-400 transition">← Retour au site</a>
    </p>
  </div>
</div>
