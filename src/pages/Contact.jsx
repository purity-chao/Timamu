import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Calendar, UserCheck, GraduationCap, Award, Building2, CreditCard, ShieldCheck, MessageSquare } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import BookingForm from '../components/BookingForm';
import RegistrationForm from '../components/RegistrationForm';

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('contact');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['contact', 'booking', 'certificate', 'diploma'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const tabs = [
    { id: 'contact', label: 'General Inquiry', icon: MessageSquare, description: 'Ask us anything about our services' },
    { id: 'booking', label: 'Book Session', icon: Calendar, description: 'Schedule a therapy or consultation session' },
    { id: 'certificate', label: 'Certificate Reg', icon: GraduationCap, description: 'Register for our certificate programs' },
    { id: 'diploma', label: 'Diploma Reg', icon: Award, description: 'Apply for advanced diploma studies' },
  ];

  return (
    <div className="flex flex-col w-full bg-[#FAF9F6]">
      {/* 1. Header Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-serif text-primary mb-6 inline-block border-b-2 border-accent pb-2">
          Contact & Registration
        </h1>
        <p className="text-gray-600 text-[14px] leading-relaxed max-w-2xl mx-auto">
          We provide a safe harbor for your professional growth and mental well-being. Select the form below that best fits your needs.
        </p>
      </section>

      {/* 2. Main Grid Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column: Contact Information */}
          <div className="lg:w-1/3 space-y-6">
            <div className="flex items-center gap-2 mb-8">
              <MapPin className="w-5 h-5 text-accent" strokeWidth={2} />
              <h2 className="text-lg font-serif text-primary font-bold">Contact Information</h2>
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

          {/* Right Column: Dynamic Form Center */}
          <div className="lg:w-2/3">
            <div className="flex items-center gap-2 mb-8">
              <UserCheck className="w-5 h-5 text-accent" strokeWidth={2} />
              <h2 className="text-lg font-serif text-primary font-bold">Interactive Forms</h2>
            </div>

            {/* Tab Navigation */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center p-4 rounded-sm border transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-primary border-primary shadow-md'
                      : 'bg-white border-gray-200 hover:border-accent group'
                  }`}
                >
                  <tab.icon 
                    className={`w-6 h-6 mb-2 ${
                      activeTab === tab.id ? 'text-accent' : 'text-gray-400 group-hover:text-accent'
                    }`} 
                    strokeWidth={1.5} 
                  />
                  <span 
                    className={`text-[11px] font-bold uppercase tracking-widest text-center ${
                      activeTab === tab.id ? 'text-white' : 'text-gray-500 group-hover:text-primary'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Form Container with transition effect area */}
            <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden min-h-[500px]">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-primary font-serif font-bold italic">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h3>
                <p className="text-gray-500 text-[11px] mt-1 italic">
                  {tabs.find(t => t.id === activeTab)?.description}
                </p>
              </div>
              
              <div className="p-6 md:p-8">
                {activeTab === 'contact' && <ContactForm />}
                {activeTab === 'booking' && <BookingForm />}
                {activeTab === 'certificate' && <RegistrationForm programType="certificate" />}
                {activeTab === 'diploma' && <RegistrationForm programType="diploma" />}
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
