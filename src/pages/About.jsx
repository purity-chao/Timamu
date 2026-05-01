import { Link } from 'react-router-dom';
import { Eye, Rocket, Briefcase, GraduationCap, Target, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 min-h-[500px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img src="/images/about_hero_bg.png" alt="Horizon" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl">
            <span className="bg-[#F6EED8] text-[#8C6D1F] text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 rounded-sm mb-4 inline-block">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight mb-6">
              Fly Higher,<br />
              <span className="text-accent">Shine Brighter.</span>
            </h1>
            <p className="text-gray-700 text-[15px] leading-relaxed mb-8 max-w-lg font-medium">
              Timamu Training & Counseling Centre was born out of a desire to create a comprehensive mental health ecosystem that bridges the gap between academic theory and clinical practice.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="bg-primary text-white px-8 py-3 rounded text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
                Our Services
              </Link>
              <Link to="/contact" className="bg-transparent text-accent border border-accent px-8 py-3 rounded text-sm font-medium hover:bg-accent/5 transition-colors">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Philosophy Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Image Box */}
          <div className="flex-1 relative w-full px-4 md:px-0">
            <div className="bg-primary p-6 md:p-8 rounded-sm shadow-xl relative">
              <img src="/images/about_philosophy.png" alt="Our Philosophy" className="w-full h-auto rounded-sm object-cover shadow-inner" style={{ aspectRatio: '4/3' }} />
            </div>
            {/* Badge Overlap */}
            <div className="absolute -bottom-8 right-0 md:-right-8 bg-white p-6 md:px-10 md:py-8 rounded-sm shadow-xl max-w-[280px] z-10 border border-gray-100">
              <h3 className="font-serif text-primary text-xl font-bold italic leading-snug">
                "Sane, Firm,<br/>Stable, and Strong."
              </h3>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex-1 space-y-12 mt-12 lg:mt-0 lg:pl-10">
            <div>
              <p className="text-accent font-bold tracking-widest text-[10px] uppercase mb-3">Our Philosophy</p>
              <h2 className="text-3xl font-serif text-primary mb-2">Driving Mental Wellness</h2>
              <div className="w-12 h-0.5 bg-accent mb-6"></div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-[#E5E9EA] p-3 rounded-sm shrink-0">
                <Eye className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm mb-2 uppercase tracking-wide">Our Vision</h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  To be the premier institution in Africa for mental health services, training practitioners who drive transformational impact through psychological empathy.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-[#E5E9EA] p-3 rounded-sm shrink-0">
                <Rocket className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm mb-2 uppercase tracking-wide">Our Mission</h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  To provide a safe, empathetic, and evidence-based environment for healing, while equipping professionals with the skills to foster mental wellness globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Three Pillars */}
      <section className="bg-[#F6F7F8] py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center">
            <h2 className="text-3xl font-serif text-primary mb-4">The Three Pillars</h2>
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow group">
              <Briefcase className="text-primary w-7 h-7 mb-6" strokeWidth={1.5} />
              <h3 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-3">The Clinic</h3>
              <p className="text-gray-600 text-[13px] leading-relaxed flex-grow">
                Providing direct therapeutic support to individuals and families through evidence-based practices and deep empathy.
              </p>
              <Link to="/services" className="text-accent text-[11px] font-bold uppercase tracking-widest mt-6 group-hover:text-primary transition-colors flex items-center gap-1 w-fit">
                Learn More &rarr;
              </Link>
            </div>
            
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow group">
              <GraduationCap className="text-primary w-7 h-7 mb-6" strokeWidth={1.5} />
              <h3 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-3">The College</h3>
              <p className="text-gray-600 text-[13px] leading-relaxed flex-grow">
                Training the next generation of mental health professionals with accredited diplomas and advanced clinical workshops.
              </p>
              <Link to="/training-programs" className="text-accent text-[11px] font-bold uppercase tracking-widest mt-6 group-hover:text-primary transition-colors flex items-center gap-1 w-fit">
                Learn More &rarr;
              </Link>
            </div>
            
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow group">
              <Target className="text-primary w-7 h-7 mb-6" strokeWidth={1.5} />
              <h3 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Consultancy</h3>
              <p className="text-gray-600 text-[13px] leading-relaxed flex-grow">
                Partnering with organizations to foster mentally healthy environments and professional ethical frameworks.
              </p>
              <Link to="/contact" className="text-accent text-[11px] font-bold uppercase tracking-widest mt-6 group-hover:text-primary transition-colors flex items-center gap-1 w-fit">
                Learn More &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Strategic Partnership */}
      <section className="bg-primary py-24 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden">
         {/* Subtle overlay pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4">Strategic Partnership</h2>
              <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
                Timamu Training & Counseling Centre is proud to be affiliated with the Kenya Institute of Professional Counselors (KIPC), ensuring our curriculum and care standards meet the highest ethical frameworks.
              </p>
            </div>
            <div className="bg-white/10 border border-white/20 p-5 rounded-sm flex items-center gap-5 w-fit">
              <div className="bg-white text-primary font-serif font-bold text-lg py-2 px-4 rounded-sm">KIPC</div>
              <div>
                <p className="text-accent text-[10px] font-bold uppercase tracking-widest">KIPC Accredited</p>
                <p className="text-white/60 text-[10px]">Center for Professional Counseling</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 pl-0 md:pl-8 border-l-0 md:border-l-2 border-accent">
            <blockquote className="text-lg md:text-xl font-serif leading-relaxed italic text-white/90">
              "Timamu's partnership with KIPC is a testament to their dedication to providing the highest quality of psychological care and education. A true model for the region."
            </blockquote>
          </div>
        </div>
      </section>

      {/* 5. Meet the Founder */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 order-2 md:order-1 space-y-6">
            <p className="text-accent font-bold tracking-widest text-[10px] uppercase mb-2">Leadership Profile</p>
            <h2 className="text-3xl font-serif text-primary mb-4">Lawrian Mseri<br/>Mental Health Services</h2>
            <p className="text-gray-600 text-[14px] leading-relaxed max-w-md mb-8">
              With a deep-rooted passion for community mental wellness, Lawrian has dedicated his career to building frameworks that offer accessible, empathetic, and effective clinical interventions.
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-gray-700 text-sm font-medium">Head of Clinical Services & Training</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-gray-700 text-sm font-medium">Board Member at KIPC Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="text-gray-700 text-sm font-medium">15+ Years of Mental Health Experience</span>
              </li>
            </ul>

            <Link to="/contact" className="inline-block bg-accent text-primary px-8 py-3 rounded text-sm font-bold tracking-wide hover:bg-accent/90 transition-colors shadow-md">
              Contact Lawrian Mseri
            </Link>
          </div>
          
          <div className="flex-1 order-1 md:order-2 w-full max-w-md mx-auto">
            <div className="relative p-4 bg-white shadow-xl rounded-sm">
              <img src="/images/founder_portrait.png" alt="Lawrian Mseri" className="w-full h-auto aspect-square object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="bg-primary py-24 px-4 sm:px-6 lg:px-8 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to start your journey?</h2>
          <p className="text-white/80 text-[15px] mb-10 max-w-xl mx-auto leading-relaxed">
            Whether you're seeking personal healing or aiming to build a career in psychological counseling, we have a place for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-accent text-primary px-8 py-3.5 rounded text-sm font-bold tracking-wide hover:bg-accent/90 transition-colors shadow-md">
              Book a Session
            </Link>
            <Link to="/training-programs" className="bg-white text-primary px-8 py-3.5 rounded text-sm font-bold tracking-wide hover:bg-gray-100 transition-colors shadow-md">
              View Programs
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
