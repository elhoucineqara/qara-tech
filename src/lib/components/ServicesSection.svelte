<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  import { services, process } from '$lib/content/site';

  const ui = {
    includes: { en: 'What you get', fr: 'Ce que vous obtenez' },
    ideal: { en: 'Ideal for', fr: 'Idéal pour' },
    stack: { en: 'Technologies', fr: 'Technologies' },
    quote: { en: 'Ask for a quote', fr: 'Demander un devis' },
    processTitle: { en: 'How we work together', fr: 'Comment nous travaillons ensemble' }
  };
</script>

<section class="relative pb-8">
  <div class="container space-y-8">
    {#each services as s}
      <article id={s.slug} class="glass-card p-6 sm:p-9 scroll-mt-28">
        <div class="flex items-start gap-4">
          <div class={`shrink-0 w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl shadow-lg`}>
            <i class={s.icon}></i>
          </div>
          <div>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{s.title[$currentLang]}</h3>
            <p class="mt-1 text-blue-700 dark:text-blue-300 font-medium">{s.tagline[$currentLang]}</p>
          </div>
        </div>
        <p class="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed">{s.description[$currentLang]}</p>
        <div class="mt-6 grid md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-3">{ui.includes[$currentLang]}</h4>
            <ul class="space-y-2">
              {#each s.deliverables[$currentLang] as d}
                <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <i class="fa-solid fa-circle-check text-blue-500 mt-0.5"></i><span>{d}</span>
                </li>
              {/each}
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-2">{ui.ideal[$currentLang]}</h4>
            <p class="text-sm text-slate-600 dark:text-slate-300">{s.idealFor[$currentLang]}</p>
            <h4 class="font-bold text-slate-900 dark:text-white mt-5 mb-2">{ui.stack[$currentLang]}</h4>
            <div class="flex flex-wrap gap-1.5">
              {#each s.tech as tech}<span class="badge-glass text-xs">{tech}</span>{/each}
            </div>
          </div>
        </div>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="/contact" class="btn-primary-gradient shine inline-flex"><i class="fa-solid fa-paper-plane"></i> {ui.quote[$currentLang]}</a>
          <a href={`${$currentLang === 'fr' ? '/fr' : ''}/services/${s.slug}`} class="btn-secondary-light inline-flex">{$currentLang === 'fr' ? 'Voir le détail' : 'Full details'}</a>
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="relative py-16">
  <div class="container">
    <h3 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-8">{ui.processTitle[$currentLang]}</h3>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {#each process as step, i}
        <div class="glass-card p-6">
          <div class="text-5xl font-extrabold text-gradient opacity-60">0{i + 1}</div>
          <h4 class="mt-2 font-bold text-slate-900 dark:text-white">{step.title[$currentLang]}</h4>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{step.text[$currentLang]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
