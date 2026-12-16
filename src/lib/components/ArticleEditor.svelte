<script lang="ts">
  import { goto } from '$app/navigation';
  import { BLOG_URL } from '$lib/config';
  import { renderMarkdown } from '$lib/utils/markdown';
  import { slugify, wordCount, readTimeFor, type EditableArticle } from '$lib/utils/articles';

  /** null = new article. */
  export let article: EditableArticle | null = null;

  const isNew = article === null;
  const toLocal = (iso: string) => {
    const d = new Date(iso);
    const off = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - off).toISOString().slice(0, 16);
  };

  let slug = article?.slug ?? '';
  let slugTouched = !isNew;
  let titleFr = article?.title.fr ?? '';
  let titleEn = article?.title.en ?? '';
  let excerptFr = article?.excerpt.fr ?? '';
  let excerptEn = article?.excerpt.en ?? '';
  let contentFr = article?.content.fr ?? '';
  let contentEn = article?.content.en ?? '';
  let author = article?.author ?? 'El Houcine QARA';
  let date = toLocal(article?.date ?? new Date().toISOString());
  let tags = (article?.tags ?? []).join(', ');
  let image = article?.image ?? '';
  let readTimeManual = article ? String(article.readTime || '') : '';
  let published = article?.published ?? false;

  let lang: 'fr' | 'en' = 'fr';
  let preview = false;
  let saving = false;
  let deleting = false;
  let message = '';
  let isError = false;

  $: if (!slugTouched) slug = titleFr ? slugify(titleFr) : '';
  $: words = wordCount(contentFr);
  $: autoMinutes = readTimeFor(words);
  $: body = lang === 'fr' ? contentFr : contentEn;
  $: html = preview ? renderMarkdown(body) : '';
  $: tagList = tags.split(',').map((t) => t.trim()).filter(Boolean);

  function payload(publish: boolean) {
    return {
      slug,
      title: { fr: titleFr, en: titleEn },
      excerpt: { fr: excerptFr, en: excerptEn },
      content: { fr: contentFr, en: contentEn },
      author,
      date: new Date(date).toISOString(),
      tags: tagList,
      readTime: Number(readTimeManual) || undefined,
      image,
      published: publish
    };
  }

  async function save(publish: boolean) {
    saving = true;
    message = '';
    isError = false;
    try {
      const res = await fetch(isNew ? '/api/admin/articles' : `/api/admin/articles/${article!.slug}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload(publish))
      });
      const out = await res.json().catch(() => ({}));
      if (res.status === 401) return goto('/admin');
      if (!res.ok) throw new Error(out.error || 'Enregistrement impossible');
      published = publish;
      message = publish ? 'Article publié.' : 'Brouillon enregistré.';
      if (isNew) await goto(`/admin/articles/${out.slug}`);
    } catch (e) {
      isError = true;
      message = e instanceof Error ? e.message : 'Enregistrement impossible';
    } finally {
      saving = false;
    }
  }

  async function remove() {
    if (isNew) return;
    if (!confirm(`Supprimer définitivement « ${titleFr} » ? Cette action est irréversible. Pour le retirer du blog sans le perdre, enregistrez-le en brouillon.`)) return;
    deleting = true;
    try {
      const res = await fetch(`/api/admin/articles/${article!.slug}`, { method: 'DELETE' });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Suppression impossible');
      await goto('/admin/articles');
    } catch (e) {
      isError = true;
      message = e instanceof Error ? e.message : 'Suppression impossible';
    } finally {
      deleting = false;
    }
  }

  function hideBroken(e: Event) {
    (e.currentTarget as HTMLImageElement).style.display = 'none';
  }

  const input =
    'w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500';
  const label = 'block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1';
</script>

<div class="grid xl:grid-cols-[1fr_20rem] gap-6 items-start">
  <div class="space-y-5">
    <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1 text-sm">
      {#each [['fr', 'Français'], ['en', 'English']] as [k, name]}
        <button type="button" class="px-3 py-1.5 rounded-lg transition {lang === k ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}" on:click={() => (lang = k === 'en' ? 'en' : 'fr')}>{name}</button>
      {/each}
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 space-y-4">
      {#if lang === 'fr'}
        <div>
          <label class={label} for="a-title-fr">Titre *</label>
          <input id="a-title-fr" class={input} bind:value={titleFr} maxlength="200" placeholder="Titre de l'article" />
        </div>
        <div>
          <label class={label} for="a-excerpt-fr">Résumé (affiché dans les listes et sur Google)</label>
          <textarea id="a-excerpt-fr" class={input} rows="2" maxlength="400" bind:value={excerptFr}></textarea>
          <p class="text-xs text-slate-500 mt-1">{excerptFr.length}/400 · idéal : 120 à 160 caractères</p>
        </div>
      {:else}
        <div>
          <label class={label} for="a-title-en">Title</label>
          <input id="a-title-en" class={input} bind:value={titleEn} maxlength="200" placeholder="Laisser vide : le blog affichera la version française" />
        </div>
        <div>
          <label class={label} for="a-excerpt-en">Summary</label>
          <textarea id="a-excerpt-en" class={input} rows="2" maxlength="400" bind:value={excerptEn}></textarea>
        </div>
      {/if}

      <div>
        <div class="flex items-center justify-between mb-1">
          <label class={label + ' mb-0'} for="a-content">Texte (Markdown)</label>
          <button type="button" class="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline" on:click={() => (preview = !preview)}>
            <i class="fa-solid {preview ? 'fa-pen' : 'fa-eye'}"></i> {preview ? 'Modifier' : 'Aperçu'}
          </button>
        </div>
        {#if preview}
          <div class="min-h-[24rem] rounded-lg border border-slate-300 dark:border-slate-700 p-4 text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
            {#if body.trim()}{@html html}{:else}<span class="text-slate-500">Rien à afficher.</span>{/if}
          </div>
        {:else if lang === 'fr'}
          <textarea id="a-content" class="{input} font-mono" rows="22" bind:value={contentFr} placeholder={'## Un titre de section\n\nVotre texte en **Markdown**…'}></textarea>
        {:else}
          <textarea id="a-content" class="{input} font-mono" rows="22" bind:value={contentEn} placeholder="English text (optional)"></textarea>
        {/if}
        <p class="text-xs text-slate-500 mt-1">
          {wordCount(body).toLocaleString('fr-FR')} mots{lang === 'fr' ? ` · environ ${autoMinutes} min de lecture` : ''}
          {#if lang === 'fr' && words > 0 && words < 600}· <span class="text-amber-600 dark:text-amber-400">article court : 600 mots ou plus se classent mieux</span>{/if}
        </p>
      </div>
    </div>
  </div>

  <aside class="space-y-5 xl:sticky xl:top-24">
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-sm font-bold text-slate-900 dark:text-white">Statut</span>
        <span class="px-2.5 py-1 rounded-full text-xs font-medium border {published ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' : 'bg-slate-500/10 text-slate-500 dark:text-slate-400 border-slate-500/20'}">{published ? 'Publié' : 'Brouillon'}</span>
      </div>
      {#if message}
        <p class="text-sm {isError ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}" role="status">{message}</p>
      {/if}
      <button type="button" disabled={saving} on:click={() => save(true)} class="w-full px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 transition">
        {saving ? 'Enregistrement…' : published ? 'Enregistrer et rester publié' : 'Publier'}
      </button>
      <button type="button" disabled={saving} on:click={() => save(false)} class="w-full px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 transition">
        {published ? 'Repasser en brouillon' : 'Enregistrer le brouillon'}
      </button>
      {#if !isNew}
        <div class="flex gap-2 pt-1">
          <a href="{BLOG_URL}/{article?.slug}" target="_blank" rel="noopener noreferrer" class="flex-1 text-center px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"><i class="fa-solid fa-arrow-up-right-from-square"></i> Voir</a>
          <button type="button" disabled={deleting} on:click={remove} class="flex-1 px-3 py-2 rounded-lg text-xs font-semibold border border-red-300 dark:border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 disabled:opacity-60 transition"><i class="fa-solid fa-trash"></i> Supprimer</button>
        </div>
      {/if}
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 space-y-4">
      <div>
        <label class={label} for="a-slug">Adresse</label>
        <input id="a-slug" class={input} bind:value={slug} readonly={!isNew} on:input={() => (slugTouched = true)} placeholder="adresse-de-l-article" />
        <p class="text-xs text-slate-500 mt-1 break-all">{BLOG_URL}/{slug || '…'}{isNew ? '' : ' · ne change plus après création'}</p>
      </div>
      <div>
        <label class={label} for="a-tags">Thèmes (séparés par des virgules)</label>
        <input id="a-tags" class={input} bind:value={tags} placeholder="Web Development, Business" />
        {#if tagList.length}
          <div class="flex flex-wrap gap-1.5 mt-2">{#each tagList as t}<span class="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs">{t}</span>{/each}</div>
        {/if}
      </div>
      <div>
        <label class={label} for="a-image">Image de couverture</label>
        <input id="a-image" class={input} bind:value={image} placeholder="https://… ou /images/blog/nom.jpg" />
        {#if image}<img src={image} alt="" class="mt-2 rounded-lg max-h-32 w-full object-cover border border-slate-200 dark:border-slate-800" on:error={hideBroken} />{/if}
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class={label} for="a-date">Date</label>
          <input id="a-date" type="datetime-local" class={input} bind:value={date} />
        </div>
        <div>
          <label class={label} for="a-rt">Lecture (min)</label>
          <input id="a-rt" type="number" min="1" max="240" class={input} bind:value={readTimeManual} placeholder={String(autoMinutes)} />
        </div>
      </div>
      <div>
        <label class={label} for="a-author">Auteur</label>
        <input id="a-author" class={input} bind:value={author} maxlength="80" />
      </div>
    </div>
  </aside>
</div>
