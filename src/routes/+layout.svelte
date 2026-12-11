<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import Header from '$lib/components/Header.svelte';
  import Search from '$lib/components/Search.svelte';
  import ScrollToTop from '$lib/components/ScrollToTop.svelte';
  import { theme } from '$lib/stores/theme';
  import { currentLang, t } from '$lib/i18n/i18n';
  import { SITE_URL, BLOG_URL, LEARN_URL, SHOP_URL } from '$lib/config';
  import { browser } from '$app/environment';

  // Une URL canonique par page, sur le domaine principal (évite le contenu
  // dupliqué entre elhoucineqara.com, www et les anciennes adresses).
  $: canonicalUrl = `${SITE_URL}${$page.url.pathname === '/' ? '/' : $page.url.pathname.replace(/\/$/, '')}`;
  $: isPrivateRoute = $page.url.pathname.startsWith('/admin');

  // /fr/... URLs are always French (so Google gets French HTML); every other URL
  // follows the visitor's saved choice. Set before the children render, on every request.
  $: pathIsFr = $page.url.pathname === '/fr' || $page.url.pathname.startsWith('/fr/');
  $: {
    if (!browser) currentLang.force(pathIsFr ? 'fr' : 'en');
    else if (pathIsFr) currentLang.force('fr');
    else currentLang.init();
  }

  onMount(() => {
    theme.init();
    if (!pathIsFr) currentLang.init();
  });

  $: isAdminRoute = $page.url.pathname.startsWith('/admin');

  const currentYear = new Date().getFullYear();

  $: quickLinks = [
    { href: '/', label: $t('nav.home') },
    { href: '/about', label: $t('nav.about') },
    { href: '/about#services', label: $t('nav.services') },
    { href: '/about#projects', label: $t('nav.projects') },
    { href: '/contact', label: $t('nav.contact') }
  ];

  $: siteLinks = [
    { href: BLOG_URL, label: $t('nav.blog') },
    { href: LEARN_URL, label: $t('nav.learn') },
    { href: SHOP_URL, label: $t('nav.shop') }
  ];

  const featuredLinks = [
    { href: 'http://harx.ai/', label: 'HARX · Contact Center' },
    { href: 'https://learn.qaranetwork.com/', label: 'Dar Al-Ilm · LMS' }
  ];

  const socials = [
    {
      href: 'mailto:elhoucineqara114@gmail.com',
      icon: 'fa-solid fa-envelope',
      label: 'Email',
      color: 'hover:text-blue-500'
    },
    {
      href: 'https://www.linkedin.com/in/el-houcine-qara-927b07302/',
      icon: 'fa-brands fa-linkedin-in',
      label: 'LinkedIn',
      color: 'hover:text-blue-600'
    },
    {
      href: 'https://wa.me/212637446431',
      icon: 'fa-brands fa-whatsapp',
      label: 'WhatsApp',
      color: 'hover:text-blue-500'
    },
    {
      href: 'https://github.com/elhoucineqara',
      icon: 'fa-brands fa-github',
      label: 'GitHub',
      color: 'hover:text-slate-900 dark:text-white'
    }
  ];
  import ParticlesBackground from '$lib/components/ParticlesBackground.svelte';
</script>

<svelte:head>
  {#if isPrivateRoute}
    <meta name="robots" content="noindex, nofollow" />
  {:else}
    <link rel="canonical" href={canonicalUrl} />
    <meta property="og:url" content={canonicalUrl} />
  {/if}
</svelte:head>

<div class="min-h-screen flex flex-col relative">
  {#if !isAdminRoute}
  <Header />
  {/if}

  <ParticlesBackground />
  <main class="flex-1 relative">
    {#if !isAdminRoute}
      <!-- Sits in the free space under the fixed header, above the page hero. -->
      <div class="absolute inset-x-0 top-[4.5rem] sm:top-[5.75rem] z-30"><Search site="main" lang={$currentLang} /></div>
    {/if}
    <slot />
  </main>

  {#if !isAdminRoute}
  <!-- ==================== FOOTER ==================== -->
  <footer class="relative mt-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
    <!-- Top fade -->
    

    <div class="container relative py-14">
      <div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <!-- Brand -->
          <div class="lg:col-span-1">
            <a href="/" class="flex items-center gap-3 mb-4 group">
              <div class="relative">
                <div
                  class="w-16 h-16 p-1 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70
                         group-hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src="/images/logo-emblem.png"
                    alt="El Houcine QARA"
                    width="48"
                    height="48"
                    class="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div>
                <div class="text-sm text-slate-600 dark:text-slate-300 font-medium max-w-[11rem] leading-snug">{$t('header.tagline')}</div>
              </div>
            </a>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {$t('footer.tagline')}
            </p>
            <div class="mt-4 inline-flex items-center gap-2 badge-glass">
              <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>{$t('footer.available')}</span>
            </div>
          </div>

          <!-- Quick links -->
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">{$t('footer.navigate')}</h3>
            <ul class="space-y-2.5">
              {#each quickLinks as link}
                <li>
                  <a
                    href={link.href}
                    class="group inline-flex items-center text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    <span class="w-0 group-hover:w-3 h-px bg-blue-500 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
            <h3 class="font-bold text-slate-900 dark:text-white mt-6 mb-4 text-sm uppercase tracking-wider">{$t('footer.mySites')}</h3>
            <ul class="space-y-2.5">
              {#each siteLinks as link}
                <li>
                  <a
                    href={link.href}
                    class="group inline-flex items-center text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    <span class="w-0 group-hover:w-3 h-px bg-blue-500 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
          </div>

          <!-- Featured projects -->
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">{$t('footer.liveProjects')}</h3>
            <ul class="space-y-2.5">
              {#each featuredLinks as link}
                <li>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-60 group-hover:opacity-100"></i>
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
          </div>

          <!-- Contact + socials -->
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">{$t('footer.getInTouch')}</h3>
            <ul class="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li class="flex items-start gap-2">
                <i class="fa-solid fa-envelope mt-1 text-blue-500"></i>
                <a href="mailto:elhoucineqara114@gmail.com" class="hover:text-blue-600 dark:hover:text-blue-400 transition break-all">
                  elhoucineqara114@gmail.com
                </a>
              </li>
              <li class="flex items-start gap-2">
                <i class="fa-solid fa-phone mt-1 text-blue-500"></i>
                <a href="tel:+212637446431" class="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  +212 637 446 431
                </a>
              </li>
              <li class="flex items-start gap-2">
                <i class="fa-solid fa-location-dot mt-1 text-blue-500"></i>
                <span>Bouznika, {$t('common.morocco')}</span>
              </li>
            </ul>

            <div class="mt-5 flex items-center gap-2">
              {#each socials as s}
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  class="w-10 h-10 rounded-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-white/80
                         flex items-center justify-center text-slate-500 dark:text-slate-400 {s.color}
                         hover:scale-110 hover:shadow-md transition-all duration-300"
                >
                  <i class="{s.icon}"></i>
                </a>
              {/each}
            </div>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p class="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
            © {currentYear} <span class="font-semibold text-slate-700 dark:text-slate-200">El Houcine QARA</span>. {$t('footer.rights')}
            · <a href="/privacy" class="underline hover:text-blue-600 dark:hover:text-blue-400">{$t('footer.privacy')}</a>
          </p>
          <p class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            {$t('footer.craftedWith')}
            <i class="fa-solid fa-heart text-blue-500 animate-pulse"></i>
            {$t('footer.craftedWithEnd')}
          </p>
        </div>
      </div>
    </div>
  </footer>

  <ScrollToTop />
  {/if}
</div>
