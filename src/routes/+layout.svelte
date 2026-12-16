<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import Header from '$lib/components/Header.svelte';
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

  const siteIcons = ['fa-pen-nib', 'fa-graduation-cap', 'fa-bag-shopping'];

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
    <slot />
  </main>

  {#if !isAdminRoute}
  <!-- ==================== FOOTER ==================== -->
  <footer class="relative mt-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
    <!-- Top fade -->
    

    <div class="container relative py-14">
      <div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-10 gap-y-12">
          <!-- Brand + socials -->
          <div class="lg:col-span-4">
            <a href="/" class="flex items-center gap-3 mb-5 group">
              <div class="w-16 h-16 p-1 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 group-hover:scale-105 transition-transform duration-300">
                <img src="/images/logo-header.png" alt="El Houcine QARA" width="64" height="64" class="w-full h-full object-contain" />
              </div>
              <div>
                <div class="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">El Houcine <span class="text-blue-600 dark:text-blue-400">QARA</span></div>
                <div class="mt-1 text-xs text-slate-500 dark:text-slate-400 font-medium">{$t('header.tagline')}</div>
              </div>
            </a>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              {$t('footer.tagline')}
            </p>
            <div class="mt-5 inline-flex items-center gap-2 badge-glass">
              <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>{$t('footer.available')}</span>
            </div>
            <div class="mt-6 flex items-center gap-2">
              {#each socials as s}
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  class="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700
                         flex items-center justify-center text-slate-500 dark:text-slate-400 {s.color}
                         hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
                >
                  <i class="{s.icon}"></i>
                </a>
              {/each}
            </div>
          </div>

          <!-- Quick links -->
          <div class="lg:col-span-2">
            <h3 class="font-bold text-slate-900 dark:text-white mb-5 text-sm uppercase tracking-wider">{$t('footer.navigate')}</h3>
            <ul class="space-y-3">
              {#each quickLinks as link}
                <li>
                  <a href={link.href} class="group inline-flex items-center text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    <span class="w-0 group-hover:w-3 h-px bg-blue-500 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
          </div>

          <!-- My sites + live projects -->
          <div class="lg:col-span-3">
            <h3 class="font-bold text-slate-900 dark:text-white mb-5 text-sm uppercase tracking-wider">{$t('footer.mySites')}</h3>
            <ul class="space-y-2.5">
              {#each siteLinks as link, i}
                <li>
                  <a
                    href={link.href}
                    class="group flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-400 hover:bg-blue-50/60 dark:hover:bg-blue-500/10 transition"
                  >
                    <span class="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm">
                      <i class="fa-solid {siteIcons[i] || 'fa-globe'}"></i>
                    </span>
                    <span class="flex-1">{link.label}</span>
                    <i class="fa-solid fa-arrow-right text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition"></i>
                  </a>
                </li>
              {/each}
            </ul>
            <h3 class="font-bold text-slate-900 dark:text-white mt-7 mb-4 text-sm uppercase tracking-wider">{$t('footer.liveProjects')}</h3>
            <ul class="space-y-2.5">
              {#each featuredLinks as link}
                <li>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" class="group inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-60 group-hover:opacity-100"></i>
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
          </div>

          <!-- Contact -->
          <div class="lg:col-span-3">
            <h3 class="font-bold text-slate-900 dark:text-white mb-5 text-sm uppercase tracking-wider">{$t('footer.getInTouch')}</h3>
            <ul class="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <a href="mailto:elhoucineqara114@gmail.com" class="group flex items-center gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition">
                  <span class="w-9 h-9 shrink-0 rounded-lg bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center"><i class="fa-solid fa-envelope"></i></span>
                  <span class="break-all">elhoucineqara114@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+212637446431" class="group flex items-center gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition">
                  <span class="w-9 h-9 shrink-0 rounded-lg bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center"><i class="fa-solid fa-phone"></i></span>
                  <span>+212 637 446 431</span>
                </a>
              </li>
            </ul>
            <a href="/contact" class="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 shadow-lg shadow-blue-600/25 transition">
              {$t('common.hireMe')}
              <i class="fa-solid fa-arrow-right text-xs"></i>
            </a>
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
