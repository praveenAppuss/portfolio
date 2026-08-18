export const profile = {
  name: 'Praveen MP',
  title: 'Python Django & React Full Stack Developer',
  intro:
    'I’m a fresher full-stack developer focused on building practical web applications with Python, Django, Django REST Framework, React, and PostgreSQL. I enjoy solving real-world problems and building clean, secure, and user-friendly applications.',
  email: 'praveenmp315@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pravenmp',
  github: 'https://github.com/praveenAppuss',
  location: 'Kerala, India',
}

export const about = {
  paragraphs: [
    "I am a junior full-stack developer with a strong foundation in Python and Django for backend development, alongside React for building interactive frontend interfaces. My journey in web development began with learning core web fundamentals, followed by deep dives into object-oriented Python, Django's MVT pattern, and relational database design with PostgreSQL.",
    "I have built complete full-stack web applications integrating Django REST Framework, Redux Toolkit, JWT authentication, and third-party services like Razorpay. I focus on writing maintainable code, implementing secure auth flows, and creating clean, responsive UI layouts. As a fresher, I am eager to apply my technical skills in a collaborative team and continue growing as a software engineer.",
  ],
  techList: [
    'Python',
    'Django',
    'Django REST Framework',
    'React',
    'Redux Toolkit',
    'PostgreSQL',
    'REST APIs',
    'JWT Authentication',
  ],
}

export const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Python', 'Django', 'Django REST Framework', 'REST APIs', 'JWT Authentication'],
  Database: ['PostgreSQL', 'SQLite'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Figma'],
}

export const mainProject = {
  id: 'cyclekart',
  title: 'CycleKart — Full Stack E-commerce Platform',
  subtitle: 'Primary Featured Project',
  description:
    'CycleKart is a full-stack e-commerce platform developed using Django and PostgreSQL, with a responsive Tailwind CSS frontend. The project includes customer shopping features, payment integration, offers, wallet management, order management, inventory management, and a comprehensive admin system.',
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
  tech: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Razorpay'],
  liveDemo: '#',
  github: 'https://github.com/praveenAppuss/cyclekart',
}

export const miniProjects = [
  {
    id: 'user-management',
    title: 'User Management System',
    subtitle: 'Authentication & Profile Management',
    description:
      'A full-stack user management application built with Django REST Framework and React to practice secure authentication, state management, profile management, and admin CRUD operations.',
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
    liveDemo: '#',
    github: 'https://github.com/praveenAppuss/ReactRedux-WebApplication',
  },
  {
    id: 'olx-clone',
    title: 'OLX Clone',
    subtitle: 'Classifieds Marketplace App',
    description:
      'A classifieds marketplace application focusing on ad creation, product listing UI, image uploading, authentication, and responsive user interaction.',
    features: [
      'React frontend UI',
      'Firebase Authentication',
      'Product listing & ad UI',
      'Image upload integration',
      'CRUD functionality for posts',
      'Responsive Tailwind CSS layout',
    ],
    tech: ['React', 'Firebase', 'Tailwind CSS', 'JavaScript'],
    liveDemo: '#',
    github: 'https://github.com/praveenAppuss/OLX-CLONE',
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    subtitle: 'Frontend UI & Catalog App',
    description:
      'A responsive frontend mini project cloning Netflix user interface, presenting dynamic movie catalogs, modal previews, and category rails.',
    features: [
      'Movie catalog display',
      'Category banner slider',
      'Trailer video modal UI',
      'Responsive design across viewports',
      'Modern dark theme styling',
    ],
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
    liveDemo: '#',
    github: 'https://github.com/praveenAppuss/React-Netflix',
  },
]

export const timeline = [
  { title: 'HTML, CSS & JavaScript', desc: 'Started web development journey by building strong foundations in web standards and interactive scripting.' },
  { title: 'Python Programming', desc: 'Learned core Python programming, data structures, object-oriented concepts, and problem solving.' },
  { title: 'Django & PostgreSQL', desc: 'Moved into full-stack backend development using Django MVT architecture and PostgreSQL schemas.' },
  { title: 'Django REST Framework', desc: 'Built modular RESTful APIs, serializers, viewsets, and token authentication.' },
  { title: 'CycleKart E-commerce Project', desc: 'Designed and shipped CycleKart, a feature-packed e-commerce platform with Razorpay and admin tools.' },
  { title: 'React Frontend', desc: 'Learned modern React, component architecture, hooks, and responsive UI design.' },
  { title: 'Redux Toolkit', desc: 'Mastered global state management, Async Thunks, and predictable data flow.' },
  { title: 'User Management System', desc: 'Built a full-stack auth platform featuring JWT refresh flows and Axios interceptors.' },
  { title: 'Continuous Skill Building', desc: 'Building full-stack projects, refining API integrations, and preparing for full-stack developer roles.' },
]

export const services = [
  { title: 'Full Stack Web Development', desc: 'Building end-to-end web applications combining Django backends with React frontends.' },
  { title: 'Django Backend Development', desc: 'Creating robust backend services, Django ORM models, and database management.' },
  { title: 'REST API Development', desc: 'Designing and building clean RESTful APIs using Django REST Framework.' },
  { title: 'React Frontend Development', desc: 'Creating interactive, accessible interfaces using React, Redux Toolkit, and Tailwind CSS.' },
  { title: 'Authentication Systems', desc: 'Implementing JWT token auth, refresh flows, social logins, and role access control.' },
  { title: 'Website Bug Fixing', desc: 'Debugging and fixing layout, API, or database issues in web applications.' },
  { title: 'Website Maintenance', desc: 'Updating dependencies, refining code structure, and optimizing responsiveness.' },
]
