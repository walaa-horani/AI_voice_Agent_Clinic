import { DOCTORS } from '../constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { Button } from './ui/Button';
import { Mail, Linkedin, Twitter } from 'lucide-react';

export function Doctors() {
  return (
    <section id="doctors" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-3">Our Team</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-4">Meet Our Expert Doctors</h3>
            <p className="text-slate-600">
              Our team consists of world-class specialists dedicated to providing the highest quality of healthcare with a personal touch.
            </p>
          </div>
          <Button variant="outline">View All Specialists</Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doctor) => (
            <Card key={doctor.id} className="group border-slate-100 hover:border-emerald-100 transition-all">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <CardHeader className="p-5">
                <div className="text-emerald-600 text-xs font-bold uppercase mb-1">{doctor.specialty}</div>
                <CardTitle className="text-lg mb-2">{doctor.name}</CardTitle>
                <CardDescription className="line-clamp-2 text-slate-500 text-sm">
                  {doctor.bio}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-5 pt-0 flex justify-between items-center">
                <div className="flex gap-3">
                  <button className="text-slate-400 hover:text-emerald-600 transition-colors"><Twitter className="w-4 h-4" /></button>
                  <button className="text-slate-400 hover:text-emerald-600 transition-colors"><Linkedin className="w-4 h-4" /></button>
                  <button className="text-slate-400 hover:text-emerald-600 transition-colors"><Mail className="w-4 h-4" /></button>
                </div>
                <Button variant="ghost" size="sm" className="text-emerald-600 font-bold">Profile</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
