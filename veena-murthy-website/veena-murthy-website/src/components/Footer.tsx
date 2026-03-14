import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white py-16 border-t border-sage-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          <div>
            <h3 className="text-2xl font-serif text-sage-800 mb-4">Veena Murthy</h3>
            <p className="text-stone-500 max-w-xs">
              Life Coach specializing in personal growth, clarity, and transformation. Helping you navigate life with confidence.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-xl text-stone-900 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-stone-500 hover:text-sage-600 transition-colors">Home</a></li>
              <li><a href="#about" className="text-stone-500 hover:text-sage-600 transition-colors">About</a></li>
              <li><a href="#services" className="text-stone-500 hover:text-sage-600 transition-colors">Services</a></li>
              <li><a href="#contact" className="text-stone-500 hover:text-sage-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-stone-900 mb-6">Contact Info</h4>
            <ul className="space-y-3 text-stone-500">
              <li>+91 98450 30038</li>
              <li>hello@veenamurthy.com</li>
              <li className="text-sage-600 font-medium italic">By Appointment Only</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-sage-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-stone-400">
            © {new Date().getFullYear()} Veena Murthy. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/admin" className="text-xs text-stone-300 hover:text-sage-400 transition-colors">Admin Access</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
