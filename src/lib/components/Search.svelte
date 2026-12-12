<script lang="ts">
	/** Moves the dialog to <body>: the header's backdrop blur would otherwise trap a fixed overlay inside it. */
	function portal(node: HTMLElement) {
		document.body.appendChild(node);
		return { destroy() { node.remove(); } };
	}
	import { onMount, tick } from 'svelte';
	import { loadAll, search, highlight, SITE_ORDER, type Item, type Site } from '$lib/search';

	/** Site that renders the box (its own index is read from the same origin). */
	export let site: Site;
	export let lang: 'fr' | 'en' = 'fr';
	/** 'bar' is the wide box shown under the header, 'button' the compact one. */
	export let variant: 'button' | 'bar' = 'bar';

	const dict = {
		fr: {
			btn: 'Rechercher',
			bar: 'Rechercher',
			ph: 'Rechercher sur tous mes sites : cours, articles, services, produits…',
			all: 'Tout',
			sites: { main: 'Site principal', learn: 'Formations', blog: 'Blog', shop: 'Boutique' },
			kinds: { page: 'Page', service: 'Service', project: 'Projet', course: 'Cours', lesson: 'Leçon', quiz: 'Quiz', post: 'Article', product: 'Produit' },
			suggest: 'Suggestions',
			none: 'Aucun résultat pour',
			noneHint: 'Essayez un autre mot, ou une partie du mot.',
			loading: 'Chargement…',
			nav: 'naviguer',
			open: 'ouvrir',
			filter: 'filtrer',
			close: 'fermer'
		},
		en: {
			btn: 'Search',
			bar: 'Search',
			ph: 'Search all my sites: courses, articles, services, products…',
			all: 'All',
			sites: { main: 'Main site', learn: 'Courses', blog: 'Blog', shop: 'Shop' },
			kinds: { page: 'Page', service: 'Service', project: 'Project', course: 'Course', lesson: 'Lesson', quiz: 'Quiz', post: 'Article', product: 'Product' },
			suggest: 'Suggestions',
			none: 'No results for',
			noneHint: 'Try another word, or part of the word.',
			loading: 'Loading…',
			nav: 'navigate',
			open: 'open',
			filter: 'filter',
			close: 'close'
		}
	};
	const icons: Record<string, string> = {
		page: 'fa-file-lines',
		service: 'fa-briefcase',
		project: 'fa-diagram-project',
		course: 'fa-graduation-cap',
		lesson: 'fa-book-open',
		quiz: 'fa-circle-question',
		post: 'fa-newspaper',
		product: 'fa-bag-shopping'
	};
	const tone: Record<Site, string> = {
		main: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
		learn: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
		blog: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
		shop: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
	};

	let open = false;
	let q = '';
	let filter: Site | 'all' = 'all';
	let items: Item[] = [];
	let loading = false;
	let active = 0;
	let input: HTMLInputElement;
	let list: HTMLElement;
	let mac = false;

	$: t = dict[lang];
	$: hits = search(items, q, filter);
	// One flat list: by relevance when typing, by site when the box is empty.
	$: rows = q.trim() ? hits : SITE_ORDER.flatMap((s) => hits.filter((h) => h.item.site === s));
	$: flat = rows.map((r) => r.item);
	$: if (active >= flat.length) active = Math.max(0, flat.length - 1);
	$: if (open && typeof window !== 'undefined') load(lang);

	function load(l: string) {
		loading = true;
		loadAll(l, site).then((r) => {
			items = r;
			loading = false;
		});
	}

	async function show() {
		open = true;
		q = '';
		filter = 'all';
		active = 0;
		document.body.style.overflow = 'hidden';
		await tick();
		input?.focus();
	}
	function hide() {
		open = false;
		document.body.style.overflow = '';
	}
	/** Same-site results go through the router, others are normal links. */
	const href = (h: string) => (typeof location !== 'undefined' && h.startsWith(location.origin) ? h.slice(location.origin.length) || '/' : h);

	const filters: (Site | 'all')[] = ['all', ...SITE_ORDER];
	function pickFilter(f: Site | 'all') {
		filter = f;
		active = 0;
		input?.focus();
	}
	const filterLabel = (f: Site | 'all', d: (typeof dict)['fr']) => (f === 'all' ? d.all : d.sites[f]);

	function scrollActive() {
		tick().then(() => list?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' }));
	}
	function onKey(e: KeyboardEvent) {
		const tag = (e.target as HTMLElement)?.tagName;
		const typing = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable;
		if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			open ? hide() : show();
			return;
		}
		if (!open) {
			if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
				e.preventDefault();
				show();
			}
			return;
		}
		if (e.key === 'Escape') {
			e.preventDefault();
			hide();
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			active = flat.length ? (active + 1) % flat.length : 0;
			scrollActive();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			active = flat.length ? (active - 1 + flat.length) % flat.length : 0;
			scrollActive();
		} else if (e.key === 'Enter') {
			e.preventDefault();
			(list?.querySelector('[data-active="true"]') as HTMLElement | null)?.click();
		} else if (e.key === 'Tab') {
			e.preventDefault();
			const order: (Site | 'all')[] = ['all', ...SITE_ORDER];
			const i = order.indexOf(filter);
			filter = order[(i + (e.shiftKey ? -1 : 1) + order.length) % order.length];
			active = 0;
		}
	}
	onMount(() => {
		mac = /Mac|iPhone|iPad/.test(navigator.platform);
	});
</script>

<svelte:window on:keydown={onKey} />

{#if variant === 'bar'}
	<div class="relative z-30 mx-auto w-full max-w-2xl px-4">
		<button
			type="button"
			on:click={show}
			aria-label={t.btn}
			class="group w-full h-10 sm:h-11 px-4 rounded-xl flex items-center gap-3 text-left bg-white/80 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all duration-300 text-sm"
		>
			<i class="fa-solid fa-magnifying-glass text-slate-400 group-hover:text-blue-500 transition-colors"></i>
			<span class="flex-1 truncate">{t.bar}</span>
			<kbd class="hidden sm:inline-block shrink-0 rounded-md border border-slate-300 dark:border-slate-600 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">{mac ? '⌘' : 'Ctrl'} K</kbd>
		</button>
	</div>
{:else}
<button
	type="button"
	on:click={show}
	aria-label={t.btn}
	class="h-10 w-10 sm:w-auto sm:px-3 rounded-xl flex items-center justify-center gap-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-white/70 dark:border-slate-700/70 text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800/90 hover:shadow-md transition-all duration-300 text-sm font-semibold"
>
	<i class="fa-solid fa-magnifying-glass text-sm"></i>
	<span class="hidden md:inline">{t.btn}</span>
	<kbd class="hidden md:inline-block rounded-md border border-slate-300 dark:border-slate-600 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">{mac ? '⌘' : 'Ctrl'} K</kbd>
</button>
{/if}

{#if open}
	<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
	<div use:portal class="fixed inset-0 z-[100] flex items-start justify-center px-3 pt-[8vh] sm:pt-[12vh] bg-slate-900/50 backdrop-blur-sm" on:click|self={hide}>
		<div role="dialog" aria-modal="true" aria-label={t.btn} class="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[78vh]">
			<div class="flex items-center gap-3 px-4 border-b border-slate-200 dark:border-slate-800">
				<i class="fa-solid fa-magnifying-glass text-slate-400"></i>
				<input
					bind:this={input}
					bind:value={q}
					on:input={() => (active = 0)}
					type="search"
					autocomplete="off"
					spellcheck="false"
					placeholder={t.ph}
					class="flex-1 min-w-0 bg-transparent py-4 text-base text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:outline-none focus:ring-0 border-0 shadow-none [&::-webkit-search-cancel-button]:hidden"
				/>
				<button type="button" on:click={hide} class="shrink-0 rounded-md border border-slate-300 dark:border-slate-600 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">Esc</button>
			</div>

			<div class="flex shrink-0 gap-1.5 px-4 py-2.5 overflow-x-auto overflow-y-hidden border-b border-slate-200 dark:border-slate-800">
				{#each filters as f}
					<button
						type="button"
						on:click={() => {
							pickFilter(f);
						}}
						class="shrink-0 h-7 inline-flex items-center rounded-full px-3 text-xs leading-none font-semibold transition-colors {filter === f ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}"
					>{filterLabel(f, t)}</button>
				{/each}
			</div>

			<div bind:this={list} class="overflow-y-auto overscroll-contain p-2">
				{#if loading && !items.length}
					<p class="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">{t.loading}</p>
				{:else if !flat.length}
					<div class="px-3 py-10 text-center">
						<p class="text-sm font-semibold text-slate-700 dark:text-slate-200">{t.none} « {q} »</p>
						<p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.noneHint}</p>
					</div>
				{:else}
					{#if !q.trim()}<p class="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">{t.suggest}</p>{/if}
					{#each rows as r, n}
						<a
							href={href(r.item.href)}
							data-active={n === active}
							on:click={hide}
							on:mousemove={() => (active = n)}
							class="flex items-center gap-3 rounded-xl px-3 py-2.5 {n === active ? 'bg-blue-50 dark:bg-blue-500/15' : ''}"
						>
							<span class="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-sm {tone[r.item.site]}"><i class="fa-solid {icons[r.item.kind] ?? 'fa-file-lines'}"></i></span>
							<span class="min-w-0 flex-1">
								<span class="block truncate text-sm font-semibold text-slate-900 dark:text-white">{#each highlight(r.item.title, q) as [s, m]}{#if m}<mark class="bg-yellow-200/80 dark:bg-yellow-400/30 text-inherit rounded-sm">{s}</mark>{:else}{s}{/if}{/each}</span>
								{#if r.item.sub}<span class="block truncate text-xs text-slate-500 dark:text-slate-400">{r.item.sub}</span>{/if}
							</span>
							<span class="hidden sm:inline shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold {tone[r.item.site]}">{t.sites[r.item.site]} · {t.kinds[r.item.kind]}</span>
						</a>
					{/each}
				{/if}
			</div>

			<div class="hidden sm:flex items-center gap-4 px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
				<span><kbd class="font-semibold">↑↓</kbd> {t.nav}</span>
				<span><kbd class="font-semibold">↵</kbd> {t.open}</span>
				<span><kbd class="font-semibold">Tab</kbd> {t.filter}</span>
				<span class="ml-auto"><kbd class="font-semibold">Esc</kbd> {t.close}</span>
			</div>
		</div>
	</div>
{/if}
