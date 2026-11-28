const siteConfigIT = {
  "name": "Francesco Saramin",
  "profession": "Full-Stack Developer",
  "tagline": "Building practical digital solutions!",
  "introduction": "Sono uno sviluppatore software che vive a Barcellona e mi appassiona creare software che semplificano le attività quotidiane. Mi piace trasformare idee in <strong>applicazioni funzionali e intuitive</strong>, con particolare attenzione all'usabilità e allo scrivere codice pulito e ordinato.",
  image: '/img/hero.jpeg',

  theme: {
    primary: "#6F8F7A",
    secondary: "#DCE7DD",
    background: "#F7F7F2",
    text: "#24352F",
    muted: "#858982",
    accent: "#C48A62",
  },

  "navigation": [
    // { label: "Home", path: "/" },
    { "label": "Chi sono", "path": "/about" },
    { label: "Progetti", path: "/projects" },
    { "label": "Servizi", "path": "/services" },
    { "label": "Contatti", "path": "/contact" }
  ],

  "about": {
    "introduction": {
      "enabled": true,
      "title": "Qualcosa su di me",
      helloiam: 'Ciao, io sono un',
      "text": "Dopo una pausa dalla programmazione, sono tornato a sviluppare siti web e applicazioni mobile. <br>Mi piace anche applicare le mie conoscenze di UX per rendere le esperienze digitali più chiare e semplici da utilizzare!",
      image: '/img/hero.jpeg',
    },
    "story": {
      "enabled": true,
      "title": "La mia storia",
      "paragraphs": [
        "Il mio percorso da sviluppatore è iniziato studiando informatica in Italia. Dopo il diploma, sono entrato in una startup come <strong>sviluppatore full-stack</strong>, dove ho lavorato per tre anni a software gestionali per attività come quelle di elettricisti, idraulici e altri professionisti.",
        "A un certo punto, ho deciso di prendermi una pausa dalla programmazione e ho iniziato a lavorare nel settore della ristorazione. Ora sono tornato allo sviluppo software con più motivazione e curiosità che mai, pronto a continuare a imparare e a implementare soluzioni utili!"
      ]
    },
    "approach": {
      "enabled": true,
      "title": "Il mio approccio",
      "text": "Mi piace iniziare chiaccherando con i clienti, <strong>capendo le loro esigenze e collaborando</strong> per trovare la soluzione adeguata. Credo sia importante mantenere un contatto costante con i clienti durante lo sviluppo, raccogliere feedback e assicurarmi che il progetto risponda alle loro necessità. Una delle cose che mi dà più soddisfazione è consegnare un progetto e vedere quanto le persone siano contente del risultato."
    },
    "qualifications": {
      "enabled": true,
      // title: "Skills & Qualifications",
      "title": "Tecnologie",
      "items": [
        { "label": "JavaScript", "icon": "/icons/javascript.svg" },
        { "label": "React", "icon": "/icons/react.svg" },
        { "label": "React Native", "icon": "/icons/react.svg" },
        { "label": "Node.js", "icon": "/icons/nodejs.svg" },
        { "label": "Express", "icon": "/icons/express.svg" },
        { "label": "PostgreSQL", "icon": "/icons/postgresql.svg" },
        { "label": "MongoDB", "icon": "/icons/mongodb.svg" },
        { "label": "REST APIs", "icon": "/icons/api.svg" }
      ]
    },
    "personal": {
      "enabled": true,
      "title": "Oltre il lavoro",
      "text": "Nel tempo libero mi piace giocare a calcio, allenarmi, disegnare, giocare ai videogiochi e leggere."
    },
    "cta": {
      "enabled": true,
      "title": "Mettiamoci in contatto",
      "text": "Mi farebbe piacere sentirti.",
      "buttonText": "Contattami"
    }
  },

  "services": [
    {
      "title": "Sviluppo di app web",
      "description": "App web pratica progettata per risolvere problemi quotidiani.",
      // price: "850 € - 1.000 €",
      images: ['/img/splitly-1.jpeg', '/img/splitly-2.jpeg', '/img/splitly-3.jpeg'],
      slideimgs: 2,
    },
    {
      "title": "Sviluppo sito web",
      "description": "Sito web moderno e responsive, progettato su misura per le tue esigenze.",
      // price: "250 € - 350 €",
      images: ['/img/login-page.jpg', '/img/dashboard-page.jpg'],
    },
    {
      "title": "Soluzioni su misura",
      "description": "Consulenza e soluzioni personalizzate in base alle tue esigenze.",
      // price: "",
      // images: ['/img/overview.jpeg', '/img/balances.jpeg', '/img/add-expense.jpeg'],
    }
  ],


  projects: [
    {
      title: 'Splitly',
      description: 'Splitly è un\'app per <strong>gestire le spese condivise</strong> con amici, coinquilini o gruppi. Gli utenti possono creare o unirsi a più gruppi, aggiungere spese, tenere traccia dei saldi e saldare i debiti senza registrazione né account tradizionale.',
      techstacktitle: 'Tecnologie utilizzate',
      techstack: [
        { label: 'React Native', icon: '/icons/react.svg' },
        { label: 'Expo', icon: '/icons/expo.svg' },
        { label: 'Node.js', icon: '/icons/nodejs.svg' },
        { label: 'PostgreSQL', icon: '/icons/postgresql.svg' },
        { label: 'Supabase', icon: '/icons/supabase.svg' },
      ],
      links: [
        { label: 'GitHub', link: 'https://github.com/francescos2508/splitly' }
      ],
      images: ['/img/splitly-1.jpeg', '/img/splitly-2.jpeg', '/img/splitly-3.jpeg', '/img/splitly-4.jpeg', '/img/splitly-5.jpeg', '/img/splitly-6.jpeg', '/img/splitly-light-1.jpeg', '/img/splitly-light-2.jpeg', '/img/splitly-light-3.jpeg', '/img/splitly-light-4.jpeg', '/img/splitly-light-5.jpeg', '/img/splitly-light-6.jpeg'],
      slideimgs: 2,
    },
    {
      title: 'Vlapp',
      description: 'Vlapp è un\'app per <strong>gestire le ricette personali</strong>. È nata dall\'esigenza del mio coinquilino di raccogliere tutte le sue ricette in un unico posto, per organizzarle, trovarle e utilizzarle facilmente. Permette inoltre di <strong>modificare proporzionalmente le quantità degli ingredienti</strong> e scaricare ogni ricetta in PDF.',
      techstacktitle: 'Tecnologie utilizzate',
      techstack: [
        { label: 'React', icon: '/icons/react.svg' },
        { label: 'Node.js', icon: '/icons/nodejs.svg' },
        { label: 'MongoDB', icon: '/icons/mongodb.svg' },
        { label: 'Firebase', icon: '/icons/firebase.svg' },
      ],
      links: [
        // {label: 'GitHub', link: 'https://github.com/francescos2508/splitly'}
      ],
      images: ['/img/vlapp-1.jpeg', '/img/vlapp-2.jpeg', '/img/vlapp-3.jpeg', '/img/vlapp-4.jpeg',],
      slideimgs: 2,
    },
  ],


  contact: {
    email: "francesco.saramin@gmail.com",
    // phone: "+34 613 828 868",
    address: "Barcellona, Spagna",
    // instagram: 'francescosaramin',
    instagram_link: 'https://www.instagram.com/francescosaramin',
    // github: 'francescos2508',
    github_link: 'https://github.com/francescos2508',
    // facebook: 'Francesco Saramin',
    facebook_link: 'https://www.facebook.com/profile.php?id=100090359935918',
    // linkedin: 'Francesco Saramin',
    linkedin_link: 'https://www.linkedin.com/in/francescosaramin/',
  },

  seemore: 'Scopri di più',
  contacttitle: 'Contatti',
  servicestitle: 'Servizi',
  projectstitle: 'Progetti',
  getintouch: 'Contattami',
  contactme: {
    title: 'LAVORIAMO INSIEME',
    text: 'Hai un progetto in mente o hai bisogno di più informazioni? Troviamo insieme la soluzione perfetta per te.',
    buttonText: 'Contattami',
  }
}

export default siteConfigIT;