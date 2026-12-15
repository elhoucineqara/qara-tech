<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import SiteTraffic from '$lib/components/SiteTraffic.svelte';

  let traffic: SiteTraffic;

  onMount(() => {
    adminPageTitle.set('Site principal');
    adminPageSubtitle.set('Visiteurs de elhoucineqara.com');
    adminRefresh.set(() => traffic?.reload());
  });
  onDestroy(() => adminRefresh.set(null));
</script>

<svelte:head>
  <title>Visiteurs - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<SiteTraffic bind:this={traffic} site="main" />
