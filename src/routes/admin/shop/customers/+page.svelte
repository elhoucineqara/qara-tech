<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import ShopTabs from '$lib/components/ShopTabs.svelte';
  import { fmt, money, dateShort } from '$lib/utils/format';
  import type { CustomerRow } from '$lib/server/shop-admin';

  let rows: CustomerRow[] = [];
  let total = 0;
  let withOrders = 0;
  let repeat = 0;
  let loading = true;
  let error = '';
  let query = '';
  let timer: ReturnType<typeof setTimeout>;

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch(`/api/admin/shop/customers?q=${encodeURIComponent(query.trim())}`);
      if (res.status === 401) return goto('/admin');
      if (!res.ok) throw new Error();
      const out = await res.json();
      ({ rows, total, withOrders, repeat } = out);
    } catch {
      error = 'Impossible de charger les clients';
    } finally {
      loading = false;
    }
  }
  function onSearch() {
    clearTimeout(timer);
    timer = setTimeout(load, 350);
  }

  onMount(() => {
    adminPageTitle.set('Boutique');
    adminPageSubtitle.set('Clients : comptes, commandes et dépenses');
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => {
    adminRefresh.set(null);
    clearTimeout(timer);
  });

  const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm';
</script>

<svelte:head><title>Clients - Boutique - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<ShopTabs />

<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
  {#each [
    ['Comptes', fmt(total), 'inscrits'],
    ['Ont commandé', fmt(withOrders), total ? `${Math.round((withOrders / total) * 100)} % des comptes` : ''],
    ['Fidèles', fmt(repeat), '2 commandes ou plus'],
    ['Sans commande', fmt(Math.max(0, total - withOrders)), 'à relancer']
  ] as [name, value, sub]}
    <div class="{card} p-5">
      <span class="text-xs uppercase tracking-wider text-slate-500">{name}</span>
      <p class="text-3xl font-bold text-slate-900 dark:text-white mt-2">{value}</p>
      <p class="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  {/each}
</div>

<div class="flex flex-wrap items-center gap-3 mb-4">
  <div class="relative flex-1 min-w-[200px] max-w-sm">
    <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
    <input type="search" bind:value={query} on:input={onSearch} placeholder="Email, nom, ville, téléphone..." class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500" />
  </div>
  {#if error}<span class="text-sm text-red-600 dark:text-red-400">{error}</span>{/if}
</div>

{#if loading && rows.length === 0}
  <div class="flex justify-center py-20 text-slate-500">Chargement…</div>
{:else}
  <div class="{card} overflow-hidden {loading ? 'opacity-60' : ''}">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-600 dark:text-slate-300">
        <thead class="bg-slate-50 dark:bg-slate-950/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold">
          <tr><th class="px-4 py-3">Client</th><th class="px-4 py-3">Contact</th><th class="px-4 py-3 text-right">Commandes payées</th><th class="px-4 py-3 text-right">Dépensé</th><th class="px-4 py-3">Inscrit le</th><th class="px-4 py-3">Dernière commande</th></tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
          {#each rows as c (c.email)}
            <tr class="hover:bg-slate-100 dark:hover:bg-slate-800/30">
              <td class="px-4 py-3"><p class="font-medium text-slate-900 dark:text-white">{c.name || '—'}</p><p class="text-xs text-slate-500">{c.email}</p></td>
              <td class="px-4 py-3 text-xs">{#if c.phone}<a href="https://wa.me/{c.phone.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline">{c.phone}</a>{/if}{#if c.city}<span class="block text-slate-500">{c.city}</span>{/if}</td>
              <td class="px-4 py-3 text-right font-semibold">{fmt(c.orders)}</td>
              <td class="px-4 py-3 text-right whitespace-nowrap">{#each c.spent as s}<span class="block">{money(s.amount, s.currency)}</span>{:else}—{/each}</td>
              <td class="px-4 py-3 whitespace-nowrap text-slate-500">{dateShort(c.createdAt)}</td>
              <td class="px-4 py-3 whitespace-nowrap text-slate-500">{c.lastOrder ? dateShort(c.lastOrder) : '—'}</td>
            </tr>
          {:else}
            <tr><td colspan="6" class="px-6 py-12 text-center text-slate-500">Aucun client ne correspond.</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
  {#if total > rows.length}<p class="text-xs text-slate-500 mt-3">Les {fmt(rows.length)} comptes les plus récents sont affichés sur {fmt(total)} : utilisez la recherche pour trouver les autres.</p>{/if}
{/if}
