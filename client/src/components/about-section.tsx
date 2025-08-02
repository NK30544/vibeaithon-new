import { motion } from "framer-motion";
import { Brain, Users, Trophy, Lightbulb } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: Brain,
      title: "AI-Focused Innovation",
      description: "Dedicated exclusively to artificial intelligence projects, ensuring every participant is working on cutting-edge AI solutions.",
      gradient: "from-blue-50 to-indigo-100",
      iconColor: "bg-blue-500"
    },
    {
      icon: Users,
      title: "Collaborative Community",
      description: "Connect with like-minded innovators, industry experts, and mentors who share your passion for AI advancement.",
      gradient: "from-purple-50 to-pink-100",
      iconColor: "bg-purple-500"
    },
    {
      icon: Trophy,
      title: "Structured Excellence",
      description: "Our carefully designed 4-stage journey ensures every project reaches its full potential with proper guidance and support.",
      gradient: "from-green-50 to-emerald-100",
      iconColor: "bg-emerald-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            What is vibe<span className="text-red-500">AI</span>thon?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            vibe<span className="text-red-500">AI</span>thon is more than just a hackathon—it's a transformative journey where AI enthusiasts, developers, and visionaries come together to create solutions that matter.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`text-center p-8 rounded-2xl bg-gradient-to-br ${feature.gradient} hover:shadow-xl transition-all duration-300`}
            >
              <div className={`w-16 h-16 ${feature.iconColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <feature.icon className="text-white h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="vibe-gradient rounded-3xl p-8 md:p-12 text-white"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg mb-6 opacity-90">
                To democratize AI innovation by providing a platform where creators of all backgrounds can transform their boldest ideas into reality, fostering the next generation of AI solutions that benefit humanity.
              </p>
              <div className="flex items-center text-lg">
                <Lightbulb className="mr-3 text-yellow-300 h-6 w-6" />
                <span>Empowering innovation through collaboration</span>
              </div>
            </div>
            <div className="text-center">
              <motion.img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Hackathon participants coding" 
                className="rounded-2xl shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
