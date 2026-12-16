<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
    import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import SiteTraffic from '$lib/components/SiteTraffic.svelte';
  import ShopTabs from '$lib/components/ShopTabs.svelte';
  import BarChart from '$lib/components/BarChart.svelte';
  import StatList from '$lib/components/StatList.svelte';
  import { dayLabel, trendPct } from '$lib/utils/format';
  import type { ShopStats } from '$lib/server/site-stats';
  import type { ShopExtra } from '$lib/server/shop-admin';

  let stats: ShopStats | null = null;
  let extra: ShopExtra | null = null;
  let loading = true;
  let error = '';
  let traffic: SiteTraffic;

  const statusLabels: Record<string, string> = {
    en_attente: 'En attente de paiement',
    en_cours: 'En cours',
    livree: 'Livrée',
    annulee: 'Annulée'
  };
  const statusStyle: Record<string, string> = {
    en_attente: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
    en_cours: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
    livree: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    annulee: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
  };

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch('/api/admin/shop');
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (!res.ok) throw new Error('Failed');
      const out = await res.json();
      stats = out.stats;
      extra = out.extra;
    } catch {
      error = 'Impossible de charger les statistiques de la boutique';
    } finally {
      loading = false;
    }
  }

  const fmt = (n: number) => n.toLocaleString('fr-FR');
  const money = (n: number, c: string) => {
    try {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: c }).format(n);
    } catch {
      return `${fmt(n)} ${c}`;
    }
  };
  const date = (iso: string) => new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

  onMount(() => {
    adminPageTitle.set('Boutique');
    adminPageSubtitle.set('shop.elhoucineqara.com : clients, commandes et ventes');
    adminRefresh.set(async () => {
      await Promise.all([load(), traffic?.reload()]);
    });
    load();
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head>
  <title>Boutique - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<ShopTabs />

{#if loading}
  <div class="flex justify-center py-20 text-slate-500">Chargement…</div>
{:else if error}
  <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
{:else if stats}
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: 'Comptes clients', value: fmt(stats.users.total), sub: `${stats.users.last7} cette semaine, ${stats.users.last30} sur 30 jours`, icon: 'fa-users' },
      { label: 'Commandes', value: fmt(stats.orders.total), sub: `${stats.orders.paypal} payées avec PayPal`, icon: 'fa-bag-shopping' },
      ...(stats.revenue.length
        ? stats.revenue.map((r) => ({ label: `Chiffre d'affaires ${r.currency}`, value: money(r.total, r.currency), sub: `${r.orders} commandes, panier moyen ${money(r.average, r.currency)}`, icon: 'fa-coins' }))
        : [{ label: "Chiffre d'affaires", value: '0', sub: 'aucune commande payée', icon: 'fa-coins' }]),
      { label: 'Services au catalogue', value: fmt(stats.products), sub: 'enregistrés en base', icon: 'fa-box-open' }
    ] as k}
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{k.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {k.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-2xl font-bold text-slate-900 dark:text-white">{k.value}</p>
        <p class="text-xs text-slate-500 mt-1">{k.sub}</p>
      </div>
    {/each}
  </div>

  {#if extra}
    {@const revTrend = trendPct(extra.revenue30, extra.revenuePrev30)}
    {@const ordTrend = trendPct(extra.orders30, extra.ordersPrev30)}
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {#each [
        { label: `Ventes 30 j (${extra.currency})`, value: money(extra.revenue30, extra.currency), sub: revTrend === null ? 'pas de période précédente' : `${revTrend >= 0 ? '+' : ''}${revTrend} % vs 30 j avant`, bad: revTrend !== null && revTrend < 0 },
        { label: 'Commandes payées 30 j', value: fmt(extra.orders30), sub: ordTrend === null ? 'pas de période précédente' : `${ordTrend >= 0 ? '+' : ''}${ordTrend} % vs 30 j avant`, bad: ordTrend !== null && ordTrend < 0 },
        { label: 'Conversion 30 j', value: extra.conversion === null ? '—' : `${extra.conversion} %`, sub: `${fmt(extra.visitors30)} visiteurs de la boutique`, bad: false },
        { label: 'Annulations 30 j', value: `${extra.cancelRate} %`, sub: `${fmt(extra.awaitingPayment)} en attente de paiement`, bad: extra.cancelRate >= 25 }
      ] as k}
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
          <span class="text-xs uppercase tracking-wider text-slate-500">{k.label}</span>
          <p class="text-2xl font-bold text-slate-900 dark:text-white mt-2">{k.value}</p>
          <p class="text-xs mt-1 {k.bad ? 'text-red-600 dark:text-red-400' : 'text-slate-500'}">{k.sub}</p>
        </div>
      {/each}
    </div>

    <div class="grid lg:grid-cols-3 gap-6 mb-8">
      <div class="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
        <h2 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Ventes par jour ({extra.currency}, 30 derniers jours)</h2>
        <BarChart values={extra.daily.map((d) => d.revenue)} labels={extra.daily.map((d) => dayLabel(d.day))} unit={` ${extra.currency}`} />
        <div class="flex justify-between text-xs text-slate-500 mt-1"><span>{dayLabel(extra.daily[0].day)}</span><span>{dayLabel(extra.daily[extra.daily.length - 1].day)}</span></div>
      </div>
      <StatList title="Moyens de paiement (30 j)" rows={extra.byPayment.map((m) => ({ label: m.method === 'paypal' ? 'PayPal' : m.method === 'card' ? 'Carte bancaire' : 'Hors ligne (WhatsApp)', n: m.n }))} empty="Aucune commande payée sur 30 jours." />
    </div>

    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <StatList title="Villes des clients" rows={extra.cities.map((c) => ({ label: c.city, n: c.n }))} empty="Aucune ville renseignée." />
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5">
        <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Fidélité</h3>
        <p class="text-3xl font-bold text-slate-900 dark:text-white">{fmt(extra.repeatCustomers)} <span class="text-base font-normal text-slate-500">/ {fmt(extra.customersWithOrders)} clients</span></p>
        <p class="text-xs text-slate-500 mt-1">ont commandé plus d'une fois (60 derniers jours)</p>
      </div>
    </div>
  {/if}

  <div class="flex flex-wrap gap-2 mb-8">
    {#each Object.entries(stats.orders.byStatus) as [s, n]}
      <span class="px-3 py-1.5 rounded-full text-sm {statusStyle[s] ?? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}">{statusLabels[s] ?? s} <b>{n}</b></span>
    {/each}
    <a href="/admin/shop/orders" class="ml-auto px-3 py-1.5 rounded-full text-sm border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
      Gérer les commandes <i class="fa-solid fa-arrow-right text-xs ml-1"></i>
    </a>
  </div>

  <div class="grid lg:grid-cols-2 gap-6 mb-8">
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
      <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Services les plus commandés</h2>
      {#if stats.topServices.length === 0}
        <p class="text-sm text-slate-500">Aucune commande payée pour le moment.</p>
      {:else}
        <ul class="divide-y divide-slate-200 dark:divide-slate-800/80">
          {#each stats.topServices as s}
            <li class="py-2.5 flex items-center justify-between gap-3 text-sm">
              <span class="truncate text-slate-700 dark:text-slate-200">{s.name}</span>
              <span class="text-slate-500 whitespace-nowrap">{s.qty} x <b class="text-slate-900 dark:text-white">{fmt(s.amount)}</b></span>
            </li>
          {/each}
        </ul>
      {/if}
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
      <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-1">Inscriptions par jour</h2>
      <p class="text-xs text-slate-500 mb-4">30 derniers jours</p>
      {#if stats.signupsDaily.length === 0}
        <p class="text-sm text-slate-500">Aucune inscription récente.</p>
      {:else}
        {@const max = Math.max(...stats.signupsDaily.map((d) => d.n), 1)}
        <div class="flex items-end gap-1 h-32">
          {#each stats.signupsDaily as d}
            <div class="flex-1 min-w-[6px] rounded-t bg-blue-600/80 hover:bg-blue-400 transition" style="height: {Math.max(6, Math.round((d.n / max) * 100))}%" title="{d.day} : {d.n}"></div>
          {/each}
        </div>
      {/if}
    </div>
  </div>

  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 mb-8">
    <div class="flex items-center justify-between gap-3 mb-4"><h2 class="text-lg font-bold text-slate-900 dark:text-white">Dernières commandes</h2><a href="/api/admin/shop/export" class="text-sm px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"><i class="fa-solid fa-download text-xs mr-1"></i>Toutes les commandes (CSV)</a></div>
    {#if stats.recentOrders.length === 0}
      <p class="text-sm text-slate-500">Aucune commande pour le moment.</p>
    {:else}
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <th class="py-2 pr-4">Numéro</th><th class="py-2 pr-4">Client</th><th class="py-2 pr-4">Montant</th><th class="py-2 pr-4">Statut</th><th class="py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {#each stats.recentOrders as o}
              <tr class="border-b border-slate-200 dark:border-slate-800/80 last:border-0 text-slate-700 dark:text-slate-200">
                <td class="py-3 pr-4"><code class="text-blue-700 dark:text-blue-300">{o.number}</code></td>
                <td class="py-3 pr-4">{o.email}</td>
                <td class="py-3 pr-4 font-semibold">{money(o.total, o.currency)}</td>
                <td class="py-3 pr-4"><span class="px-2 py-0.5 rounded-full text-xs {statusStyle[o.status] ?? ''}">{statusLabels[o.status] ?? o.status}</span></td>
                <td class="py-3 text-slate-500 whitespace-nowrap">{date(o.createdAt)}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
{/if}

<h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Trafic de la boutique</h2>
<SiteTraffic bind:this={traffic} site="shop" />
