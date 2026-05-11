import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, BrainCircuit, Heart, Users, Activity, TriangleAlert, Frown, Users2, Building2, Brain, ActivitySquare, UserCheck, Flame, Monitor } from 'lucide-react';

const Services = () => {
  const servicesList = [
    { title: "Premarital Counseling", desc: "Building a strong foundation before marriage through open communication, setting expectations, and conflict resolution skills.", icon: Heart },
    { title: "Couples Therapy", desc: "Helping partners navigate relational challenges, improve communication, and rebuild trust and intimacy.", icon: Users },
    { title: "Adolescent & Teen Counseling", desc: "Navigating the complexities of youth, providing safe spaces to discuss identity, bullying, and emotional regulation.", icon: UserCheck },
    { title: "Trauma & PTSD Support", desc: "Evidence-based interventions to process traumatic events and build resilience for a healthier future.", icon: Activity },
    { title: "Crisis Intervention", desc: "Immediate, short-term psychological care aimed at assisting individuals in a crisis situation to restore equilibrium.", icon: TriangleAlert },
    { title: "Grief & Loss Counseling", desc: "Walking alongside individuals experiencing the profound pain of loss, helping them find meaning and peace.", icon: Frown },
    { title: "Family Therapy", desc: "Addressing systemic family issues, enhancing relational dynamics, and fostering a supportive home environment.", icon: Users2 },
    { title: "Career & Vocational Guidance", desc: "Assisting individuals in making informed career choices and navigating workplace stress and transitions.", icon: Building2 },
    { title: "Stress Management", desc: "Developing coping mechanisms for chronic stress, preventing burnout, and improving overall well-being.", icon: ActivitySquare },
    { title: "Substance Abuse Recovery", desc: "Compassionate support for individuals overcoming addiction, focusing on relapse prevention and holistic recovery.", icon: ShieldCheck },
    { title: "Anger Management", desc: "Teaching emotional regulation strategies to process anger constructively and protect personal relationships.", icon: Flame },
    { title: "Child Play Therapy", desc: "Developmentally appropriate interventions allowing children to express themselves and process emotions through play.", icon: Brain },
  ];

  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. Hero Section */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight">
              Compassionate Support<br />for Your Journey
            </h1>
            <p className="text-gray-600 text-[15px] max-w-xl leading-relaxed">
              Our team of clinical experts offers specialized counseling services tailored to your unique needs. We provide a safe, confidential space for healing and growth.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/contact?tab=booking" className="inline-block bg-primary text-white px-8 py-3 rounded text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
                Book a Session
              </Link>
              <Link to="/about" className="inline-block bg-transparent text-accent border border-accent px-8 py-3 rounded text-sm font-medium hover:bg-accent/5 transition-colors flex items-center gap-2">
                Meet the Team <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          {/* Hero Image */}
          <div className="flex-1 relative w-full mt-10 lg:mt-0 pl-0 md:pl-8">
            <div className="relative rounded-sm shadow-2xl bg-white p-2">
              <img src="/images/services_hero.png" alt="Clinical Therapist" className="w-full h-auto rounded-sm object-cover" style={{ aspectRatio: '4/3' }} />
            </div>
            {/* Badge Overlap */}
            <div className="absolute -bottom-6 left-0 md:left-4 bg-white p-6 rounded-sm shadow-xl max-w-[260px] z-10 border border-gray-100 flex items-start gap-4">
               <div className="bg-[#F6EED8] p-2 rounded-sm shrink-0 mt-1">
                  <Heart className="w-5 h-5 text-accent" strokeWidth={2}/>
               </div>
               <div>
                  <h3 className="font-bold text-gray-900 text-xs mb-1 uppercase tracking-wider">Expert Clinical Therapy</h3>
                  <p className="text-gray-500 text-[10px] leading-relaxed">Tailored to your unique needs.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clinical Philosophy */}
      <section className="bg-[#FAF9F6] py-24 px-4 sm:px-6 lg:px-8 border-y border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent font-bold tracking-widest text-[10px] uppercase mb-4">Clinical Excellence</p>
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">Our Clinical Philosophy</h2>
          <p className="text-gray-600 text-[14px] leading-relaxed mb-16 max-w-2xl mx-auto">
            At Timamu, our methodology is rooted in evidence-based practice and deep empathetic connection. We believe that true healing begins in a secure, supportive environment.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-24 border-t border-gray-200 pt-16">
            <div className="flex flex-col items-center">
              <HeartHandshake className="text-accent w-8 h-8 mb-4" strokeWidth={1.5}/>
              <h3 className="text-primary font-bold text-[11px] uppercase tracking-widest">Empathetic Care</h3>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="text-accent w-8 h-8 mb-4" strokeWidth={1.5}/>
              <h3 className="text-primary font-bold text-[11px] uppercase tracking-widest">Strict Confidentiality</h3>
            </div>
            <div className="flex flex-col items-center">
              <BrainCircuit className="text-accent w-8 h-8 mb-4" strokeWidth={1.5}/>
              <h3 className="text-primary font-bold text-[11px] uppercase tracking-widest">Evidence-Based</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Therapy Services List */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Comprehensive Therapy Services</h2>
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <p className="text-gray-600 text-[14px]">
              Explore our full range of therapeutic interventions designed to help you navigate life's challenges.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {servicesList.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="flex flex-col md:flex-row items-center justify-between bg-white border border-gray-100 rounded-sm p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow gap-6 group">
                  <div className="flex items-start gap-6 flex-1">
                    <div className="bg-[#E5F0F2] group-hover:bg-primary transition-colors p-4 rounded-sm shrink-0">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-serif text-primary text-xl mb-2">{service.title}</h3>
                      <p className="text-gray-500 text-[13px] leading-relaxed max-w-2xl">{service.desc}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 shrink-0 w-full md:w-auto mt-4 md:mt-0">
                    <Link to="/contact" className="inline-block flex-1 md:flex-none px-6 py-2.5 border border-gray-200 text-gray-700 text-xs font-bold rounded-sm hover:bg-gray-50 transition-colors text-center">
                      Learn More
                    </Link>
                    <Link to="/contact?tab=booking" className="inline-block flex-1 md:flex-none px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-sm hover:bg-primary/90 transition-colors shadow-sm text-center">
                      Book Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Pricing & Details Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          
          <div className="bg-primary text-white p-12 md:p-14 rounded-sm shadow-xl flex flex-col justify-center relative overflow-hidden">
             {/* Subtle overlay pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
            
            <div className="relative z-10">
               <h3 className="font-serif text-2xl md:text-3xl mb-5 text-white">Investment in Yourself</h3>
               <p className="text-white/80 text-[14px] leading-relaxed mb-12 max-w-sm">
                 We believe that mental healthcare should be accessible. Our standard rate is competitive while maintaining clinical excellence.
               </p>
               <div className="flex items-center gap-5 bg-white/10 p-5 rounded-sm border border-white/10 w-fit">
                 <div className="bg-accent p-3 rounded-sm"><ShieldCheck className="w-6 h-6 text-primary" strokeWidth={2}/></div>
                 <div>
                   <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold mb-1">Standard Rate</p>
                   <p className="text-2xl font-bold tracking-wide">Ksh 1,500 <span className="text-sm font-normal text-white/70">/ session</span></p>
                 </div>
               </div>
            </div>
          </div>

          <div className="flex flex-col justify-center pl-0 md:pl-8">
            <h3 className="font-bold text-primary text-[11px] uppercase tracking-widest mb-6">Session Formats</h3>
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              <div className="bg-white border border-gray-100 p-8 rounded-sm shadow-sm flex flex-col items-center text-center">
                <Building2 className="w-7 h-7 text-accent mb-4" strokeWidth={1.5} />
                <h4 className="font-bold text-gray-900 text-[13px] mb-2">In-Person Counseling</h4>
                <p className="text-gray-500 text-[11px]">Nairobi Main Campus</p>
              </div>
              <div className="bg-white border border-gray-100 p-8 rounded-sm shadow-sm flex flex-col items-center text-center">
                <Monitor className="w-7 h-7 text-accent mb-4" strokeWidth={1.5} />
                <h4 className="font-bold text-gray-900 text-[13px] mb-2">Tele-Therapy</h4>
                <p className="text-gray-500 text-[11px]">Secure Video Call Platform</p>
              </div>
            </div>
            <div className="bg-[#E5F0F2]/50 border-l-2 border-primary p-5 rounded-r-sm">
              <p className="text-gray-600 text-[12px] leading-relaxed">
                We also offer specialized rates for <span className="font-bold">students</span>, <span className="font-bold">groups</span>, and <span className="font-bold">corporate partners</span>. Please contact us for a detailed fee structure.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Final CTA with Background Image */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
        <div className="absolute inset-0">
          <img src="/images/cta_bg.png" alt="Background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-white/20"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          <p className="text-primary font-bold text-[10px] tracking-widest uppercase mb-4 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">Take the First Step</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-primary mb-6">Ready to start your healing journey?</h2>
          <p className="text-gray-700 text-[16px] mb-12 max-w-xl mx-auto leading-relaxed font-medium">
            Reach out to our care coordinators to schedule an intake session. We are here to support you in finding the right therapist for your path.
          </p>
          <Link to="/contact?tab=booking" className="inline-block bg-accent text-primary px-10 py-4 rounded text-[15px] font-bold tracking-wide hover:bg-accent/90 transition-all shadow-xl flex items-center gap-2 hover:scale-105">
            Request an Appointment <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
