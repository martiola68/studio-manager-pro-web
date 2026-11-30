import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Le nostre App | Studio Manager Pro",
  description: "Scopri IL DOX DIGITALE, Il Mio Bilancio, Scatta & Attacca, SmartFriend, Menulando, MediMemo e Rate Fisco: applicazioni Android per la vita quotidiana.",
  alternates: { canonical: "https://studiomanagerpro.it/app" },
};

type AppCard = {
 id:string; nome:string; tipo:string; categoria:string; descrizione:string;
 caratteristiche:string[]; prezzo:string; dettaglio:string;
 tema:"verde"|"blu"|"viola"|"arancio"|"ciano"; stato:"web"|"play"|"inactive";
 simbolo?:string; store?:string; search?:boolean; privacy?:string; brochure?:string; video?:string; extra?:string; trial?:string; apkEligible?:boolean; apkUrl?:string;
};
const applicazioni: AppCard[] = [
  {
    "id": "il-dox-digitale",
    "nome": "IL DOX DIGITALE",
    "tipo": "Archivio documenti e scadenze",
    "categoria": "PER I TUOI DOCUMENTI",
    "descrizione": "Organizza bollette, multe, imposte, documenti ed esami in faldoni digitali. Ritrova i tuoi file e tieni sotto controllo le scadenze.",
    "caratteristiche": [
      "Faldoni, scansioni e allegati",
      "Ricerca e organizzazione dei documenti",
      "Scadenze e condivisione"
    ],
    "prezzo": "0,99 €/mese",
    "dettaglio": "9,99 €/anno · abbonamento",
    "tema": "blu",
    "stato": "play",
    "store": "https://play.google.com/store/apps/details?id=it.ildoxdigitale.app",
    "privacy": "/privacy-il-dox-digitale.html",
    "brochure": "/app-media/il-dox-digitale/brochure.pdf",
    "video": "/app-media/il-dox-digitale/spot.mp4"
  },
  {
    "id": "il-mio-bilancio",
    "nome": "Il Mio Bilancio",
    "tipo": "Finanze personali e familiari",
    "categoria": "PER LE TUE FINANZE",
    "descrizione": "Controlla conti, entrate, uscite, carte di credito e impegni futuri per conoscere la disponibilità reale.",
    "caratteristiche": [
      "Conti, carte e movimenti",
      "Costi fissi e rate",
      "Riepiloghi e report"
    ],
    "prezzo": "0,99 €/mese",
    "dettaglio": "9,99 €/anno · abbonamento",
    "trial": "7 giorni di prova",
    "tema": "ciano",
    "stato": "play",
    "store": "https://play.google.com/store/apps/details?id=com.ilmio.bilancio",
    "privacy": "/privacy-il-mio-bilancio.html",
    "brochure": "/il-mio-bilancio/brochure.pdf"
  },
  {
    "id": "scatta-attacca",
    "nome": "Scatta & Attacca",
    "tipo": "Album fotografici e fotolibri",
    "categoria": "PER I TUOI RICORDI",
    "descrizione": "Trasforma le foto in album personalizzati, crea fotolibri PDF da stampare e condividi i tuoi ricordi.",
    "caratteristiche": [
      "Album e cornici tematiche",
      "Fotolibri PDF da stampare e condividere",
      "Video Maker opzionale"
    ],
    "prezzo": "12,99 €",
    "dettaglio": "Prezzo di lancio · acquisto una tantum",
    "extra": "Prezzo ordinario futuro: 15,99 €",
    "trial": "12 giorni di prova",
    "tema": "arancio",
    "stato": "play",
    "privacy": "/privacy-scatta-attacca.html",
    "apkEligible": true,
    "store": "https://play.google.com/store/apps/details?id=it.scattaattacca",
    "brochure": "/app-media/scatta-attacca/brochure.pdf",
    "video": "/app-media/scatta-attacca/spot.mp4"
  },
  {
    "id": "smartfriend",
    "nome": "SmartFriend",
    "tipo": "Lo smartphone, più semplice",
    "categoria": "PER TUTTI",
    "descrizione": "Un'interfaccia Android con pulsanti grandi e accesso immediato alle funzioni quotidiane, pensata anche per le persone anziane.",
    "caratteristiche": [
      "Telefono e contatti preferiti",
      "WhatsApp, SMS e app essenziali",
      "Interfaccia chiara e leggibile"
    ],
    "prezzo": "12,99 €",
    "dettaglio": "Acquisto una tantum",
    "trial": "14 giorni di prova",
    "tema": "blu",
    "stato": "play",
    "privacy": "/privacy/smartfriend",
    "apkEligible": true,
    "store": "https://play.google.com/store/apps/details?id=it.studiomanagerpro.smartfriend",
    "brochure": "/app-media/smartfriend/brochure.jpg",
    "video": "/app-media/smartfriend/spot.mp4"
  },
  {
    "id": "menulando",
    "nome": "Menulando",
    "tipo": "In cucina senza stress",
    "categoria": "PER LA TUA CUCINA",
    "descrizione": "Organizza pranzo e cena per tutta la settimana, personalizza i menù per i commensali e prepara la lista della spesa.",
    "caratteristiche": [
      "Menù settimanali e ricette",
      "Dispensa e lista della spesa",
      "Piatti personalizzati per persona"
    ],
    "prezzo": "9,99 €",
    "dettaglio": "Acquisto una tantum",
    "trial": "14 giorni di prova",
    "tema": "blu",
    "stato": "play",
    "privacy": "/privacy-menulando.html",
    "apkEligible": true,
    "store": "https://play.google.com/store/apps/details?id=it.menulando.app",
    "brochure": "/app-media/menulando/brochure.pdf"
  },
  {
    "id": "medimemo",
    "nome": "MediMemo",
    "tipo": "Promemoria quotidiani",
    "categoria": "PER LA TUA ROUTINE",
    "descrizione": "Organizza i promemoria delle terapie, registra le assunzioni e tieni traccia delle scorte. Non fornisce diagnosi o consigli medici.",
    "caratteristiche": [
      "Promemoria delle terapie",
      "Storico delle assunzioni",
      "Scorte dei medicinali"
    ],
    "prezzo": "9,99 €",
    "dettaglio": "Acquisto una tantum · solo web",
    "tema": "verde",
    "stato": "web",
    "privacy": "/privacy-medimemo.html",
    "apkEligible": true,
    "brochure": "/app-media/medimemo/brochure.pdf"
  },
  {
    "id": "rate-fisco",
    "nome": "Rate Fisco – Avvisi e Cartelle",
    "tipo": "Scadenzario fiscale",
    "categoria": "PER LE TUE SCADENZE FISCALI",
    "descrizione": "Organizza avvisi bonari, cartelle, piani di rateizzazione e pagamenti in un unico scadenzario.",
    "caratteristiche": [
      "Avvisi, cartelle e rateizzazioni",
      "Scadenze, pagamenti e residui",
      "Promemoria e simulazioni"
    ],
    "prezzo": "0,99 €/mese",
    "dettaglio": "9,99 €/anno · abbonamento",
    "trial": "14 giorni di prova",
    "tema": "blu",
    "stato": "play",
    "store": "https://play.google.com/store/apps/details?id=it.ratefisco.app",
    "privacy": "/privacy-ratefisco.html"
  }
];
const inattive: AppCard[] = [
  {
    "id": "fisio-pro",
    "nome": "FISIO PRO",
    "tipo": "Fisioterapisti e osteopati",
    "categoria": "PER I PROFESSIONISTI",
    "descrizione": "Agenda, pazienti, prestazioni e report.",
    "caratteristiche": [],
    "prezzo": "",
    "dettaglio": "",
    "tema": "blu",
    "simbolo": "✳",
    "stato": "inactive"
  },
  {
    "id": "primanota-pro",
    "nome": "PrimaNota Pro",
    "tipo": "Amministrazione e contabilità",
    "categoria": "PER IL TUO LAVORO",
    "descrizione": "Prima nota, conti finanziari e movimenti.",
    "caratteristiche": [],
    "prezzo": "",
    "dettaglio": "",
    "tema": "viola",
    "simbolo": "≡",
    "stato": "inactive"
  },
  {
    "id": "hair-agenda-pro",
    "nome": "Hair Agenda Pro",
    "tipo": "Parrucchieri e saloni",
    "categoria": "PER IL TUO SALONE",
    "descrizione": "Agenda appuntamenti, clienti e trattamenti.",
    "caratteristiche": [],
    "prezzo": "",
    "dettaglio": "",
    "tema": "arancio",
    "simbolo": "✂",
    "stato": "inactive"
  }
];

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function GooglePlayIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" focusable="false"><path fill="#00D0FF" d="M3.3 2.2 14 12 3.3 21.8c-.5-.4-.8-1-.8-1.8V4c0-.8.3-1.4.8-1.8Z"/><path fill="#35D57A" d="m3.3 2.2 13.9 7.5L14 12 3.3 2.2Z"/><path fill="#FFCF45" d="m17.2 9.7 3.5 1.9c.9.5.9 1.3 0 1.8l-3.5 1.9L14 12l3.2-2.3Z"/><path fill="#FF5364" d="M3.3 21.8 14 12l3.2 3.3-12.5 6.8c-.5.3-1 .2-1.4-.3Z"/></svg>;
}
function AppCardView({ app, index }: { app: AppCard; index: number }) {
  const inactive = app.stato === "inactive";
  const brochure = app.brochure;
  const video = app.video;
  return (
    <article id={app.id} className={[styles.appCard, styles[app.tema], inactive ? styles.inactiveCard : ""].join(" ")}>
      <div className={styles.appTop}>
        <div className={styles.iconBox}>
          {inactive ? <span aria-hidden="true">{app.simbolo}</span> : <Image src={`/app-icons/${app.id}.webp`} alt={`Logo ${app.nome}`} width={88} height={88} className={styles.originalIcon} />}
        </div>
        <span className={styles.appState}>{inactive ? "Inattiva" : app.stato === "play" ? (app.apkEligible ? "Google Play + APK" : "Google Play") : "Solo web"}</span>
      </div>
      <div className={styles.appBody}>
        <p className={styles.category}>{app.categoria}</p>
        <h3>{app.nome}</h3>
        <p className={styles.appType}>{app.tipo}</p>
        <p className={styles.appDescription}>{app.descrizione}</p>
        {!inactive && <ul className={styles.features}>{app.caratteristiche.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>}
      </div>
      {!inactive && <div className={styles.appBottom}>
        <div><span className={styles.price}>{app.prezzo}</span><span className={styles.priceDetail}>{app.dettaglio}</span>
          {app.extra && <span className={styles.extraPrice}>{app.extra}</span>}
          {app.trial && <span className={styles.trial}>{app.trial}</span>}
        </div>
        <div className={styles.pendingActions}>
          {app.stato === "play" && app.store && <a className={styles.storeButton} href={app.store} target="_blank" rel="noopener noreferrer"><GooglePlayIcon /> Google Play</a>}
          {app.stato === "web" && <span className={styles.inactiveLink} aria-disabled="true">Acquista online <small>In preparazione</small></span>}
          {app.apkEligible && (app.apkUrl ? <a className={styles.storeButton} href={app.apkUrl} download>Scarica APK <ArrowIcon /></a> : <span className={styles.inactiveLink} aria-disabled="true">Scarica APK <small>In preparazione</small></span>)}
        </div>
      </div>}
      {!inactive && <div className={styles.appResources}>
        {brochure && <a className={styles.mediaButton} href={brochure} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▤</span> Brochure</a>}
        {video && <details className={styles.videoDetails}><summary className={styles.mediaButton}><span aria-hidden="true">▶</span> Video promozionale</summary><video className={styles.appVideo} controls playsInline preload="none" aria-label={"Video promozionale di " + app.nome}><source src={video} type="video/mp4"/><a href={video}>Apri il video</a></video></details>}
        {app.privacy && <a className={styles.privacyLink} href={app.privacy} target="_blank" rel="noopener noreferrer">Privacy</a>}
      </div>}
      <span className={styles.cardNumber} aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>
    </article>
  );
}

export default function CatalogoApp() {
  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <a href="/" className={styles.brand} aria-label="Torna a Studio Manager Pro">
          <span className={styles.brandMark}>S<span>+</span></span>
          <span><strong>Studio Manager Pro</strong><small>LE NOSTRE APPLICAZIONI</small></span>
        </a>
        <nav className={styles.nav} aria-label="Navigazione catalogo">
          <a href="#applicazioni">Le App</a>
          <a href="#come-funziona">Come funziona</a>
          <a href="/" className={styles.backLink}>Sito principale <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.dot} /> ECOSISTEMA STUDIO MANAGER PRO</p>
            <h1>Le app giuste.<br /><em>Ogni giorno.</em></h1>
            <p className={styles.heroLead}>Sette applicazioni Android per organizzare i tuoi documenti, le finanze, i ricordi, la cucina e le attività quotidiane.</p>
            <a href="#applicazioni" className={styles.heroCta}>Esplora le applicazioni <ArrowIcon /></a>
            <p className={styles.heroNote}>Per smartphone e tablet Android · Realizzate in Italia</p>
          </div>
          <div className={styles.heroScene} aria-hidden="true">
            <div className={styles.orbitOne} /><div className={styles.orbitTwo} />
            <div className={styles.sceneMain}><span className={styles.sceneHeader}>LE NOSTRE APP</span><span className={styles.sceneBig}>07</span><span className={styles.sceneCaption}>soluzioni per te</span></div>
            <div className={[styles.sceneChip, styles.sceneChipOne].join(" ")}><Image src="/app-icons/medimemo.webp" alt="" width={28} height={28} />MediMemo</div>
            <div className={[styles.sceneChip, styles.sceneChipTwo].join(" ")}><Image src="/app-icons/il-mio-bilancio.webp" alt="" width={28} height={28} />Il Mio Bilancio</div>
            <div className={[styles.sceneChip, styles.sceneChipThree].join(" ")}><Image src="/app-icons/scatta-attacca.webp" alt="" width={28} height={28} />Scatta &amp; Attacca</div>
          </div>
        </div>
      </section>

      <section className={styles.catalog} id="applicazioni">
        <div className={styles.sectionHead}>
          <div><p className={styles.kicker}>IL CATALOGO</p><h2>Scegli la tua applicazione.</h2></div>
          <p>App Android in abbonamento o con acquisto una tantum su Google Play. Per le licenze una tantum è prevista anche la distribuzione APK; MediMemo è distribuita esclusivamente dal sito.</p>
        </div>
        <div className={styles.appsGrid}>{applicazioni.map((app, index) => <AppCardView key={app.id} app={app} index={index} />)}</div>
        <p className={styles.catalogNote}>Prezzi di listino italiani previsti per il rilascio. Su Google Play valgono i prezzi e le condizioni effettivamente mostrati al momento dell’acquisto. I collegamenti allo store possono non essere ancora attivi. I download APK e l’acquisto diretto saranno abilitati dopo la pubblicazione delle versioni commerciali e del sistema di licenza.</p>
        <div className={styles.inactiveSection}><h2>Applicazioni inattive</h2><p>Non disponibili per acquisto o download.</p><div className={styles.appsGrid}>{inattive.map((app,index) => <AppCardView key={app.id} app={app} index={index+applicazioni.length} />)}</div></div>
      </section>

      <section className={styles.how} id="come-funziona">
        <div className={styles.howIntro}><p className={styles.kicker}>ACQUISTO E LICENZE</p><h2>Scegli la formula adatta a te.</h2><p>Gli abbonamenti sono disponibili esclusivamente tramite Google Play. Le app con pagamento unico saranno acquistabili su Google Play (eccetto MediMemo) e potranno essere distribuite anche tramite APK dal sito, senza rinnovi automatici.</p></div>
        <div className={styles.steps}>
          <div><span>01</span><h3>Google Play</h3><p>Consulta la scheda dell’app, i prezzi effettivi e le condizioni di acquisto o abbonamento.</p></div>
          <div><span>02</span><h3>Acquisto diretto</h3><p>MediMemo sarà acquistabile esclusivamente dal sito. Per le altre app una tantum è prevista anche la distribuzione diretta con licenza commerciale.</p></div>
          <div><span>03</span><h3>Installazione APK</h3><p>Il download APK è riservato alle app con acquisto una tantum. Sarà attivato quando saranno disponibili le versioni commerciali ufficiali e le istruzioni di installazione.</p></div>
        </div>
      </section>

      <section className={styles.banner}><div><p className={styles.kicker}>STUDIO MANAGER PRO</p><h2>Un unico riferimento per<br />le nostre soluzioni digitali.</h2><p>La vetrina delle applicazioni è il primo passo. Pagamenti, codici di licenza e aggiornamenti saranno disponibili qui dopo il loro rilascio.</p></div><a href="/" className={styles.bannerLink}>Scopri Studio Manager Pro <ArrowIcon /></a></section>

      <footer className={styles.footer}>
        <div><strong>Studio Manager Pro</strong><p>© 2026 · Creato da Artiola Mario</p></div>
        <div className={styles.footerLinks}><a href="/">Sito principale</a><a href="/privacy">Privacy</a><a href="/cookie-policy">Cookie policy</a></div>
      </footer>
    </main>
  );
}
