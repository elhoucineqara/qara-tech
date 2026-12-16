<script lang="ts">
  import { onMount } from 'svelte';
  import { adminPageTitle, adminPageSubtitle } from '$lib/stores/admin-ui';
  import CourseEditor from '$lib/components/CourseEditor.svelte';
  export let data;
  onMount(() => { adminPageTitle.set(data.course.title); adminPageSubtitle.set('Modifier la formation'); });
</script>
<svelte:head><title>{data.course.title} - Admin</title><meta name="robots" content="noindex, nofollow" /></svelte:head>
<a href="/admin/learning/formations" class="inline-block text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white mb-4"><i class="fa-solid fa-arrow-left mr-1.5"></i>Formations</a>
{#key data.course.slug}<CourseEditor course={data.course} />{/key}
