<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import type { DashboardData } from '$lib/server/dashboard';

  let data: DashboardData | null = null;
  let loading = true;
  let error = '';

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch('/api/admin/dashboard');
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (!res.ok) throw new Error('Failed');
      data = (await res.json()).data;
    } catch {
      error = 'Impossible de charger le tableau de bord';
    } finally {
      loading = false;
    }
  }

  const date = (iso: string) =>
    new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const fmt = (n: number) => n.toLocaleString('fr-FR');

  onMount(() => {
    adminPageTitle.set('Tableau de bord');
    adminPageSubtitle.set("Vue d'ensemble : visites, messages, formations, articles");
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => adminRefresh.set(null));
  const siteMeta: Record<string, { label: string; icon: string; href: string }> = {
    main: { label: 'Site principal', icon: 'fa-globe', href: '/admin/visitors' },
    blog: { label: 'Blog', icon: 'fa-newspaper', href: '/admin/blog' },
    learn: { label: 'Formations', icon: 'fa-graduation-cap', href: '/admin/learning' },
    shop: { label: 'Boutique', icon: 'fa-store', href: '/admin/shop' }
  };
</script>

<svelte:head>
  <title>Tableau de bord - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if loading}
  <div class="flex justify-center py-20 text-slate-500 dark:text-slate-400">Chargement…</div>
{:else if error}
  <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
{:else if data}
  <div class="flex flex-wrap items-center gap-3 mb-6">
    <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
      <span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>
      {fmt(data.online)} visiteur{data.online > 1 ? 's' : ''} en ligne (5 min)
    </span>
    {#each data.alerts as a}
      <a href={a.href} class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition hover:opacity-80 {a.level === 'warn' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300'}">
        <i class="fa-solid {a.level === 'warn' ? 'fa-bell' : 'fa-circle-info'} text-xs"></i>{a.text}
      </a>
    {/each}
  </div>

  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: "Visites aujourd'hui", value: data.visits.today, sub: `${fmt(data.visits.last7)} sur 7 jours`, icon: 'fa-eye', href: '/admin/visitors' },
      { label: 'Visiteurs uniques (7 j)', value: data.visits.unique7, sub: 'depuis le site principal', icon: 'fa-users', href: '/admin/visitors' },
      { label: 'Messages non lus', value: data.messages.unread, sub: `${fmt(data.messages.total)} au total`, icon: 'fa-inbox', href: '/admin/messages' },
      { label: 'Apprenants actifs (7 j)', value: data.learning.learners7, sub: `${fmt(data.learning.events7)} événements`, icon: 'fa-graduation-cap', href: '/admin/learning' },
      { label: 'Articles publiés', value: data.articles.published, sub: `${fmt(data.articles.draft)} non publiés`, icon: 'fa-file-lines', href: '/admin/articles' },
      { label: 'Emails programmés', value: data.emails.total, sub: 'historique complet', icon: 'fa-envelope-open-text', href: '/admin/emails' },
      ...(data.shop.users !== null ? [{ label: 'Comptes boutique', value: data.shop.users, sub: 'shop.elhoucineqara.com', icon: 'fa-store', href: '/admin/shop' }] : [])
    ] as k}
      <a href={k.href} class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 hover:border-blue-500/40 transition block">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{k.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {k.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-3xl font-bold text-slate-900 dark:text-white">{fmt(k.value)}</p>
        <p class="text-xs text-slate-500 mt-1">{k.sub}</p>
      </a>
    {/each}
  </div>

  <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Trafic par site (7 jours)</h2>
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each data.sites as s}
      {@const meta = siteMeta[s.key]}
      <a href={meta.href} class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 hover:border-blue-500/40 transition block">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{meta.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {meta.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-3xl font-bold text-slate-900 dark:text-white">{fmt(s.visits7)}</p>
        <p class="text-xs text-slate-500 mt-1">{fmt(s.unique7)} visiteurs uniques</p>
      </a>
    {/each}
  </div>

  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-inbox text-blue-600 dark:text-blue-400"></i>Derniers messages</h2>
      <a href="/admin/messages" class="text-sm text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200">Tout voir</a>
    </div>
    {#if data.messages.latest.length === 0}
      <p class="text-slate-500 text-sm">Aucun message pour le moment</p>
    {:else}
      <ul class="divide-y divide-slate-200 dark:divide-slate-800/80">
        {#each data.messages.latest as m}
          <li class="py-3 flex items-start gap-3">
            <span class="mt-1.5 w-2 h-2 rounded-full flex-shrink-0 {m.read ? 'bg-slate-300 dark:bg-slate-700' : 'bg-blue-500'}"></span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">{m.name || 'Sans nom'}</p>
              <p class="text-sm text-slate-500 dark:text-slate-400 truncate">{m.message}</p>
            </div>
            <span class="text-xs text-slate-500 whitespace-nowrap">{date(m.createdAt)}</span>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
{/if}
