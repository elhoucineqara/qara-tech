<script lang="ts">
  import { onMount } from 'svelte';
  import ArticleEditor from '$lib/components/ArticleEditor.svelte';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';

  onMount(() => {
    adminPageTitle.set('Nouvel article');
    adminPageSubtitle.set('Rédiger un article pour le blog');
  });
</script>

<svelte:head><title>Nouvel article - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>

<a href="/admin/articles" class="inline-flex items-center gap-2 mb-5 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"><i class="fa-solid fa-arrow-left"></i> Articles</a>
<ArticleEditor />
