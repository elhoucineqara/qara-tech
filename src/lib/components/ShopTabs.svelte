<script lang="ts">
  import SubTabs from '$lib/components/SubTabs.svelte';
  const tabs = [
    { href: '/admin/shop', label: "Vue d'ensemble", icon: 'fa-chart-line' },
    { href: '/admin/shop/products', label: 'Produits', icon: 'fa-box-open' },
    { href: '/admin/shop/orders', label: 'Commandes', icon: 'fa-bag-shopping' },
    { href: '/admin/shop/customers', label: 'Clients', icon: 'fa-users' }
  ];
</script>

<SubTabs {tabs} />
