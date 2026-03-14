import { TESTIMONIALS } from '../constants';
import { Card, CardContent } from './ui/Card';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-3">Patient Stories</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-4">What Our Patients Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <Card key={testimonial.id} className="relative bg-slate-50 border-none">
              <CardContent className="pt-12 p-8">
                <Quote className="absolute top-6 left-6 text-emerald-200 w-10 h-10" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`}
                    />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <span className="font-bold text-slate-900">{testimonial.name}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
