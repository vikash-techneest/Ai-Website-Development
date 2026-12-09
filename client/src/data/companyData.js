import { SITE_CONFIG } from './siteConfig';

export const ABOUT_DATA = {
  eyebrow: 'ABOUT CODIVOX',
  heading: 'Building Technology That Moves Businesses Forward.',
  description:
    'Codivox Innovations is a digital engineering and software products company helping businesses turn ideas into useful digital experiences. We work across custom software, mobile and web applications, business platforms and digital growth services.',
  whoWeAre:
    'We believe technology should solve real problems and create meaningful opportunities. Codivox works with startups, growing businesses and established organisations to shape ideas into practical digital solutions. Our work combines thoughtful planning, user-focused design and dependable engineering.',
  whatWeDo:
    "We deliver two types of value: custom technology solutions created around a client's requirements, and ready-made software products designed to help businesses get started faster. Our capabilities include applications, websites, business software, automation and digital marketing.",
  mission:
    'To make useful, reliable technology more accessible to businesses and help them turn ambitious ideas into practical digital solutions.',
  vision:
    'To become a trusted digital engineering and software products partner for ambitious businesses in India and across global markets.',
  values: [
    {
      title: 'Customer focus',
      description: 'Understand the people and businesses we serve.',
    },
    {
      title: 'Ownership',
      description: 'Take responsibility for the quality of our work.',
    },
    {
      title: 'Continuous learning',
      description: 'Keep improving our skills and solutions.',
    },
    {
      title: 'Transparency',
      description: 'Communicate clearly and honestly.',
    },
    {
      title: 'Innovation',
      description: 'Explore better ways to solve problems.',
    },
  ],
};

export const TEAM_DATA = {
  eyebrow: 'OUR TEAM',
  heading: 'The People Behind the Technology.',
  description:
    'Meet the people who bring ideas, design and engineering together to create digital solutions.',
  ourTeam:
    'Our team brings together creative, technical and business skills across product design, software engineering, quality, marketing and customer support.',
  howWeWork:
    "We believe strong results come from collaboration, clear communication and shared ownership. Each project brings the right skills together around the client's goals.",
  workWithUs:
    'Interested in building meaningful technology with us? Explore open opportunities or send us your profile.',
  disciplines: [
    {
      title: 'Product Design & UX',
      description: 'User flows, wireframes, interface systems and prototypes focused on clarity.',
    },
    {
      title: 'Software & App Engineering',
      description: 'Web, mobile, backend services and integrations built with clean architecture.',
    },
    {
      title: 'Quality & Delivery',
      description: 'Structured testing, milestone reviews and predictable release support.',
    },
    {
      title: 'Digital Growth & Support',
      description: 'SEO, digital campaigns, ongoing maintenance and responsive customer assistance.',
    },
  ],
};

export const CAREERS_DATA = {
  eyebrow: 'CAREERS AT CODIVOX',
  heading: "Build What's Next With Codivox.",
  description:
    'Join a team that enjoys solving problems, learning new technologies and creating useful digital experiences.',
  whyWorkWithUs:
    'Work on real business challenges, collaborate with different disciplines and keep developing your professional skills.',
  workCulture:
    'We value curiosity, accountability, teamwork, respect and continuous improvement.',
  openPositionsNote: 'Explore current openings across engineering, design, marketing, sales and operations.',
  openPositionsPlaceholder: '[ADD APPROVED OPEN POSITIONS]',
  applyInfo:
    'Send your resume, portfolio or LinkedIn profile with the role you are interested in. We will review your application and contact you if there is a suitable opportunity.',
};

export const LEGAL_PAGES = {
  'privacy-policy': {
    eyebrow: 'LEGAL',
    heading: 'Privacy Policy',
    introduction:
      'This Privacy Policy explains how Codivox Innovations Pvt. Ltd. collects, uses, stores and protects information when you visit our website or contact us.',
    sections: [
      {
        title: 'Information We Collect',
        content:
          'We collect personal information that you voluntarily submit through our contact, project enquiry, demo request, careers and product support forms (such as your name, business email, phone/WhatsApp number, company name, country and project details), along with standard technical information collected during normal website operations.',
      },
      {
        title: 'How We Use Information',
        content:
          'We use submitted information to respond to your enquiries, provide requested product or service details, arrange demos, evaluate career applications, deliver support and maintain website security.',
      },
      {
        title: 'Sharing of Information',
        content:
          'Information may be shared on a limited basis with authorised service providers who assist in operating the website or handling communications, or where disclosure is required by applicable law.',
      },
      {
        title: 'Cookies & Analytics',
        content:
          'Where cookies or analytics tools are enabled, they are used strictly to support website functionality and understand aggregate usage patterns. Visitors may manage cookie settings through their browser preferences.',
      },
      {
        title: 'Data Security & Retention',
        content:
          'We apply reasonable administrative and technical safeguards to protect submitted information and retain records only for as long as necessary to fulfil the purposes outlined or comply with legal obligations.',
      },
      {
        title: 'Your Choices & Contact',
        content: `You may request access, correction or deletion of your personal information where applicable by contacting ${SITE_CONFIG.contact.privacyEmail}.`,
      },
    ],
    ctaHeading: 'Have a requirement related to Privacy Policy?',
    ctaLabel: 'Contact Privacy Team',
  },
  'terms-and-conditions': {
    eyebrow: 'LEGAL',
    heading: 'Website Terms & Conditions',
    introduction:
      'These terms govern your access to and use of the Codivox website. By using this website, you agree to the applicable terms.',
    sections: [
      {
        title: 'Website Information',
        content:
          'Website content is provided for general information and may be updated from time to time. Specific services, features, project scope, timelines and pricing must be confirmed in a separate written agreement.',
      },
      {
        title: 'Intellectual Property',
        content:
          'All website text, graphics, logos, product names, layouts and other materials are owned by or licensed to Codivox Innovations Pvt. Ltd. and may not be reproduced or redistributed without prior written permission.',
      },
      {
        title: 'Enquiries & Communications',
        content:
          'Submitting an enquiry, demo request or support form through this website does not by itself create a client relationship or guarantee acceptance of a project.',
      },
      {
        title: 'Third-party Services',
        content:
          'External platforms, payment gateways, APIs and third-party tools referenced or integrated with our solutions are subject to their respective providers’ terms and availability.',
      },
      {
        title: 'Limitation & Changes',
        content:
          'This website is provided on an "as available" basis without warranties of uninterrupted availability. Codivox reserves the right to update these terms or website content at any time.',
      },
      {
        title: 'Contact',
        content: `For questions about these terms, contact ${SITE_CONFIG.contact.legalEmail}.`,
      },
    ],
    ctaHeading: 'Have a requirement related to Terms & Conditions?',
    ctaLabel: 'Contact Us',
  },
  'cookie-policy': {
    eyebrow: 'LEGAL',
    heading: 'Cookie Policy',
    introduction:
      'This page explains how cookies and similar technologies may be used on the Codivox website.',
    sections: [
      {
        title: 'What Are Cookies?',
        content:
          'Cookies are small text files stored on your browser or device when you visit a website. They help websites function reliably and remember basic preferences.',
      },
      {
        title: 'Types of Cookies',
        content:
          'Depending on active site configuration, cookies may include strictly necessary cookies (for core navigation and form security), preference cookies, analytics cookies and marketing cookies—only where those technologies are actively used.',
      },
      {
        title: 'Cookie Choices',
        content:
          'You can control, block or delete cookies through your browser settings at any time. Disabling certain cookies may affect specific interactive website features.',
      },
      {
        title: 'Third-party Cookies',
        content:
          'If external embedded services or analytics providers are enabled, those third parties may set cookies governed by their own privacy and cookie policies.',
      },
      {
        title: 'Policy Updates',
        content:
          'This Cookie Policy may be updated whenever website technologies, legal requirements or operational practices change.',
      },
    ],
    ctaHeading: 'Have a requirement related to Cookie Policy?',
    ctaLabel: 'Contact Us',
  },
  'refund-policy': {
    eyebrow: 'LEGAL',
    heading: 'Refund & Cancellation Policy',
    introduction:
      'This policy explains how refunds and cancellations are handled for Codivox products and services. The applicable signed proposal, order form, licence or service agreement may contain additional terms.',
    sections: [
      {
        title: 'Custom Development Projects',
        content:
          'Custom software, web and mobile development engagements follow milestone-based billing as defined in the signed proposal or agreement. Fees for completed milestones, approved scope and work already delivered are non-refundable upon cancellation.',
      },
      {
        title: 'Ready-made Software Products',
        content:
          'Refund, cancellation, licence activation and renewal terms for ready-made Codivox software products are governed strictly by the specific product agreement or order form issued at purchase.',
      },
      {
        title: 'Subscriptions & Renewals',
        content:
          'Where subscription plans are offered, billing cycles, renewal dates, cancellation cut-off notice periods and post-cancellation access terms are specified in the active subscription agreement.',
      },
      {
        title: 'Refund Requests',
        content: `To request a cancellation or refund review in accordance with your active agreement, contact ${SITE_CONFIG.contact.billingEmail} with your invoice or order reference.`,
      },
      {
        title: 'Policy Questions',
        content: `For questions regarding billing or this policy, contact ${SITE_CONFIG.contact.billingInfoEmail}.`,
      },
    ],
    ctaHeading: 'Have a requirement related to Refund & Cancellation Policy?',
    ctaLabel: 'Contact Billing Team',
  },
};
