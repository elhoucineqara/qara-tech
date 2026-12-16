<script lang="ts">
  import { BLOG_URL } from '$lib/config';
  import { onMount } from 'svelte';
  import BarChart from '$lib/components/BarChart.svelte';
  import StatList from '$lib/components/StatList.svelte';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';
  import type { ArticleRow, ArticlesOverview } from '$lib/server/articles';

  export let data: { posts: ArticleRow[]; overview: ArticlesOverview };
  let posts: ArticleRow[] = data.posts;
  $: overview = data.overview;

  let query = '';
  type Filter = 'all' | 'published' | 'draft';
  let filter: Filter = 'all';
  const tabs: Array<{ key: Filter; label: string }> = [
    { key: 'all', label: 'Tous' },
    { key: 'published', label: 'Publiés' },
    { key: 'draft', label: 'Brouillons' }
  ];
  type SortKey = 'date' | 'views' | 'views30' | 'views7' | 'words';
  let sortKey: SortKey = 'date';
  let sortDir: 1 | -1 = -1;
  function sortBy(k: SortKey) {
    if (sortKey === k) sortDir = (sortDir * -1) as 1 | -1;
    else {
      sortKey = k;
      sortDir = -1;
    }
  }
  let togglingSlug = '';
  let toggleError = '';
  let deletingSlug = '';

  const fmt = (n: number) => n.toLocaleString('fr-FR');
  const day = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
  const flag = (code: string) =>
    !code || code === 'XX' || code.length !== 2 ? '🌍' : String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));
  const titleOf = (p: ArticleRow) => p.title.fr || p.title.en || p.slug;
  $: trend = overview.viewsPrev30 > 0 ? Math.round(((overview.views30 - overview.viewsPrev30) / overview.viewsPrev30) * 100) : null;

  $: counts = {
    all: posts.length,
    published: posts.filter((p) => p.published).length,
    draft: posts.filter((p) => !p.published).length
  };
  $: shown = posts
    .filter((p) => {
      if (filter === 'published' && !p.published) return false;
      if (filter === 'draft' && p.published) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        String(p.title?.fr ?? '').toLowerCase().includes(q) ||
        String(p.title?.en ?? '').toLowerCase().includes(q) ||
        String(p.slug).includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      const x = sortKey === 'date' ? Date.parse(a.date) : a[sortKey];
      const y = sortKey === 'date' ? Date.parse(b.date) : b[sortKey];
      return (x - y) * sortDir;
    });

  async function togglePublish(post: ArticleRow) {
    const next = !post.published;
    if (!next && !confirm(`Dépublier « ${titleOf(post)} » ? L'article ne sera plus visible sur le blog (il n'est pas supprimé).`)) return;
    togglingSlug = post.slug;
    toggleError = '';
    try {
      const res = await fetch(`/api/admin/articles/${post.slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: next })
      });
      if (!res.ok) throw new Error('failed');
      posts = posts.map((p) => (p.slug === post.slug ? { ...p, published: next } : p));
    } catch {
      toggleError = 'Impossible de modifier le statut de cet article';
    } finally {
      togglingSlug = '';
    }
  }

  async function removePost(post: ArticleRow) {
    if (!confirm(`Supprimer définitivement « ${titleOf(post)} » ? Cette action est irréversible. Pour le retirer du blog sans le perdre, utilisez « Dépublier ».`)) return;
    deletingSlug = post.slug;
    toggleError = '';
    try {
      const res = await fetch(`/api/admin/articles/${post.slug}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('failed');
      posts = posts.filter((p) => p.slug !== post.slug);
    } catch {
      toggleError = 'Suppression impossible';
    } finally {
      deletingSlug = '';
    }
  }

  let shareModalOpen = false;
  let selectedPost: any = null;
  let targetEmail = '';
  let scheduledAt = '';
  let sharing = false;
  let shareStatus = '';
  let publishing = false;
  let publishMsg = '';

  onMount(() => {
    adminPageTitle.set('Articles');
    adminPageSubtitle.set('Créer, modifier, publier et suivre vos articles');
  });

  async function publishSeo() {
    if (!confirm('Mettre à jour les textes des articles longs ? Les articles que vous avez dépubliés ou modifiés ici restent tels quels.')) return;
    publishing = true;
    publishMsg = '';
    try {
      const res = await fetch('/api/admin/articles/publish-seo', { method: 'POST' });
      const out = await res.json().catch(() => ({}));
      if (res.ok) {
        publishMsg = `${out.count} article(s) publié(s). Rechargement...`;
        setTimeout(() => location.reload(), 1200);
      } else {
        publishMsg = out.error || 'Erreur lors de la publication';
      }
    } catch {
      publishMsg = 'Erreur réseau';
    } finally {
      publishing = false;
    }
  }

  function openShareModal(post: ArticleRow) {
    selectedPost = { ...post, title: { fr: titleOf(post) } };
    targetEmail = '';
    scheduledAt = '';
    shareStatus = '';
    shareModalOpen = true;
  }

  function closeShareModal() {
    shareModalOpen = false;
    selectedPost = null;
  }

  async function handleShare() {
    if (!targetEmail || !selectedPost) return;

    sharing = true;
    shareStatus = '';

    try {
      const res = await fetch('/api/admin/articles/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: selectedPost.slug,
          email: targetEmail,
          scheduledAt: scheduledAt ? new Date(scheduledAt).toISOString() : null
        })
      });

      if (res.ok) {
        shareStatus = 'success';
        setTimeout(() => closeShareModal(), 2000);
      } else {
        const err = await res.json();
        shareStatus = `error: ${err.message || 'Erreur lors du partage'}`;
      }
    } catch (err) {
      shareStatus = 'error: Erreur réseau';
    } finally {
      sharing = false;
    }
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  let copySuccessId = '';
  function copyLink(slug: string) {
    navigator.clipboard.writeText(`${BLOG_URL}/${slug}`);
    copySuccessId = slug;
    setTimeout(() => { copySuccessId = ''; }, 2000);
  }

  const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm';
  const th = 'px-4 py-3 whitespace-nowrap';
  const icon = 'p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition';
</script>

<svelte:head><title>Articles - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<div class="space-y-6">
  <!-- Key figures -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {#each [
      { label: 'Lectures (30 j)', value: fmt(overview.views30), sub: trend === null ? 'pas de période précédente' : `${trend >= 0 ? '+' : ''}${trend} % vs 30 j avant`, icon: 'fa-eye', tone: trend !== null && trend < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-500' },
      { label: 'Lecteurs (30 j)', value: fmt(overview.readers30), sub: 'visiteurs distincts', icon: 'fa-users', tone: 'text-slate-500' },
      { label: 'Articles publiés', value: fmt(overview.published), sub: `${fmt(overview.drafts)} brouillon(s) · ${fmt(overview.neverRead)} jamais lu(s)`, icon: 'fa-file-lines', tone: 'text-slate-500' },
      { label: 'Mots publiés', value: fmt(overview.words), sub: `${fmt(overview.short)} court(s) · ${fmt(overview.noImage)} sans image · ${fmt(overview.noEnglish)} sans EN`, icon: 'fa-font', tone: 'text-slate-500' }
    ] as k}
      <div class="{card} p-5">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs uppercase tracking-wider text-slate-500">{k.label}</span>
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><i class="fa-solid {k.icon} text-white text-xs"></i></div>
        </div>
        <p class="text-3xl font-bold text-slate-900 dark:text-white">{k.value}</p>
        <p class="text-xs mt-1 {k.tone}">{k.sub}</p>
      </div>
    {/each}
  </div>

  <div class="grid lg:grid-cols-3 gap-6">
    <div class="{card} p-5 lg:col-span-2">
      <h2 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Lectures du blog par jour (30 derniers jours)</h2>
      <BarChart values={overview.daily.map((d) => d.views)} labels={overview.daily.map((d) => day(d.day))} unit=" lecture(s)" />
      <div class="flex justify-between text-xs text-slate-500 mt-1"><span>{day(overview.daily[0].day)}</span><span>{day(overview.daily[overview.daily.length - 1].day)}</span></div>
    </div>
    <StatList title="Sources du trafic (30 j)" rows={overview.referrers.map((r) => ({ label: r.name, n: r.n }))} />
  </div>

  <div class="grid md:grid-cols-2 gap-6">
    <StatList title="Pays des lecteurs (30 j)" rows={overview.countries.map((c) => ({ label: `${flag(c.code)} ${c.name}`, n: c.n }))} />
    <StatList title="Thèmes : lectures sur 30 jours" rows={overview.tags.map((t) => ({ label: `${t.tag} (${t.articles} art.)`, n: t.views30 }))} empty="Aucun thème." />
  </div>

  <!-- Toolbar -->
  <div class="flex flex-wrap items-center gap-3">
    <a href="/admin/articles/new" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"><i class="fa-solid fa-plus"></i> Nouvel article</a>
    <button type="button" on:click={publishSeo} disabled={publishing} class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 transition">
      <i class="fa-solid fa-cloud-arrow-up"></i>
      {publishing ? 'Mise à jour...' : 'Mettre à jour les articles longs'}
    </button>
    {#if publishMsg}<span class="text-sm text-slate-600 dark:text-slate-300">{publishMsg}</span>{/if}
  </div>

  <div class="flex flex-wrap items-center gap-3">
    <div class="relative flex-1 min-w-[220px] max-w-md">
      <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
      <input type="search" bind:value={query} placeholder="Rechercher un titre, un thème..." class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" />
    </div>
    <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1 text-sm">
      {#each tabs as tab}
        <button type="button" class="px-3 py-1.5 rounded-lg transition {filter === tab.key ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}" on:click={() => (filter = tab.key)}>{tab.label} <span class="opacity-70">{counts[tab.key]}</span></button>
      {/each}
    </div>
    {#if toggleError}<span class="text-sm text-red-600 dark:text-red-400">{toggleError}</span>{/if}
  </div>

  <div class="{card} overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-600 dark:text-slate-300">
        <thead class="bg-slate-50 dark:bg-slate-950/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold">
          <tr>
            <th scope="col" class={th}>Titre</th>
            <th scope="col" class={th}><button type="button" class="uppercase font-semibold" on:click={() => sortBy('date')}>Date {sortKey === 'date' ? (sortDir === 1 ? '↑' : '↓') : ''}</button></th>
            <th scope="col" class="{th} text-right"><button type="button" class="uppercase font-semibold" on:click={() => sortBy('views')}>Lectures {sortKey === 'views' ? (sortDir === 1 ? '↑' : '↓') : ''}</button></th>
            <th scope="col" class="{th} text-right"><button type="button" class="uppercase font-semibold" on:click={() => sortBy('views30')}>30 j {sortKey === 'views30' ? (sortDir === 1 ? '↑' : '↓') : ''}</button></th>
            <th scope="col" class="{th} text-right"><button type="button" class="uppercase font-semibold" on:click={() => sortBy('views7')}>7 j {sortKey === 'views7' ? (sortDir === 1 ? '↑' : '↓') : ''}</button></th>
            <th scope="col" class={th}><button type="button" class="uppercase font-semibold" on:click={() => sortBy('words')}>Qualité {sortKey === 'words' ? (sortDir === 1 ? '↑' : '↓') : ''}</button></th>
            <th scope="col" class={th}>Statut</th>
            <th scope="col" class="{th} text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
          {#each shown as post (post.slug)}
            <tr class="hover:bg-slate-100 dark:hover:bg-slate-800/30 transition-colors">
              <td class="px-4 py-3 max-w-[260px]">
                <a href="/admin/articles/{post.slug}" class="font-medium text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-300 block truncate" title={titleOf(post)}>{titleOf(post)}</a>
                <span class="text-xs text-slate-500 truncate block">{post.tags.join(' · ') || 'sans thème'}</span>
              </td>
              <td class="px-4 py-3 whitespace-nowrap text-slate-500 dark:text-slate-400">{formatDate(post.date)}</td>
              <td class="px-4 py-3 text-right font-semibold text-slate-900 dark:text-white">{fmt(post.views)}</td>
              <td class="px-4 py-3 text-right">{fmt(post.views30)}<span class="block text-[11px] text-slate-500">{fmt(post.readers30)} lecteur(s)</span></td>
              <td class="px-4 py-3 text-right">{fmt(post.views7)}</td>
              <td class="px-4 py-3 whitespace-nowrap text-xs">
                <span class={post.hasImage ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'} title={post.hasImage ? 'Image de couverture' : "Pas d'image de couverture"}><i class="fa-solid fa-image"></i>{post.hasImage ? '' : ' manquante'}</span>
                <span class="text-slate-500 dark:text-slate-400 ml-2">{fmt(post.words)} mots</span>
                {#if post.hasEnglish}<span class="ml-2 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">EN</span>{/if}
                {#if post.words < 600}<span class="ml-2 text-amber-600 dark:text-amber-400" title="Article court : à enrichir"><i class="fa-solid fa-triangle-exclamation"></i></span>{/if}
              </td>
              <td class="px-4 py-3">
                {#if post.published}
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium border border-blue-500/20"><span class="w-1.5 h-1.5 rounded-full bg-blue-400"></span>Publié</span>
                {:else}
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-500 dark:text-slate-400 text-xs font-medium border border-slate-500/20"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>Brouillon</span>
                {/if}
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-end items-center gap-1 whitespace-nowrap">
                  <a href="/admin/articles/{post.slug}" class={icon} title="Modifier et voir les statistiques"><i class="fa-solid fa-pen-to-square"></i></a>
                  <button on:click={() => togglePublish(post)} disabled={togglingSlug === post.slug} class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition disabled:opacity-50 {post.published ? 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800' : 'border-blue-500/40 text-blue-700 dark:text-blue-300 hover:bg-blue-500/10'}" title={post.published ? 'Dépublier (sans supprimer)' : 'Publier'}>{togglingSlug === post.slug ? '...' : post.published ? 'Dépublier' : 'Publier'}</button>
                  <button on:click={() => openShareModal(post)} class={icon} title="Partager via Brevo (Email)"><i class="fa-solid fa-envelope"></i></button>
                  <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(titleOf(post) + ' ' + BLOG_URL + '/' + post.slug)}`} target="_blank" rel="noopener noreferrer" class={icon} title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                  <button on:click={() => copyLink(post.slug)} class={icon} title={copySuccessId === post.slug ? 'Copié !' : 'Copier le lien'}><i class="fa-solid {copySuccessId === post.slug ? 'fa-check text-blue-600 dark:text-blue-400' : 'fa-link'}"></i></button>
                  <a href={`${BLOG_URL}/${post.slug}`} target="_blank" rel="noopener noreferrer" class={icon} title="Voir l'article"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                  <button on:click={() => removePost(post)} disabled={deletingSlug === post.slug} class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition disabled:opacity-50" title="Supprimer"><i class="fa-solid fa-trash"></i></button>
                </div>
              </td>
            </tr>
          {:else}
            <tr>
              <td colspan="8" class="px-6 py-12 text-center text-slate-500">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800/50 mb-3"><i class="fa-solid fa-file-lines text-xl"></i></div>
                <p>Aucun article ne correspond.</p>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- Modal Partage Brevo -->
{#if shareModalOpen}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-slate-950/80 backdrop-blur-sm">
    <div class="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl shadow-2xl p-6 relative">
      <button 
        on:click={closeShareModal}
        class="absolute top-4 right-4 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition"
      >
        <i class="fa-solid fa-xmark"></i>
      </button>

      <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Partager par Email</h3>
      <p class="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Envoyer l'article <strong class="text-blue-600 dark:text-blue-400">"{selectedPost?.title.fr}"</strong> via Brevo.
      </p>

      <form on:submit|preventDefault={handleShare} class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Emails des destinataires (séparés par des virgules)</label>
          <textarea
            id="email"
            bind:value={targetEmail}
            required
            rows="3"
            placeholder="exemple1@domaine.com, exemple2@domaine.com..."
            class="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
          ></textarea>
        </div>

        <div>
          <label for="scheduledAt" class="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Planifier l'envoi (Optionnel)</label>
          <input
            type="datetime-local"
            id="scheduledAt"
            bind:value={scheduledAt}
            class="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <p class="text-xs text-slate-500 mt-1">Laissez vide pour envoyer immédiatement.</p>
        </div>

        {#if shareStatus === 'success'}
          <div class="p-3 bg-blue-50 dark:bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm flex items-center gap-2">
            <i class="fa-solid fa-check-circle"></i> {scheduledAt ? 'Email planifié avec succès !' : 'Email envoyé avec succès !'}
          </div>
        {:else if shareStatus.startsWith('error')}
          <div class="p-3 bg-blue-50 dark:bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm flex items-center gap-2">
            <i class="fa-solid fa-triangle-exclamation"></i> {shareStatus.replace('error: ', '')}
          </div>
        {/if}

        <div class="pt-4 flex justify-end gap-3">
          <button
            type="button"
            on:click={closeShareModal}
            class="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={sharing || !targetEmail}
            class="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {#if sharing}
              <i class="fa-solid fa-circle-notch fa-spin"></i> Traitement...
            {:else if scheduledAt}
              <i class="fa-solid fa-clock"></i> Planifier
            {:else}
              <i class="fa-solid fa-paper-plane"></i> Envoyer
            {/if}
          </button>
        </div>
      </form>
    </div>
  </div>
{/if}
