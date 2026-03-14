import { SERVICES } from '../constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { Stethoscope, Eye, Baby, ArrowRight } from 'lucide-react';

const icons = {
  Stethoscope: Stethoscope,
  Eye: Eye,
  Baby: Baby,
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-4">Specialized Medical Services</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We offer a wide range of medical specialties to ensure you and your family receive the most comprehensive care possible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <Card key={service.id} className="group hover:shadow-lg transition-all duration-300 border-none">
                <CardHeader>
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                    <Icon className="text-emerald-600 w-7 h-7 group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-slate-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <button className="flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
