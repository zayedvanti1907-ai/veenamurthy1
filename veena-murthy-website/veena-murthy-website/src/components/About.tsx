import { motion } from 'motion/react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">
              Hi, I'm Veena Murthy
            </h2>
            <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
              <p>
                As a dedicated life coach, my mission is to guide individuals through the complexities of personal growth and transformation. I believe that everyone possesses the inner strength to lead a fulfilling life, but sometimes we need a gentle hand to help us find our way.
              </p>
              <p>
                My philosophy centers on four pillars: <span className="text-sage-700 font-medium italic">Clarity, Confidence, Emotional Balance, and Healthy Boundaries.</span>
              </p>
              <p>
                Whether you're feeling stuck in your career, struggling with personal relationships, or simply seeking a deeper sense of purpose, I provide a safe, non-judgmental space for you to explore your thoughts and feelings.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-6 bg-cream rounded-2xl border border-sage-100">
                <h4 className="font-serif text-2xl text-sage-800 mb-2">10+ Years</h4>
                <p className="text-sm text-stone-500">Of experience in personal development</p>
              </div>
              <div className="p-6 bg-cream rounded-2xl border border-sage-100">
                <h4 className="font-serif text-2xl text-sage-800 mb-2">500+</h4>
                <p className="text-sm text-stone-500">Lives transformed through coaching</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="rounded-[60px] bg-sage-50 aspect-square flex items-center justify-center p-16 border border-sage-100">
              <div className="text-center">
                <div className="w-20 h-20 bg-sage-200 rounded-full flex items-center justify-center mx-auto mb-8">
                  <span className="text-4xl font-serif text-sage-700 italic">VM</span>
                </div>
                <h3 className="text-3xl font-serif text-stone-800 mb-4">Your Guide to Growth</h3>
                <p className="text-stone-500 italic">"Transforming lives through mindful coaching and intentional living."</p>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-sage-50 rounded-full -z-10 animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
