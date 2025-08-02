import { motion } from "framer-motion";
import { Network, GraduationCap, Rocket, Gift } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function BenefitsSection() {
  const { data: subscriberData } = useQuery({
    queryKey: ["/api/newsletter/count"],
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const benefits = [
    {
      icon: Network,
      title: "Network Building",
      description: "Connect with industry leaders, potential co-founders, and AI enthusiasts from around the globe.",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: GraduationCap,
      title: "Skill Enhancement",
      description: "Learn cutting-edge AI techniques, development practices, and industry best practices from experts.",
      gradient: "from-green-500 to-blue-600"
    },
    {
      icon: Rocket,
      title: "Career Acceleration",
      description: "Showcase your talents to top tech companies and startups actively seeking AI talent.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: Gift,
      title: "Amazing Prizes",
      description: "Win cash prizes, cloud credits, mentorship opportunities, and potential funding for your projects.",
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  const stats = [
    { value: "500+", label: "Expected Participants" },
    { value: "$50K+", label: "Prize Pool" },
    { value: "48", label: "Hours of Innovation" },
    { value: "20+", label: "Industry Mentors" }
  ];

  return (
    <section id="why-participate" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Why Join vibe<span className="text-red-500">AI</span>thon?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beyond building amazing AI solutions, participants gain invaluable experiences, connections, and opportunities that extend far beyond the event.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="text-center p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${benefit.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <benefit.icon className="text-white h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Statistics */}
        <motion.div 
          className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-3xl p-8 md:p-12 text-white"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl font-bold text-blue-300 mb-2">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          
          {subscriberData && (
            <motion.div 
              className="text-center mt-8 pt-8 border-t border-gray-600"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-lg">
                Join <span className="font-bold text-yellow-300">{subscriberData.count}</span> AI enthusiasts already on our waiting list!
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
