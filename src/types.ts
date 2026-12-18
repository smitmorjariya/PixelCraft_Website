export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  screenshots?: string[];
  link: string;
  description?: string;
  year?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Step {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  companyName: string;
  clientLogo?: string;
  clientPhoto?: string;
  feedbackHeading?: string | null;
  feedback: string | null;
  reviewerName?: string;
  reviewerRole?: string;
  reviewerBusiness?: string;
  feedbackStatusLabel?: string;
  projectName: string;
  projectStatus: 'Completed' | 'In Progress';
  location?: string;
  liveUrl?: string;
  year?: string;
}

