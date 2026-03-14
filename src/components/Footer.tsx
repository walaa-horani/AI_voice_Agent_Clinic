import { Stethoscope, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Stethoscope className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Lumina Health</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Providing world-class healthcare services with a focus on compassion, innovation, and patient-centered care.
            </p>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Our Services</a></li>
              <li><a href="#doctors" className="hover:text-emerald-500 transition-colors">Meet Our Doctors</a></li>
              <li><a href="#booking" className="hover:text-emerald-500 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">General Dentistry</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Ophthalmology</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Pediatric Care</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Cardiology</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-500" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-500" />
                contact@luminahealth.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-500" />
                123 Medical Plaza, Health City
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 Lumina Health Medical Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
