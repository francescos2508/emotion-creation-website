const siteConfig = {
  name: "Emotion & Creation",
  profession: "Art Therapy and Education",
  tagline: "Giving shape to their emotions",
  introduction: "<strong>Emotion & Creation</strong> is born as a project to work alongside children's creativity. It is based on the principles of Art Therapy and Process-based art. Our main goal is to provide a safe space for each child to develop and explore their inner creative worlds.",
  image: '/img/home.png',
  
  homeabout: {
    phrase: 'learning from around the world',
    buttonText: 'Know more about my story',
  },

  // theme: {
    // primary: "#F5BDA2",
    // secondary: "#4F6FC8",
    // background: "#F8EFE6",
    // text: "#3A78B6",
    // muted: "#858982",
    // accent: "#F9AECF",

    // button: '#dec65e',
    // mex: "#C9CE8C",
    // ice: "#BBD4EA",

    // primary: "#ecb44d",
    // secondary: "#1b3a68",
    // background: "#F7F7F2",
    // text: "#3A78B6",
    // muted: "#858982",
    // accent: "#806080",
  // },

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
      helloiam: 'Hello, I\'m an',
      text: 'I believe that we are all artists waiting to have a safe space to explore.',
      text2: '<strong>My work:</strong> Art therapy from a humanistic approach based on Expressive Arts Therapy and Process-based art. Educator with an international and neurodivergent perspective. ',
      image: '/img/private-sessions1.png',
    },
    paragraphs: [
      'Since my childhood I have always been a curious and sensitive person who wanders and wonders through her world. I have been working with children since I was 19 years old, this has allowed me to explore and understand children\'s capabilities and needs. ',
      'I was born and raised in Guadalajara, Mexico. Being raised in Mexico allowed me to understand that creativity is everywhere if you know where to look at. I lived there my whole life until 2021, when I moved to Reykjavík, Iceland to study International Studies in Education. I lived for three years in the land of fire and ice, there, I learned the values of an ancient culture, the resilience of their people and how, from a young age, Icelanders find a sense of belonging in art. After graduating, I started my master\'s degree in Art Therapy in Barcelona, Spain. I have found a home in Barcelona, surrounded by the beauty of its city landscapes, the artistic community and the opportunities it brings for families and their children.',
      'My career decisions have been taken with one purpose in mind: To allow children to discover the world in their own terms. I have always seen the power of autonomy, inquisitive learning and self discovery as tools to shape bright minds. As an educator I see the need for non-directive spaces, where children can rely on their decisions, trust their environment and express freely. As an Art Therapist I build and protect the therapeutic bond I create with each participant. I serve as facilitator, highly valuing observation, listening and encouraging. I consider myself a creative, energetic and passionate person, who enjoys being able to provide these spaces to everyone!',
    ]
  },

  about2: {
    introduction: {
      helloiam: 'Hello, I\'m Regina,',
      profession1: 'Art Therapist & Educator',
      // profession2: 'Educator',
      text: 'I believe that we are all artists waiting to have a safe space to explore.',
      text2: '<h2><strong class="title">My work</strong></h2> Art therapy from a humanistic approach based on Expressive Arts Therapy and Process-based art. Educator with an international and neurodivergent perspective. ',
      image: '/img/about-me-1.webp',
      image2: '/img/about-me-2.webp',
      image3: '/img/about-me-3.webp',
    },
    paragraphs: [
      {
        id: 1,
        title: 'Mexico...',
        bgName: 'mexico',
        text: 'I was born in Guadalajara, Mexico, and since my childhood I have always been a curious and sensitive person who wanders and wonders through her world. Being raised in Mexico allowed me to understand that creativity is everywhere if you know where to look at. I have been working with children since I was 19 years old. I did school support, English teaching and after-school workshops, always starting from the idea that a personalized approach was the best way to help children. This has allowed me to explore and understand children\'s capabilities and needs. ',
      },
      {
        id: 2,
        title: '...Iceland...',
        bgName: 'iceland',
        text: 'In 2021 I moved to Reykjavík, Iceland, to study International Studies in Education. I lived for three years in the land of fire and ice, there I could learn the values of an ancient culture, the resilience of their people and how, from a young age, Icelanders find a sense of belonging in art.',
      },
      {
        id: 3,
        title: '...and now Barcelona!',
        bgName: 'barcelona',
        text: 'After graduating, I started my master\'s degree in Art Therapy in Barcelona, Spain. Here is where I have found a home, surrounded by the beauty of its city landscapes, the artistic community and the opportunities it brings for families and their children.',
      },
      {
        id: 4,
        title: '',
        text: 'My career decisions have been taken with one purpose in mind: To allow children to discover the world on their own terms.',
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
      coverimage: '/img/privatesession-at.jpg',
      image: '/img/private-sessions1.png',
    },
    {
      slug: 'community-groups',
      title: "Group sessions",
      description: "Group sessions are ideal for working on social and emotional development. The group acts as a microenvironment to help understand more of the child\'s experience in the outside world. The group's objectives will be determined by the participants\' needs.",
      infoperpoints: [
        '45-75 mins',
        'Inventing things to see',
        'Let\'s hope it\'s going to be good',
      ],
      coverimage: '/img/Community-at.jpeg',
      image: '/img/service-2.webp',
    },
    {
      slug: 'at-school-workshops',
      title: "At-school workshops",
      description: "Creativity is essential for the development of healthy childhoods. At-school workshops are ideal for monthly sessions, where we can provide a space for expressive arts therapy exploration which is greatly beneficial for group dynamics.",
      infoperpoints: [
        '45-75 mins',
        'I don\'t know what to put here',
        'Guess it will be at school',
      ],
      coverimage: '/img/service-3.jpg',
      image: '/img/service-3.webp',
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
    cta: {
      phrase: 'Give a chance to Art therapy!',
      buttonText: 'Contact me →',
    }
  },

  gallery: [
    { src: '/img/gallery1.png'},
    { src: '/img/gallery2.mov'},
    { src: '/img/gallery3.webp'},
    { src: '/img/gallery4.webp'},
    { src: '/img/gallery5.webp'},
    { src: '/img/gallery7.png'},
  ],

  reviews: [
    {
      id: 1,
      text: "It was amazing to work with Regina, she's really passionate about her job and knows how to treat people (especially kids) very well!",
      name: 'Francesco',
      date: '08 nov 2026'
    },
    {
      id: 2,
      text: "Regina creates such a warm and welcoming environment. My daughter always felt comfortable expressing herself through art and creativity.",
      name: 'Laura',
      date: '15 oct 2026'
    },
    {
      id: 3,
      text: "A wonderful experience! Her patience, empathy and creativity make every session special. Highly recommended!",
      name: 'Maria',
      date: '22 sep 2026'
    },
    {
      id: 4,
      text: "I was impressed by how naturally she makes children feel safe and understood. A beautiful approach to emotional expression.",
      name: 'Sofia',
      date: '28 aug 2026'
    },
    {
      id: 5,
      text: "Working with Regina has been incredibly valuable for our students. She has a natural ability to connect with children and encourage their creativity.",
      name: 'Elena',
      date: '10 sep 2026'
    },
    {
      id: 6,
      text: "Regina brings so much passion and sensitivity to her work. Every activity has a purpose, while still allowing children the freedom to explore and enjoy themselves.",
      name: 'Andrea',
      date: '12 aug 2026'
    },
    {
      id: 7,
      text: "An inspiring and meaningful experience. We felt listened to and supported throughout the entire journey.",
      name: 'Giulia',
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

  contactbtn : 'Contact',
  seemore: 'See more',
  contacttitle: 'Contact',
  servicestitle: 'How I work',
  aboutmetitle: 'About me',
  arttherapytitle: 'Why Art Therapy?',
  contactme: {
    title: 'Curious about art therapy?',
    buttonText: 'Let\'s talk',
  }
};

export default siteConfig;