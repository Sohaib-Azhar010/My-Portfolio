export interface Project {
  id: string;
  title: string;
  category: string;
  label?: string;
  description: string;
  technologies: string[];
  features: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: 'trektoo',
    title: 'Trektoo',
    category: 'Travel Booking & Customer Engagement',
    label: 'Featured',
    description:
      'Full-stack travel booking platform connecting hotel inventory via Travellanda and activities via Klook, featuring discovery and booking workflows, real-time availability, dynamic pricing, vouchers/discounts, live customer chat, and AI-assisted customer service.',
    technologies: ['Laravel', 'Next.js', 'Travellanda API', 'Klook API', 'REST APIs'],
    features: [
      'Hotel & Activity Search',
      'Booking & Order Flows',
      'Pricing & Vouchers',
      'Real-Time Chat',
      'AI Recommendations',
      'Responsive UI',
    ],
  },
  {
    id: 'petention',
    title: 'Petention',
    category: 'Multi-Brand Pet Care Platform',
    label: 'AI & Multi-Brand',
    description:
      'Multi-brand pet-care assistance platform supporting digital pet health profiles, emergency access cards, GPS tracking, and digital service workflows. Integrated Resend for transactional emails and notifications alongside AI-assisted customer enquiry support and workflow automation.',
    technologies: ['Multi-Brand Platform', 'Resend', 'AI Workflows'],
    features: [
      'Pet Health Profiles',
      'Emergency Access Cards',
      'GPS Tracking',
      'Transactional Emails',
      'AI Enquiry Support',
      'Workflow Automation',
    ],
  },
  {
    id: 'getswissready',
    title: 'GetSwissReady',
    category: 'Digital Relocation & Document Platform',
    label: 'Swiss Hosting',
    description:
      'Built for expats moving to Switzerland, offering 90+ digital relocation templates, personal document management, and step-by-step settlement guidance backed by secure Swiss hosting.',
    technologies: ['Full-Stack Web', 'Document Management', 'Swiss Hosting'],
    features: [
      '90+ Relocation Templates',
      'Personal Document Vault',
      'Multi-Step Workflows',
      'Secure Swiss Hosting',
    ],
  },
  {
    id: 'language-academy',
    title: 'Language Academy',
    category: 'AI-Integrated Learning Platform',
    label: 'AI-Powered',
    description:
      'Integrated the OpenAI API to introduce AI-powered capabilities into language-academy learning workflows, with configured SMTP delivery for automated notifications and a Laravel admin panel.',
    technologies: ['Laravel', 'OpenAI API', 'SMTP'],
    features: ['AI-Assisted Learning', 'Automated Email Notifications', 'Admin Panel'],
  },
  {
    id: 'transparagent',
    title: 'Transparagent',
    category: 'Real Estate Collaboration Platform',
    label: 'Stripe & Analytics',
    description:
      'Real estate platform enabling agents and assistants to collaborate in helping users find homes, featuring advanced analytics, secure Stripe payments, and a comprehensive admin panel.',
    technologies: ['Laravel', 'Stripe', 'JavaScript', 'Bootstrap'],
    features: [
      'Agent-Assistant Collaboration',
      'Advanced Analytics',
      'Stripe Payments',
      'Admin Panel',
    ],
  },
  {
    id: 'shopitnow',
    title: 'ShopItNow',
    category: 'E-Commerce Platform',
    label: 'Client Project',
    description:
      'Responsive e-commerce web application featuring storefront browsing, order tracking, and a comprehensive admin panel for efficient store management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap'],
    features: ['Order Tracking', 'Admin Panel', 'Responsive UI'],
  },
  {
    id: 'kylin-oracle',
    title: 'Kylin Oracle',
    category: 'Web Application & Payments',
    label: 'PayPal Integration',
    description:
      'Responsive web application featuring PayPal payment integration for transactions alongside a comprehensive admin panel for platform operations.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap', 'PayPal'],
    features: ['PayPal Integration', 'Transaction Management', 'Admin Panel'],
  },
  {
    id: 'life-quality',
    title: 'Life Quality',
    category: 'User Coordination Platform',
    label: 'Client Project',
    description:
      'Responsive web application built for user coordination and service workflows, backed by a comprehensive admin panel for efficient management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap'],
    features: ['User Coordination', 'Admin Panel', 'Responsive UI'],
  },
  {
    id: 'byzino',
    title: 'Byzino',
    category: 'Site & Operations Management',
    label: 'Client Project',
    description:
      'Responsive web application designed for site coordination and day-to-day operations, featuring a comprehensive management admin panel.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap'],
    features: ['Site Coordination', 'Admin Panel', 'Responsive UI'],
  },
];
