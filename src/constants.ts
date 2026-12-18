import { Project, Service, Step, TestimonialItem } from './types';

/**
 * Completed Web Development portfolio projects.
 * To add a new project, upload its screenshot(s) into `/public/projects/`
 * and append a new `Project` object below with `category: 'Web Development'`.
 */
export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Gmaastar – Instruments Machine Controls',
    category: 'Web Development',
    image: '/projects/gmaastar-preview.png',
    screenshots: ['/projects/gmaastar-preview.png'],
    link: 'https://gmaastar.vercel.app/',
    description:
      'Industrial business website for Gmaastar Instruments – Machine Controls in Rajkot, Gujarat, showcasing balancing machines, encoder controls, and enquiry flows.',
    year: '2026',
  },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Logo Design',
    description: 'Crafting memorable visual anchors that define your brand identity.',
    icon: 'PenTool',
  },
  {
    id: 's2',
    title: 'Resume Design',
    description: 'Professional typography and layout to make your career stand out.',
    icon: 'FileText',
  },
  {
    id: 's3',
    title: 'Website Design',
    description: 'Bespoke digital interfaces focused on aesthetics and user experience.',
    icon: 'Layout',
  },
  {
    id: 's4',
    title: 'Posters & Banners',
    description: 'High-impact visual communication for physical and digital spaces.',
    icon: 'Image',
  },
  {
    id: 's5',
    title: 'Social Media Creatives',
    description: 'Engaging content tailored for every social platform and audience.',
    icon: 'Share2',
  },
  {
    id: 's6',
    title: 'Festival Banners',
    description: 'Vibrant and festive designs to celebrate special occasions.',
    icon: 'Sparkles',
  },
  {
    id: 's7',
    title: 'Brand & Digital Ads',
    description: 'Conversion-focused creative strategies for your digital campaigns.',
    icon: 'Megaphone',
  },
  {
    id: 's8',
    title: 'Website Development',
    description: 'Robust, fast, and scalable web systems built with modern tech.',
    icon: 'Code2',
  },
  {
    id: 's9',
    title: 'Mobile App UI/UX',
    description: 'Intuitive mobile experiences designed for modern touch devices.',
    icon: 'Smartphone',
  },
  {
    id: 's10',
    title: 'Photo Retouching',
    description: 'Expert-level image editing to achieve visual perfection.',
    icon: 'Aperture',
  },
];

export const PROCESS_STEPS: Step[] = [
  {
    id: 'p1',
    number: '01',
    title: 'Discovery',
    description: 'Deep diving into your brand, goals, and target audience to define the project compass.',
  },
  {
    id: 'p2',
    number: '02',
    title: 'Strategy',
    description: 'Developing a roadmap and creative concept that aligns with your business objectives.',
  },
  {
    id: 'p3',
    number: '03',
    title: 'System Design',
    description: 'Building a consistent and scalable visual language tailored to your brand.',
  },
  {
    id: 'p4',
    number: '04',
    title: 'Execution',
    description: 'Bringing the vision to life with meticulous attention to detail and craftsmanship.',
  },
];

/**
 * Future-ready client testimonials & completed client showcase entries.
 * To publish verified client feedback for an existing entry, replace `feedback: null`
 * with the client's actual quote string. To add new clients, append another object
 * following the same TestimonialItem structure — the slider activates automatically.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'gmaastar',
    clientName: 'Gmaastar',
    companyName: 'Instruments Machine Controls',
    clientLogo: '/logos/gmaastar-logo.svg',
    feedbackHeading: 'Excellent Experience with PixelCraft.',
    feedback:
      'PixelCraft Creative Studio provided a very good experience. I am very satisfied with their website design and development services. I truly appreciate their work and would definitely recommend PixelCraft Creative Studio to others.',
    reviewerName: 'Jeyakumar Ponnuvel',
    reviewerRole: 'Proprietor',
    reviewerBusiness: 'Gmaastar Instruments Machine Controls',
    feedbackStatusLabel: 'Feedback Received',
    projectName: 'Business Website Design & Development',
    projectStatus: 'Completed',
    location: 'Rajkot, Gujarat',
    liveUrl: 'https://gmaastar.vercel.app/',
    year: '2026',
  },
];

