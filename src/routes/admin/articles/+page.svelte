<script lang="ts">
  import { BLOG_URL } from '$lib/config';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';

  export let data: any;
  let posts: any[] = data.posts;
  let query = '';
  let filter: 'all' | 'published' | 'draft' = 'all';
  const tabs: Array<{ key: 'all' | 'published' | 'draft'; label: string }> = [
    { key: 'all', label: 'Tous' },
    { key: 'published', label: 'Publiés' },
    { key: 'draft', label: 'Brouillons' }
  ];
  let togglingSlug = '';
  let toggleError = '';

  $: counts = {
    all: posts.length,
    published: posts.filter((p) => p.published).length,
    draft: posts.filter((p) => !p.published).length
  };
  $: shown = posts.filter((p) => {
    if (filter === 'published' && !p.published) return false;
    if (filter === 'draft' && p.published) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      String(p.title?.fr ?? '').toLowerCase().includes(q) ||
      String(p.title?.en ?? '').toLowerCase().includes(q) ||
      String(p.slug).includes(q) ||
      p.tags.some((t: string) => t.toLowerCase().includes(q))
    );
  });

  async function togglePublish(post: any) {
    const next = !post.published;
    if (!next && !confirm(`Dépublier « ${post.title.fr || post.title.en} » ? L'article ne sera plus visible sur le blog (il n'est pas supprimé).`)) return;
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
    adminPageSubtitle.set('Gérer et partager vos articles de blog');
  });

  async function publishSeo() {
    if (!confirm('Mettre à jour les textes des articles longs ? Les articles que vous avez dépubliés restent dépubliés.')) return;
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

  function openShareModal(post: any) {
    selectedPost = post;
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
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  let copySuccessId = '';
  function copyLink(slug: string) {
    const url = `${BLOG_URL}/${slug}`;
    navigator.clipboard.writeText(url);
    copySuccessId = slug;
    setTimeout(() => { copySuccessId = ''; }, 2000);
  }
</script>

<div class="space-y-6">
  <div class="flex flex-wrap items-center gap-3">
    <button
      type="button"
      on:click={publishSeo}
      disabled={publishing}
      class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 transition"
    >
      <i class="fa-solid fa-cloud-arrow-up"></i>
      {publishing ? 'Mise à jour...' : 'Mettre à jour les articles longs'}
    </button>
    {#if publishMsg}<span class="text-sm text-slate-600 dark:text-slate-300">{publishMsg}</span>{/if}
  </div>

  <div class="flex flex-wrap items-center gap-3">
    <div class="relative flex-1 min-w-[220px] max-w-md">
      <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
      <input
        type="search"
        bind:value={query}
        placeholder="Rechercher un titre, un thème..."
        class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
      />
    </div>
    <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1 text-sm">
      {#each tabs as tab}
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg transition {filter === tab.key ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}"
          on:click={() => (filter = tab.key)}>{tab.label} <span class="opacity-70">{counts[tab.key]}</span></button>
      {/each}
    </div>
    {#if toggleError}<span class="text-sm text-blue-700 dark:text-blue-300">{toggleError}</span>{/if}
  </div>
  <div class="bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden backdrop-blur-xl">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-600 dark:text-slate-300">
        <thead class="bg-slate-50 dark:bg-slate-950/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold">
          <tr>
            <th scope="col" class="px-6 py-4">Titre (FR)</th>
            <th scope="col" class="px-6 py-4">Auteur</th>
            <th scope="col" class="px-6 py-4">Date</th>
            <th scope="col" class="px-6 py-4">Qualité</th>
            <th scope="col" class="px-6 py-4">Statut</th>
            <th scope="col" class="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
          {#each shown as post}
            <tr class="hover:bg-slate-100 dark:hover:bg-slate-800/30 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900 dark:text-white truncate max-w-[200px]" title={post.title.fr}>
                {post.title.fr || post.title.en}
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 text-xs">
                  <i class="fa-solid fa-user text-slate-500"></i> {post.author}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
                {formatDate(post.date)}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-xs">
                <span class={post.hasImage ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'} title={post.hasImage ? 'Image de couverture' : 'Pas d\'image de couverture'}>
                  <i class="fa-solid {post.hasImage ? 'fa-image' : 'fa-image'}"></i>{post.hasImage ? '' : ' manquante'}
                </span>
                <span class="text-slate-500 dark:text-slate-400 ml-2" title="Nombre de mots">{post.words} mots</span>
                {#if post.hasEnglish}<span class="ml-2 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">EN</span>{/if}
                {#if post.words < 600}<span class="ml-2 text-amber-600 dark:text-amber-400" title="Article court : à enrichir"><i class="fa-solid fa-triangle-exclamation"></i></span>{/if}
              </td>
              <td class="px-6 py-4">
                {#if post.published}
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium border border-blue-500/20">
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Publié
                  </span>
                {:else}
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-500 dark:text-slate-400 text-xs font-medium border border-slate-500/20">
                    <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                    Brouillon
                  </span>
                {/if}
              </td>
              <td class="px-6 py-4 text-right flex justify-end gap-1">
                <button
                  on:click={() => togglePublish(post)}
                  disabled={togglingSlug === post.slug}
                  class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition disabled:opacity-50 {post.published ? 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800' : 'border-blue-500/40 text-blue-700 dark:text-blue-300 hover:bg-blue-500/10'}"
                  title={post.published ? 'Dépublier (sans supprimer)' : 'Publier'}
                >
                  {togglingSlug === post.slug ? '...' : post.published ? 'Dépublier' : 'Publier'}
                </button>
                <button
                  on:click={() => openShareModal(post)}
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-blue-500/20 transition-all border border-transparent hover:border-blue-500/30 group relative"
                  title="Partager via Brevo (Email)"
                >
                  <i class="fa-solid fa-envelope group-hover:scale-110 transition-transform"></i>
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent((post.title.fr || post.title.en) + ' ' + BLOG_URL + '/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-green-400 hover:bg-green-500/10 transition-all"
                  title="WhatsApp"
                >
                  <i class="fa-brands fa-whatsapp"></i>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(BLOG_URL + '/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                  title="Facebook"
                >
                  <i class="fa-brands fa-facebook-f"></i>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(BLOG_URL + '/' + post.slug)}&text=${encodeURIComponent(post.title.fr || post.title.en)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                  title="Twitter"
                >
                  <i class="fa-brands fa-twitter"></i>
                </a>
                <a
                  href="https://dev.to/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                  title="Dev.to"
                >
                  <i class="fa-brands fa-dev"></i>
                </a>
                <button
                  on:click={() => copyLink(post.slug)}
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all"
                  title={copySuccessId === post.slug ? 'Copié !' : 'Copier le lien'}
                >
                  <i class="fa-solid {copySuccessId === post.slug ? 'fa-check text-blue-600 dark:text-blue-400' : 'fa-link'}"></i>
                </button>
                <a
                  href={`${BLOG_URL}/${post.slug}`}
                  target="_blank"
                  class="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-300 dark:hover:border-slate-700"
                  title="Voir l'article"
                >
                  <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </td>
            </tr>
          {:else}
            <tr>
              <td colspan="6" class="px-6 py-12 text-center text-slate-500">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800/50 mb-3">
                  <i class="fa-solid fa-file-lines text-xl"></i>
                </div>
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
