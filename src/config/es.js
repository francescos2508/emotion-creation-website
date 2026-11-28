const siteConfigES = {
    "name": "Francesco Saramin",
    "profession": "Full-Stack Developer",
    "tagline": "Building practical digital solutions!",
    "introduction": "Soy desarrollador de software en Barcelona y me apasiona crear soluciones digitales prácticas que faciliten las tareas cotidianas. Me gusta transformar ideas en <strong>aplicaciones funcionales y fáciles de usar</strong>, combinando código limpio con un enfoque centrado en la usabilidad.",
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
        { "label": "Sobre mí", "path": "/about" },
        { label: "Proyectos", path: "/projects" },
        { "label": "Servicios", "path": "/services" },
        { "label": "Contacto", "path": "/contact" }
    ],

    "about": {
        "introduction": {
            "enabled": true,
            "title": "Un poco sobre mí",
            "helloiam": 'Hola, yo soy un',
            "text": "Después de una pausa en la programación, he vuelto a desarrollar sitios web y aplicaciones móviles.<br>También me gusta aplicar mis conocimientos de UX para crear experiencias digitales más claras y fáciles de usar.",
            image: '/img/hero.jpeg',
        },
        "story": {
            "enabled": true,
            "title": "Mi historia",
            "paragraphs": [
                "Mi trayectoria como desarrollador comenzó cuando estudié informática en Italia. Después de graduarme, me incorporé a una startup como <strong>desarrollador full-stack</strong>, donde trabajé tres años en software de gestión para negocios como los de electricistas, fontaneros y otros profesionales.",
                "Con el tiempo, hice una pausa en la programación y empecé a trabajar en el sector de la hostelería. Ahora he vuelto al desarrollo de software con más motivación y curiosidad que nunca, con ganas de seguir aprendiendo y creando soluciones útiles.",
            ]
        },
        "approach": {
            "enabled": true,
            "title": "Mi enfoque",
            "text": "Me gusta empezar hablando con las personas, <strong>comprendiendo sus necesidades y colaborando</strong> para encontrar la solución adecuada. Creo en mantener una comunicación cercana con los clientes durante el desarrollo, recoger sus opiniones y asegurarme de que el proyecto responda a sus necesidades. Una de las cosas que más satisfacción me da es entregar un proyecto y ver lo contentas que están las personas con el resultado."
        },
        "qualifications": {
            "enabled": true,
            // title: "Skills & Qualifications",
            "title": "Tecnologías",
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
            "title": "Más allá del trabajo",
            "text": "En mi tiempo libre, me gusta jugar al fútbol, entrenar, dibujar, jugar a videojuegos y leer."
        },
        "cta": {
            "enabled": true,
            "title": "Hablemos",
            "text": "Me encantaría saber de ti.",
            "buttonText": "Contactame"
        }
    },

    "services": [
        {
            "title": "Desarrollo de aplicaciones web",
            "description": "Aplicacion web práctica diseñada para resolver problemas cotidianos.",
            // price: "850 € - 1.000 €",
            images: ['/img/splitly-1.jpeg', '/img/splitly-2.jpeg', '/img/splitly-3.jpeg'],
            slideimgs: 2,
        },
        {
            "title": "Desarrollo de sitios web",
            "description": "Sitio web moderno y adaptable, diseñado según tus necesidades.",
            // price: "250 € - 350 €",
            images: ['/img/login-page.jpg', '/img/dashboard-page.jpg'],
        },
        {
            "title": "Soluciones a medida",
            "description": "Asesoramiento y soluciones personalizadas según tus necesidades.",
            // price: "",
            // images: ['/img/overview.jpeg', '/img/balances.jpeg', '/img/add-expense.jpeg'],
        }
    ],


    projects: [
        {
            title: 'Splitly',
            description: 'Splitly es una aplicación para <strong>gestionar gastos compartidos</strong> con amigos, compañeros de piso o grupos. Los usuarios pueden crear varios grupos o unirse a ellos, añadir gastos, consultar los saldos y saldar las deudas sin necesidad de registrarse ni crear una cuenta tradicional.',
            techstacktitle: 'Tecnologías utilizadas',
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
            description: 'Vlapp es una aplicación para <strong>gestionar recetas personales</strong>. Surgió de la necesidad de mi compañero de piso de tener todas sus recetas organizadas en un solo lugar para encontrarlas y utilizarlas fácilmente. También permite <strong>ajustar proporcionalmente las cantidades de los ingredientes</strong> y descargar cada receta en PDF.',
            techstacktitle: 'Tecnologías utilizadas',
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
        address: "Barcelona, España",
        // instagram: 'francescosaramin',
        instagram_link: 'https://www.instagram.com/francescosaramin',
        // github: 'francescos2508',
        github_link: 'https://github.com/francescos2508',
        // facebook: 'Francesco Saramin',
        facebook_link: 'https://www.facebook.com/profile.php?id=100090359935918',
        // linkedin: 'Francesco Saramin',
        linkedin_link: 'https://www.linkedin.com/in/francescosaramin/',
    },

    seemore: 'Saber más',
    contacttitle: 'Contacto',
    servicestitle: 'Servicios',
    projectstitle: 'Proyectos',
    getintouch: 'Contáctame',
    contactme: {
        title: 'TRABAJEMOS JUNTOS',
        text: 'Tienes un proyecto en mente o necesitas de mas informaciones? Encontremos la solución para ti.',
        buttonText: 'Contáctame',
    }
}

export default siteConfigES;