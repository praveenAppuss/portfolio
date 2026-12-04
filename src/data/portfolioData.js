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
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Python', 'Django', 'Django REST Framework', 'REST APIs', 'JWT Authentication'],
  Database: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Figma'],
}

export const mainProject = {
  id: 'cyclekart',
  title: 'CycleKart — Full Stack E-commerce Platform',
  subtitle: 'Primary Featured Project',
  description:
    'CycleKart is a full-stack e-commerce platform developed using Django and PostgreSQL, with a responsive Tailwind CSS frontend. The project includes customer shopping features, payment integration, offers, wallet management, order management, inventory management, and admin management tools.',
  categories: [
    {
      name: 'User Features',
      items: [
        'User registration and login',
        'OTP signup',
        'Google authentication',
        'Forgot password',
        'Product listing & details',
        'Product search & filtering',
        'Product variants',
        'Wishlist & Shopping cart',
        'Checkout & Address management',
        'Order management',
      ],
    },
    {
      name: 'Payment & Wallet',
      items: [
        'Razorpay payment integration',
        'Cash on Delivery',
        'Wallet payment',
        'Refund to wallet',
      ],
    },
    {
      name: 'Sales & Discounts',
      items: [
        'Coupons',
        'Offers & Discounts',
        'Product & category offers',
      ],
    },
    {
      name: 'Admin Features',
      items: [
        'User management (Block/Unblock)',
        'Category & Product management',
        'Product images & variants',
        'Inventory management',
        'Order & Coupon management',
        'Offer & Wallet management',
        'Sales reports & Dashboard analytics',
      ],
    },
  ],
  tech: ['Python', 'Django', 'PostgreSQL', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Razorpay'],
  liveDemo: null,
  github: 'https://github.com/praveenAppuss/cyclekart',
}

export const miniProjects = [
  {
    id: 'user-management',
    title: 'User Management System',
    subtitle: 'Authentication & Profile Management',
    description:
      'A full-stack user management application built with Django REST Framework and React to practice JWT authentication, state management, profile management, and admin CRUD operations.',
    features: [
      'JWT authentication',
      'Access and refresh tokens',
      'Redux Toolkit & Async Thunks',
      'Axios interceptors',
      'Protected routes',
      'User registration & login',
      'Profile management & Image upload',
      'Admin user management & CRUD',
      'PostgreSQL database',
    ],
    tech: ['React', 'Redux Toolkit', 'Django REST Framework', 'JWT', 'PostgreSQL'],
    liveDemo: null,
    github: 'https://github.com/praveenAppuss/ReactRedux-WebApplication',
  },
  {
    id: 'olx-clone',
    title: 'OLX Clone',
    subtitle: 'Classifieds Marketplace App',
    description:
      'A classifieds marketplace practice application built with React and Firebase, focusing on ad creation, product listing UI, image uploading, authentication, and responsive user interaction.',
    features: [
      'React frontend UI',
      'Firebase Authentication',
      'Product listing & ad UI',
      'Image upload integration',
      'CRUD functionality for posts',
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
    description:
      'A responsive frontend mini project replicating the Netflix user interface, presenting movie catalogs, modal previews, and category rails.',
    features: [
      'Movie catalog display',
      'Category banner slider',
      'Trailer video modal UI',
      'Responsive design across viewports',
      'Modern dark theme styling',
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
