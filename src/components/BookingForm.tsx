import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { CheckCircle2, User, Mail, Calendar, Clock, Building2, ArrowRight, ArrowLeft } from 'lucide-react';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  department: z.string().min(1, 'Please select a department'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof BookingFormData)[] = [];
    if (step === 1) fieldsToValidate = ['name', 'email'];
    if (step === 2) fieldsToValidate = ['department'];
    
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const onSubmit = (data: BookingFormData) => {
    console.log('Form Data:', data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-xl mx-auto text-center p-12 border-emerald-100 bg-emerald-50/30">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="text-emerald-600 w-10 h-10" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Appointment Requested!</h3>
          <p className="text-slate-600 mb-8">
            Thank you for choosing Lumina Health. We have received your request and will contact you shortly to confirm your appointment.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="primary">
            Book Another Appointment
          </Button>
        </motion.div>
      </Card>
    );
  }

  return (
    <section id="booking" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-3">Scheduling</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Book Your Visit Online</h3>
            <p className="text-slate-600 mb-8 text-lg">
              Skip the phone queue and book your appointment in less than 2 minutes. Our real-time scheduling system shows you the most up-to-date availability.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: CheckCircle2, text: 'Choose your preferred specialist' },
                { icon: CheckCircle2, text: 'Real-time availability updates' },
                { icon: CheckCircle2, text: 'Instant email confirmation' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon className="text-emerald-600 w-5 h-5" />
                  <span className="text-slate-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="shadow-2xl border-none">
            <CardHeader className="bg-slate-900 text-white p-8">
              <div className="flex justify-between items-center mb-4">
                <CardTitle>Appointment Form</CardTitle>
                <span className="text-emerald-400 font-bold">Step {step} of 3</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  className="bg-emerald-500 h-full"
                  initial={{ width: '33%' }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <User className="w-4 h-4" /> Full Name
                        </label>
                        <Input {...register('name')} placeholder="John Doe" />
                        {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <Mail className="w-4 h-4" /> Email Address
                        </label>
                        <Input {...register('email')} type="email" placeholder="john@example.com" />
                        {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <Building2 className="w-4 h-4" /> Department
                        </label>
                        <select 
                          {...register('department')}
                          className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          <option value="">Select Department</option>
                          <option value="dentistry">Dentistry</option>
                          <option value="ophthalmology">Ophthalmology</option>
                          <option value="pediatrics">Pediatrics</option>
                          <option value="cardiology">Cardiology</option>
                        </select>
                        {errors.department && <p className="text-red-500 text-xs">{errors.department.message}</p>}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> Date
                          </label>
                          <Input {...register('date')} type="date" />
                          {errors.date && <p className="text-red-500 text-xs">{errors.date.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Time
                          </label>
                          <Input {...register('time')} type="time" />
                          {errors.time && <p className="text-red-500 text-xs">{errors.time.message}</p>}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between mt-8">
                  {step > 1 ? (
                    <Button type="button" variant="outline" onClick={prevStep} className="gap-2">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </Button>
                  ) : <div />}
                  
                  {step < 3 ? (
                    <Button type="button" onClick={nextStep} className="gap-2">
                      Next Step <ArrowRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button type="submit" className="gap-2">
                      Confirm Appointment <CheckCircle2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
