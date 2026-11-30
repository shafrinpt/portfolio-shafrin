import type { AchievementItem } from '@/types/portfolio';

export const achievementsData: AchievementItem[] = [
  {
    id: 'multi-domain-platforms',
    title: 'Multi-Domain Production Software Delivery',
    category: 'Industry Experience',
    description:
      'Contributed directly to live engineering teams building platforms across hospitality, food delivery & logistics, event ticketing, healthcare, and e-commerce.',
    iconKey: 'layers',
  },
  {
    id: 'multi-portal-architecture',
    title: 'Multi-Portal Role-Based Systems',
    category: 'System Architecture',
    description:
      'Built and maintained role-based portals serving customers, hotel vendors, drivers, doctors, clinicians, and administrators with tailored access controls.',
    iconKey: 'shield',
  },
  {
    id: 'fullstack-engineering',
    title: 'Full-Stack Web & REST API Engineering',
    category: 'Full-Stack',
    description:
      'Shipped frontend interfaces (React.js, Vue.js, Next.js) alongside backend REST APIs, database models, and validation workflows (Node.js, Express.js, PHP, MongoDB, MySQL).',
    iconKey: 'code',
  },
  {
    id: 'web-and-mobile',
    title: 'Web & Mobile Release Contributions',
    category: 'Cross-Platform',
    description:
      'Contributed across Flutter customer/driver apps and web portals for Delifo, supporting mobile UI refinements, API integration, and application release workflows.',
    iconKey: 'smartphone',
  },
  {
    id: 'payment-integrations',
    title: 'Payment Gateway Integrations',
    category: 'FinTech & Checkout',
    description:
      'Integrated Razorpay and Stripe payment workflows along with booking refunds, commissions, and vendor settlement modules in real-world applications.',
    iconKey: 'creditCard',
  },
  {
    id: 'realtime-comms',
    title: 'Real-Time Video, Maps & Push Notifications',
    category: 'Integrations',
    description:
      'Connected Agora Video Calling for telehealth consultations, Firebase Push Notifications for live alerts, and OpenStreetMap for logistics tracking.',
    iconKey: 'radio',
  },
  {
    id: 'independent-delivery',
    title: 'Independent End-to-End Application Ownership',
    category: 'Personal Product',
    description:
      'Designed, developed, and deployed a live Daily Task & Personal Management Application independently to solve everyday task and income tracking needs.',
    iconKey: 'rocket',
  },
  {
    id: 'production-debugging',
    title: 'Production Debugging & Continuous Maintenance',
    category: 'Reliability',
    description:
      'Diagnosed production defects, improved API reliability, refined responsive UX, and delivered incremental enhancements in live software environments.',
    iconKey: 'wrench',
  },
];
