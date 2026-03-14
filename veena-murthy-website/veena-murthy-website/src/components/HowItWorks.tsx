import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Contact / Consultation",
    description: "Reach out for a discovery call where we'll discuss your goals and see if we're a good fit for each other."
  },
  {
    number: "02",
    title: "Personalized Coaching Plan",
    description: "We'll design a custom roadmap tailored to your specific challenges and aspirations for growth."
  },
  {
    number: "03",
    title: "Ongoing Growth & Support",
    description: "Regular sessions focused on implementation, accountability, and celebrating your progress."
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">
              How Coaching Works
            </h2>
            <p className="text-lg text-stone-600 mb-8">
              My coaching process is collaborative, structured, and designed to produce measurable results in your life.
            </p>
            <a
              href="#contact"
              className="inline-block bg-sage-800 text-white px-8 py-3 rounded-full font-medium hover:bg-sage-900 transition-all"
            >
              Start Your Journey
            </a>
          </div>

          <div className="lg:w-2/3 relative">
            {/* Connecting Line */}
            <div className="absolute top-0 left-8 h-full w-px bg-sage-100 hidden md:block" />
            
            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative pl-0 md:pl-20"
                >
                  <div className="hidden md:flex absolute left-0 top-0 w-16 h-16 bg-sage-50 text-sage-600 rounded-full items-center justify-center font-serif text-2xl border border-sage-100 z-10">
                    {step.number}
                  </div>
                  <div className="bg-cream p-8 rounded-3xl border border-sage-50 shadow-sm">
                    <span className="md:hidden text-sage-600 font-serif text-xl mb-2 block">{step.number}</span>
                    <h3 className="text-2xl font-serif text-stone-900 mb-3">{step.title}</h3>
                    <p className="text-stone-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
