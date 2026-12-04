<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  import { faq as allFaq } from '$lib/content/site';
  export let limit = 0;
  $: items = limit > 0 ? allFaq.slice(0, limit) : allFaq;
</script>

<div class="max-w-3xl mx-auto space-y-3">
  {#each items as item}
    <details class="group glass-card p-5 open:shadow-lg">
      <summary class="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white">
        <h3 class="text-base sm:text-lg font-semibold">{item.q[$currentLang]}</h3>
        <i class="fa-solid fa-chevron-down text-xs text-slate-400 transition-transform group-open:rotate-180"></i>
      </summary>
      <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{item.a[$currentLang]}</p>
    </details>
  {/each}
</div>
