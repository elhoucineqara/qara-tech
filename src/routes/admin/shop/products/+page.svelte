<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { SHOP_URL } from '$lib/config';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import ShopTabs from '$lib/components/ShopTabs.svelte';
  import { fmt, money, dateShort } from '$lib/utils/format';
  import { slugify } from '$lib/utils/articles';
  import type { ProductRow, ShopProduct } from '$lib/server/shop-admin';

  let rows: ProductRow[] = [];
  let loading = true;
  let error = '';
  let query = '';
  let sortKey: 'units' | 'views30' | 'name' | 'price' = 'units';

  // Form (create / edit)
  let formOpen = false;
  let editing: string | null = null;
  let f = blank();
  let slugTouched = false;
  let saving = false;
  let formError = '';
  let busySlug = '';

  function blank() {
    return { name: '', slug: '', category: 'Services', price: '', description: '', details: '', images: '', digital: true, inStock: true, isNew: false };
  }

  $: if (!slugTouched && editing === null) f.slug = f.name ? slugify(f.name).slice(0, 60) : '';
  $: shown = rows
    .filter((r) => {
      const q = query.trim().toLowerCase();
      return !q || r.name.toLowerCase().includes(q) || r.slug.includes(q) || r.category.toLowerCase().includes(q);
    })
    .sort((a, b) => (sortKey === 'name' ? a.name.localeCompare(b.name, 'fr') : Number(b[sortKey] ?? 0) - Number(a[sortKey] ?? 0)));
  $: totalUnits = rows.reduce((a, r) => a + r.units, 0);
  $: dbCount = rows.filter((r) => r.source === 'db').length;
  $: noSales = rows.filter((r) => r.source === 'db' && r.units === 0).length;

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch('/api/admin/shop/products');
      if (res.status === 401) return goto('/admin');
      if (!res.ok) throw new Error();
      rows = (await res.json()).products;
    } catch {
      error = 'Impossible de charger les produits';
    } finally {
      loading = false;
    }
  }

  function openNew() {
    editing = null;
    f = blank();
    slugTouched = false;
    formError = '';
    formOpen = true;
  }

  async function openEdit(slug: string) {
    formError = '';
    busySlug = slug;
    try {
      const res = await fetch(`/api/admin/shop/products/${slug}`);
      if (!res.ok) throw new Error();
      const p: ShopProduct = (await res.json()).product;
      editing = p.slug;
      slugTouched = true;
      f = {
        name: p.name,
        slug: p.slug,
        category: p.category,
        price: String(p.price),
        description: p.description ?? '',
        details: p.details ?? '',
        images: (p.images?.length ? p.images : p.image ? [p.image] : []).join('\n'),
        digital: Boolean(p.digital),
        inStock: p.inStock !== false,
        isNew: Boolean(p.isNew)
      };
      formOpen = true;
    } catch {
      error = 'Produit introuvable';
    } finally {
      busySlug = '';
    }
  }

  async function save() {
    saving = true;
    formError = '';
    try {
      const res = await fetch(editing ? `/api/admin/shop/products/${editing}` : '/api/admin/shop/products', {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, price: Number(f.price) })
      });
      const out = await res.json().catch(() => ({}));
      if (res.status === 401) return goto('/admin');
      if (!res.ok) throw new Error(out.error || 'Enregistrement impossible');
      formOpen = false;
      await load();
    } catch (e) {
      formError = e instanceof Error ? e.message : 'Enregistrement impossible';
    } finally {
      saving = false;
    }
  }

  async function remove(r: ProductRow) {
    if (!confirm(`Supprimer « ${r.name} » du catalogue ? Les commandes déjà passées gardent le nom et le prix.`)) return;
    busySlug = r.slug;
    try {
      const res = await fetch(`/api/admin/shop/products/${r.slug}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      rows = rows.filter((x) => x.slug !== r.slug);
      if (r.units > 0) await load();
    } catch {
      error = 'Suppression impossible';
    } finally {
      busySlug = '';
    }
  }

  onMount(() => {
    adminPageTitle.set('Boutique');
    adminPageSubtitle.set('Produits : catalogue, ventes et fréquentation');
    adminRefresh.set(load);
    load();
  });
  onDestroy(() => adminRefresh.set(null));

  const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm';
  const input = 'w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500';
  const label = 'block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1';
</script>

<svelte:head><title>Produits - Boutique - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<ShopTabs />

<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
  {#each [
    ['Produits', fmt(rows.length), `${dbCount} modifiable(s) ici`],
    ['Unités vendues', fmt(totalUnits), 'commandes payées'],
    ['Sans aucune vente', fmt(noSales), 'produits du catalogue'],
    ['Pages vues (30 j)', fmt(rows.reduce((a, r) => a + r.views30, 0)), 'fiches produit']
  ] as [name, value, sub]}
    <div class="{card} p-5">
      <span class="text-xs uppercase tracking-wider text-slate-500">{name}</span>
      <p class="text-3xl font-bold text-slate-900 dark:text-white mt-2">{value}</p>
      <p class="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  {/each}
</div>

<div class="flex flex-wrap items-center gap-3 mb-4">
  <button type="button" on:click={openNew} class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"><i class="fa-solid fa-plus"></i> Nouveau produit</button>
  <div class="relative flex-1 min-w-[200px] max-w-sm">
    <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
    <input type="search" bind:value={query} placeholder="Rechercher un produit..." class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500" />
  </div>
  <select bind:value={sortKey} class="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm" aria-label="Trier">
    <option value="units">Plus vendus</option>
    <option value="views30">Plus consultés (30 j)</option>
    <option value="price">Prix décroissant</option>
    <option value="name">Nom (A-Z)</option>
  </select>
  {#if error}<span class="text-sm text-red-600 dark:text-red-400">{error}</span>{/if}
</div>

{#if loading}
  <div class="flex justify-center py-20 text-slate-500">Chargement…</div>
{:else}
  <div class="{card} overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-600 dark:text-slate-300">
        <thead class="bg-slate-50 dark:bg-slate-950/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold">
          <tr>
            <th class="px-4 py-3">Produit</th>
            <th class="px-4 py-3 text-right">Prix</th>
            <th class="px-4 py-3 text-right">Ventes</th>
            <th class="px-4 py-3 text-right">Chiffre d'affaires</th>
            <th class="px-4 py-3 text-right">Vues 30 j</th>
            <th class="px-4 py-3 text-right" title="Commandes payées sur 30 jours divisées par les visiteurs de la fiche">Conversion</th>
            <th class="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
          {#each shown as r (r.slug)}
            <tr class="hover:bg-slate-100 dark:hover:bg-slate-800/30 transition-colors">
              <td class="px-4 py-3 max-w-[300px]">
                <div class="flex items-center gap-3">
                  {#if r.image}<img src={r.image.startsWith('/') ? SHOP_URL + r.image : r.image} alt="" class="w-10 h-10 rounded-lg object-cover bg-slate-100 dark:bg-slate-800 flex-shrink-0" loading="lazy" />{:else}<div class="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0"><i class="fa-solid fa-box text-slate-400"></i></div>{/if}
                  <div class="min-w-0">
                    <p class="font-medium text-slate-900 dark:text-white truncate" title={r.name}>{r.name}</p>
                    <p class="text-xs text-slate-500 truncate">
                      {r.category || 'catalogue du code'}
                      {#if !r.inStock}· <span class="text-amber-600 dark:text-amber-400">indisponible</span>{/if}
                      {#if r.isNew}· nouveau{/if}
                      {#if r.source === 'code'}· <span title="Défini dans le code de la boutique : modifiable seulement là-bas">lecture seule</span>{/if}
                    </p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">{r.price === null ? '—' : fmt(r.price)}</td>
              <td class="px-4 py-3 text-right whitespace-nowrap"><b class="text-slate-900 dark:text-white">{fmt(r.units)}</b>{#if r.lastSold}<span class="block text-[11px] text-slate-500">dernière : {dateShort(r.lastSold)}</span>{/if}</td>
              <td class="px-4 py-3 text-right whitespace-nowrap">{#each r.revenue as v}<span class="block">{money(v.amount, v.currency)}</span>{:else}—{/each}</td>
              <td class="px-4 py-3 text-right">{fmt(r.views30)}<span class="block text-[11px] text-slate-500">{fmt(r.views)} au total</span></td>
              <td class="px-4 py-3 text-right">{r.conversion === null ? '—' : `${r.conversion} %`}</td>
              <td class="px-4 py-3">
                <div class="flex justify-end gap-1 whitespace-nowrap">
                  <a href="{SHOP_URL}/produit/{r.slug}" target="_blank" rel="noopener noreferrer" class="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800" title="Voir sur la boutique"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                  {#if r.source === 'db'}
                    <button type="button" on:click={() => openEdit(r.slug)} disabled={busySlug === r.slug} class="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50" title="Modifier"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button type="button" on:click={() => remove(r)} disabled={busySlug === r.slug} class="p-2 rounded-xl text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 disabled:opacity-50" title="Supprimer"><i class="fa-solid fa-trash"></i></button>
                  {/if}
                </div>
              </td>
            </tr>
          {:else}
            <tr><td colspan="7" class="px-6 py-12 text-center text-slate-500">Aucun produit. Cliquez sur « Nouveau produit ».</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
  <p class="text-xs text-slate-500 mt-3">Les produits « lecture seule » sont écrits dans le code de la boutique (<code>src/lib/content/products.ts</code>) : ils apparaissent ici grâce à leurs commandes. Pour les modifier, changez le fichier ; un produit créé ici avec la même adresse les remplace sur la boutique.</p>
{/if}

{#if formOpen}
  <div class="fixed inset-0 z-50 flex justify-end bg-slate-900/40 dark:bg-slate-950/70 backdrop-blur-sm">
    <button type="button" class="flex-1 cursor-default" aria-label="Fermer" on:click={() => (formOpen = false)}></button>
    <form on:submit|preventDefault={save} class="w-full max-w-lg h-full overflow-y-auto bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold text-slate-900 dark:text-white">{editing ? 'Modifier le produit' : 'Nouveau produit'}</h2>
        <button type="button" on:click={() => (formOpen = false)} class="text-slate-500 hover:text-slate-900 dark:hover:text-white" aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div><label class={label} for="p-name">Nom *</label><input id="p-name" class={input} bind:value={f.name} maxlength="120" required /></div>
      <div class="grid grid-cols-2 gap-3">
        <div><label class={label} for="p-price">Prix *</label><input id="p-price" type="number" min="1" step="1" class={input} bind:value={f.price} required /></div>
        <div><label class={label} for="p-cat">Catégorie</label><input id="p-cat" class={input} bind:value={f.category} maxlength="60" /></div>
      </div>
      <div>
        <label class={label} for="p-slug">Adresse</label>
        <input id="p-slug" class={input} bind:value={f.slug} readonly={editing !== null} on:input={() => (slugTouched = true)} />
        <p class="text-xs text-slate-500 mt-1 break-all">{SHOP_URL}/produit/{f.slug || '…'}{editing ? ' · ne change plus après création' : ''}</p>
      </div>
      <div><label class={label} for="p-desc">Description courte ({f.description.length}/400)</label><textarea id="p-desc" class={input} rows="3" maxlength="400" bind:value={f.description}></textarea></div>
      <div><label class={label} for="p-details">Détails (Markdown)</label><textarea id="p-details" class="{input} font-mono" rows="8" bind:value={f.details} placeholder={'## Ce qui est inclus\n\n- …'}></textarea></div>
      <div><label class={label} for="p-img">Images (une adresse par ligne, https:// ou /chemin)</label><textarea id="p-img" class={input} rows="3" bind:value={f.images}></textarea></div>
      <div class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-slate-200">
        <label class="inline-flex items-center gap-2"><input type="checkbox" bind:checked={f.inStock} /> Disponible</label>
        <label class="inline-flex items-center gap-2"><input type="checkbox" bind:checked={f.digital} /> Livraison numérique</label>
        <label class="inline-flex items-center gap-2"><input type="checkbox" bind:checked={f.isNew} /> Étiquette « Nouveau »</label>
      </div>
      {#if formError}<p class="text-sm text-red-600 dark:text-red-400" role="alert">{formError}</p>{/if}
      <div class="flex justify-end gap-3 pt-2">
        <button type="button" on:click={() => (formOpen = false)} class="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Annuler</button>
        <button type="submit" disabled={saving} class="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 disabled:opacity-60">{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
      </div>
    </form>
  </div>
{/if}
