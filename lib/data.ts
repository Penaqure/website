// All site content lives here, so copy can be edited without touching components.

export const site = {
  name: 'Penaqure',
  url: 'https://www.penaqure.com',
  tagline: 'Where imagination meets implementation',
};

export const contact = {
  email: 'info@penaqure.com',
  instagram: 'https://www.instagram.com/penaqure',
  whatsapp: '918547864929', // used for the WhatsApp button (country code, no +)
  offices: [
    { city: 'Dubai, UAE', phones: ['+971 50 760 1496', '+971 56 761 7121'] },
    { city: 'Kozhikode, Kerala', phones: ['+91 81368 63163', '+91 81119 74112', '+91 85478 64929'] },
  ],
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const stats = [
  { value: 5, suffix: '+', label: 'Happy clients' },
  { value: 8, suffix: '+', label: 'Projects shipped' },
  { value: 1000, suffix: '+', label: 'Hours of support' },
  { value: 8, suffix: '', label: 'Team members' },
];

export type Service = {
  slug: string;
  title: string;
  text: string;
  icon: string;
  intro: string;
  includes: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: 'custom-software',
    title: 'Custom Software',
    text: 'Web, mobile and desktop applications built around how your business really works.',
    icon: 'M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12',
    intro:
      'Off-the-shelf tools rarely fit perfectly. We build software shaped around your workflows, so your team spends less time on workarounds and more time on the work that matters.',
    includes: [
      'Requirements workshops and technical planning',
      'Web, mobile and desktop applications',
      'Integrations with your existing tools and APIs',
      'Testing, deployment and documentation',
      'Ongoing maintenance and support',
    ],
    stack: ['Node.js', 'Python', 'React', 'Angular', 'MongoDB', 'MySQL'],
  },
  {
    slug: 'web-development',
    title: 'Web Design & Development',
    text: 'Responsive, fast websites with refined design and a solid back end.',
    icon: 'M3 5h18v14H3zM3 9h18',
    intro:
      'Your website is often the first thing a customer sees. We design and build responsive sites that load fast, look sharp on every screen and are easy for you to keep up to date.',
    includes: [
      'Responsive design for mobile, tablet and desktop',
      'Front-end and back-end development',
      'Content management so you can edit pages yourself',
      'Speed and accessibility optimisation',
      'Hosting, domains and launch support',
    ],
    stack: ['Next.js', 'React', 'Vue.js', 'Node.js'],
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    text: 'Native, cross-platform and hybrid apps for iOS and Android.',
    icon: 'M7 3h10v18H7zM11 18h2',
    intro:
      'From customer-facing apps to internal tools, we build mobile experiences people enjoy using, and we guide you through app store submission.',
    includes: [
      'Native, cross-platform and hybrid development',
      'iOS and Android apps',
      'App design and prototyping',
      'Back-end APIs and admin panels',
      'App Store and Google Play publishing',
    ],
    stack: ['React Native', 'Node.js', 'MongoDB'],
  },
  {
    slug: 'web-applications',
    title: 'Web Applications',
    text: 'Dashboards, portals and platforms that grow with your users.',
    icon: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
    intro:
      'Customer portals, booking systems, internal dashboards, SaaS products: we build web applications that are secure, scalable and simple to use.',
    includes: [
      'User accounts, roles and permissions',
      'Dashboards and reporting',
      'Payments and third-party integrations',
      'Cloud hosting that scales with demand',
      'Security best practices from day one',
    ],
    stack: ['Next.js', 'Angular', 'Node.js', 'Python', 'MongoDB', 'MySQL'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI / UX Design',
    text: 'Figma-based design, from concept and wireframes to clickable prototype.',
    icon: 'M12 3l9 9-9 9-9-9z',
    intro:
      'Good design makes products easier to use and easier to sell. We take your idea from first sketch to a polished, clickable prototype in Figma before a line of code is written.',
    includes: [
      'User research and journey mapping',
      'Wireframes and information architecture',
      'Visual design and design systems',
      'Clickable Figma prototypes',
      'Developer-ready handoff',
    ],
    stack: ['Figma'],
  },
  {
    slug: 'data-analytics-seo',
    title: 'Data Analytics & SEO',
    text: 'Clear dashboards for better decisions, and SEO basics so customers find you.',
    icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    intro:
      'Turn your data into decisions, and make sure customers can actually find you. We set up analytics, build clear reports and get the SEO basics right.',
    includes: [
      'Analytics setup and tracking',
      'Custom dashboards and reports',
      'Data cleaning and insights',
      'Technical SEO and on-page basics',
      'Search Console and performance monitoring',
    ],
    stack: ['Python', 'MySQL', 'MongoDB'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const steps = [
  { title: 'Discover', text: 'We learn your goals, users and the problem worth solving.' },
  { title: 'Design', text: 'Concepts and prototypes in Figma, refined with you.' },
  { title: 'Build', text: 'Clean, scalable code across web, mobile and cloud.' },
  { title: 'Launch & support', text: 'We ship, monitor and keep improving after go-live.' },
];

export const pillars = [
  { title: 'Mission', text: 'Empower businesses and individuals through technology that is useful, reliable and built to last.' },
  { title: 'Plan', text: 'Innovate, collaborate closely with every client, and make a positive impact with every release.' },
  { title: 'Vision', text: 'A future where technology fits seamlessly into everyday life and work.' },
];

export const values = [
  { title: 'Customer first', text: 'We build around your goals and keep you in the loop at every step.' },
  { title: 'Innovation', text: 'We use modern tools and fresh thinking to solve real problems.' },
  { title: 'Quality', text: 'Clean code, careful testing and attention to detail in everything we ship.' },
  { title: 'Long-term support', text: 'Launch is the start. We stay on to maintain, improve and grow with you.' },
];

export const tech = ['Node.js', 'React', 'Angular', 'Python', 'Next.js', 'Vue.js', 'MongoDB', 'MySQL'];
