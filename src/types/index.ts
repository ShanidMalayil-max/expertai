export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  category: string;
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  applications: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  company: string;
  message: string;
  service: string;
}