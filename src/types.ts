export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
