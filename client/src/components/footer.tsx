import { Github, Linkedin, Twitter } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { label: "About VibeAIthon", href: "about" },
    { label: "The Journey", href: "journey" },
    { label: "Why Participate", href: "why-participate" },
    { label: "Get Notified", href: "contact" }
  ];

  const resources = [
    { label: "AI Resources", href: "#" },
    { label: "Mentorship", href: "#" },
    { label: "Past Winners", href: "#" },
    { label: "FAQ", href: "#" }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: SiDiscord, href: "#", label: "Discord" }
  ];

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              vibe<span className="text-red-500">AI</span>thon
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Empowering the next generation of AI innovators through structured hackathon experiences that transform ideas into reality.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-300">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <a href={resource.href} className="hover:text-white transition-colors">
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 vibeAIthon. All rights reserved. | Built with passion for AI innovation.</p>
          <div className="mt-2">
            <Link href="/admin" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
