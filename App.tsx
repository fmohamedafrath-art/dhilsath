
import React from 'react';
import { Sidebar } from './components/Sidebar';
import { ServiceCard } from './components/ServiceCard';
import { PrintAssistant } from './components/PrintAssistant';
import { SERVICES } from './constants';
import { 
  Printer, 
  CheckCircle, 
  Users, 
  Calendar, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  ExternalLink,
  Globe
} from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-72 bg-slate-50 transition-all duration-300">
        
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6 lg:px-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 -skew-x-12 transform translate-x-1/2 -z-10" />
          <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-600/5 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-20 duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                <Printer size={16} /> 
                Premium Printing Worldwide
              </div>
              <h1 className="text-5xl lg:text-7xl font-outfit font-black text-slate-900 leading-[1.1]">
                Precision in <span className="text-blue-600">Every Pixel.</span> <br/>
                Quality in Every Print.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                Digital Globe is your premium destination for high-end printing solutions. 
                From DTF apparel to luxury laser-cut stationery, we bring your vision to life.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#services" className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center gap-2">
                  View Our Services <ArrowRight size={20} />
                </a>
                <a href="#contact" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold shadow-md hover:shadow-lg hover:bg-slate-50 transition-all">
                  Get a Quote
                </a>
              </div>
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div>
                  <h4 className="text-2xl font-black text-slate-900">15+</h4>
                  <p className="text-sm font-medium text-slate-500">Years Exp.</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900">10k+</h4>
                  <p className="text-sm font-medium text-slate-500">Clients</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900">1M+</h4>
                  <p className="text-sm font-medium text-slate-500">Prints</p>
                </div>
              </div>
            </div>
            
            <div className="relative group animate-in fade-in zoom-in duration-1000 delay-200">
              <div className="absolute -inset-4 bg-blue-600/10 rounded-[2.5rem] blur-2xl group-hover:bg-blue-600/20 transition-all duration-700" />
              <img 
                src="https://picsum.photos/id/1073/1000/1200" 
                alt="Modern Printing Facility" 
                className="relative w-full rounded-[2rem] shadow-2xl object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-100 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center">
                    <CheckCircle size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Quality Verified</h5>
                    <p className="text-sm text-slate-500">ISO 9001 Certified Shop</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 lg:px-20 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <img src="https://picsum.photos/id/1/400/500" className="rounded-2xl shadow-lg w-full" alt="About 1" />
                  <img src="https://picsum.photos/id/10/400/400" className="rounded-2xl shadow-lg w-full" alt="About 2" />
                </div>
                <div className="space-y-4">
                  <img src="https://picsum.photos/id/2/400/400" className="rounded-2xl shadow-lg w-full" alt="About 3" />
                  <img src="https://picsum.photos/id/3/400/500" className="rounded-2xl shadow-lg w-full" alt="About 4" />
                </div>
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <div className="space-y-2">
                  <p className="text-blue-600 font-bold uppercase tracking-[0.3em] text-sm">Experience Excellence</p>
                  <h2 className="text-4xl font-outfit font-black text-slate-900 leading-tight">
                    Redefining the Standards <br/> of the Printing Industry.
                  </h2>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Digital Globe began with a simple mission: to make high-end industrial printing accessible to everyone. 
                  Over the last decade, we have expanded our capabilities to include state-of-the-art laser technology, 
                  advanced DTF machinery, and eco-friendly ink solutions.
                </p>
                <ul className="space-y-4">
                  {[
                    "Next-day turnaround on major orders",
                    "Eco-friendly inks and sustainable materials",
                    "White-glove delivery for fragile signage",
                    "AI-assisted consultation and proofing"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-slate-800">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle size={14} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <button className="flex items-center gap-2 font-bold text-blue-600 hover:gap-4 transition-all">
                    Learn more about our journey <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 px-6 lg:px-20 bg-slate-50">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-4xl lg:text-5xl font-outfit font-black text-slate-900">Our Services</h2>
              <p className="text-slate-500">
                Explore our wide range of professional printing services designed to meet every business and personal need.
              </p>
            </div>

            {/* Service Categories Section */}
            {(['Apparel', 'Digital', 'Laser', 'Finishing'] as const).map((cat) => (
              <div key={cat} className="space-y-8">
                <div className="flex items-center gap-4">
                  <h3 className="text-2xl font-black text-slate-900">{cat} Printing</h3>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {SERVICES.filter(s => s.category === cat).map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA/Experience Section */}
        <section className="py-24 px-6 lg:px-20">
          <div className="max-w-6xl mx-auto bg-blue-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-outfit font-black text-white leading-tight">
                  Ready to start your next big project?
                </h2>
                <p className="text-blue-100 text-lg opacity-80">
                  Join 10,000+ happy clients who trust Digital Globe for their premium brand identity and printing needs.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl hover:bg-blue-500 transition-all">
                    Get Started Now
                  </button>
                  <button className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all">
                    Schedule a Meeting
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl space-y-2 hover:bg-white/10 transition-colors">
                  <Users className="text-blue-400 mb-2" size={32} />
                  <h4 className="text-xl font-bold text-white">Expert Team</h4>
                  <p className="text-sm text-blue-200 opacity-70">Dedicated specialists for every print method.</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl space-y-2 hover:bg-white/10 transition-colors">
                  <Calendar className="text-blue-400 mb-2" size={32} />
                  <h4 className="text-xl font-bold text-white">Fast Setup</h4>
                  <p className="text-sm text-blue-200 opacity-70">Streamlined onboarding for corporate accounts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-32 px-6 lg:px-20 bg-white">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <h2 className="text-4xl font-outfit font-black text-slate-900">Work Showcase</h2>
                <p className="text-slate-500 max-w-lg">A curated look at our recent masterpieces across all printing formats.</p>
              </div>
              <button className="px-6 py-3 border border-slate-200 rounded-xl font-bold text-sm hover:bg-slate-50 flex items-center gap-2">
                View Full Portfolio <ExternalLink size={16} />
              </button>
            </div>
            
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {[50, 60, 70, 80, 90, 100, 110, 120].map((id) => (
                <div key={id} className="relative group overflow-hidden rounded-3xl">
                  <img 
                    src={`https://picsum.photos/id/${id}/600/${(id % 3 === 0) ? '800' : '500'}`} 
                    className="w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    alt={`Work ${id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                    <div className="text-white">
                      <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Project Detail</p>
                      <h4 className="text-xl font-bold">Premium Gloss Finish</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 lg:px-20 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-10">
                <div className="space-y-4">
                  <h2 className="text-4xl font-outfit font-black text-slate-900">Let's Connect</h2>
                  <p className="text-slate-500">Visit our studio or drop us a line for a custom project quote.</p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">Our Studio</h5>
                      <p className="text-slate-500 text-sm">123 Printing Way, Tech City, <br/>TC 56789</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">Call Us</h5>
                      <p className="text-slate-500 text-sm">+1 (555) 000-GLOBE</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">Email</h5>
                      <p className="text-slate-500 text-sm">hello@digitalglobe.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">Working Hours</h5>
                      <p className="text-slate-500 text-sm">Mon - Fri: 9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-xl border border-slate-100">
                <form className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Service Type</label>
                    <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none">
                      <option>Select a service...</option>
                      <option>DTF Printing</option>
                      <option>Digital Banner</option>
                      <option>Laser Cut Invitations</option>
                      <option>Custom Merchandise</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Project Brief</label>
                    <textarea rows={4} placeholder="Tell us about your printing needs..." className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div className="sm:col-span-2 pt-4">
                    <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all">
                      Send Inquiry
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 lg:px-20 border-t border-slate-200">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Globe size={24} className="text-blue-600" />
              <span className="font-outfit font-black text-lg tracking-tighter">DIGITAL GLOBE</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Cookies Settings</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Sitemap</a>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Made with Precision &copy; 2024 Digital Globe.
            </p>
          </div>
        </footer>

        <PrintAssistant />
      </main>
    </div>
  );
};

export default App;