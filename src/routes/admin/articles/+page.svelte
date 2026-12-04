<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';

  export let data: any;
  $: posts = data.posts;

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
    if (!confirm('Publier ou mettre à jour les articles longs sur le blog ?')) return;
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
    const url = `${$page.url.origin}/blog/${slug}`;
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
      {publishing ? 'Publication...' : 'Publier les articles longs'}
    </button>
    {#if publishMsg}<span class="text-sm text-slate-300">{publishMsg}</span>{/if}
  </div>
  <div class="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-xl">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-300">
        <thead class="bg-slate-950/50 text-xs uppercase text-slate-400 font-semibold">
          <tr>
            <th scope="col" class="px-6 py-4">Titre (FR)</th>
            <th scope="col" class="px-6 py-4">Auteur</th>
            <th scope="col" class="px-6 py-4">Date</th>
            <th scope="col" class="px-6 py-4">Statut</th>
            <th scope="col" class="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800">
          {#each posts as post}
            <tr class="hover:bg-slate-800/30 transition-colors">
              <td class="px-6 py-4 font-medium text-white truncate max-w-[200px]" title={post.title.fr}>
                {post.title.fr || post.title.en}
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 text-xs">
                  <i class="fa-solid fa-user text-slate-500"></i> {post.author}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-slate-400">
                {formatDate(post.date)}
              </td>
              <td class="px-6 py-4">
                {#if post.published}
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Publié
                  </span>
                {:else}
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-400 text-xs font-medium border border-slate-500/20">
                    <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                    Brouillon
                  </span>
                {/if}
              </td>
              <td class="px-6 py-4 text-right flex justify-end gap-1">
                <button
                  on:click={() => openShareModal(post)}
                  class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-blue-500/20 transition-all border border-transparent hover:border-blue-500/30 group relative"
                  title="Partager via Brevo (Email)"
                >
                  <i class="fa-solid fa-envelope group-hover:scale-110 transition-transform"></i>
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent((post.title.fr || post.title.en) + ' ' + $page.url.origin + '/blog/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-400 hover:text-green-400 hover:bg-green-500/10 transition-all"
                  title="WhatsApp"
                >
                  <i class="fa-brands fa-whatsapp"></i>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent($page.url.origin + '/blog/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                  title="Facebook"
                >
                  <i class="fa-brands fa-facebook-f"></i>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent($page.url.origin + '/blog/' + post.slug)}&text=${encodeURIComponent(post.title.fr || post.title.en)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                  title="Twitter"
                >
                  <i class="fa-brands fa-twitter"></i>
                </a>
                <a
                  href="https://dev.to/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                  title="Dev.to"
                >
                  <i class="fa-brands fa-dev"></i>
                </a>
                <button
                  on:click={() => copyLink(post.slug)}
                  class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
                  title={copySuccessId === post.slug ? 'Copié !' : 'Copier le lien'}
                >
                  <i class="fa-solid {copySuccessId === post.slug ? 'fa-check text-blue-400' : 'fa-link'}"></i>
                </button>
                <a
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all border border-transparent hover:border-slate-700"
                  title="Voir l'article"
                >
                  <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </td>
            </tr>
          {:else}
            <tr>
              <td colspan="5" class="px-6 py-12 text-center text-slate-500">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/50 mb-3">
                  <i class="fa-solid fa-file-lines text-xl"></i>
                </div>
                <p>Aucun article trouvé.</p>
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
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
    <div class="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 relative">
      <button 
        on:click={closeShareModal}
        class="absolute top-4 right-4 text-slate-400 hover:text-white transition"
      >
        <i class="fa-solid fa-xmark"></i>
      </button>

      <h3 class="text-xl font-bold text-white mb-2">Partager par Email</h3>
      <p class="text-sm text-slate-400 mb-6">
        Envoyer l'article <strong class="text-blue-400">"{selectedPost?.title.fr}"</strong> via Brevo.
      </p>

      <form on:submit|preventDefault={handleShare} class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-medium text-slate-300 mb-1">Emails des destinataires (séparés par des virgules)</label>
          <textarea
            id="email"
            bind:value={targetEmail}
            required
            rows="3"
            placeholder="exemple1@domaine.com, exemple2@domaine.com..."
            class="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
          ></textarea>
        </div>

        <div>
          <label for="scheduledAt" class="block text-sm font-medium text-slate-300 mb-1">Planifier l'envoi (Optionnel)</label>
          <input
            type="datetime-local"
            id="scheduledAt"
            bind:value={scheduledAt}
            class="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <p class="text-xs text-slate-500 mt-1">Laissez vide pour envoyer immédiatement.</p>
        </div>

        {#if shareStatus === 'success'}
          <div class="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-sm flex items-center gap-2">
            <i class="fa-solid fa-check-circle"></i> {scheduledAt ? 'Email planifié avec succès !' : 'Email envoyé avec succès !'}
          </div>
        {:else if shareStatus.startsWith('error')}
          <div class="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-sm flex items-center gap-2">
            <i class="fa-solid fa-triangle-exclamation"></i> {shareStatus.replace('error: ', '')}
          </div>
        {/if}

        <div class="pt-4 flex justify-end gap-3">
          <button
            type="button"
            on:click={closeShareModal}
            class="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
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
