<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';
  const txt = {
    title: { en: 'Tell me about your project', fr: 'Parlez-moi de votre projet' },
    text: {
      en: 'Describe what you need and get a written answer with scope, timeline and price. The first call is free.',
      fr: "Décrivez votre besoin et recevez une réponse écrite avec périmètre, délai et prix. Le premier échange est gratuit."
    },
    quote: { en: 'Request a quote', fr: 'Demander un devis' },
    wa: { en: 'WhatsApp', fr: 'WhatsApp' }
  };
</script>

<section class="relative py-16">
  <div class="container">
    <div class="glass-strong rounded-3xl p-8 sm:p-12 text-center">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">{txt.title[$currentLang]}</h2>
      <p class="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">{txt.text[$currentLang]}</p>
      <div class="mt-7 flex flex-wrap gap-3 justify-center">
        <a href="/contact" class="btn-primary-gradient shine"><i class="fa-solid fa-paper-plane"></i> {txt.quote[$currentLang]}</a>
        <a href="https://wa.me/212637446431" target="_blank" rel="noopener noreferrer" class="btn-secondary-light"><i class="fa-brands fa-whatsapp"></i> {txt.wa[$currentLang]}</a>
      </div>
    </div>
  </div>
</section>
