import { Doctor, Service, Testimonial } from './types';

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Mitchell',
    specialty: 'Dentistry',
    image: 'https://picsum.photos/seed/doctor1/400/500',
    bio: 'Specializing in cosmetic dentistry with over 12 years of experience.'
  },
  {
    id: '2',
    name: 'Dr. James Wilson',
    specialty: 'Ophthalmology',
    image: 'https://picsum.photos/seed/doctor2/400/500',
    bio: 'Expert in laser eye surgery and advanced retinal treatments.'
  },
  {
    id: '3',
    name: 'Dr. Emily Chen',
    specialty: 'Pediatrics',
    image: 'https://picsum.photos/seed/doctor3/400/500',
    bio: 'Dedicated to providing compassionate care for children of all ages.'
  },
  {
    id: '4',
    name: 'Dr. Robert Taylor',
    specialty: 'Cardiology',
    image: 'https://picsum.photos/seed/doctor4/400/500',
    bio: 'Board-certified cardiologist focused on preventative heart health.'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Dentistry',
    description: 'Comprehensive dental care from routine cleanings to advanced cosmetic procedures.',
    icon: 'Stethoscope'
  },
  {
    id: '2',
    title: 'Ophthalmology',
    description: 'Advanced eye care services including vision correction and disease management.',
    icon: 'Eye'
  },
  {
    id: '3',
    title: 'Pediatrics',
    description: 'Specialized medical care for infants, children, and adolescents.',
    icon: 'Baby'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    text: 'The best medical experience I have ever had. The staff is incredibly professional and caring.',
    rating: 5
  },
  {
    id: '2',
    name: 'Mark Thompson',
    text: 'Dr. Wilson explained everything clearly and the results of my surgery were life-changing.',
    rating: 5
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    text: 'Lumina Health is our go-to for the whole family. The pediatric department is outstanding.',
    rating: 4
  }
];
