<script lang="ts">
  import { page } from '$app/stores';
  import { SITE_URL, BLOG_URL, LEARN_URL, SHOP_URL } from '$lib/config';

  export let mobileOpen = false;

  const groups = [
    {
      title: 'Pilotage',
      links: [
        { href: '/admin/dashboard', label: 'Tableau de bord', icon: 'fa-gauge-high' },
        { href: '/admin/visitors', label: 'Site principal', icon: 'fa-chart-line' }
      ]
    },
    {
      title: 'Sous-sites',
      links: [
        { href: '/admin/blog', label: 'Blog', icon: 'fa-newspaper' },
        { href: '/admin/learning', label: 'Formations', icon: 'fa-graduation-cap' },
        { href: '/admin/shop', label: 'Boutique', icon: 'fa-store' }
      ]
    },
    {
      title: 'Contenu',
      links: [
        { href: '/admin/articles', label: 'Articles', icon: 'fa-file-lines' },
        { href: '/admin/messages', label: 'Messages', icon: 'fa-inbox' },
        { href: '/admin/emails', label: 'Historique des emails', icon: 'fa-envelope-open-text' }
      ]
    }
  ];

  const sites = [
    { href: SITE_URL, label: 'Site principal', icon: 'fa-house' },
    { href: BLOG_URL, label: 'Blog', icon: 'fa-newspaper' },
    { href: LEARN_URL, label: 'Formations', icon: 'fa-book-open' },
    { href: SHOP_URL, label: 'Boutique', icon: 'fa-store' }
  ];

  $: pathname = $page.url.pathname;
  const isActive = (path: string, href: string) => path.startsWith(href);
</script>

{#if mobileOpen}
  <button
    type="button"
    class="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
    aria-label="Fermer le menu"
    on:click={() => (mobileOpen = false)}
  ></button>
{/if}

<aside
  class="fixed lg:sticky top-0 left-0 z-50 h-screen w-64 flex-shrink-0
         border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col
         transition-transform duration-300 lg:translate-x-0
         {mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}"
>
  <a href="/admin/dashboard" class="group flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
    <img
      src="/images/logo-header.png"
      alt="El Houcine QARA"
      width="40"
      height="40"
      class="w-10 h-10 object-contain group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
    />
    <div>
      <div class="text-base font-extrabold tracking-tight leading-none">
        <span class="text-slate-800 dark:text-slate-100">El Houcine </span><span class="text-gradient">QARA</span>
      </div>
      <div class="mt-1 text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">Administration</div>
    </div>
  </a>

  <nav class="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
    {#each groups as group}
      <div>
        <p class="px-3 mb-2 text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-semibold">{group.title}</p>
        <div class="space-y-1">
          {#each group.links as link}
            <a
              href={link.href}
              on:click={() => (mobileOpen = false)}
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300
                     {isActive(pathname, link.href)
                ? 'text-blue-700 dark:text-blue-300 bg-blue-50/80 dark:bg-blue-500/15'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}"
            >
              <i class="fa-solid {link.icon} w-4 text-center"></i>
              <span class="flex-1">{link.label}</span>
              {#if isActive(pathname, link.href)}<span class="w-1.5 h-1.5 rounded-full bg-blue-600"></span>{/if}
            </a>
          {/each}
        </div>
      </div>
    {/each}

    <div>
      <p class="px-3 mb-2 text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-semibold">Mes sites</p>
      <div class="space-y-1">
        {#each sites as s}
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
          >
            <i class="fa-solid {s.icon} w-4 text-center text-xs"></i>
            <span class="flex-1">{s.label}</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-60"></i>
          </a>
        {/each}
      </div>
    </div>
  </nav>

  <div class="px-5 py-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-500">
    Base de données : <code class="text-slate-500 dark:text-slate-400">qaratech</code>
  </div>
</aside>
