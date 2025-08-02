import { motion } from "framer-motion";
import { Lightbulb, ServerCog, Target, Trophy, Check } from "lucide-react";

export default function JourneyTimeline() {
  const stages = [
    {
      number: 1,
      title: "Ideation",
      icon: Lightbulb,
      color: "blue",
      description: "Brainstorm revolutionary AI concepts that could change the world. This is where creativity meets possibility, and wild ideas become structured visions.",
      features: [
        "Idea generation workshops",
        "Mentor guidance sessions",
        "Market research support"
      ],
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      imageAlt: "Team brainstorming AI concepts"
    },
    {
      number: 2,
      title: "Prototype Submission",
      icon: ServerCog,
      color: "purple",
      description: "Transform your concept into a working prototype. Demonstrate core functionality and validate your AI solution's feasibility.",
      features: [
        "Technical architecture review",
        "AI model selection guidance",
        "Prototype evaluation"
      ],
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      imageAlt: "Developer working on AI prototype"
    },
    {
      number: 3,
      title: "Project Submission",
      icon: Target,
      color: "emerald",
      description: "Polish your AI solution into a comprehensive project. Refine features, optimize performance, and prepare for the final showcase.",
      features: [
        "Code optimization workshops",
        "Presentation coaching",
        "Industry expert feedback"
      ],
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      imageAlt: "Team reviewing AI project"
    },
    {
      number: 4,
      title: "Actual Hack",
      icon: Trophy,
      color: "yellow",
      description: "The grand finale! Present your AI innovation to industry leaders, compete for prizes, and celebrate your journey from idea to reality.",
      features: [
        "Live pitch presentations",
        "Expert judging panel",
        "Networking opportunities"
      ],
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      imageAlt: "Team presenting AI solution on stage"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        border: "border-blue-500",
        bg: "bg-blue-500",
        text: "text-blue-500"
      },
      purple: {
        border: "border-purple-500",
        bg: "bg-purple-500",
        text: "text-purple-500"
      },
      emerald: {
        border: "border-emerald-500",
        bg: "bg-emerald-500",
        text: "text-emerald-500"
      },
      yellow: {
        border: "border-yellow-500",
        bg: "bg-yellow-500",
        text: "text-yellow-500"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <section id="journey" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Your AI Innovation Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience a structured path from initial spark to final breakthrough. Each stage is designed to elevate your project and maximize your potential.
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full timeline-connector rounded-full hidden md:block" />
          
          {stages.map((stage, index) => {
            const colors = getColorClasses(stage.color);
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={stage.number}
                className={`flex flex-col md:flex-row items-center mb-16 ${!isEven ? 'md:flex-row-reverse' : ''}`}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className={`md:w-1/2 ${isEven ? 'md:pr-8' : 'md:pl-8'} mb-8 md:mb-0`}>
                  <div className={`bg-white p-8 rounded-2xl shadow-xl border-l-4 ${colors.border}`}>
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center mr-4`}>
                        <stage.icon className="text-white h-6 w-6" />
                      </div>
                      <div>
                        <span className={`text-sm font-medium ${colors.text}`}>
                          STAGE {stage.number}
                        </span>
                        <h3 className="text-2xl font-bold text-slate-900">{stage.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{stage.description}</p>
                    <ul className="text-sm text-gray-500 space-y-2">
                      {stage.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-center"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: (index * 0.2) + (featureIndex * 0.1) }}
                          viewport={{ once: true }}
                        >
                          <Check className="text-green-500 mr-2 h-4 w-4" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={`md:w-1/2 ${isEven ? 'md:pl-8' : 'md:pr-8'}`}>
                  <motion.img 
                    src={stage.image} 
                    alt={stage.imageAlt} 
                    className="rounded-2xl shadow-lg w-full h-auto"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
