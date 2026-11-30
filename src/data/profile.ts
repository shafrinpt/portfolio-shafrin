import type { ProfileData } from '@/types/portfolio';

export const profileData: ProfileData = {
  name: 'Fathima Shafrin PT',
  initials: 'FS',
  title: 'Associate Software Engineer | Full-Stack Developer',
  headline: 'Building Digital Experiences That Solve Real-World Problems.',
  description:
    'I am a Full-Stack Software Developer passionate about building scalable web applications, responsive user interfaces, secure backend systems and seamless digital experiences. My professional experience includes healthcare, event management, hospitality, e-commerce, food delivery and logistics platforms.',
  animatedRoles: [
    'Full-Stack Developer',
    'React.js Developer',
    'Software Engineer',
    'Web & Mobile Application Developer',
    'API Integration Developer',
  ],
  availability: 'Open to Software Engineering Opportunities.',
  location: 'Kerala, India',
  photoUrl: '/images/profile/profile-placeholder.svg',
  photoAlt: 'Fathima Shafrin PT — Associate Software Engineer profile portrait placeholder',
  resumeUrl: '/resume/Fathima-Shafrin-PT-Resume.pdf',
  resumeFilename: 'Fathima-Shafrin-PT-Resume.pdf',
  socials: {
    email: 'fathimaptsh@gmail.com',
    linkedin: 'https://www.linkedin.com/in/fathima-shafrin-pt-744b3523b/',
    github: 'https://github.com/shafrinpt',
  },
  aboutParagraphs: [
    'I am a working Full-Stack Software Engineer with hands-on production experience across multi-portal web platforms, RESTful backend services, and connected mobile application workflows. Across roles in Kerala’s software engineering ecosystem, I have shipped and maintained features serving real users in healthcare, hospitality, event ticketing, food delivery, logistics, and e-commerce.',
    'My day-to-day engineering work spans both ends of the stack: building responsive, role-based user interfaces in React.js, Next.js, and Vue.js; developing and integrating REST APIs with Node.js, Express.js, PHP, and Laravel; managing MongoDB, MySQL, and Firebase data flows; and implementing authentication, role-based access control, payment gateways (Razorpay and Stripe), Agora video consultations, and push notifications.',
    'Beyond new feature delivery, I regularly debug production issues, refine UI responsiveness, support mobile release workflows, and translate evolving business requirements into dependable, maintainable software.',
  ],
  coreCapabilities: [
    {
      title: 'Full-Stack Web & Portals',
      detail:
        'Role-based admin, vendor, clinician, doctor, and customer interfaces engineered for clarity and responsiveness.',
    },
    {
      title: 'API & Data Engineering',
      detail:
        'Designing and integrating REST APIs backed by MongoDB, MySQL, and Firebase with validation and JWT authorization.',
    },
    {
      title: 'Payments & Real-Time Flows',
      detail:
        'Integrating Razorpay, Stripe, Agora video calling, Firebase notifications, Cloudinary, and OpenStreetMap services.',
    },
    {
      title: 'Production Reliability',
      detail:
        'Cross-device debugging, release support, performance improvements, and practical translation of business requirements.',
    },
  ],
};
