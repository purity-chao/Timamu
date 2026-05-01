import { MapPin, Phone, Mail, Calendar, UserCheck, GraduationCap, Award, Building2, CreditCard, ShieldCheck } from 'lucide-react';

const Contact = () => {
  return (
    <div className="flex flex-col w-full bg-[#FAF9F6]">
      {/* 1. Header Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-serif text-primary mb-6 inline-block border-b-2 border-accent pb-2">
          Contact & Registration
        </h1>
        <p className="text-gray-600 text-[14px] leading-relaxed max-w-2xl mx-auto">
          We provide a safe harbor for your professional growth and mental well-being. Our dedicated team is here to guide you through registration and clinical support with compassionate authority.
        </p>
      </section>

      {/* 2. Main Grid Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column: Get in Touch */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2 mb-8">
              <MapPin className="w-5 h-5 text-accent" strokeWidth={2} />
              <h2 className="text-lg font-serif text-primary font-bold">Get in Touch</h2>
            </div>
            
            {/* Phone Card */}
            <div className="bg-white border border-gray-200 p-6 rounded-sm shadow-sm flex items-start gap-5">
              <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <h3 className="text-accent text-[10px] font-bold uppercase tracking-widest mb-3">Phone & Whatsapp</h3>
                <div className="space-y-2">
                  <p className="text-primary font-bold text-sm">0722 684 733</p>
                  <p className="text-primary font-bold text-sm">0733 883 898</p>
                  <p className="text-primary font-bold text-sm">0726 644 582</p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white border border-gray-200 p-6 rounded-sm shadow-sm flex items-start gap-5">
              <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <h3 className="text-accent text-[10px] font-bold uppercase tracking-widest mb-3">Email Address</h3>
                <p className="text-gray-600 text-sm">timamutrainingcounselingcentre@gmail.com</p>
              </div>
            </div>

            {/* Availability Card */}
            <div className="bg-gray-50 border-l-2 border-accent p-6 rounded-r-sm shadow-sm flex items-start gap-5">
              <Calendar className="w-5 h-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <h3 className="text-accent text-[10px] font-bold uppercase tracking-widest mb-3">Availability</h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  Online training and professional therapy sessions are available year-round to support your flexible learning and personal growth needs.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Registration & Booking */}
          <div className="flex-[1.5] space-y-6">
            <div className="flex items-center gap-2 mb-8">
              <UserCheck className="w-5 h-5 text-accent" strokeWidth={2} />
              <h2 className="text-lg font-serif text-primary font-bold">Registration & Booking</h2>
            </div>

            {/* Therapy Sessions Card */}
            <div className="bg-primary rounded-sm shadow-md flex overflow-hidden h-[240px]">
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
                <h3 className="text-white font-serif text-xl mb-4">Therapy Sessions</h3>
                <p className="text-white/80 text-[13px] leading-relaxed mb-8 max-w-sm">
                  Book a confidential one-on-one counseling session with our accredited professionals.
                </p>
                <a href="mailto:timamutrainingcounselingcentre@gmail.com?subject=Booking a Therapy Session" className="inline-block bg-accent text-primary px-6 py-2.5 rounded-sm text-sm font-bold w-fit hover:bg-accent/90 transition-colors shadow-sm text-center">
                  Book a Session
                </a>
              </div>
              <div className="hidden md:block w-2/5 relative">
                <img src="/images/therapy_room.png" alt="Therapy Room" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent"></div>
              </div>
            </div>

            {/* Programs Split Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Certificate */}
              <div className="bg-white border border-gray-200 p-8 rounded-sm shadow-sm flex flex-col h-full">
                <GraduationCap className="w-6 h-6 text-accent mb-4" strokeWidth={1.5} />
                <h3 className="text-primary font-serif font-bold text-lg mb-3">Certificate Program</h3>
                <p className="text-gray-600 text-[13px] leading-relaxed flex-grow mb-8">
                  Foundation in Psychological Counseling for aspiring practitioners.
                </p>
                <a href="mailto:timamutrainingcounselingcentre@gmail.com?subject=Registration for Certificate Program" className="inline-block w-full border border-primary text-primary px-4 py-2.5 rounded-sm text-xs font-bold hover:bg-gray-50 transition-colors text-center">
                  Register for Certificate
                </a>
              </div>
              
              {/* Diploma */}
              <div className="bg-white border border-gray-200 p-8 rounded-sm shadow-sm flex flex-col h-full">
                <Award className="w-6 h-6 text-accent mb-4" strokeWidth={1.5} />
                <h3 className="text-primary font-serif font-bold text-lg mb-3">Diploma Program</h3>
                <p className="text-gray-600 text-[13px] leading-relaxed flex-grow mb-8">
                  Advanced training for professional clinical psychologist accreditation.
                </p>
                <a href="mailto:timamutrainingcounselingcentre@gmail.com?subject=Registration for Diploma Program" className="inline-block w-full border border-primary text-primary px-4 py-2.5 rounded-sm text-xs font-bold hover:bg-gray-50 transition-colors text-center">
                  Register for Diploma
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Secure Payment Details Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-20">
        <div className="bg-[#EAECEE]/60 rounded-xl p-8 md:p-12 relative overflow-hidden">
          
          <div className="relative z-10 mb-10 max-w-2xl">
            <h2 className="text-xl font-serif text-primary mb-3">Secure Payment Details</h2>
            <p className="text-gray-600 text-[13px] leading-relaxed">
              Use the following information to facilitate your tuition or session payments. All transactions are securely processed via official institutional accounts.
            </p>
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8 mb-8">
            {/* KCB Bank */}
            <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-8">
                <Building2 className="w-6 h-6 text-primary" strokeWidth={1.5} />
                <h3 className="text-primary font-serif font-bold text-lg">KCB Bank</h3>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">Account Number</span>
                  <span className="text-primary font-bold text-sm tracking-wide">1313922129</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">Account Name</span>
                  <span className="text-primary font-bold text-[13px]">Timamu Training Centre</span>
                </div>
              </div>
            </div>

            {/* M-Pesa */}
            <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-[#4CAF50] rounded-sm p-1">
                  <CreditCard className="w-4 h-4 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-primary font-serif font-bold text-lg">M-Pesa Pay Bill</h3>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">Pay Bill Number</span>
                  <span className="text-primary font-bold text-sm tracking-wide">522522</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">Account (Reference)</span>
                  <span className="text-primary font-bold text-[13px]">7553460</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 bg-[#F6EED8] border border-[#D4AF37]/30 p-5 rounded-sm flex items-start gap-4 shadow-sm">
            <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" strokeWidth={2} />
            <p className="text-[#5c4a17] text-[12px] leading-relaxed">
              <span className="font-bold">Confidentiality Guarantee:</span> Your information security is paramount. All registration data and payment details are handled under strict professional confidentiality protocols.
            </p>
          </div>
          
        </div>
      </section>

    </div>
  );
};

export default Contact;
