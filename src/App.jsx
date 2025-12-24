import React, { useState, useEffect } from 'react';
import { ChevronDown, Users, BookOpen, Award, TrendingUp, Mail, Phone, MapPin, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

const ITVELandingPage = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const sections = ['hero', 'about', 'courses', 'purpose', 'stats', 'cta', 'testimonials', 'contact'];
  
  const scrollToSection = (index) => {
    const section = document.getElementById(sections[index]);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(index);
      setIsMobileMenuOpen(false);
    }
  };

  const goToNextSection = () => {
    if (activeSection < sections.length - 1) {
      scrollToSection(activeSection + 1);
    }
  };

  const goToPrevSection = () => {
    if (activeSection > 0) {
      scrollToSection(activeSection - 1);
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionIndex = sections.indexOf(entry.target.id);
          if (sectionIndex !== -1) {
            setActiveSection(sectionIndex);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(sectionId => {
      const element = document.getElementById(sectionId);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IT</span>
              </div>
              <span className="text-xl font-bold text-gray-800">ITVE</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection(0)} className="text-gray-700 hover:text-blue-600 transition">Home</button>
              <button onClick={() => scrollToSection(1)} className="text-gray-700 hover:text-blue-600 transition">About</button>
              <button onClick={() => scrollToSection(2)} className="text-gray-700 hover:text-blue-600 transition">Courses</button>
              <button onClick={() => scrollToSection(4)} className="text-gray-700 hover:text-blue-600 transition">Impact</button>
              <button onClick={() => scrollToSection(7)} className="text-gray-700 hover:text-blue-600 transition">Contact</button>
            </div>

            <button className="hidden md:block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition">
              Apply Now
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection(0)} className="block w-full text-left text-gray-700 hover:text-blue-600">Home</button>
              <button onClick={() => scrollToSection(1)} className="block w-full text-left text-gray-700 hover:text-blue-600">About</button>
              <button onClick={() => scrollToSection(2)} className="block w-full text-left text-gray-700 hover:text-blue-600">Courses</button>
              <button onClick={() => scrollToSection(4)} className="block w-full text-left text-gray-700 hover:text-blue-600">Impact</button>
              <button onClick={() => scrollToSection(7)} className="block w-full text-left text-gray-700 hover:text-blue-600">Contact</button>
              <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full">
                Apply Now
              </button>
            </div>
          </div>
        )}
      </nav>





      <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Discover the{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Power Within You
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              ITVE provides industry-relevant skills to kickstart your career and transform your future. 
              Explore our diverse range of courses and find your path to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-xl transition transform hover:scale-105">
                Apply Now
              </button>
              <button onClick={() => scrollToSection(1)} className="border-2 border-gray-300 text-gray-700 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:border-blue-500 hover:text-blue-600 transition">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-gray-400" size={32} />
          </div>
        </div>
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              Empowering Through Education
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At ITVE, we believe in transforming lives through quality technical and vocational education. 
              Our programs are designed to bridge the gap between academic learning and industry requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl hover:shadow-xl transition animate-slide-in-left">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Industry-Aligned Curriculum</h3>
              <p className="text-gray-600">
                Our courses are constantly updated to reflect current industry standards and emerging technologies, 
                ensuring you learn skills that employers actually need.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-xl transition animate-slide-in-right">
              <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Expert Instructors</h3>
              <p className="text-gray-600">
                Learn from seasoned professionals with years of industry experience who are passionate 
                about sharing their knowledge and helping you succeed.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl hover:shadow-xl transition animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-6">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Recognized Certifications</h3>
              <p className="text-gray-600">
                Earn certificates that are valued by employers nationwide, opening doors to 
                exciting career opportunities across various industries.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl hover:shadow-xl transition animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Career Growth Support</h3>
              <p className="text-gray-600">
                Beyond education, we provide career counseling, job placement assistance, and 
                networking opportunities to help you build a successful career.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              Our Courses
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of technical and vocational programs designed to equip you with practical skills for the modern workforce.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition hover:-translate-y-1 animate-bounce-in">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Technical Courses</h3>
              <p className="text-gray-600 mb-4">
                Hands-on training in cutting-edge technologies and engineering principles.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
                Learn More
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition hover:-translate-y-1 animate-bounce-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-400 rounded-xl flex items-center justify-center mb-6">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Vocational Training</h3>
              <p className="text-gray-600 mb-4">
                Practical skills development for immediate employment in various trades.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
                Learn More
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition hover:-translate-y-1 animate-bounce-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-400 rounded-xl flex items-center justify-center mb-6">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Certifications</h3>
              <p className="text-gray-600 mb-4">
                Industry-recognized certifications to validate your skills and expertise.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
                Learn More
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition hover:-translate-y-1 animate-bounce-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-400 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Short Courses</h3>
              <p className="text-gray-600 mb-4">
                Flexible, intensive programs for quick skill acquisition and career advancement.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="purpose" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold text-blue-600 mb-4">
              Our Core Purpose
            </h2>
            <p className="text-xl text-gray-600">
              Guiding principles that shape our educational approach and community impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition animate-slide-in-left">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">Our Mission</h3>
              <p className="text-gray-600 text-center text-lg leading-relaxed">
                To provide accessible, high-quality technical and vocational education that empowers 
                individuals with practical skills for sustainable careers and personal growth.
              </p>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition animate-slide-in-right">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">Our Vision</h3>
              <p className="text-gray-600 text-center text-lg leading-relaxed">
                To be a leading institution in technical and vocational training, recognized for innovation, 
                excellence, and its contribution to societal development and economic prosperity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="stats" className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-blue-600 to-cyan-500">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            ITVE By The Numbers
          </h2>
          <p className="text-xl mb-16 opacity-90">
            Our impact and reach in empowering individuals.
          </p>

          <div className="grid sm:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl hover:bg-white/20 transition animate-bounce-in">
              <Users className="mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold mb-2">Students Enrolled</h3>
              <p className="text-5xl font-bold mb-2">900K+</p>
              <p className="opacity-90">Across all programs</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl hover:bg-white/20 transition animate-bounce-in" style={{ animationDelay: '0.1s' }}>
              <BookOpen className="mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold mb-2">Courses Offered</h3>
              <p className="text-5xl font-bold mb-2">150+</p>
              <p className="opacity-90">In diverse fields</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl hover:bg-white/20 transition animate-bounce-in" style={{ animationDelay: '0.2s' }}>
              <Award className="mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold mb-2">Expert Instructors</h3>
              <p className="text-5xl font-bold mb-2">500+</p>
              <p className="opacity-90">Industry professionals</p>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="min-h-screen flex items-center justify-center px-4 py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6 animate-fade-in">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Join thousands of successful graduates. Your new career is just a click away.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-10 py-5 rounded-full text-lg font-semibold hover:shadow-2xl transition transform hover:scale-105">
              Explore All Courses
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-10 py-5 rounded-full text-lg font-semibold hover:bg-blue-50 transition">
              Schedule a Visit
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-left">
            <div className="p-6 bg-blue-50 rounded-xl">
              <h4 className="font-bold text-lg mb-2 text-gray-800">Flexible Learning</h4>
              <p className="text-gray-600">Study at your own pace with both online and in-person options.</p>
            </div>
            <div className="p-6 bg-purple-50 rounded-xl">
              <h4 className="font-bold text-lg mb-2 text-gray-800">Affordable Education</h4>
              <p className="text-gray-600">Quality education that does not break the bank, with financial aid available.</p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl">
              <h4 className="font-bold text-lg mb-2 text-gray-800">Job Ready Skills</h4>
              <p className="text-gray-600">Graduate with practical skills that employers are actively seeking.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              What Our Partners Say
            </h2>
            <p className="text-xl text-gray-600">
              Building strong collaborations for a brighter future.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-lg animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                <Award className="text-white" size={48} />
              </div>
            </div>
            
            <blockquote className="text-gray-700 text-lg sm:text-xl italic text-center mb-8 leading-relaxed">
              Partnering with ITVE has been instrumental in providing our students with valuable vocational skills. 
              Their commitment to excellence and practical education creates graduates who are truly industry-ready 
              and make meaningful contributions to our workforce.
            </blockquote>
            
            <div className="text-center">
              <p className="font-bold text-gray-800 text-xl">Industry Partner</p>
              <p className="text-gray-600">Leading Educational Institution</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <Users className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Ahmad Khan</p>
                  <p className="text-sm text-gray-600">Software Development Graduate</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                ITVE transformed my career. The hands-on training and expert mentorship gave me the confidence 
                to land my dream job within weeks of graduation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Users className="text-purple-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Fatima Ali</p>
                  <p className="text-sm text-gray-600">Graphic Design Student</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                The instructors here genuinely care about student success. I have learned more in 6 months 
                than I thought possible, and I am already freelancing!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl opacity-90">We are here to answer your questions and help you start your journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl text-center hover:bg-white/20 transition animate-bounce-in">
              <Phone className="mx-auto mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <p className="opacity-90">+92 (234) 567-8900</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl text-center hover:bg-white/20 transition animate-bounce-in" style={{ animationDelay: '0.1s' }}>
              <Mail className="mx-auto mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className="opacity-90">info@itve.edu.pk</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl text-center hover:bg-white/20 transition animate-bounce-in" style={{ animationDelay: '0.2s' }}>
              <MapPin className="mx-auto mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Address</h3>
              <p className="opacity-90">123 Education Street, Lahore, Pakistan</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl mb-16">
            <h3 className="text-2xl font-bold mb-4 text-center">Subscribe to Our Newsletter</h3>
            <p className="text-center opacity-90 mb-6">Stay updated with our latest courses and news</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 focus:outline-none focus:border-white placeholder-white/60"
              />
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
                Subscribe
              </button>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 opacity-90">
                  <li><button onClick={() => scrollToSection(0)} className="hover:text-blue-400 transition">Home</button></li>
                  <li><button onClick={() => scrollToSection(1)} className="hover:text-blue-400 transition">About Us</button></li>
                  <li><button onClick={() => scrollToSection(2)} className="hover:text-blue-400 transition">Courses</button></li>
                  <li><button onClick={() => scrollToSection(7)} className="hover:text-blue-400 transition">Contact</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Programs</h4>
                <ul className="space-y-2 opacity-90">
                  <li><a href="#" className="hover:text-blue-400 transition">Technical Courses</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Vocational Training</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Certifications</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Short Courses</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 opacity-90">
                  <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">FAQs</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Student Portal</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Connect</h4>
                <p className="opacity-90 mb-4">Follow us on social media for updates and inspiration</p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">f</a>
                  <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">t</a>
                  <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">in</a>
                </div>
              </div>
            </div>

            <div className="text-center opacity-75 text-sm">
              <p>© 2025 Institute of Technical & Vocational Education (ITVE). All rights reserved.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ITVELandingPage;