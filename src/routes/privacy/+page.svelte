<script lang="ts">
  import { currentLang } from '$lib/i18n/i18n';

  const UPDATED = '2026-12-04';
  const EMAIL = 'elhoucineqara114@gmail.com';

  $: fr = $currentLang === 'fr';
</script>

<svelte:head>
  <title>{fr ? 'Politique de confidentialité' : 'Privacy Policy'} — El Houcine QARA</title>
  <meta
    name="description"
    content={fr
      ? 'Comment elhoucineqara.com collecte et utilise les données : formulaire de contact, statistiques, cookies et publicité Google AdSense.'
      : 'How elhoucineqara.com collects and uses data: contact form, analytics, cookies and Google AdSense advertising.'}
  />
</svelte:head>

<section class="relative pt-32 pb-20 sm:pt-40">
  <div class="container max-w-3xl">
    <article
      class="glass-card p-6 sm:p-10 text-slate-700 dark:text-slate-300 leading-relaxed space-y-5
             [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_h2]:mt-8
             [&_a]:text-purple-600 dark:[&_a]:text-purple-400 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1"
    >
      {#if fr}
        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">Politique de confidentialité</h1>
        <p class="text-sm text-slate-500">Dernière mise à jour : 4 décembre 2026</p>

        <p>
          Ce site, <strong>elhoucineqara.com</strong>, est le site personnel d'El Houcine QARA, développeur Full Stack
          basé au Maroc. Cette page explique quelles données sont collectées lorsque vous le visitez, pourquoi, et
          quels sont vos droits.
        </p>

        <h2>1. Données que vous nous transmettez</h2>
        <p>
          Lorsque vous utilisez le formulaire de contact, nous enregistrons votre prénom, votre nom, votre adresse
          e-mail, votre numéro de téléphone (facultatif) et votre message. Ces données servent uniquement à vous
          répondre. Elles sont conservées au maximum 3 ans après notre dernier échange, puis supprimées.
        </p>

        <h2>2. Statistiques de visite</h2>
        <p>
          Pour mesurer l'audience, le site enregistre de façon anonyme les pages consultées, le pays et la ville
          approximatifs (déduits de l'adresse IP par notre hébergeur, l'adresse IP elle-même n'est pas conservée),
          le type d'appareil, le navigateur, la langue et le site d'origine. Un cookie technique
          <code>qara_vid</code> (identifiant aléatoire, durée 12 mois) permet de distinguer les visiteurs uniques.
        </p>
        <p>
          Nous utilisons également <strong>Google Analytics</strong>, qui dépose ses propres cookies afin de produire
          des statistiques d'audience.
        </p>

        <h2>3. Publicité (Google AdSense)</h2>
        <p>
          Ce site affiche des annonces fournies par <strong>Google AdSense</strong>. Des fournisseurs tiers, dont
          Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites précédentes sur ce site
          ou sur d'autres sites. Les cookies publicitaires de Google permettent à Google et à ses partenaires de
          diffuser des annonces adaptées.
        </p>
        <ul>
          <li>
            Vous pouvez désactiver la publicité personnalisée dans les
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">paramètres des annonces Google</a>.
          </li>
          <li>
            Vous pouvez aussi désactiver les cookies de nombreux fournisseurs tiers sur
            <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
          </li>
          <li>
            Pour en savoir plus :
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              comment Google utilise les données des sites partenaires</a>.
          </li>
        </ul>
        <p>
          Les visiteurs de l'Espace économique européen, du Royaume-Uni et de la Suisse se voient proposer un
          message de consentement avant le dépôt de cookies publicitaires.
        </p>

        <h2>4. Hébergement et sous-traitants</h2>
        <ul>
          <li><strong>Vercel</strong> : hébergement du site.</li>
          <li><strong>MongoDB Atlas</strong> : stockage des messages de contact et des statistiques.</li>
          <li><strong>Brevo</strong> : envoi des e-mails.</li>
          <li><strong>Google</strong> : Analytics et AdSense.</li>
        </ul>
        <p>Vos données ne sont ni vendues ni louées.</p>

        <h2>5. Vos droits</h2>
        <p>
          Conformément à la loi marocaine n° 09-08 et, le cas échéant, au RGPD, vous pouvez demander l'accès, la
          rectification ou la suppression de vos données, ou vous opposer à leur traitement, en écrivant à
          <a href="mailto:{EMAIL}">{EMAIL}</a>.
        </p>

        <h2>6. Gérer les cookies</h2>
        <p>
          Vous pouvez à tout moment bloquer ou supprimer les cookies depuis les réglages de votre navigateur. Le site
          reste consultable sans cookies.
        </p>
      {:else}
        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">Privacy Policy</h1>
        <p class="text-sm text-slate-500">Last updated: December 4, 2026</p>

        <p>
          This website, <strong>elhoucineqara.com</strong>, is the personal website of El Houcine QARA, a Full Stack
          Developer based in Morocco. This page explains what data is collected when you visit it, why, and what your
          rights are.
        </p>

        <h2>1. Data you send us</h2>
        <p>
          When you use the contact form, we store your first name, last name, email address, phone number (optional)
          and message. This data is only used to reply to you and is kept for at most 3 years after our last exchange,
          then deleted.
        </p>

        <h2>2. Visit statistics</h2>
        <p>
          To measure traffic, the site anonymously records the pages viewed, the approximate country and city
          (derived from your IP address by our host; the IP address itself is not stored), device type, browser,
          language and referring site. A technical cookie, <code>qara_vid</code> (random identifier, 12 months), is used
          to count unique visitors.
        </p>
        <p>We also use <strong>Google Analytics</strong>, which sets its own cookies to produce audience statistics.</p>

        <h2>3. Advertising (Google AdSense)</h2>
        <p>
          This site displays ads served by <strong>Google AdSense</strong>. Third-party vendors, including Google, use
          cookies to serve ads based on your prior visits to this website or other websites. Google's advertising
          cookies enable it and its partners to serve ads based on those visits.
        </p>
        <ul>
          <li>
            You can opt out of personalised advertising in
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
          </li>
          <li>
            You can also opt out of many third-party vendors' cookies at
            <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
          </li>
          <li>
            Learn more:
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              how Google uses information from sites that use its services</a>.
          </li>
        </ul>
        <p>
          Visitors from the European Economic Area, the United Kingdom and Switzerland are shown a consent message
          before advertising cookies are set.
        </p>

        <h2>4. Hosting and processors</h2>
        <ul>
          <li><strong>Vercel</strong>: website hosting.</li>
          <li><strong>MongoDB Atlas</strong>: storage of contact messages and statistics.</li>
          <li><strong>Brevo</strong>: email delivery.</li>
          <li><strong>Google</strong>: Analytics and AdSense.</li>
        </ul>
        <p>Your data is never sold or rented.</p>

        <h2>5. Your rights</h2>
        <p>
          Under Moroccan law 09-08 and, where applicable, the GDPR, you may request access to, correction or deletion
          of your data, or object to its processing, by writing to <a href="mailto:{EMAIL}">{EMAIL}</a>.
        </p>

        <h2>6. Managing cookies</h2>
        <p>You can block or delete cookies at any time in your browser settings. The site remains usable without them.</p>
      {/if}
      <p class="sr-only">{UPDATED}</p>
    </article>
  </div>
</section>
