<script lang="ts">
  import ServiceDetail from '$lib/components/ServiceDetail.svelte';
  import { findService } from '$lib/content/local';
  export let data: { slug: string };
  $: service = findService(data.slug)!;
</script>

<ServiceDetail {service} />
