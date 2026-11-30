import type { ProjectItem } from '@/types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    slug: 'hotbook',
    orderLabel: 'Project 01',
    name: 'HotBook',
    industry: 'Hospitality & Hotel Booking',
    kind: 'company',
    ownershipLabel: 'Professional Company Project · Team Contribution',
    role: 'Software Developer',
    shortDescription:
      'A multi-portal hotel booking and property management platform connecting guests, hotel vendors, and platform administrators.',
    overview:
      'HotBook is a multi-portal hospitality and hotel booking platform built to coordinate guest reservations, hotel vendor operations, and central administration within one ecosystem. As part of the engineering team, I contributed to core portal interfaces and business workflow implementations across customer, vendor, and administrative modules.',
    businessProblem:
      'Hospitality marketplaces require strict alignment between live room availability, pricing offers, cancellation/refund rules, vendor onboarding verification, and multi-party commission settlements across distinct user roles.',
    technicalImplementation:
      'Contributed across customer, vendor, and administration portal workflows covering booking flows, availability and occupancy validation rules, check-in/check-out handling, coupon/offer logic, invoice generation, document verification, and settlement views.',
    contributions: [
      'Contributed to customer, vendor, and administration portal modules.',
      'Implemented hotel and room booking workflows with room availability and occupancy validation.',
      'Worked on booking cancellation and refund processing workflows.',
      'Contributed to payment and commission calculation workflows, vendor settlement views, and financial reporting.',
      'Implemented check-in and check-out operations alongside offers and coupon management.',
      'Supported role-based authentication, vendor document verification, booking history, and invoice functionality.',
    ],
    features: [
      'Customer, vendor, and admin portals',
      'Room availability and occupancy validation',
      'Cancellation and refund workflows',
      'Commission and vendor settlement reporting',
      'Check-in / check-out status management',
      'Offers, coupons, booking history, and invoices',
    ],
    techStack: [
      'Multi-Portal Web UI',
      'Role-Based Auth',
      'REST APIs',
      'Payment & Settlement Workflows',
    ],
    challenges: [
      {
        challenge:
          'Preventing double bookings and mismatched occupancy counts during concurrent room selection and reservation updates.',
        solution:
          'Applied explicit room availability and guest-occupancy validation steps prior to booking confirmation and check-in transitions.',
      },
      {
        challenge:
          'Coordinating distinct permissions and financial views across guests, property vendors, and platform administrators.',
        solution:
          'Structured portal workflows around role-based authentication and separated vendor settlement reporting from customer booking history.',
      },
    ],
    lessonsLearned: [
      'Multi-portal hospitality systems demand clear state boundaries between reservation lifecycle stages, cancellations, and settlement records.',
      'Document verification and invoice traceability are essential operational workflows for vendor onboarding and audit readiness.',
    ],
    liveUrl: 'https://hotbook.lilacinfotech.com/',
    screenshots: [
      {
        src: '/images/projects/hotbook.webp',
        alt: 'HotBook hotel booking platform public landing page',
        caption: 'HotBook public platform overview showcasing customer, vendor, and admin portals.',
      },
    ],
    statusNote:
      'Public landing showcase verified at hotbook.lilacinfotech.com; internal portal rollout scope and stack specifics reflect team contributions and client workflow specifications.',
  },
  {
    slug: 'delifo',
    orderLabel: 'Project 02',
    name: 'Delifo',
    industry: 'Food Delivery & Logistics',
    kind: 'company',
    ownershipLabel: 'Professional Company Project · Team Contribution',
    role: 'Full-Stack Developer — Web & Mobile',
    shortDescription:
      'End-to-end delivery and logistics platform spanning customer & driver mobile apps, dispatch administration, and live map tracking.',
    overview:
      'Delifo is a delivery and logistics platform combining customer ordering, driver dispatch mobile applications, and a web administration portal. Working across web and mobile surfaces, I contributed to backend API integrations, Vue.js administrative features, Flutter mobile UI refinements, mapping integration, and release workflows.',
    businessProblem:
      'On-demand food and parcel delivery teams must coordinate dispatch assignments, vehicle fleets, promo pricing, accurate handover verification, and live route tracking across customers, drivers, and dispatch admins.',
    technicalImplementation:
      'Built and maintained features across Vue.js web administration views, PHP & MySQL REST APIs, and Flutter customer/driver mobile interfaces, integrating OpenStreetMap for route and location visibility alongside OTP-based delivery handover.',
    contributions: [
      'Contributed to customer and driver Flutter mobile applications and mobile UI improvements.',
      'Developed features in the Vue.js administration portal for order, driver assignment, and fleet/vehicle management.',
      'Implemented pricing rules, coupons, and promotional campaign workflows.',
      'Integrated OTP-based delivery handover verification for secure order completion.',
      'Integrated OpenStreetMap and real-time delivery tracking across web and mobile endpoints.',
      'Integrated REST APIs with PHP/MySQL backend services and contributed to mobile application publishing and releases.',
    ],
    features: [
      'Customer and driver mobile applications',
      'Admin order, dispatch, and driver assignment',
      'Fleet and vehicle management',
      'Pricing, coupons, and promotions',
      'OTP-based delivery handover verification',
      'OpenStreetMap integration and delivery tracking',
    ],
    techStack: ['Vue.js', 'PHP', 'MySQL', 'Flutter', 'REST APIs', 'OpenStreetMap'],
    challenges: [
      {
        challenge:
          'Keeping order state, driver assignment, and delivery tracking synchronized between admin dashboards and mobile apps.',
        solution:
          'Standardized REST API status transitions and integrated OpenStreetMap tracking views with explicit OTP handover confirmation.',
      },
      {
        challenge:
          'Maintaining responsive, usable mobile screens for drivers operating on the move across Android and iOS devices.',
        solution:
          'Refined Flutter UI layouts for high-clarity action flows and collaborated through app build and release verification.',
      },
    ],
    lessonsLearned: [
      'Coordinating web admin portals and Flutter mobile clients requires tight contract alignment on order states and error handling.',
      'OTP handover verification significantly reduces ambiguity at the final step of fulfillment.',
    ],
    liveUrl: 'https://delifo.in/',
    screenshots: [
      {
        src: '/images/projects/delifo.webp',
        alt: 'Delifo delivery management software feature overview',
        caption:
          'Delifo public platform features covering smart dispatch, mobile UX, and tracking.',
      },
    ],
  },
  {
    slug: 'tixongo',
    orderLabel: 'Project 03',
    name: 'Tixongo',
    industry: 'Event Management & Ticket Booking',
    kind: 'company',
    ownershipLabel: 'Professional Company Project · Team Contribution',
    role: 'Full-Stack Developer',
    shortDescription:
      'Event discovery and ticket booking platform supporting seat selection, reservations, Stripe payments, and organizer workflows.',
    overview:
      'Tixongo is an event management and ticketing marketplace enabling attendees to browse live and archived events, select seats, and purchase tickets securely while organizers manage listings. I contributed across React.js frontend interfaces, Node.js/Express.js APIs, MySQL persistence, Stripe checkout, and Firebase services.',
    businessProblem:
      'Event ticketing platforms require responsive discovery filters, accurate seat reservation handling under concurrent demand, and reliable online checkout backed by relational booking records.',
    technicalImplementation:
      'Developed responsive React.js and Tailwind CSS UI components, built Node.js and Express.js backend endpoints connected to MySQL databases, and integrated Stripe payments alongside Firebase services and ongoing debugging.',
    contributions: [
      'Contributed to event management, discovery filtering, and ticket booking workflows.',
      'Implemented interactive seat selection and reservation flows in React.js and Tailwind CSS.',
      'Developed backend REST APIs with Node.js and Express.js connected to MySQL.',
      'Integrated Stripe payment processing and Firebase services.',
      'Delivered feature enhancements and resolved production bugs across frontend and API layers.',
    ],
    features: [
      'Event discovery with category, location, and date filters',
      'Seat selection and reservation workflow',
      'Stripe payment integration',
      'Firebase integration for supporting app services',
      'MySQL-backed event and ticket records',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'Stripe', 'Firebase'],
    challenges: [
      {
        challenge:
          'Coordinating seat selection state with payment confirmation so reserved seats stay consistent across checkout steps.',
        solution:
          'Coupled frontend seat-selection states with validated Express.js reservation endpoints and Stripe payment verification.',
      },
    ],
    lessonsLearned: [
      'Ticketing workflows benefit greatly from clear UI feedback around reservation state, event completion status, and payment failure recovery.',
    ],
    liveUrl: 'https://tixongo.buyer.lilacinfotech.com/',
    screenshots: [
      {
        src: '/images/projects/tixongo.webp',
        alt: 'Tixongo event discovery and archived experiences interface',
        caption:
          'Tixongo buyer portal displaying category filters, event cards, and status badges.',
      },
    ],
  },
  {
    slug: 'clinicia',
    orderLabel: 'Project 04',
    name: 'Clinicia',
    industry: 'Healthcare Management',
    kind: 'company',
    ownershipLabel: 'Professional Company Project · Team Contribution',
    role: 'Frontend Developer',
    shortDescription:
      'Multi-portal healthcare management system connecting clinics, clinicians, and patients with video consultations and digital payments.',
    overview:
      'Clinicia is a digital healthcare platform designed for clinics, doctors, and patients to manage bookings, remote video consultations, prescriptions, billing, and follow-ups. As Frontend Developer, I built responsive React.js portal interfaces and integrated telehealth, payment, and push notification services.',
    businessProblem:
      'Medical practices need intuitive, accessible interfaces across admin, clinician, and patient portals while coordinating live video consultations, dual payment gateways, and timely appointment alerts.',
    technicalImplementation:
      'Engineered responsive React.js and Tailwind CSS interfaces consuming backend REST APIs, integrating Agora Video Calling for virtual consultations, Razorpay and Stripe for payment workflows, and Firebase Push Notifications.',
    contributions: [
      'Developed responsive interfaces across admin, clinician, and patient portals.',
      'Integrated backend REST APIs across appointment, consultation, and management screens.',
      'Integrated Agora Video Calling for remote clinician-patient consultations.',
      'Implemented Razorpay and Stripe payment gateway flows on the frontend.',
      'Integrated Firebase Push Notifications and delivered ongoing feature enhancements and bug fixes.',
    ],
    features: [
      'Admin, clinician, and patient portals',
      'Online consultation booking and workflows',
      'Agora real-time video consultations',
      'Razorpay and Stripe payment gateways',
      'Firebase push notification alerts',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'REST APIs', 'Agora', 'Razorpay', 'Stripe', 'Firebase'],
    challenges: [
      {
        challenge:
          'Supporting multiple payment gateways (Razorpay and Stripe) cleanly within unified patient checkout screens.',
        solution:
          'Structured modular payment handler components that keep checkout feedback and post-payment state updates consistent.',
      },
      {
        challenge:
          'Providing reliable real-time video consultations and timely reminders across clinician and patient views.',
        solution:
          'Integrated Agora Video Calling with clear room state controls alongside Firebase push notification hooks.',
      },
    ],
    lessonsLearned: [
      'Healthcare software demands calm visual hierarchy, unambiguous status cues, and graceful error handling for live video and payment steps.',
    ],
    liveUrl: 'https://clinician.lilacinfotech.com/',
    screenshots: [
      {
        src: '/images/projects/clinicia.webp',
        alt: 'Clinicia healthcare platform landing interface',
        caption: 'Clinicia main web interface featuring online consultation and booking CTAs.',
      },
      {
        src: '/images/projects/clinicia-about.webp',
        alt: 'Clinicia platform overview page',
        caption:
          'Clinicia platform overview highlighting connected booking, consultations, and billing.',
      },
    ],
  },
  {
    slug: 'docapp',
    orderLabel: 'Project 05',
    name: 'DocApp',
    industry: 'Doctor & Patient Management',
    kind: 'company',
    ownershipLabel: 'Professional Company Project · Team Contribution',
    role: 'Frontend Developer',
    shortDescription:
      'Role-based doctor and patient consultation platform featuring appointment scheduling, Agora video calls, payments, and push alerts.',
    overview:
      'DocApp is a three-portal healthcare management system built for platform administrators, doctors, and patients. I contributed on the frontend using React.js and Tailwind CSS to implement appointment scheduling views, video consultation flows, payment gateway integrations, and push notifications.',
    businessProblem:
      'Clinics transitioning to hybrid care require synchronized scheduling, online payment collection, and live telehealth video rooms tailored to doctor, patient, and admin permissions.',
    technicalImplementation:
      'Implemented role-specific React.js and Tailwind CSS frontend screens integrated with REST APIs, Agora video calling, Razorpay/Stripe payment flows, and Firebase push notifications, resolving UI and API integration defects.',
    contributions: [
      'Built frontend screens across admin, doctor, and patient portals.',
      'Implemented doctor and patient management and appointment scheduling interfaces.',
      'Integrated Agora video consultation workflows.',
      'Integrated Razorpay and Stripe payment gateways and Firebase push notifications.',
      'Handled REST API integration, debugging, and responsive layout refinements.',
    ],
    features: [
      'Admin, doctor, and patient role-based portals',
      'Appointment scheduling workflows',
      'Agora video consultation integration',
      'Razorpay and Stripe checkout integration',
      'Firebase push notifications',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'REST APIs', 'Agora', 'Razorpay', 'Stripe', 'Firebase'],
    challenges: [
      {
        challenge:
          'Maintaining clean separation between admin management views, doctor schedules, and patient booking journeys.',
        solution:
          'Organized reusable React UI primitives tailored to each role’s permissions and API endpoints.',
      },
    ],
    lessonsLearned: [
      'Consistent component patterns accelerate multi-portal delivery while simplifying API debugging.',
    ],
    screenshots: [
      {
        src: '/images/projects/docapp.svg',
        alt: 'DocApp multi-portal healthcare architecture illustrative preview',
        caption:
          'Illustrative system architecture preview showing Admin, Doctor, and Patient portals (no public URL published).',
        isIllustrativePreview: true,
      },
    ],
    statusNote:
      'Private/internal deployment — case study presented without a placeholder external URL.',
  },
  {
    slug: 'daily-task-manager',
    orderLabel: 'Personal 01',
    name: 'Daily Task & Personal Management Application',
    industry: 'Personal Productivity & Finance',
    kind: 'personal',
    ownershipLabel: 'Independent Personal Project · End-to-End Ownership',
    badgeText: 'Independent Project',
    role: 'Creator & Full-Stack Developer',
    shortDescription:
      'Independently built and deployed productivity & ritual dashboard designed to organize my daily tasks and personal income management.',
    overview:
      'This application was developed independently from concept to cloud deployment to solve my everyday personal task scheduling and income tracking needs in one focused workspace. It features an authenticated productivity and ritual dashboard with demo credential access for quick evaluation.',
    businessProblem:
      'Generic to-do apps often separate daily task routines from personal income tracking, creating friction when managing everyday responsibilities and financial records side by side.',
    technicalImplementation:
      'Designed, built, and deployed independently on Render with user authentication ("Daily Task Update — Sign in to your productivity & ritual dashboard" including demo credential autofill and account registration) and dedicated modules for daily tasks and personal income management.',
    contributions: [
      'Defined product requirements independently around personal daily routines and income management.',
      'Built authentication flows including login, sign-up navigation, and demo credential autofill.',
      'Implemented daily task management and personal income management workflows.',
      'Deployed and maintained the live web application end-to-end on Render.',
    ],
    features: [
      'User authentication with sign-in, sign-up, and demo access',
      'Daily task management workflow',
      'Personal income management tracking',
      'Dark-themed productivity & ritual interface',
      'Deployed live on Render',
    ],
    techStack: ['Full-Stack Web App', 'Authentication', 'Responsive UI', 'Render Hosting'],
    challenges: [
      {
        challenge:
          'Designing a single personal workspace that feels streamlined enough for daily check-ins without visual clutter.',
        solution:
          'Focused the interface around a clean dark UI and direct login/demo entry for frictionless everyday use.',
      },
    ],
    lessonsLearned: [
      'Building software for your own daily workflow sharpens product prioritization and quickly exposes UX friction points.',
    ],
    liveUrl: 'https://daily-task-app-axcc.onrender.com/',
    screenshots: [
      {
        src: '/images/projects/daily-task.webp',
        alt: 'Daily Task Update login and productivity dashboard entry screen',
        caption:
          'Live login screen at daily-task-app-axcc.onrender.com with demo credentials option.',
      },
    ],
  },
  {
    slug: 'blushbay',
    orderLabel: 'Personal 02',
    name: 'BlushBay',
    industry: 'E-Commerce Platform',
    kind: 'personal',
    ownershipLabel: 'Personal Full-Stack Project',
    role: 'Full-Stack Developer',
    shortDescription:
      'Full-stack MERN e-commerce application featuring JWT auth, OTP password recovery, Cloudinary media storage, and admin product management.',
    overview:
      'BlushBay is a full-stack e-commerce web application built with React.js, Node.js, Express.js, and MongoDB. It demonstrates secure user authentication, OTP-based password recovery, product catalog search and filtering, validated forms, and cloud-hosted product imagery.',
    businessProblem:
      'Modern e-commerce applications require strict separation between storefront browsing and admin inventory management, paired with reliable client/server validation and secure account recovery.',
    technicalImplementation:
      'Implemented a modular Express.js + MongoDB backend with JWT authentication and protected routes, Formik + Yup form validation on the React.js + Tailwind CSS frontend, and Cloudinary integration for product image storage.',
    contributions: [
      'Architected modular Express.js API routes and MongoDB schemas.',
      'Implemented JWT authentication, protected routes, and OTP-based password recovery.',
      'Built storefront product search, filtering, and admin product management panels.',
      'Integrated Cloudinary media uploads and Formik + Yup form validation.',
    ],
    features: [
      'Product catalog search and filtering',
      'Admin product management',
      'JWT authentication and protected routes',
      'OTP-based password recovery',
      'Cloudinary image upload & delivery',
      'Formik & Yup schema validation',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Formik',
      'Yup',
      'Cloudinary',
    ],
    challenges: [
      {
        challenge:
          'Securing password recovery and admin catalog mutations without weakening storefront responsiveness.',
        solution:
          'Enforced JWT route guards on the backend, OTP verification for password resets, and declarative Yup validation schemas before submission.',
      },
    ],
    lessonsLearned: [
      'Modularizing controllers, middleware, and validation schemas makes full-stack MERN projects far easier to extend and test.',
    ],
    screenshots: [
      {
        src: '/images/projects/blushbay.svg',
        alt: 'BlushBay full-stack e-commerce architecture illustrative preview',
        caption:
          'Illustrative preview highlighting BlushBay storefront, OTP recovery, and MERN API architecture.',
        isIllustrativePreview: true,
      },
    ],
  },
  {
    slug: 'docsure',
    orderLabel: 'Personal 03',
    name: 'Docsure',
    industry: 'Healthcare Appointment Portal',
    kind: 'personal',
    ownershipLabel: 'Personal Web Project',
    role: 'Web Developer',
    shortDescription:
      'Responsive doctor appointment website enabling patient registration, profile management, doctor search filtering, and slot booking.',
    overview:
      'Docsure is a doctor appointment booking web application focused on helping patients register, manage their profiles, search and filter doctors, and schedule appointments across desktop and mobile devices.',
    businessProblem:
      'Patients seeking care need an uncluttered interface to discover relevant doctors and book appointments quickly from any screen size.',
    technicalImplementation:
      'Built responsive patient onboarding, profile management, specialty search/filtering, and appointment booking flows with clear mobile-first breakpoints.',
    contributions: [
      'Built user registration and patient profile management flows.',
      'Implemented doctor search and filtering interface.',
      'Created appointment booking workflow and responsive layouts.',
    ],
    features: [
      'User registration and profile management',
      'Doctor search and filtering',
      'Appointment booking flow',
      'Responsive cross-device interface',
    ],
    techStack: ['Responsive Web UI', 'Frontend Architecture', 'Search & Filtering'],
    challenges: [
      {
        challenge:
          'Keeping doctor discovery filters and booking controls usable on narrow mobile screens.',
        solution:
          'Designed compact responsive filter bars and clear step-by-step booking controls.',
      },
    ],
    lessonsLearned: [
      'Healthcare booking flows benefit from minimal cognitive load and clear confirmation cues.',
    ],
    screenshots: [
      {
        src: '/images/projects/docsure.svg',
        alt: 'Docsure doctor appointment website illustrative preview',
        caption:
          'Illustrative preview of Docsure registration, doctor filtering, and appointment booking.',
        isIllustrativePreview: true,
      },
    ],
  },
  {
    slug: 'dinedash',
    orderLabel: 'Personal 04',
    name: 'Dinedash',
    industry: 'Food Ordering Web App',
    kind: 'personal',
    ownershipLabel: 'Personal Frontend Project',
    role: 'Frontend Developer',
    shortDescription:
      'Responsive food delivery web application with restaurant browsing, menu exploration, user authentication, order placement, and order tracking.',
    overview:
      'Dinedash is a responsive food delivery web application built with React.js and Tailwind CSS, taking users smoothly from restaurant discovery and menu exploration through order placement and tracking.',
    businessProblem:
      'Food ordering web applications must present large menus cleanly while maintaining clarity across authentication, cart checkout, and order tracking states.',
    technicalImplementation:
      'Implemented modular React.js components styled with Tailwind CSS covering restaurant browsing, menu exploration, user authentication views, order placement, and tracking steps.',
    contributions: [
      'Designed and built restaurant browsing and menu exploration views.',
      'Implemented user authentication, order placement, and order tracking UI.',
      'Engineered responsive layouts using React.js and Tailwind CSS.',
    ],
    features: [
      'Restaurant browsing & menu exploration',
      'User authentication views',
      'Order placement workflow',
      'Order tracking interface',
      'Responsive Tailwind CSS UI',
    ],
    techStack: ['React.js', 'Tailwind CSS'],
    challenges: [
      {
        challenge:
          'Structuring restaurant listings, menu items, and active order tracking cleanly across screen sizes.',
        solution: 'Composed reusable React cards and utility-first Tailwind layout grids.',
      },
    ],
    lessonsLearned: [
      'Reusable menu and status components keep multi-step ordering interfaces easy to maintain.',
    ],
    screenshots: [
      {
        src: '/images/projects/dinedash.svg',
        alt: 'Dinedash food delivery web application illustrative preview',
        caption: 'Illustrative preview showing Dinedash browsing, checkout, and order tracking.',
        isIllustrativePreview: true,
      },
    ],
  },
  {
    slug: 'food-menu-app',
    orderLabel: 'Personal 05',
    name: 'Food Menu Application',
    industry: 'Interactive Web Utilities',
    kind: 'personal',
    ownershipLabel: 'Personal JavaScript Project',
    role: 'Frontend Developer',
    shortDescription:
      'Vanilla JavaScript application demonstrating DOM manipulation, instant search and filtering, dynamic food details, form handling, and local storage.',
    overview:
      'A framework-free web application built with core HTML, CSS, and JavaScript to strengthen DOM manipulation fundamentals, dynamic detail views, client-side filtering, form handling, and browser LocalStorage persistence.',
    businessProblem:
      'Interactive menu and recipe catalogs require fast filtering, persistent client state, and dynamic detail rendering even without external frontend frameworks.',
    technicalImplementation:
      'Written purely in semantic HTML, CSS, and modular JavaScript managing DOM updates, keyword search/filtering, dynamic detail panels, validated forms, and LocalStorage persistence.',
    contributions: [
      'Implemented dynamic DOM rendering and detail views in Vanilla JavaScript.',
      'Built instant keyword search and category filtering.',
      'Added LocalStorage state persistence and client-side form handling.',
    ],
    features: [
      'JavaScript DOM manipulation',
      'Instant search and filtering',
      'Dynamic food detail display',
      'LocalStorage persistence',
      'Interactive form handling',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    challenges: [
      {
        challenge:
          'Keeping UI DOM state synchronized cleanly with LocalStorage mutations without framework re-rendering.',
        solution:
          'Centralized render functions triggered consistently after storage updates and filter events.',
      },
    ],
    lessonsLearned: [
      'Strong Vanilla JavaScript DOM and state discipline translates directly into writing cleaner React and Vue applications.',
    ],
    screenshots: [
      {
        src: '/images/projects/food-menu.svg',
        alt: 'Food Menu Application illustrative preview',
        caption:
          'Illustrative preview highlighting DOM manipulation, filtering, and LocalStorage sync.',
        isIllustrativePreview: true,
      },
    ],
  },
];

export const companyProjects = projectsData.filter((project) => project.kind === 'company');
export const personalProjects = projectsData.filter((project) => project.kind === 'personal');

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
