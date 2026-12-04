<script lang="ts">
  import LocalPage from '$lib/components/LocalPage.svelte';
  import { findCity, findService } from '$lib/content/local';
  export let data: { service: string; city: string };
  $: service = findService(data.service)!;
  $: city = findCity(data.city)!;
</script>

<LocalPage {service} {city} />
