import { Stethoscope, Eye, Baby, Menu, X, Phone, Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Lumina Health</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Services</a>
            <a href="#doctors" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Doctors</a>
            <a href="#testimonials" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Testimonials</a>
            <Button variant="primary" className="gap-2">
              <Calendar className="w-4 h-4" />
              Book Appointment
            </Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4">
          <a href="#services" className="block text-slate-600 font-medium">Services</a>
          <a href="#doctors" className="block text-slate-600 font-medium">Doctors</a>
          <a href="#testimonials" className="block text-slate-600 font-medium">Testimonials</a>
          <Button variant="primary" className="w-full gap-2">
            <Calendar className="w-4 h-4" />
            Book Appointment
          </Button>
        </div>
      )}
    </nav>
  );
}
