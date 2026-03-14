import { motion } from 'motion/react';
import { Compass, Shield, Zap, Heart } from 'lucide-react';

const services = [
  {
    title: "Life Clarity Coaching",
    description: "Navigate life's crossroads with a clear vision. We'll identify your core values and align your actions with your true purpose.",
    icon: Compass,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Confidence Building",
    description: "Silence your inner critic and step into your power. Develop the self-assurance to pursue your dreams without hesitation.",
    icon: Zap,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Boundary Setting",
    description: "Learn the art of saying 'no' with grace. Protect your energy and build healthier, more respectful relationships.",
    icon: Shield,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Personal Growth Guidance",
    description: "Continuous evolution for a better you. We'll create a roadmap for your emotional, spiritual, and mental development.",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">
            Tailored Coaching Services
          </h2>
          <p className="text-lg text-stone-600">
            Every journey is unique. I offer personalized coaching sessions designed to address your specific needs and help you achieve lasting transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-sage-100"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4">{service.title}</h3>
              <p className="text-stone-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
