import { Link } from 'react-router-dom';
import { GraduationCap, Award, Clock, Monitor } from 'lucide-react';

const TrainingPrograms = () => {
  return (
    <div className="flex flex-col w-full bg-[#FAF9F6]">
      {/* 1. Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <span className="bg-[#F6EED8] text-[#8C6D1F] text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 rounded-sm w-fit inline-block mb-2">
              KIPC Accredited Institution
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight">
              Empowering the Next<br />Generation of<br />Counselors
            </h1>
            <p className="text-gray-600 text-[15px] max-w-xl leading-relaxed">
              Join Timamu Training & Counseling Centre for our 2026 academic intake. We provide rigorous clinical training designed to bridge the gap between theory and empathetic practice.
            </p>
            <div className="pt-4">
              <a href="#academic-excellence" className="inline-block bg-primary text-white px-8 py-3 rounded text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm flex items-center gap-2">
                View Programs <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          {/* Hero Image */}
          <div className="flex-1 relative w-full mt-10 lg:mt-0 px-4 md:px-0">
            <div className="relative rounded-sm bg-primary p-2 shadow-2xl">
              <img src="/images/training_hero.png" alt="Counseling Training" className="w-full h-auto rounded-sm object-cover" style={{ aspectRatio: '4/3' }} />
            </div>
            {/* White Info Box Overlap */}
            <div className="absolute -bottom-6 -left-2 bg-white p-6 rounded-sm shadow-xl max-w-[220px] z-10 border border-gray-100">
              <h3 className="font-serif text-accent text-xl font-bold italic mb-2">KIPC<br/>Excellence</h3>
              <p className="text-gray-600 text-[11px] leading-relaxed">Accredited curriculum ensuring global standards in psychological therapy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Academic Excellence Section */}
      <section id="academic-excellence" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Academic Excellence</h2>
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <p className="text-gray-600 text-[14px] max-w-2xl leading-relaxed">
              Our programs are structured to offer a progressive learning journey, from foundational principles to advanced clinical application, ensuring every graduate is practice-ready.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Card 1: Certificate */}
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <span className="bg-[#E5F0F2] text-primary text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-sm">
                  ENTRY: KCSE D PLUS & ABOVE
                </span>
                <GraduationCap className="text-accent w-6 h-6 shrink-0 ml-4" />
              </div>
              
              <h3 className="text-2xl font-serif text-primary mb-4 pr-8">Certificate in Psychological Counseling</h3>
              <p className="text-gray-600 text-[13px] leading-relaxed mb-8 flex-grow">
                The foundational gateway for aspiring mental health professionals. This program provides the core theoretical frameworks and introductory skills required for effective counseling.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10 pb-8 border-b border-gray-100">
                <div className="flex items-start gap-3">
                  <Clock className="text-primary w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1">Duration</p>
                    <p className="text-gray-600 text-xs">140 Hours / 4 Quarters</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Monitor className="text-primary w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1">Study Modes</p>
                    <p className="text-gray-600 text-xs">Full-Time, Weekends, Online</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-accent text-[10px] font-bold uppercase tracking-widest mb-4">FEE STRUCTURE (KSH)</h4>
                <div className="w-full text-[13px]">
                  <div className="flex justify-between text-gray-400 font-medium uppercase text-[10px] tracking-wider mb-3 pb-2 border-b border-gray-100">
                    <span>Particulars</span>
                    <span>Amount</span>
                  </div>
                  <div className="flex justify-between text-gray-600 py-3 border-b border-gray-50">
                    <span>Tuition Fees</span>
                    <span>45,000</span>
                  </div>
                  <div className="flex justify-between text-gray-600 py-3 border-b border-gray-50">
                    <span>Registration</span>
                    <span>2,500</span>
                  </div>
                  <div className="flex justify-between text-gray-600 py-3 border-b border-gray-50 mb-3">
                    <span>Admin Charges</span>
                    <span>5,000</span>
                  </div>
                  <div className="flex justify-between text-primary font-bold py-3 bg-[#F8FAFA] px-4 -mx-4 rounded-sm mb-8">
                    <span>Total Per Quarter</span>
                    <span>52,500</span>
                  </div>
                </div>

                <Link to="/contact?tab=certificate" className="mt-auto block w-full text-center bg-primary text-white py-4 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-sm">
                  Register for Certificate
                </Link>
              </div>
            </div>

            {/* Card 2: Diploma */}
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="flex flex-col gap-2 items-start">
                  <span className="bg-[#E5F0F2] text-primary text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-sm">
                    ENTRY: KCSE C- MINUS & ABOVE
                  </span>
                  <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-sm">
                    TVET APPROVED
                  </span>
                </div>
                <Award className="text-accent w-6 h-6 shrink-0 ml-4" />
              </div>
              
              <h3 className="text-2xl font-serif text-primary mb-4 pr-8">Diploma in Psychological Counseling</h3>
              <p className="text-gray-600 text-[13px] leading-relaxed mb-8 flex-grow">
                An advanced clinical training program designed for deep professional competence. This TVET-aligned curriculum prepares students for specialized clinical practice.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10 pb-8 border-b border-gray-100">
                <div className="flex items-start gap-3">
                  <Clock className="text-primary w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1">Duration</p>
                    <p className="text-gray-600 text-xs">18 Months / 5 Semesters</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Monitor className="text-primary w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1">Study Modes</p>
                    <p className="text-gray-600 text-xs">Proficiency, Online</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-accent text-[10px] font-bold uppercase tracking-widest mb-4">FEE STRUCTURE (KSH)</h4>
                <div className="w-full text-[13px]">
                  <div className="flex justify-between text-gray-400 font-medium uppercase text-[10px] tracking-wider mb-3 pb-2 border-b border-gray-100">
                    <span>Particulars</span>
                    <span>Amount</span>
                  </div>
                  <div className="flex justify-between text-gray-600 py-3 border-b border-gray-50">
                    <span>Semester Tuition</span>
                    <span>22,000</span>
                  </div>
                  <div className="flex justify-between text-gray-600 py-3 border-b border-gray-50">
                    <span>TVET Exam Fees</span>
                    <span>12,000</span>
                  </div>
                  <div className="flex justify-between text-gray-600 py-3 border-b border-gray-50 mb-3">
                    <span>Practicum Superv.</span>
                    <span>5,000</span>
                  </div>
                  <div className="flex justify-between text-primary font-bold py-3 bg-[#F8FAFA] px-4 -mx-4 rounded-sm mb-8">
                    <span>Total Per Semester</span>
                    <span>39,000</span>
                  </div>
                </div>

                <Link to="/contact?tab=diploma" className="mt-auto block w-full text-center bg-accent text-primary py-4 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-sm">
                  Apply for Diploma
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Partnership Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-2xl font-serif text-primary mb-4">Strategic Clinical Partnership</h2>
            <p className="text-gray-600 text-[14px] leading-relaxed">
              Timamu works in direct collaboration with the Kenya Institute of Professional Counselors (KIPC). This partnership ensures that our curriculum stays accredited so that a recognized competency and meets the highest ethical standards of the counseling profession in East Africa.
            </p>
          </div>
          <div className="shrink-0">
            <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100 flex flex-col items-center justify-center min-w-[200px]">
              <div className="bg-primary text-white font-serif font-bold text-2xl py-3 px-6 rounded-sm mb-4">KIPC</div>
              <span className="text-accent text-[9px] font-bold tracking-widest uppercase">Accredited Partner</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white mb-20">
        <div className="max-w-7xl mx-auto bg-primary rounded-lg overflow-hidden relative shadow-xl">
          {/* Subtle overlay pattern/gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
          
          <div className="relative p-12 md:p-16 text-center text-white flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Begin Your Journey Today</h2>
            <p className="text-white/80 text-[14px] max-w-2xl mb-16 leading-relaxed">
              Applications for the 2026 academic year are now open. Secure your place in our clinical training programs and transform your passion for helping into professional excellence.
            </p>

            <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl mb-12 text-left">
              <div className="bg-white/10 p-6 rounded-sm border border-white/10 hover:bg-white/15 transition-colors">
                <span className="text-accent font-serif text-2xl mb-2 block">01</span>
                <h4 className="font-bold text-sm mb-2">Submit Application</h4>
                <p className="text-white/60 text-xs leading-relaxed">Complete the online portal form with your academic credentials.</p>
              </div>
              <div className="bg-white/10 p-6 rounded-sm border border-white/10 hover:bg-white/15 transition-colors">
                <span className="text-accent font-serif text-2xl mb-2 block">02</span>
                <h4 className="font-bold text-sm mb-2">Review & Interview</h4>
                <p className="text-white/60 text-xs leading-relaxed">Our faculty will review your file & invite you to a brief admissions interview.</p>
              </div>
              <div className="bg-white/10 p-6 rounded-sm border border-white/10 hover:bg-white/15 transition-colors">
                <span className="text-accent font-serif text-2xl mb-2 block">03</span>
                <h4 className="font-bold text-sm mb-2">Confirmation</h4>
                <p className="text-white/60 text-xs leading-relaxed">Receive your admission offer and pay the initial fees to be enrolled.</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact?tab=certificate" className="bg-accent text-primary px-8 py-3 rounded-sm text-[13px] font-bold hover:bg-accent/90 transition-colors shadow-md">
                Apply for Certificate
              </Link>
              <Link to="/contact?tab=diploma" className="bg-white text-primary px-8 py-3 rounded-sm text-[13px] font-bold hover:bg-gray-50 transition-colors shadow-md">
                Apply for Diploma
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default TrainingPrograms;
