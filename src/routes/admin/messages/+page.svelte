<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { adminPageTitle, adminPageSubtitle, adminRefresh } from '$lib/stores/admin-ui';
  import type { ContactMessage } from '$lib/server/contact-messages';

  let messages: ContactMessage[] = [];
  let loading = true;
  let error = '';
  let selected: ContactMessage | null = null;
  let query = '';
  let filter: 'all' | 'unread' | 'read' = 'all';
  const tabs: Array<{ key: 'all' | 'unread' | 'read'; label: string }> = [
    { key: 'all', label: 'Tous' },
    { key: 'unread', label: 'Non lus' },
    { key: 'read', label: 'Lus' }
  ];

  $: shown = messages.filter((m) => {
    if (filter === 'unread' && m.read) return false;
    if (filter === 'read' && !m.read) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${m.firstName} ${m.lastName} ${m.email} ${m.phone} ${m.message}`.toLowerCase().includes(q);
  });

  async function markUnread(id: string) {
    await fetch('/api/admin/messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action: 'unread' })
    });
    messages = messages.map((m) => (m.id === id ? { ...m, read: false } : m));
    if (selected?.id === id) selected = { ...selected, read: false };
  }

  const whatsapp = (phone: string) => phone.replace(/\D/g, '');
  const replyHref = (m: ContactMessage) =>
    `mailto:${m.email}?subject=${encodeURIComponent('Re: Contact elhoucineqara.com')}&body=${encodeURIComponent(
      `\n\n---\nLe ${formatDate(m.createdAt)}, ${m.firstName} ${m.lastName} a écrit :\n${m.message}`
    )}`;

  /** A cell that starts with = + - or @ would be run as a formula by spreadsheets: neutralise it. */
  const csvCell = (v: string) => {
    let t = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
    return `"${t.replace(/"/g, '""')}"`;
  };
  function exportCsv() {
    const rows = [['Date', 'Prénom', 'Nom', 'Email', 'Téléphone', 'Lu', 'Message']].concat(
      shown.map((m) => [m.createdAt, m.firstName, m.lastName, m.email, m.phone, m.read ? 'oui' : 'non', m.message])
    );
    const blob = new Blob(['\ufeff' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `messages-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function loadMessages() {
    loading = true;
    error = '';
    try {
      const res = await fetch('/api/admin/messages');
      if (res.status === 401) {
        await goto('/admin');
        return;
      }
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      messages = data.messages ?? [];
    } catch {
      error = 'Impossible de charger les messages';
    } finally {
      loading = false;
    }
  }

  async function markRead(id: string) {
    await fetch('/api/admin/messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action: 'read' })
    });
    messages = messages.map((m) => (m.id === id ? { ...m, read: true } : m));
    if (selected?.id === id) selected = { ...selected, read: true };
  }

  async function removeMessage(id: string) {
    if (!confirm('Supprimer ce message ?')) return;
    const res = await fetch('/api/admin/messages', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    if (res.ok) {
      messages = messages.filter((m) => m.id !== id);
      if (selected?.id === id) selected = null;
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function openMessage(msg: ContactMessage) {
    selected = msg;
    if (!msg.read) markRead(msg.id);
  }

  $: unreadCount = messages.filter((m) => !m.read).length;
  $: adminPageSubtitle.set(
    `${messages.length} message${messages.length !== 1 ? 's' : ''}${unreadCount ? ` · ${unreadCount} non lu${unreadCount !== 1 ? 's' : ''}` : ''}`
  );

  onMount(() => {
    adminPageTitle.set('Messages contact');
    adminRefresh.set(loadMessages);
    loadMessages();
  });

  onDestroy(() => {
    adminRefresh.set(null);
  });
</script>

<svelte:head>
  <title>Messages - Admin</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if loading}
  <div class="flex justify-center py-20">
        <svg class="animate-spin h-8 w-8 text-blue-500" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    {:else if error}
      <div class="text-center py-16 text-blue-600 dark:text-blue-400">{error}</div>
    {:else if messages.length === 0}
      <div class="text-center py-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <i class="fa-solid fa-inbox text-4xl text-slate-400 dark:text-slate-600 mb-4"></i>
        <p class="text-slate-500 dark:text-slate-400">Aucun message pour le moment</p>
        <p class="text-sm text-slate-500 mt-2">Les soumissions du formulaire contact apparaîtront ici.</p>
      </div>
    {:else}
      <div class="grid lg:grid-cols-5 gap-6">
        <!-- List -->
        <div class="lg:col-span-2">
          <div class="mb-3 space-y-2">
            <div class="relative">
              <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
              <input
                type="search"
                bind:value={query}
                placeholder="Rechercher un nom, un email, un mot..."
                class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div class="flex items-center justify-between gap-2">
              <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-1 text-xs">
                {#each tabs as tab}
                  <button
                    type="button"
                    class="px-2.5 py-1 rounded-lg transition {filter === tab.key ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}"
                    on:click={() => (filter = tab.key)}>{tab.label}</button>
                {/each}
              </div>
              <button type="button" on:click={exportCsv} class="text-xs px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                <i class="fa-solid fa-file-csv mr-1 text-blue-600 dark:text-blue-400"></i>Exporter ({shown.length})
              </button>
            </div>
          </div>
        <div class="space-y-2 max-h-[65vh] overflow-y-auto pr-1">
          {#if shown.length === 0}
            <p class="text-sm text-slate-500 py-6 text-center">Aucun message ne correspond.</p>
          {/if}
          {#each shown as msg (msg.id)}
            <button
              type="button"
              on:click={() => openMessage(msg)}
              class="w-full text-left p-4 rounded-xl border transition
                     {selected?.id === msg.id
                ? 'border-blue-500/50 bg-blue-50 dark:bg-blue-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900'}
                     {!msg.read ? 'ring-1 ring-blue-500/30' : ''}"
            >
              <div class="flex items-start justify-between gap-2 mb-1">
                <span class="font-semibold text-slate-900 dark:text-white truncate">
                  {msg.firstName} {msg.lastName}
                </span>
                {#if !msg.read}
                  <span class="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1.5"></span>
                {/if}
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 truncate">{msg.email}</p>
              <p class="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">{msg.message}</p>
              <p class="text-[10px] text-slate-500 mt-2">{formatDate(msg.createdAt)}</p>
            </button>
          {/each}
        </div>
        </div>

        <!-- Detail -->
        <div class="lg:col-span-3">
          {#if selected}
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 sm:p-8 sticky top-24">
              <div class="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 class="text-xl font-bold text-slate-900 dark:text-white">
                    {selected.firstName} {selected.lastName}
                  </h2>
                  <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">{formatDate(selected.createdAt)}</p>
                </div>
                <button
                  type="button"
                  on:click={() => selected && removeMessage(selected.id)}
                  class="p-2 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition"
                  title="Supprimer"
                >
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>

              <div class="space-y-4 mb-6">
                <a
                  href="mailto:{selected.email}"
                  class="flex items-center gap-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <i class="fa-solid fa-envelope text-blue-600 dark:text-blue-400 w-5"></i>
                  <span class="text-slate-700 dark:text-slate-200 break-all">{selected.email}</span>
                </a>
                {#if selected.phone}
                  <a
                    href="tel:{selected.phone}"
                    class="flex items-center gap-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <i class="fa-solid fa-phone text-blue-600 dark:text-blue-400 w-5"></i>
                    <span class="text-slate-700 dark:text-slate-200">{selected.phone}</span>
                  </a>
                {/if}
              </div>

              <div class="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-5">
                <h3 class="text-xs uppercase tracking-wider text-slate-500 mb-3">Message</h3>
                <p class="text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>

              <div class="mt-6 flex flex-wrap gap-3">
                <a
                  href={replyHref(selected)}
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white
                         bg-blue-600 hover:opacity-90 transition"
                >
                  <i class="fa-solid fa-reply"></i>
                  Répondre par email
                </a>
                {#if selected.phone && whatsapp(selected.phone).length >= 8}
                  <a
                    href="https://wa.me/{whatsapp(selected.phone)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-green-600 hover:opacity-90 transition"
                  >
                    <i class="fa-brands fa-whatsapp"></i>
                    WhatsApp
                  </a>
                {/if}
                <button
                  type="button"
                  on:click={() => selected && markUnread(selected.id)}
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <i class="fa-solid fa-envelope-circle-check"></i>
                  Marquer non lu
                </button>
              </div>
            </div>
          {:else}
            <div
              class="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/30 p-12 text-center text-slate-500"
            >
              <i class="fa-solid fa-hand-pointer text-3xl mb-3 opacity-50"></i>
              <p>Sélectionnez un message pour voir les détails</p>
            </div>
          {/if}
        </div>
      </div>
    {/if}

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
