import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { useNavigation } from './NavigationContext';
import { 
  PenTool, 
  FileText, 
  Layout, 
  Image, 
  Share2, 
  Sparkles, 
  Megaphone, 
  Code2, 
  Smartphone, 
  Aperture,
  Globe,
  MessageSquare,
  ArrowUpRight
} from 'lucide-react';

const icons = {
  PenTool,
  FileText,
  Layout,
  Image,
  Share2,
  Sparkles,
  Megaphone,
  Code2,
  Smartphone,
  Aperture,
  Globe
};

export default function Services() {
  const { openWhatsAppPopup } = useNavigation();

  return (
    <section id="services" className="py-24 md:py-40 md:pl-20">
      <div className="container mx-auto px-10">
        <div className="grid lg:grid-cols-[400px,1fr] gap-20 border-t border-border pt-20">
          <div className="relative">
            <div className="sticky top-40">
              <h2 className="editorial-title text-5xl sm:text-6xl md:text-8xl mb-12">Core<br />Capabilities<span className="text-accent">.</span></h2>
              <p className="max-w-xs text-white/60 text-lg leading-relaxed">We push the boundaries of digital expression through a calculated blend of artistic vision and technical mastery. Our services are tailored for those who demand excellence.</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {SERVICES.map((service, idx) => {
              const Icon = icons[service.icon as keyof typeof icons] || Globe;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  initial="initial"
                  whileHover="hover"
                  whileFocus="hover"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3) }}
                  variants={{
                    initial: { opacity: 0, y: 24 },
                    animate: { opacity: 1, y: 0 }
                  }}
                  onClick={() => openWhatsAppPopup(service.title)}
                  aria-label={`Inquire about ${service.title} via WhatsApp`}
                  className="group w-full text-left cursor-pointer border-l border-white/10 pl-8 py-4 hover:border-accent focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-r-lg transition-all duration-300 relative"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <motion.div
                      variants={{
                        initial: { scale: 1, rotate: 0, x: 0 },
                        hover: { scale: 1.15, rotate: -8, x: 2 }
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-lg text-white/40 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300 flex-shrink-0"
                    >
                      <Icon size={24} aria-hidden="true" />
                    </motion.div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-accent/60 mb-1">0{idx + 1}</span>
                      <motion.h3 
                        variants={{
                          initial: { x: 0, color: "rgba(255, 255, 255, 0.9)" },
                          hover: { x: 5, color: "#10b981" }
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="text-xl font-black uppercase tracking-tight leading-tight"
                      >
                        {service.title}
                      </motion.h3>
                    </div>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/75 transition-colors max-w-sm mb-5">{service.description}</p>
                  
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-accent/85 group-hover:text-accent group-focus-visible:text-accent transition-colors duration-300">
                    <MessageSquare size={14} aria-hidden="true" className="shrink-0" />
                    <span>Inquire via WhatsApp</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
                    />
                  </div>

                  {/* Subtle background glow on hover */}
                  <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity pointer-events-none -z-10" />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


