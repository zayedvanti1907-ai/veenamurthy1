import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-50 -z-10 rounded-l-[100px] hidden lg:block" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-sage-100/50 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block py-1 px-4 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold uppercase tracking-widest mb-6"
          >
            Life Coach – Personal Growth & Transformation
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-serif text-stone-900 leading-[1.1] mb-6">
            Find Clarity, <br />
            <span className="italic text-sage-600">Confidence</span> & <br />
            Direction in Life
          </h1>
          <p className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed">
            Empowering you to navigate life's transitions with grace. 
            Together, we'll build your confidence, set healthy boundaries, 
            and unlock your true potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-sage-600 text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-sage-700 transition-all shadow-lg hover:shadow-xl text-center"
            >
              Book a Session
            </a>
            <a
              href="#about"
              className="border border-sage-200 text-sage-800 px-10 py-4 rounded-full text-lg font-medium hover:bg-sage-50 transition-all text-center"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] bg-sage-100/30 border border-sage-200 aspect-[4/5] max-w-md mx-auto flex items-center justify-center p-12 text-center">
            <div className="space-y-6">
              <div className="w-16 h-1 bg-sage-400 mx-auto rounded-full" />
              <p className="text-2xl font-serif italic text-sage-800 leading-relaxed">
                "The only journey is the one within."
              </p>
              <p className="text-sm uppercase tracking-widest text-sage-600 font-semibold">
                — Rainer Maria Rilke
              </p>
              <div className="w-16 h-1 bg-sage-400 mx-auto rounded-full" />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sage-200 rounded-full -z-10" />
          <div className="absolute top-1/2 -left-12 w-24 h-24 border-2 border-sage-300 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
