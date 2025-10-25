import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen, isSearchOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  const closeSearch = () => setSearchOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const query = formData.get('search_query');
    console.log(`Searching for: ${query}`);
    closeSearch();
  };

  return (
    <>
      <header className={`py-4 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#1a5333e6] shadow-lg' : 'bg-[rgba(255,255,255,0.05)] backdrop-blur-lg border-b border-[rgba(255,255,255,0.2)]'}`}>
        <div className="container w-[90%] max-w-7xl mx-auto px-5">
          <nav className="flex justify-between items-center">
            <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-7 no-underline">
              <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#f7e98e] rounded-[30px] flex items-center justify-center relative overflow-hidden animate-float animate-shine">
                <i className="fas fa-user-graduate text-[#1a5333] text-3xl z-10"></i>
              </div>
              <div className="hidden md:block">
                  <div className="text-2xl font-black bg-gradient-to-br from-[#d4af37] to-white bg-clip-text text-transparent" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                      الجهاز القومي<br/>لتشغيل الخريجين
                  </div>
              </div>
            </Link>
            
            <ul className="hidden md:flex list-none gap-2 items-center">
              <li><Link to="/" className="text-white no-underline p-3 lg:px-4 rounded-full lg:rounded-2xl transition-all duration-400 font-semibold relative flex items-center gap-2 hover:bg-[rgba(255,255,255,0.1)] hover:-translate-y-0.5 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#d4af37] after:to-transparent after:transition-all after:duration-400 hover:after:w-full"><i className="fas fa-home text-xl"></i><span className="hidden lg:inline"> الرئيسية</span></Link></li>
              <li><Link to="/about" className="text-white no-underline p-3 lg:px-5 rounded-full transition-all duration-400 font-semibold flex items-center gap-2 border-2 border-white/50 hover:bg-white/20 hover:-translate-y-0.5"><i className="fas fa-info-circle text-xl"></i><span className="hidden lg:inline"> عن الجهاز</span></Link></li>
              <li className="group relative">
                <a href="#" className="text-white no-underline p-3 lg:px-4 rounded-full lg:rounded-2xl transition-all duration-400 font-semibold relative flex items-center gap-2 hover:bg-[rgba(255,255,255,0.1)] hover:-translate-y-0.5"><i className="fas fa-concierge-bell text-xl"></i><span className="hidden lg:inline"> خدماتنا </span><i className="fas fa-chevron-down text-xs ml-1"></i></a>
                <div className="hidden group-hover:block absolute bg-[rgba(26,83,51,0.9)] backdrop-blur-lg min-w-[240px] shadow-2xl rounded-2xl z-50 top-full right-0 p-2 transform-gpu translate-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-[rgba(255,255,255,0.2)]">
                  <Link to="/jobs" className="text-white p-3 rounded-lg flex items-center gap-3 transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)] hover:translate-x-[-5px] no-underline"><i className="fas fa-briefcase w-6 text-center text-lg"></i> تصفح الوظائف</Link>
                  <Link to="/training" className="text-white p-3 rounded-lg flex items-center gap-3 transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)] hover:translate-x-[-5px] no-underline"><i className="fas fa-graduation-cap w-6 text-center text-lg"></i> التدريب والتأهيل</Link>
                  <Link to="/funding" className="text-white p-3 rounded-lg flex items-center gap-3 transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)] hover:translate-x-[-5px] no-underline"><i className="fas fa-hand-holding-usd w-6 text-center text-lg"></i> طلب تمويل</Link>
                </div>
              </li>
              <li><Link to="/contact" className="text-white no-underline p-3 lg:px-4 rounded-full lg:rounded-2xl transition-all duration-400 font-semibold relative flex items-center gap-2 hover:bg-[rgba(255,255,255,0.1)] hover:-translate-y-0.5 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#d4af37] after:to-transparent after:transition-all after:duration-400 hover:after:w-full"><i className="fas fa-envelope text-xl"></i><span className="hidden lg:inline"> تواصل معنا</span></Link></li>
            </ul>
            
            <div className="flex items-center gap-2">
               <div className="hidden md:flex items-center gap-2">
                 <button onClick={() => setSearchOpen(true)} className="text-white cursor-pointer text-xl transition-all duration-300 w-12 h-12 flex items-center justify-center rounded-full hover:text-[#d4af37] hover:bg-[rgba(255,255,255,0.1)] hover:scale-110" aria-label="Open search">
                    <i className="fas fa-search"></i>
                </button>
                {isAuthenticated && user ? (
                    <div className="relative" onMouseLeave={() => setUserMenuOpen(false)}>
                        <button onMouseEnter={() => setUserMenuOpen(true)} className="flex items-center gap-3 text-white font-semibold cursor-pointer p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-colors">
                            {user.profilePicture ? (
                                <img src={user.profilePicture} alt={user.firstName} className="w-8 h-8 rounded-full object-cover border-2 border-[#d4af37]" />
                            ) : (
                                <i className="fas fa-user-circle text-3xl text-[#d4af37]"></i>
                            )}
                             <span className="hidden lg:inline">مرحباً، {user.firstName}</span>
                            <i className="fas fa-chevron-down text-xs hidden lg:inline-block"></i>
                        </button>
                        {userMenuOpen && (
                            <div className="absolute bg-[rgba(26,83,51,0.9)] backdrop-blur-lg min-w-[200px] shadow-2xl rounded-2xl z-50 top-full right-0 p-2 border border-[rgba(255,255,255,0.2)]">
                                <Link to="/dashboard" className="text-white p-3 rounded-lg flex items-center gap-3 transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)] no-underline"><i className="fas fa-tachometer-alt w-6 text-center text-lg"></i> لوحة التحكم</Link>
                                <button onClick={handleLogout} className="w-full text-white p-3 rounded-lg flex items-center gap-3 transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)] no-underline bg-transparent border-none text-right">
                                    <i className="fas fa-sign-out-alt w-6 text-center text-lg"></i> تسجيل الخروج
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <Link to="/login" className="w-12 h-12 lg:w-auto lg:h-auto lg:py-3 lg:px-6 rounded-full lg:rounded-xl cursor-pointer font-bold transition-all duration-400 no-underline inline-flex items-center justify-center gap-2 text-center relative overflow-hidden text-base bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] shadow-[0_8px_25px_rgba(212,175,55,0.3)] hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_30px_rgba(212,175,55,0.4)]">
                        <i className="fas fa-user-circle text-xl"></i> <span className="hidden lg:inline">تسجيل الدخول</span>
                    </Link>
                )}
              </div>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden text-white text-2xl p-2"
                aria-label="Open navigation menu"
              >
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </nav>
        </div>
      </header>
      
      {/* Search Overlay */}
      <div className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-start justify-center pt-24 transition-opacity duration-300 ease-in-out ${isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={closeSearch}>
        <div className="container w-[90%] max-w-2xl mx-auto px-5" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSearchSubmit} className={`relative transition-all duration-300 ease-in-out ${isSearchOpen ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'}`}>
                <input 
                    type="search"
                    name="search_query"
                    placeholder="ابحث في الموقع..."
                    className="w-full py-4 pl-14 pr-6 bg-white/90 text-gray-800 text-lg rounded-full border-2 border-transparent focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/50"
                    autoFocus
                />
                 <button type="submit" className="absolute top-1/2 left-4 -translate-y-1/2 text-xl text-[#1a5333]" aria-label="Submit search">
                    <i className="fas fa-search"></i>
                 </button>
            </form>
        </div>
        <button onClick={closeSearch} className="absolute top-8 right-8 text-white text-3xl hover:opacity-80 transition-opacity" aria-label="Close search">
            <i className="fas fa-times"></i>
        </button>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-gradient-to-br from-[#1a5333] to-[#144028] z-[100] transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="container w-[90%] max-w-7xl mx-auto px-5 h-full flex flex-col">
          <div className="flex justify-between items-center py-4">
            <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-7 no-underline">
              <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#f7e98e] rounded-[30px] flex items-center justify-center">
                <i className="fas fa-user-graduate text-[#1a5333] text-3xl"></i>
              </div>
            </Link>
            <button onClick={closeMobileMenu} className="text-white text-3xl" aria-label="Close navigation menu">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <nav className="flex-1 flex items-center justify-center">
            <ul className="list-none text-center space-y-6">
              <li><Link to="/" onClick={closeMobileMenu} className="text-white text-2xl font-bold no-underline flex items-center gap-3"><i className="fas fa-home text-2xl"></i> الرئيسية</Link></li>
              <li><Link to="/about" onClick={closeMobileMenu} className="text-white text-2xl font-bold no-underline flex items-center gap-3"><i className="fas fa-info-circle text-2xl"></i> عن الجهاز</Link></li>
              <li className="text-center">
                <button onClick={() => setServicesOpen(!servicesOpen)} className="text-white text-2xl font-bold no-underline flex items-center gap-3 bg-transparent border-none cursor-pointer mx-auto">
                  <i className="fas fa-concierge-bell text-2xl"></i> خدماتنا <i className={`fas fa-chevron-down text-sm transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}></i>
                </button>
                {servicesOpen && (
                  <div className="mt-4 space-y-4 bg-[rgba(255,255,255,0.05)] p-4 rounded-lg">
                    <Link to="/jobs" onClick={closeMobileMenu} className="text-white p-2 rounded-lg flex items-center justify-center gap-3 no-underline text-lg"><i className="fas fa-briefcase w-5 text-center text-lg"></i> تصفح الوظائف</Link>
                    <Link to="/training" onClick={closeMobileMenu} className="text-white p-2 rounded-lg flex items-center justify-center gap-3 no-underline text-lg"><i className="fas fa-graduation-cap w-5 text-center text-lg"></i> التدريب والتأهيل</Link>
                    <Link to="/funding" onClick={closeMobileMenu} className="text-white p-2 rounded-lg flex items-center justify-center gap-3 no-underline text-lg"><i className="fas fa-hand-holding-usd w-5 text-center text-lg"></i> طلب تمويل</Link>
                  </div>
                )}
              </li>
              <li><Link to="/contact" onClick={closeMobileMenu} className="text-white text-2xl font-bold no-underline flex items-center gap-3"><i className="fas fa-envelope text-2xl"></i> تواصل معنا</Link></li>
              <li className="pt-8">
                {isAuthenticated && user ? (
                  <div className='flex flex-col items-center gap-4'>
                    {user.profilePicture && (
                        <img src={user.profilePicture} alt={user.firstName} className="w-20 h-20 rounded-full object-cover border-2 border-[#d4af37] mb-2" />
                    )}
                    <Link to="/dashboard" onClick={closeMobileMenu} className="text-white text-xl font-bold no-underline flex items-center gap-3"><i className="fas fa-tachometer-alt text-xl"></i> لوحة التحكم</Link>
                    <button onClick={() => { handleLogout(); closeMobileMenu(); }} className="py-3 px-8 rounded-xl cursor-pointer font-bold no-underline inline-flex items-center justify-center gap-2 text-center bg-red-500 text-white border-none text-lg">
                        <i className="fas fa-sign-out-alt"></i> تسجيل الخروج
                    </button>
                  </div>
                ) : (
                  <Link to="/login" onClick={closeMobileMenu} className="py-3 px-8 rounded-xl cursor-pointer font-bold no-underline inline-flex items-center justify-center gap-2 text-center bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333]">
                      <i className="fas fa-user-circle text-lg"></i> تسجيل الدخول
                  </Link>
                )}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
