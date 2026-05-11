import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, Target, Heart, Shield, Baby } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <p className="text-accent font-semibold tracking-wide text-xs uppercase">Accredited Clinical Excellence</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight">
              Where Healing Meets<br />Professional Growth
            </h1>
            <p className="text-gray-600 text-lg max-w-xl leading-relaxed">
              At Timamu, we bridge the gap between academic mastery and clinical empathy. Join our community of practitioners dedicated to advancing mental wellness through accredited training and compassionate therapy.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/training-programs" className="bg-primary text-white px-8 py-3 rounded text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
                Explore Courses
              </Link>
              <Link to="/contact?tab=booking" className="bg-transparent text-accent border border-accent px-8 py-3 rounded text-sm font-medium hover:bg-accent/5 transition-colors">
                Book a Session
              </Link>
            </div>
          </div>
          {/* Hero Image */}
          <div className="flex-1 relative w-full mt-10 lg:mt-0">
            <img src="/images/hero.png" alt="Counseling Session" className="w-full h-auto rounded shadow-2xl object-cover" style={{ aspectRatio: '4/3' }} />
            {/* Badge */}
            <div className="absolute -bottom-6 -left-6 bg-accent p-6 rounded-sm shadow-xl max-w-[160px] z-10">
              <p className="text-primary font-bold text-3xl">15+</p>
              <p className="text-primary text-[10px] font-bold tracking-widest leading-tight mt-1">YEARS OF CLINICAL IMPACT</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pillars Section */}
      <section className="bg-[#F6F7F8] py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-3">Your Partners in Mental Wellness</h2>
            <p className="text-accent font-medium italic text-sm">"Fly Higher, Shine Brighter"</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Briefcase className="text-primary w-7 h-7 mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-serif text-primary mb-3">The Clinic</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Providing direct therapeutic support to individuals and families through evidence-based practices and deep empathy.
              </p>
            </div>
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <GraduationCap className="text-primary w-7 h-7 mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-serif text-primary mb-3">The College</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Training the next generation of mental health professionals with accredited diplomas and advanced clinical workshops.
              </p>
            </div>
            <div className="bg-white p-10 rounded-sm shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Target className="text-primary w-7 h-7 mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-serif text-primary mb-3">Consultancy</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Partnering with organizations to foster mentally healthy environments and professional ethical frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Programs */}
      <section className="bg-surface py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex justify-between items-end border-b border-gray-200 pb-4">
            <div>
              <p className="text-accent font-semibold tracking-wide text-[10px] uppercase mb-2">Professional Training</p>
              <h2 className="text-3xl md:text-4xl font-serif text-primary">Featured Programs</h2>
            </div>
            <Link to="/training-programs" className="text-accent text-[11px] font-bold uppercase tracking-wider hover:text-primary transition-colors flex items-center gap-1 mb-2">
              View all Programs <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="relative rounded-sm overflow-hidden group h-[400px]">
              <img src="/images/diploma.png" alt="Diploma in Psychological Counseling" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-primary/70 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e2a35] via-primary/50 to-transparent"></div>
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="bg-surface text-primary text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 mb-5 w-fit rounded-sm shadow-sm">KIPC Accredited</span>
                <h3 className="text-white text-3xl md:text-4xl font-serif mb-4 leading-tight">Diploma in Psychological<br/>Counseling</h3>
                <p className="text-white/80 text-sm max-w-md mb-8 leading-relaxed font-light">
                  A comprehensive two-year program designed for aspiring therapists seeking deep clinical foundations.
                </p>
                <Link to="/training-programs" className="bg-white text-primary text-xs font-bold uppercase tracking-wider py-3 px-8 rounded-sm w-fit hover:bg-gray-100 transition-colors shadow-sm">
                  Program Details
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative rounded-sm overflow-hidden group h-[400px]">
              <img src="/images/certificate.png" alt="Certificate in Counseling" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              {/* Olive/gold tint for the second card based on the design */}
              <div className="absolute inset-0 bg-[#5c603a]/70 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a301a] via-black/40 to-transparent"></div>
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 mb-5 w-fit rounded-sm shadow-sm">Professional Fast-Track</span>
                <h3 className="text-white text-3xl md:text-4xl font-serif mb-4 leading-tight">Certificate in Counseling</h3>
                <p className="text-white/80 text-sm max-w-md mb-8 leading-relaxed font-light">
                  Focused modular training for healthcare workers, educators, and community leaders.
                </p>
                <Link to="/training-programs" className="bg-white text-primary text-xs font-bold uppercase tracking-wider py-3 px-8 rounded-sm w-fit hover:bg-gray-100 transition-colors shadow-sm">
                  Program Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="bg-[#F6F7F8] py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#E5E9EA] rounded-sm flex items-center justify-center mb-6">
                <Heart className="text-primary w-6 h-6" strokeWidth={1.5} />
              </div>
              <h4 className="text-[11px] font-bold text-primary tracking-widest uppercase mb-3">Marital Therapy</h4>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">Restoring communication and intimacy within partnerships.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#E5E9EA] rounded-sm flex items-center justify-center mb-6">
                <Shield className="text-primary w-6 h-6" strokeWidth={1.5} />
              </div>
              <h4 className="text-[11px] font-bold text-primary tracking-widest uppercase mb-3">Trauma Support</h4>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">Guided healing journeys for survivors of complex trauma.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#E5E9EA] rounded-sm flex items-center justify-center mb-6">
                <Briefcase className="text-primary w-6 h-6" strokeWidth={1.5} />
              </div>
              <h4 className="text-[11px] font-bold text-primary tracking-widest uppercase mb-3">Career Guidance</h4>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">Aligning professional paths with personal mental wellness.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#E5E9EA] rounded-sm flex items-center justify-center mb-6">
                <Baby className="text-primary w-6 h-6" strokeWidth={1.5} />
              </div>
              <h4 className="text-[11px] font-bold text-primary tracking-widest uppercase mb-3">Child Therapy</h4>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">Developmentally sensitive counseling for children and teens.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Partnership Section */}
      <section className="bg-surface py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-2xl font-serif text-primary mb-4">Strategic Academic Partnership</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Timamu Training & Counseling Centre is proud to be a recognized training site for the Kenya Institute of Professional Counseling (KIPC). Our curriculum meets the highest national standards for psychological training, ensuring our graduates are ethical, capable, and ready to serve.
            </p>
          </div>
          <div className="shrink-0">
            <div className="bg-[#F0F2F3] px-14 py-12 rounded-sm flex flex-col items-center justify-center shadow-inner border border-gray-200/50">
              <span className="text-3xl font-serif font-bold text-accent mb-2 tracking-wide">KIPC</span>
              <span className="text-primary text-[10px] font-bold tracking-widest uppercase">Certified Partner</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
