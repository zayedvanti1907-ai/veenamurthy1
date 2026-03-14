import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Marketing Director",
    text: "Working with Veena was a turning point in my career. She helped me find the confidence to lead my team with empathy and clarity. I've never felt more aligned with my work."
  },
  {
    name: "Rahul Kapoor",
    role: "Entrepreneur",
    text: "Veena's approach to boundary setting changed my life. I used to be constantly overwhelmed, but now I have the tools to protect my time and focus on what truly matters."
  },
  {
    name: "Ananya Iyer",
    role: "Creative Professional",
    text: "The clarity I gained through our sessions was invaluable. Veena has a way of asking the right questions that lead to profound self-discovery. Highly recommend her!"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-sage-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Client Experiences</h2>
          <div className="w-24 h-1 bg-sage-500 mx-auto rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -top-12 -left-12 text-sage-700 opacity-30">
            <Quote size={120} />
          </div>

          <div className="relative z-10 min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </p>
                <div>
                  <h4 className="text-xl font-medium text-sage-300">{testimonials[currentIndex].name}</h4>
                  <p className="text-sage-500 text-sm uppercase tracking-widest mt-1">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center mt-12 space-x-4">
            <button 
              onClick={prev}
              className="p-3 rounded-full border border-sage-700 hover:bg-sage-800 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="p-3 rounded-full border border-sage-700 hover:bg-sage-800 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
