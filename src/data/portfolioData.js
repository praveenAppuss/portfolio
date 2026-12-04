export const profile = {
  name: 'Praveen MP',
  title: 'Python Full Stack Developer',
  intro:
    'I build practical web applications using Python, Django, Django REST Framework and React.',
  tagline:
    'I enjoy turning ideas into useful, responsive and reliable applications.',
  availability: 'Open to Junior Full Stack Developer Roles',
  email: 'praveenmp315@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pravenmp',
  github: 'https://github.com/praveenAppuss',
  location: 'Kerala, India',
}

export const about = {
  paragraphs: [
    'My software development journey began with a Diploma in Computer Engineering, where I built a strong foundation in programming and core computing concepts. I am currently expanding my practical engineering skills through the Brototype Python Full Stack Development program.',
    'On the backend, I focus on Python and Django development, designing relational databases with PostgreSQL, building clean REST APIs using Django REST Framework, and implementing secure authentication flows. On the frontend, I build responsive, structured interfaces with React, JavaScript, Redux Toolkit, and Tailwind CSS.',
    'Through hands-on development, I have gained experience building complete projects such as CycleKart and REFLEX. I am driven by solving real problems through clean code and continuously improving my software development skills.',
  ],
  techList: [
    'Python',
    'Django',
    'Django REST Framework',
    'React',
    'Redux Toolkit',
    'JavaScript',
    'PostgreSQL',
    'REST APIs',
    'JWT Authentication',
  ],
  highlights: [
    { label: 'Education', value: 'Diploma in Computer Engineering' },
    { label: 'Current Learning', value: 'Brototype — Python Full Stack Development' },
    { label: 'Core Stack', value: 'Python · Django · DRF · React · PostgreSQL' },
    { label: 'Focus Areas', value: 'JavaScript · DSA · Full-Stack App Development' },
  ],
}

export const skills = {
  Frontend: ['React', 'JavaScript', 'HTML', 'CSS', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Python', 'Django', 'Django REST Framework', 'REST APIs', 'JWT Authentication'],
  Database: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  Tools: ['Git', 'GitHub', 'Postman', 'Figma', 'VS Code'],
}

export const mainProject = {
  id: 'cyclekart',
  title: 'CycleKart — Full Stack E-commerce Platform',
  subtitle: 'Primary Featured Project',
  description:
    'CycleKart is a Django and PostgreSQL e-commerce platform with a responsive Tailwind CSS frontend. It covers customer authentication and OTP signup, product and category management, cart and checkout, Razorpay integration, coupons and offers, order management, inventory management, and an admin dashboard.',
  categories: [
    {
      name: 'User Features',
      items: [
        'User authentication (Registration & Login)',
        'OTP signup',
        'Google authentication',
        'Forgot password',
        'Product listing, search & filtering',
        'Product variants',
        'Wishlist & Shopping cart',
        'Checkout & Address management',
        'Order management',
      ],
    },
    {
      name: 'Payment & Wallet',
      items: [
        'Razorpay integration',
        'Cash on Delivery',
        'Wallet payment',
        'Refund to wallet',
      ],
    },
    {
      name: 'Sales & Discounts',
      items: [
        'Coupons and offers',
        'Product & category offers',
        'Checkout discount validation',
      ],
    },
    {
      name: 'Admin Features',
      items: [
        'Admin dashboard & Sales reports',
        'Product and category management',
        'Product images & variants',
        'Inventory management',
        'Order management',
        'Coupon, offer & wallet management',
        'User management (Block/Unblock)',
      ],
    },
  ],
  tech: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Razorpay'],
  liveDemo: null,
  github: 'https://github.com/praveenAppuss/cyclekart',
}

export const miniProjects = [
  {
    id: 'reflex',
    title: 'REFLEX – Reaction Time Challenge',
    subtitle: 'Browser Reaction Game',
    badge: 'Live Deployed',
    description:
      'A browser-based reaction-time game built using React and Vite. Players complete a five-round challenge, measure reaction speed, track personal bests and review their game history.',
    features: [
      'Five-round reaction challenge',
      'Random waiting time',
      'False-start detection',
      'Reaction-time measurement in milliseconds',
      'Average and best reaction scores',
      'Persistent statistics using localStorage',
      'Keyboard and touch controls',
      'Sound effects',
      'Share results on X',
      'Responsive design',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'CSS', 'localStorage'],
    liveDemo: 'https://reflex-game.mppraveen7312.workers.dev/',
    github: 'https://github.com/praveenAppuss/reflex-game',
  },
  {
    id: 'user-management',
    title: 'User Management System',
    subtitle: 'Authentication & Profile Management',
    badge: 'Full-Stack App',
    description:
      'A full-stack user management application built with Django REST Framework, React, Redux Toolkit, and PostgreSQL featuring JWT access/refresh authentication, user profiles, and admin CRUD controls.',
    features: [
      'JWT authentication with access and refresh tokens',
      'Axios interceptors & protected routes',
      'Redux Toolkit & Async Thunks state flow',
      'User registration, login & profile image upload',
      'Admin user management & CRUD operations',
      'PostgreSQL database integration',
    ],
    tech: ['React', 'Redux Toolkit', 'Django REST Framework', 'JWT', 'PostgreSQL'],
    liveDemo: null,
    github: 'https://github.com/praveenAppuss/ReactRedux-WebApplication',
  },
  {
    id: 'olx-clone',
    title: 'OLX Clone',
    subtitle: 'Classifieds Marketplace App',
    badge: 'React & Firebase',
    description:
      'A classifieds marketplace web application built with React, Firebase, and Tailwind CSS for listing products, authenticating users, uploading item images, and managing marketplace posts.',
    features: [
      'Firebase Authentication',
      'Product listing & marketplace ad UI',
      'Image upload integration',
      'Create, read, update & delete post flows',
      'Responsive Tailwind CSS layout',
    ],
    tech: ['React', 'Firebase', 'Tailwind CSS', 'JavaScript'],
    liveDemo: null,
    github: 'https://github.com/praveenAppuss/OLX-CLONE',
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    subtitle: 'Frontend UI & Catalog App',
    badge: 'Frontend UI',
    description:
      'A responsive frontend application built with React and Tailwind CSS replicating the Netflix interface with category rails, banner sliders, and trailer modal previews.',
    features: [
      'Dynamic movie catalog display',
      'Category banner slider & rows',
      'Trailer video modal UI',
      'Modern dark-theme styling',
      'Responsive layout across screen sizes',
    ],
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
    liveDemo: null,
    github: 'https://github.com/praveenAppuss/React-Netflix',
  },
]

export const education = [
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic College, Kalamassery',
    period: '2020 – 2023',
    status: 'Completed',
    summary:
      'Built core foundations in computer engineering, programming fundamentals, relational databases, and software concepts.',
  },
  {
    degree: 'Python Full-Stack Development',
    institution: 'Brototype',
    period: '2026 – Present',
    status: 'Ongoing',
    summary:
      'Hands-on full-stack software development program focused on Python, Django, Django REST Framework, PostgreSQL, React, and problem solving.',
  },
]

export const timeline = [
  {
    title: 'HTML, CSS and JavaScript fundamentals',
    desc: 'Built strong web fundamentals with semantic HTML, responsive CSS layouts, and interactive JavaScript.',
  },
  {
    title: 'Python programming',
    desc: 'Learned core Python syntax, object-oriented programming, data structures, and problem solving.',
  },
  {
    title: 'PostgreSQL and database fundamentals',
    desc: 'Practiced relational database modeling, SQL queries, joins, and data integrity with PostgreSQL.',
  },
  {
    title: 'Django and Django REST Framework',
    desc: 'Built server-rendered web applications using Django MVT and RESTful APIs with DRF serializers, viewsets, and JWT authentication.',
  },
  {
    title: 'CycleKart full-stack e-commerce project',
    desc: 'Developed CycleKart with Django and PostgreSQL, integrating OTP signup, Razorpay payments, coupons, wallet, inventory, and an admin dashboard.',
  },
  {
    title: 'React and Redux Toolkit',
    desc: 'Learned modern React component architecture, hooks, Redux Toolkit state management, Async Thunks, and Tailwind CSS.',
  },
  {
    title: 'User Management System',
    desc: 'Built a full-stack authentication and user administration app featuring Django REST Framework, React, JWT refresh flows, and Axios interceptors.',
  },
  {
    title: 'REFLEX reaction-time game',
    desc: 'Created and deployed REFLEX – Reaction Time Challenge using React and Vite with five-round timing, false-start detection, and persistent localStorage stats.',
  },
  {
    title: 'Continued full-stack development and problem solving',
    desc: 'Continuously refining full-stack engineering skills, practicing data structures and algorithms, and building practical web applications.',
  },
]

export const services = [
  { title: 'Full Stack Web Development', desc: 'Building end-to-end web applications combining Django backends with React frontends.' },
  { title: 'Django Backend Development', desc: 'Creating backend services, Django ORM models, and database management.' },
  { title: 'REST API Development', desc: 'Designing and building clean RESTful APIs using Django REST Framework.' },
  { title: 'React Frontend Development', desc: 'Creating interactive, responsive interfaces using React, Redux Toolkit, and Tailwind CSS.' },
  { title: 'Authentication Systems', desc: 'Implementing JWT token auth, refresh flows, social logins, and role-based access control.' },
  { title: 'Website Bug Fixing', desc: 'Debugging and fixing layout, API, or database issues in web applications.' },
  { title: 'Website Maintenance', desc: 'Updating dependencies, refining code structure, and improving responsiveness.' },
]
