<script lang="ts">
  import { onMount } from 'svelte';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';
  import CourseEditor from '$lib/components/CourseEditor.svelte';
  onMount(() => { adminPageTitle.set('Nouvelle formation'); adminPageSubtitle.set('Modules, leçons et quiz'); });
</script>
<svelte:head><title>Nouvelle formation - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>
<a href="/admin/learning/formations" class="inline-block text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white mb-4"><i class="fa-solid fa-arrow-left mr-1.5"></i>Formations</a>
<CourseEditor />
