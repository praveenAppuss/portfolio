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

export const timeline = [
  {
    title: 'Diploma in Computer Engineering',
    desc: 'Completed a Diploma in Computer Engineering, building foundational knowledge in computing and programming.',
  },
  {
    title: 'HTML, CSS & JavaScript',
    desc: 'Started web development by learning web standards, responsive layouts, and interactive JavaScript.',
  },
  {
    title: 'Python Programming & DSA',
    desc: 'Learned core Python programming, object-oriented concepts, data structures and algorithms (DSA), and problem solving.',
  },
  {
    title: 'Django & PostgreSQL',
    desc: 'Moved into full-stack backend development using Django MVT architecture and PostgreSQL relational databases.',
  },
  {
    title: 'Django REST Framework',
    desc: 'Built modular RESTful APIs, serializers, viewsets, and JWT token authentication.',
  },
  {
    title: 'CycleKart E-commerce Project',
    desc: 'Built CycleKart, a full-stack e-commerce web application with Razorpay payments, wallet, offers, and admin tools.',
  },
  {
    title: 'React & Redux Toolkit',
    desc: 'Learned React component architecture, hooks, Redux Toolkit state management, Async Thunks, and responsive UI design.',
  },
  {
    title: 'User Management System',
    desc: 'Built a full-stack auth and profile management application featuring JWT refresh flows and Axios interceptors.',
  },
  {
    title: 'Brototype Python Full Stack Program',
    desc: 'Currently developing skills through the Brototype Python Full Stack Development program, practicing DSA and full-stack application development.',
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
