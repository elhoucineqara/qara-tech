<script lang="ts">
  // Decorative illustration for the hero: a code window with floating status cards.
  // Pure markup, no images to download. Hidden from screen readers.
  const chips = ['Laravel', 'SvelteKit', 'React', 'OpenAI'];
  const bars = [38, 62, 46, 78, 58, 92];
</script>

<div class="relative mx-auto w-full max-w-xl h-[25rem] sm:h-[28rem]" aria-hidden="true">
  <!-- Glow behind the window -->
  <div class="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-blue-500/30 via-violet-500/20 to-cyan-400/20 blur-3xl"></div>

  <!-- Code window -->
  <div class="absolute left-0 top-8 w-[88%] rounded-2xl bg-slate-900 ring-1 ring-white/10 shadow-2xl shadow-blue-900/30 overflow-hidden">
    <div class="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-white/5">
      <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
      <span class="ml-3 text-xs font-mono text-slate-400">app.ts</span>
    </div>
    <pre class="px-5 py-5 text-[13px] leading-6 font-mono text-slate-300 overflow-hidden"><code><span class="text-violet-300">import</span> {'{'} build {'}'} <span class="text-violet-300">from</span> <span class="text-emerald-300">'qara'</span>

<span class="text-violet-300">const</span> <span class="text-sky-300">app</span> = <span class="text-violet-300">await</span> build({'{'}
  stack: [<span class="text-emerald-300">'Laravel'</span>, <span class="text-emerald-300">'SvelteKit'</span>],
  ai: <span class="text-amber-300">true</span>,
  price: <span class="text-emerald-300">'fixed'</span>,
{'}'})

<span class="text-violet-300">await</span> app.<span class="text-sky-300">deploy</span>()</code></pre>
  </div>

  <!-- Analytics card -->
  <div class="hero-float absolute right-0 top-0 w-44 rounded-2xl bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-white/10 shadow-xl p-4" style="animation-delay: 0.4s">
    <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
      <span>Analytics</span>
      <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
    </div>
    <div class="mt-3 flex items-end gap-1.5 h-16">
      {#each bars as h}
        <div class="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400" style="height: {h}%"></div>
      {/each}
    </div>
  </div>

  <!-- Deploy card -->
  <div class="hero-float absolute left-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-white/10 shadow-xl px-4 py-3" style="animation-delay: 1.2s">
    <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
    <span class="leading-tight">
      <span class="block text-sm font-semibold text-slate-900 dark:text-white">Deploy ready</span>
      <span class="block text-xs text-slate-500 dark:text-slate-400">production</span>
    </span>
  </div>

  <!-- Stack chips -->
  <div class="hero-float absolute right-2 bottom-8 flex flex-wrap justify-end gap-2 w-48" style="animation-delay: 2s">
    {#each chips as c}
      <span class="rounded-full bg-white/90 dark:bg-slate-800/90 ring-1 ring-slate-200 dark:ring-white/10 shadow-md px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">{c}</span>
    {/each}
  </div>
</div>

<style>
  .hero-float {
    animation: hero-float 6s ease-in-out infinite;
  }
  @keyframes hero-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-float { animation: none; }
  }
</style>
