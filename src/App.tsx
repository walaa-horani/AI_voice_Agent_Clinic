import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Doctors } from './components/Doctors';
import { BookingForm } from './components/BookingForm';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { VoiceAgent } from './components/VoiceAgent';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Doctors />
        <BookingForm />
        <Testimonials />
      </main>
      <Footer />
      
      {/* AI Components */}
      <Chatbot />
      <VoiceAgent />
    </div>
  );
}
