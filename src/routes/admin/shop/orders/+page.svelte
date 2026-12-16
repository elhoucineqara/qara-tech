<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import ShopTabs from '$lib/components/ShopTabs.svelte';
  import { fmt, money, dateTime } from '$lib/utils/format';
  import type { OrderList, OrderRow } from '$lib/server/shop-admin';

  const labels: Record<string, string> = { en_attente: 'En attente de paiement', en_cours: 'En cours', livree: 'Livrée', annulee: 'Annulée' };
  const style: Record<string, string> = {
    en_attente: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
    en_cours: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
    livree: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    annulee: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
  };
  const methods: Record<string, string> = { paypal: 'PayPal', card: 'Carte bancaire' };

  let list: OrderList | null = null;
  let loading = true;
  let error = '';
  let status = '';
  let query = '';
  let page = 1;
  let openNumber = '';
  let busy = '';
  let timer: ReturnType<typeof setTimeout>;

  async function load() {
    loading = true;
    error = '';
    try {
      const p = new URLSearchParams({ page: String(page) });
      if (status) p.set('status', status);
      if (query.trim()) p.set('q', query.trim());
      const res = await fetch(`/api/admin/shop/orders?${p}`);
      if (res.status === 401) return goto('/admin');
      if (!res.ok) throw new Error();
      list = await res.json();
      page = list!.page;
    } catch {
      error = 'Impossible de charger les commandes';
    } finally {
      loading = false;
    }
  }

  function setStatus(s: string) {
    status = s;
    page = 1;
    load();
  }
  function onSearch() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      page = 1;
      load();
    }, 350);
  }
  function go(n: number) {
    page = n;
    load();
  }

  async function change(o: OrderRow, next: string) {
    if (next === 'annulee' && !confirm(`Annuler la commande ${o.number} ?`)) return;
    busy = o.number;
    error = '';
    try {
      const res = await fetch(`/api/admin/shop/orders/${o.number}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next })
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Modification impossible');
      await load();
    } catch (e) {
      error = e instanceof Error ? e.message : 'Modification impossible';
    } finally {
      busy = '';
    }
  }

  onMount(() => {
    adminPageTitle.set('Boutique');
    adminPageSubtitle.set('Commandes : suivi, statut et détail');
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => {
    adminRefresh.set(null);
    clearTimeout(timer);
  });

  const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm';
</script>

<svelte:head><title>Commandes - Boutique - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<ShopTabs />

<div class="flex flex-wrap items-center gap-3 mb-4">
  <div class="inline-flex flex-wrap rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1 text-sm">
    <button type="button" class="px-3 py-1.5 rounded-lg transition {status === '' ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}" on:click={() => setStatus('')}>Toutes</button>
    {#each Object.entries(labels) as [k, name]}
      <button type="button" class="px-3 py-1.5 rounded-lg transition {status === k ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}" on:click={() => setStatus(k)}>{name} <span class="opacity-70">{fmt(list?.counts[k] ?? 0)}</span></button>
    {/each}
  </div>
  <div class="relative flex-1 min-w-[200px] max-w-sm">
    <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
    <input type="search" bind:value={query} on:input={onSearch} placeholder="Numéro, email, nom, produit..." class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500" />
  </div>
  <a href="/api/admin/shop/export" class="text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"><i class="fa-solid fa-download text-xs mr-1"></i>CSV</a>
  {#if error}<span class="text-sm text-red-600 dark:text-red-400">{error}</span>{/if}
</div>

{#if loading && !list}
  <div class="flex justify-center py-20 text-slate-500">Chargement…</div>
{:else if list}
  <div class="{card} overflow-hidden {loading ? 'opacity-60' : ''}">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-600 dark:text-slate-300">
        <thead class="bg-slate-50 dark:bg-slate-950/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold">
          <tr><th class="px-4 py-3">Numéro</th><th class="px-4 py-3">Client</th><th class="px-4 py-3">Contenu</th><th class="px-4 py-3 text-right">Montant</th><th class="px-4 py-3">Statut</th><th class="px-4 py-3">Date</th><th class="px-4 py-3"></th></tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
          {#each list.rows as o (o.number)}
            <tr class="hover:bg-slate-100 dark:hover:bg-slate-800/30 cursor-pointer" on:click={() => (openNumber = openNumber === o.number ? '' : o.number)}>
              <td class="px-4 py-3"><code class="text-blue-700 dark:text-blue-300">{o.number}</code></td>
              <td class="px-4 py-3 max-w-[220px] truncate">{o.customer?.name || o.email}{#if o.customer?.name}<span class="block text-xs text-slate-500 truncate">{o.email}</span>{/if}</td>
              <td class="px-4 py-3 max-w-[260px] truncate">{o.items.map((i) => `${i.name}${i.qty > 1 ? ` x${i.qty}` : ''}`).join(', ')}</td>
              <td class="px-4 py-3 text-right font-semibold whitespace-nowrap">{money(o.total, o.currency)}</td>
              <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-xs {style[o.status] ?? ''}">{labels[o.status] ?? o.status}</span></td>
              <td class="px-4 py-3 text-slate-500 whitespace-nowrap">{dateTime(o.createdAt)}</td>
              <td class="px-4 py-3 text-slate-400"><i class="fa-solid fa-chevron-{openNumber === o.number ? 'up' : 'down'} text-xs"></i></td>
            </tr>
            {#if openNumber === o.number}
              <tr class="bg-slate-50 dark:bg-slate-950/40">
                <td colspan="7" class="px-6 py-4">
                  <div class="grid md:grid-cols-3 gap-6 text-sm">
                    <div>
                      <p class="text-xs uppercase tracking-wider text-slate-500 mb-2">Articles</p>
                      <ul class="space-y-1">{#each o.items as i}<li class="flex justify-between gap-3"><span>{i.name} <span class="text-slate-500">x{i.qty}</span></span><span class="whitespace-nowrap">{money(i.price * i.qty, o.currency)}</span></li>{/each}</ul>
                      <p class="flex justify-between gap-3 font-semibold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-800 mt-2 pt-2"><span>Total</span><span>{money(o.total, o.currency)}</span></p>
                    </div>
                    <div>
                      <p class="text-xs uppercase tracking-wider text-slate-500 mb-2">Client</p>
                      <p>{o.customer?.name || '—'}</p>
                      <p><a href="mailto:{o.email}" class="text-blue-600 dark:text-blue-400 hover:underline">{o.email}</a></p>
                      {#if o.customer?.phone}<p><a href="https://wa.me/{o.customer.phone.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline">{o.customer.phone}</a></p>{/if}
                      {#if o.customer?.city}<p class="text-slate-500">{o.customer.city}</p>{/if}
                      {#if o.customer?.notes}<p class="mt-2 text-slate-600 dark:text-slate-300 italic">« {o.customer.notes} »</p>{/if}
                    </div>
                    <div>
                      <p class="text-xs uppercase tracking-wider text-slate-500 mb-2">Paiement et statut</p>
                      <p>{o.payment ? `${methods[o.payment.method] ?? o.payment.method} · ${dateTime(o.payment.paidAt)}` : 'Hors ligne (WhatsApp / virement)'}</p>
                      {#if o.payment?.ref}<p class="text-xs text-slate-500 break-all">Réf. {o.payment.ref}</p>{/if}
                      {#if o.status === 'en_attente'}
                        <p class="mt-3 text-amber-600 dark:text-amber-400 text-xs">Le client n'a pas encore payé : le statut changera tout seul au paiement.</p>
                      {:else}
                        <div class="flex flex-wrap gap-2 mt-3">
                          {#each ['en_cours', 'livree', 'annulee'] as s}
                            {#if s !== o.status}<button type="button" disabled={busy === o.number} on:click|stopPropagation={() => change(o, s)} class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 {s === 'annulee' ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-200'}">Passer en « {labels[s]} »</button>{/if}
                          {/each}
                        </div>
                      {/if}
                    </div>
                  </div>
                </td>
              </tr>
            {/if}
          {:else}
            <tr><td colspan="7" class="px-6 py-12 text-center text-slate-500">Aucune commande ne correspond.</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

  {#if list.pages > 1}
    <div class="flex items-center justify-between mt-4 text-sm text-slate-500">
      <span>{fmt(list.total)} commande(s) · page {list.page} sur {list.pages}</span>
      <div class="flex gap-2">
        <button type="button" disabled={list.page <= 1} on:click={() => go(list ? list.page - 1 : 1)} class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800">Précédente</button>
        <button type="button" disabled={list.page >= list.pages} on:click={() => go(list ? list.page + 1 : 1)} class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800">Suivante</button>
      </div>
    </div>
  {/if}
{/if}
