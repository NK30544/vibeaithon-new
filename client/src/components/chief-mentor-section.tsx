import { motion } from "framer-motion";
import { Award, Users, Brain, Star } from "lucide-react";
import nelsonProfileImage from "@assets/Nelson_K_profile picture (1)_1754136513851.jpg";

export default function ChiefMentorSection() {
  const achievements = [
    {
      icon: Brain,
      title: "AI Innovation Leader",
      description: "Pioneering AI solutions across multiple industries with cutting-edge research and development."
    },
    {
      icon: Users,
      title: "Mentor & Educator",
      description: "Dedicated to nurturing the next generation of AI innovators through hands-on guidance and mentorship."
    },
    {
      icon: Award,
      title: "Industry Expert",
      description: "Recognized thought leader with extensive experience in AI strategy, implementation, and best practices."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Chief <span className="text-red-500">Mentor</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the visionary leader guiding vibeAIthon towards innovation excellence
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="mb-8">
              <motion.div
                className="w-48 h-48 mx-auto lg:mx-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 mb-6"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-full rounded-full bg-white p-1">
                  <img 
                    src={nelsonProfileImage}
                    alt="Nelson Kulandairaj - Chief Mentor"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </motion.div>
              
              <h3 className="text-3xl font-bold text-slate-900 mb-2">Nelson Kulandairaj</h3>
              <p className="text-xl text-blue-600 font-semibold mb-4">Chief Mentor & AI Visionary</p>
              
              <div className="flex justify-center lg:justify-start items-center mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
                <span className="ml-2 text-gray-600">Expert Level Mentor</span>
              </div>
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Nelson Kulandairaj brings over 3 decades of experience in the IT industry with a decade with artificial intelligence and machine learning, 
                serving as the driving force behind vibeAIthon's mission to democratize AI innovation.
              </p>
              <p>
                Currently working as Chief Digital Officer with CIEL HR, Nelson has lived and worked across the USA, UK, Denmark, UAE, Qatar, and Kuwait, 
                with extensive travels to Sweden, Singapore, Malaysia, Indonesia, Melbourne, Sydney, and Brisbane. This global perspective enriches his approach to AI innovation.
              </p>
              <p>
                In the past, Nelson worked with Satyam, Mahindra Satyam, Tech Mahindra, Capgemini and Polaris group company. 
                He has spent close to 5000 hours for Industry-Academia collaboration initiatives and serves as Board of Studies member in multiple universities.
              </p>
              <p>
                As Chief Mentor, Nelson combines deep technical expertise with a passion for education and social impact. 
                He is very passionate about Learning and Development and spends good amount of time for social impact programs focusing on youth employment and empowerment, 
                having guided hundreds of developers through their AI journey.
              </p>
              <p>
                Under Nelson's mentorship, participants don't just learn to code—they learn to think 
                strategically about AI's potential to solve real-world challenges and create meaningful impact.
              </p>
            </div>
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h4 className="text-2xl font-bold text-slate-900 text-center lg:text-left">
              Why Nelson Leads vibeAIthon
            </h4>
            
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <achievement.icon className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h5 className="text-lg font-bold text-slate-900 mb-2">{achievement.title}</h5>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white text-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-lg font-semibold mb-2">
                "Innovation happens when passion meets purpose."
              </p>
              <p className="text-blue-100 italic">- Nelson Kulandairaj</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}