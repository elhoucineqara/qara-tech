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

<section class="section">
  <div class="container">
    <div class="rounded-2xl bg-blue-700 dark:bg-blue-800 p-8 sm:p-12 text-center">
      <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">{txt.title[$currentLang]}</h2>
      <p class="mt-3 text-blue-100 max-w-2xl mx-auto">{txt.text[$currentLang]}</p>
      <div class="mt-7 flex flex-wrap gap-3 justify-center">
        <a href="/contact" class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold bg-white text-blue-700 hover:bg-blue-50 transition">{txt.quote[$currentLang]}</a>
        <a href="https://wa.me/212637446431" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border border-white/40 text-white hover:bg-white/10 transition"><i class="fa-brands fa-whatsapp"></i> {txt.wa[$currentLang]}</a>
      </div>
    </div>
  </div>
</section>
