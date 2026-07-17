import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Training', path: '/training-programs' },
    { name: 'Counseling', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-surface/90 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="shrink-0 flex items-center">
              <Link to="/" className="font-serif text-2xl font-bold text-primary tracking-wide hover:opacity-90 transition-opacity">
                Timamu Centre
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-serif text-[17px] pb-1 transition-all duration-300 ${
                      isActive
                        ? 'text-primary border-b-2 border-accent'
                        : 'text-slate-500 hover:text-primary hover:-translate-y-0.5'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex shrink-0 items-center">
              <Link to="/contact?tab=booking" className="bg-primary text-surface px-6 py-2.5 rounded font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5">
                Book Session
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-primary hover:text-accent transition-colors p-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div 
          className={`md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `font-serif text-lg py-3 px-4 rounded transition-colors ${
                    isActive
                      ? 'bg-primary/5 text-primary font-bold border-l-4 border-accent'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="pt-4 px-4">
              <Link
                to="/contact?tab=booking"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center bg-primary text-surface px-6 py-3 rounded font-medium hover:bg-primary/90 transition-colors shadow-sm"
              >
                Book Session
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="grow">
        <Outlet />
      </main>

      <footer className="bg-[#FAF9F6] border-t border-gray-200 py-16 text-gray-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between gap-12">
          
          <div className="md:w-1/3">
            <h3 className="font-serif text-primary font-bold mb-4">Center for Counseling Excellence</h3>
            <p className="text-[11px] mb-6 max-w-xs leading-relaxed">
              &copy; {new Date().getFullYear()} Center for Counseling Excellence.<br/>
              Accredited clinical training institution.
            </p>
            <div className="flex gap-4 text-primary">
              <a href="/" aria-label="Website" className="hover:text-accent transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10"></circle><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"></path></svg>
              </a>
              <a href="mailto:timamutrainingcounselingcentre@gmail.com" aria-label="Email" className="hover:text-accent transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </a>
              <a href="tel:+254722684733" aria-label="Phone" className="hover:text-accent transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-8 md:w-2/3 max-w-2xl">
            <div>
              <h4 className="text-primary text-[10px] font-bold uppercase tracking-widest mb-6">Institution</h4>
              <ul className="space-y-4 text-[11px]">
                <li><Link to="/about" className="hover:text-accent">Careers</Link></li>
                <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
                <li><Link to="/training-programs" className="hover:text-accent">Events</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary text-[10px] font-bold uppercase tracking-widest mb-6">Students</h4>
              <ul className="space-y-4 text-[11px]">
                <li><Link to="/training-programs" className="hover:text-accent">Student Portal</Link></li>
                <li><Link to="/training-programs" className="hover:text-accent">Library</Link></li>
                <li><Link to="/contact" className="hover:text-accent">Inbox</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary text-[10px] font-bold uppercase tracking-widest mb-6">Support</h4>
              <ul className="space-y-4 text-[11px]">
                <li><Link to="/contact" className="hover:text-accent">Contact Us</Link></li>
                <li><Link to="/about" className="hover:text-accent">Privacy Policy</Link></li>
                <li><Link to="/about" className="hover:text-accent">Compliance</Link></li>
              </ul>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Layout;
