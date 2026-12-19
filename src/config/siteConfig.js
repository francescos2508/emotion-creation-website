const siteConfig = {
  name: "Emotion & Creation",
  profession: "Art Therapy and Education",
  tagline: 'Accompanying each child to discover new worlds',
  image: '/img/homehero.webp',
  
  homecarousel: [
    {src: '/img/homehero.webp', text: 'Accompanying each child to discover new worlds'},
    // {src: '/img/gallery/gallery6.png', text: 'Giving shape to their emotions'},
  ],
  homeabout: {
    phrase: 'I believe that we are all artists waiting to have a safe space to explore.',
    buttonText: 'Know more about my story',
    image: '/img/home-aboutme.webp',
  },
  home_at: {
    title: "Giving shape to their emotions",
    text: "<strong>Emotion & Creation</strong> is born as a project to work alongside children's creativity. It is based on the principles of Art Therapy and Process-based art. Our main goal is to provide a safe space for each child to develop and explore their inner creative worlds.",
  },

  navigation: [
    // { label: "Home", path: "/" },
    { label: "Why Art Therapy?", path: "/arttherapy" },
    { label: "How I work", path: "/services" },
    { label: "About Me", path: "/about" },
    { label: "Gallery", path: "/gallery" },
    // { label: "Reviews", path: "/reviews" },
    { label: "Contact", path: "/contact" },
  ],

  about: {
    introduction: {
      helloiam: 'Hello, I\'m Regina,',
      profession: 'Art Therapist & Educator',
      text: 'I believe that we are all artists waiting to have a safe space to explore.',
      text2: '<h2><strong class="title">My work</strong></h2> Art therapy from a humanistic approach based on Expressive Arts Therapy and Process-based art. Educator with an international and neurodivergent perspective. ',
      image: '/img/about-me-1.webp',
      image2: '/img/about-me-2.webp',
    },
    paragraphs: [
      {
        id: 1,
        title: 'Mexico...',
        bgName: 'color-gdl',
        text: 'I was born in Guadalajara, Mexico, and since my childhood I have always been a curious, sensitive and creative person. I have been working with children in school support, English teaching and after-school workshops since I was 19. I have always started from the idea that a personalized approach was the best way to accompany children. This has allowed me to explore and understand children\'s capabilities and needs.',
      },
      {
        id: 2,
        title: '...Iceland...',
        bgName: 'color-iceland',
        text: 'In 2021 I moved to Reykjavík, Iceland, to study International Studies in Education. I lived for three years in the land of fire and ice, there I could learn the values of an ancient culture, the resilience of their people and how, from a young age, Icelanders find a sense of belonging in art.',
      },
      {
        id: 3,
        title: '...and now Barcelona!',
        bgName: 'color-barna',
        text: 'After graduating, I started my master\'s degree in Art Therapy in Barcelona, Spain. Here is where I have found a home, surrounded by the beauty of its city landscapes, the artistic community and the opportunities it brings for families and their children.',
      },
      {
        id: 4,
        title: '',
        text: 'My purpose: To allow children to discover the world on their own terms.',
      },
      {
        id: 5,
        title: '',
        text: 'I have always seen the power of autonomy, inquisitive learning and self discovery as tools to shape bright minds. As an educator I see the need for non-directive spaces, where children can rely on their decisions, trust their environment and express freely.',
      },
      {
        id: 6,
        title: '',
        text: 'As an Art Therapist I build and protect the therapeutic bond I create with each little participant. I serve as facilitator, highly valuing observation, listening and encouraging. I consider myself a creative, energetic and passionate person, who enjoys being able to provide these spaces to everyone!',
      }
    ]
  },

  services: [
    {
      slug: 'private-sessions',
      title: "Private sessions",
      description: "Private sessions provide the opportunity for 1-1 support. Sessions are tailored to each individual and their needs. During the session, I work with the principles of the <i>here and now</i> to help ground the child and connect with their feelings and sensations.",
      infoperpoints: [
        '45-75 mins',
        'Individual times and dates',
        'Communication with caretakers',
      ],
      coverimage: '/img/service-1.jpg',
    },
    {
      slug: 'community-groups',
      title: "Group sessions",
      description: "Group sessions are ideal for working on social and emotional development. The group acts as a microenvironment to help understand more of the child\'s experience in the outside world. The group's objectives will be determined by the participants\' needs.",
      infoperpoints: [
        '50-90 mins',
        'Process intervention',
        'up to 5 children',
      ],
      coverimage: '/img/service-2.jpeg',
    },
    {
      slug: 'at-school-workshops',
      title: "At-school workshops",
      description: "Creativity is essential for the development of healthy childhoods. At-school workshops are ideal for monthly sessions, where we can provide a space for expressive arts therapy exploration which is greatly beneficial for group dynamics.",
      infoperpoints: [
        '60-120 mins',
        'Process intervention',
        'After workshop report',
      ],
      coverimage: '/img/service-3.webp',
    },
  ],

  arttherapy: {
    title: 'Why Art Therapy?',
    paragraph1: {subtitle: 'Art Therapy', text: 'Art therapy is a form of psychotherapeutic intervention that uses artistic media as a chanel of expression. It allows the participant to explore their inner and outside emotional worlds without the pressure of verbal expression. The objective in art therapy is never aesthetic creation or a finished product to show. The focus is on the creative process, what can be found and the awareness of mind-body connection.'},
    paragraph2: {subtitle: 'Process-based art', text: 'Process-based art considers above all the innate exploration and experience that artistic material can evoke. The experience comes before any results or final products.'},
    paragraph3: {subtitle: 'Emotion & Creation', text: 'Emotion & Creation aims to provide a safe space where all children and families can feel comfortable and supported to explore their feelings and uniqueness. We celebrate each child\'s individuality, adapting creative experiences to their interests, preferences, sensory needs, and pace.'},
    timeline: [
      { title: 'A safe space', description: 'Creating a welcoming and supportive environment.', shape: 'house' },
      { title: 'Creative exploration', description: 'Experimenting with different materials and artistic techniques.', shape: 'sparkle' },
      { title: 'Expression and reflection', description: 'Exploring what emerges through the creative process.', shape: 'cloudSpiral' },
      { title: 'Personal growth', description: 'Supporting individual needs and therapeutic goals.', shape: 'anatomicalHeart' }
    ],
  },

  gallery: [
    { src: '/img/gallery/gallery1.png'},
    { src: '/img/gallery/gallery2.mov'},
    { src: '/img/gallery/gallery3.webp'},
    { src: '/img/gallery/gallery4.webp'},
    { src: '/img/gallery/gallery8.png'},
    { src: '/img/gallery/gallery6.png'},
    { src: '/img/gallery/gallery7.png'},
    { src: '/img/gallery/gallery5.webp'},
    { src: '/img/gallery/gallery9.mov'},
    { src: '/img/gallery/gallery10.webp'},
    { src: '/img/gallery/gallery11.webp'},
    { src: '/img/gallery/gallery12.webp'},
    { src: '/img/gallery/gallery13.webp'},
    { src: '/img/gallery/gallery14.mov'},
    { src: '/img/gallery/gallery15.webp'},
    { src: '/img/gallery/gallery16.mov'},
    { src: '/img/gallery/gallery17.mov'},
  ],

  reviews: [
    {
      id: 1,
      text: "It was amazing to work with Regina, she's really passionate about her job and knows how to treat people (especially kids) very well!",
      name: 'FAKE Francesco',
      date: '08 nov 2026'
    },
    {
      id: 2,
      text: "Regina creates such a warm and welcoming environment. My daughter always felt comfortable expressing herself through art and creativity.",
      name: 'FAKE Laura',
      date: '15 oct 2026'
    },
    {
      id: 3,
      text: "A wonderful experience! Her patience, empathy and creativity make every session special. Highly recommended!",
      name: 'FAKE Maria',
      date: '22 sep 2026'
    },
    {
      id: 4,
      text: "I was impressed by how naturally she makes children feel safe and understood. A beautiful approach to emotional expression.",
      name: 'FAKE Sofia',
      date: '28 aug 2026'
    },
    {
      id: 5,
      text: "Working with Regina has been incredibly valuable for our students. She has a natural ability to connect with children and encourage their creativity.",
      name: 'FAKE Elena',
      date: '10 sep 2026'
    },
    {
      id: 6,
      text: "Regina brings so much passion and sensitivity to her work. Every activity has a purpose, while still allowing children the freedom to explore and enjoy themselves.",
      name: 'FAKE Andrea',
      date: '12 aug 2026'
    },
    {
      id: 7,
      text: "An inspiring and meaningful experience. We felt listened to and supported throughout the entire journey.",
      name: 'FAKE Giulia',
      date: '03 jul 2026'
    }
  ],

  contact: {
    email: "emotionandcreation@gmail.com",
    address: "Barcelona, Spain",
    instagram_link: 'https://www.instagram.com/emotionandcreation_',
    instagram: '@emotionandcreation_'
    // whatsapp_link: '',
  },

  servicestitle: 'How I work',
  aboutmetitle: 'About me',
  arttherapytitle: 'Why Art Therapy?',
  contactme: {
    title: 'Curious about art therapy?',
    buttonText: 'Let\'s connect!',
    to: '/contact'
  }
};

export default siteConfig;