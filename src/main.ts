import './styles.css';

type GalleryItem = { label: string; detail: string; kind: string; tone: string };

const gallery: GalleryItem[] = [
  { label: 'Textures naturelles', detail: 'Bouclés & crépus', kind: 'texture', tone: 'gold' },
  { label: 'Lignes souples', detail: 'Mi-longs & ondulés', kind: 'length', tone: 'cream' },
  { label: 'Élégance intemporelle', detail: 'Courts & lisses', kind: 'length', tone: 'forest' },
  { label: 'Volume tout en douceur', detail: 'Frisés & naturels', kind: 'texture', tone: 'sand' },
  { label: 'Légèreté quotidienne', detail: 'Synthétiques', kind: 'material', tone: 'olive' },
  { label: 'Matière précieuse', detail: 'Cheveux naturels', kind: 'material', tone: 'gold' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Application root not found');

const footerWaveMarkup = `
  <div class="footer-wave" aria-hidden="true">
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" role="presentation">
      <defs>
        <linearGradient id="silk-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B8860B" /><stop offset=".28" stop-color="#F5D778" /><stop offset=".52" stop-color="#D4AF37" /><stop offset=".78" stop-color="#FFF0B7" /><stop offset="1" stop-color="#B8860B" /></linearGradient>
        <linearGradient id="silk-glow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D4AF37" stop-opacity="0" /><stop offset=".5" stop-color="#FFF0B7" stop-opacity=".9" /><stop offset="1" stop-color="#D4AF37" stop-opacity="0" /></linearGradient>
        <linearGradient id="emerald-fold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10513A" /><stop offset="1" stop-color="#03271C" /></linearGradient>
        <linearGradient id="wave-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="white" stop-opacity="1" /><stop offset=".58" stop-color="white" stop-opacity=".86" /><stop offset="1" stop-color="black" stop-opacity="0" /></linearGradient>
        <mask id="wave-fade-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="220"><rect width="1440" height="220" fill="url(#wave-fade)" /></mask>
      </defs>
      <g mask="url(#wave-fade-mask)">
      <path class="wave-deep" d="M0 92C184 35 360 44 546 111C754 186 962 188 1158 105C1272 57 1355 52 1440 74V220H0Z" />
      <path class="wave-emerald" d="M0 114C190 55 357 70 548 130C747 192 971 174 1166 92C1276 46 1360 50 1440 66V220H0Z" />
      <path class="wave-gold-ribbon" d="M-30 128C177 73 360 89 553 145C756 204 975 189 1175 108C1286 63 1371 64 1470 82L1470 96C1373 81 1292 80 1182 123C978 202 752 218 546 159C355 105 177 91-30 144Z" />
      <path class="wave-gold-line" d="M-20 157C179 107 363 123 558 177C749 229 974 214 1179 132C1287 89 1372 91 1460 106" />
      <path class="wave-shimmer" d="M-80 143C170 82 360 101 556 158C752 215 974 200 1190 116C1304 72 1390 75 1510 94L1510 105C1390 91 1307 89 1196 132C976 217 752 232 550 173C352 116 171 99-80 154Z" />
      </g>
    </svg>
  </div>`;

app.innerHTML = `
  <header class="site-header" id="top">
    <a class="brand" href="#top" aria-label="Saïvana Beauté, accueil">
      <span class="brand-mark"><span>SB</span></span>
      <span class="brand-name">Saïvana <i>Beauté</i></span>
    </a>
    <button class="menu-toggle" aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="main-nav" aria-label="Navigation principale">
      <a href="#univers">L'univers</a><a href="#prestations">Accompagnements</a><a href="#protheses">Prothèses</a><a href="#faq">FAQ</a>
      <a class="nav-phone" href="tel:+596696738047">06 96 73 80 47</a>
      <a class="button button-gold button-small" href="#rendez-vous">Prendre rendez-vous <span>↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero section-dark">
      <div class="hero-orbit"></div><div class="hero-spark spark-one">✦</div><div class="hero-spark spark-two">✦</div>
      <div class="hero-copy reveal">
        <p class="eyebrow"><span></span> Socio-coiffure & prothèses capillaires médicales</p>
        <h1>Votre beauté,<br /><em>à chaque étape</em><br />de la vie.</h1>
        <p class="hero-lead">Un accompagnement capillaire personnalisé, bienveillant et professionnel, avant, pendant et après la chimiothérapie.</p>
        <div class="hero-actions"><a class="button button-gold" href="#rendez-vous">Prendre rendez-vous <span>↗</span></a><a class="text-link light" href="#univers">Découvrir notre approche <span>↓</span></a></div>
        <div class="trust-row"><span><b>✦</b> Certifiée</span><span><b>✦</b> Conventionnée CPAM</span><span><b>✦</b> Cadre confidentiel</span></div>
      </div>
      <div class="hero-visual reveal delay-one"><div class="portrait-frame"><img src="/saivana-portrait.png" alt="Portrait de la professionnelle Saïvana Beauté" /></div></div>
    </section>

    ${footerWaveMarkup}

    <section class="intro section-ivory" id="univers">
      <div class="section-label">01 — Notre approche</div>
      <div class="intro-grid"><div><p class="eyebrow dark"><span></span> L'humain au cœur du geste</p><h2>Bien plus qu'une coiffure,<br /><em>un accompagnement humain.</em></h2></div><div class="intro-text"><p>Chaque parcours est unique. Chez Saïvana Beauté, vous trouverez un espace d'écoute et de confiance pour avancer à votre rythme.</p><p>Nous vous accompagnons avec douceur dans le choix de solutions capillaires adaptées à votre identité, vos envies et votre quotidien.</p><a class="text-link" href="#prestations">En savoir plus sur Saïvana Beauté <span>↗</span></a></div></div>
      <div class="values"><div><strong>01</strong><span>Écoute<br />attentive</span></div><div><strong>02</strong><span>Expertise<br />capillaire</span></div><div><strong>03</strong><span>Respect &<br />confidentialité</span></div><div><strong>04</strong><span>Suivi<br />personnalisé</span></div></div>
    </section>

    <section class="services section-cream" id="prestations"><div class="section-heading"><div><div class="section-label">02 — Nos accompagnements</div><h2>Prendre soin de soi,<br /><em>à chaque moment.</em></h2></div><p>Une présence experte et chaleureuse pour vous guider, vous conseiller et vous entourer.</p></div><div class="service-grid">
      <article class="service-card"><span class="service-num">01</span><span class="service-icon">◌</span><h3>Écoute, conseils<br />& soins adaptés</h3><p>Comprendre vos besoins et vous proposer des solutions qui vous correspondent vraiment.</p><a class="arrow-link" href="#rendez-vous">Découvrir <span>↗</span></a></article>
      <article class="service-card featured"><span class="service-num">02</span><span class="service-icon">◒</span><h3>Accompagner la<br />chute de cheveux</h3><p>Des repères et un soutien pour appréhender chaque changement avec sérénité.</p><a class="arrow-link" href="#rendez-vous">Découvrir <span>↗</span></a></article>
      <article class="service-card"><span class="service-num">03</span><span class="service-icon">◉</span><h3>Prothèses capillaires<br />médicales</h3><p>Un choix guidé selon votre morphologie, votre style et vos préférences.</p><a class="arrow-link" href="#protheses">Découvrir <span>↗</span></a></article>
      <article class="service-card"><span class="service-num">04</span><span class="service-icon">✧</span><h3>Suivre la<br />repousse</h3><p>Des conseils d'entretien pour accompagner en douceur la transition capillaire.</p><a class="arrow-link" href="#rendez-vous">Découvrir <span>↗</span></a></article>
    </div></section>

    <section class="journey section-dark"><div class="section-label light-label">03 — Votre parcours</div><div class="journey-heading"><h2>À vos côtés,<br /><em>à chaque étape.</em></h2><p>Avant, pendant et après la chimiothérapie, un accompagnement adapté à votre histoire.</p></div><div class="timeline"><article><span>01</span><div class="timeline-line"></div><h3>Avant</h3><p>Écoute et préparation<br />Conseils personnalisés<br />Découverte des solutions</p></article><article><span>02</span><div class="timeline-line"></div><h3>Pendant</h3><p>Confort capillaire<br />Choix & ajustement<br />Accompagnement personnalisé</p></article><article><span>03</span><div class="timeline-line"></div><h3>Après</h3><p>Suivi de la repousse<br />Conseils d'entretien<br />Transition capillaire</p></article></div></section>

    <section class="gallery-section section-ivory" id="protheses"><div class="section-heading"><div><div class="section-label">04 — Les prothèses capillaires</div><h2>Une solution juste,<br /><em>naturelle et vous.</em></h2></div><p>Textures, longueurs et matières : nous prenons le temps de trouver ce qui vous fera vous sentir vous-même.</p></div><div class="filters"><button class="filter active" data-filter="all">Toutes les inspirations</button><button class="filter" data-filter="length">Longueurs</button><button class="filter" data-filter="texture">Textures</button><button class="filter" data-filter="material">Matières</button></div><div class="gallery-grid">${gallery.map((item, i) => `<article class="gallery-card tone-${item.tone}" data-kind="${item.kind}"><div class="abstract-hair hair-${i + 1}"></div><div class="gallery-info"><span>${item.detail}</span><strong>${item.label}</strong></div></article>`).join('')}</div><div class="center-action"><a class="button button-outline" href="#rendez-vous">Être accompagnée dans mon choix <span>↗</span></a></div></section>

    <section class="coverage section-cream"><div class="coverage-card"><div><div class="section-label">05 — Prise en charge</div><h2>Des solutions<br /><em>accessibles.</em></h2></div><div class="coverage-copy"><img class="coverage-badge" src="/assurance-maladie-tiers-payant-transparent.png" alt="L’Assurance Maladie — Conventionnée CPAM — Tiers payant" /><p>Saïvana Beauté est conventionnée CPAM. Nous vous accompagnons dans la compréhension des démarches et des possibilités de remboursement.</p><div class="coverage-points"><span>✓ Conventionnement CPAM</span><span>✓ Tiers payant selon conditions</span><span>✓ Aide dans vos démarches</span></div><a class="text-link" href="#faq">Comprendre la prise en charge <span>↗</span></a></div></div></section>

    <section class="quote-section section-ivory"><div class="quote-mark">“</div><blockquote>Retrouver une image de soi dans laquelle on se reconnaît, c'est aussi une façon de prendre soin de soi.</blockquote><div class="quote-line"></div><p>— L'esprit Saïvana Beauté</p></section>

    <section class="faq section-cream" id="faq"><div class="section-heading"><div><div class="section-label">06 — Questions fréquentes</div><h2>Vos questions,<br /><em>nos réponses.</em></h2></div><p>Vous avez une question ? Nous sommes là pour vous apporter des réponses claires et rassurantes.</p></div><div class="faq-list">${[
      ['Qu’est-ce que la socio-coiffure ?', 'La socio-coiffure est une approche d’accompagnement qui prend en compte la personne dans sa globalité, au-delà de la coiffure. Elle propose une écoute, des conseils et des soins adaptés aux moments de fragilité.'],
      ['Quand prendre rendez-vous avant une chimiothérapie ?', 'Idéalement, dès que vous le souhaitez afin de prendre le temps d’échanger, d’anticiper les changements et de découvrir les solutions disponibles.'],
      ['Comment choisir une prothèse capillaire ?', 'Nous échangeons sur vos habitudes, votre style et vos envies, puis vous guidons vers une longueur, une texture et une matière adaptées.'],
      ['Comment fonctionne le remboursement ?', 'Les modalités dépendent de votre situation et des conditions applicables. Nous vous expliquons les étapes et les documents à prévoir lors du rendez-vous.'],
      ['Comment prendre rendez-vous ?', 'Par téléphone au 06 96 73 80 47 ou via le formulaire ci-dessous. Les consultations ont lieu uniquement sur rendez-vous.'],
    ].map(([q, a]) => `<details><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div></section>

    <section class="booking section-dark" id="rendez-vous"><div class="booking-copy"><div class="section-label light-label">07 — Parlons-nous</div><h2>Votre prochain<br /><em>chapitre commence ici.</em></h2><p>Un premier échange, à votre rythme, dans un cadre confidentiel et bienveillant.</p><a class="phone-link" href="tel:+596696738047">06 96 73 80 47 <span>↗</span></a><small>Uniquement sur rendez-vous</small></div><form class="booking-form"><div class="form-title">Demander un rendez-vous <span>✦</span></div><label>Votre prénom<input required name="prenom" placeholder="Prénom" /></label><label>Votre téléphone<input required name="telephone" type="tel" placeholder="06 00 00 00 00" /></label><label>Votre demande<select name="demande"><option>Un premier échange</option><option>Choisir une prothèse capillaire</option><option>Suivi de la repousse</option><option>Autre demande</option></select></label><button class="button button-gold" type="submit">Envoyer ma demande <span>↗</span></button><p class="form-note">Nous vous recontacterons pour convenir ensemble d'un créneau.</p></form></section>
  </main>
  <footer class="site-footer section-dark"><div class="footer-top"><a class="brand" href="#top"><span class="brand-mark"><span>SB</span></span><span class="brand-name">Saïvana <i>Beauté</i></span></a><p>La beauté comme un chemin<br />vers soi.</p><a class="button button-outline light-outline" href="#rendez-vous">Prendre rendez-vous <span>↗</span></a></div><div class="footer-bottom"><span>© 2026 Saïvana Beauté</span><span>Socio-coiffure & prothèses capillaires médicales</span><span>Mentions légales · Confidentialité</span></div></footer>
`;

const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('.main-nav');
toggle?.addEventListener('click', () => { const open = nav?.classList.toggle('open') ?? false; toggle.setAttribute('aria-expanded', String(open)); });
document.querySelectorAll<HTMLAnchorElement>('.main-nav a').forEach((link) => link.addEventListener('click', () => nav?.classList.remove('open')));

document.querySelectorAll<HTMLButtonElement>('.filter').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active')); button.classList.add('active');
  const filter = button.dataset.filter ?? 'all';
  document.querySelectorAll<HTMLElement>('.gallery-card').forEach((card) => { card.hidden = filter !== 'all' && card.dataset.kind !== filter; });
}));

document.querySelector<HTMLFormElement>('.booking-form')?.addEventListener('submit', (event) => { event.preventDefault(); const form = event.currentTarget as HTMLFormElement; form.innerHTML = '<div class="success"><span>✦</span><h3>Merci pour votre confiance.</h3><p>Votre demande a bien été envoyée. Nous revenons vers vous très prochainement.</p></div>'; });

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); }), { threshold: 0.12 });
document.querySelectorAll('.reveal, .service-card, .gallery-card, .timeline article').forEach((element) => { element.classList.add('reveal'); observer.observe(element); });
