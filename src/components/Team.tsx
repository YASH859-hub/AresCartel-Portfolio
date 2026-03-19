import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Github, Linkedin, Twitter } from "lucide-react";
import { MouseEvent } from "react";

const team = [
  {
    name: "Yash Jadhav",
    role: "CEO",
    description: "Visionary leader focused on the intersection of AI and human potential.",
    image: "/YASH.jpeg",
    links: { linkedin: "https://www.linkedin.com/in/yash-jadhav-bbb60037b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", github: "#", twitter: "#" }
  },
  {
    name: "Raj Pandey",
    role: "COO",
    description: "Operations expert scaling intelligence systems globally.",
    image: "/RAJ.jpeg",
    links: { linkedin: "#", github: "#", twitter: "#" }
  },
  {
    name: "Ayush Sinha",
    role: "CTO",
    description: "Architect of the core intelligence engines at AresCartel.",
    image: "/AYUSH.jpeg",
    links: { linkedin: "#", github: "#", twitter: "#" }
  },
  {
    name: "Vinit Tiwari",
    role: "CIO",
    description: "Driving information strategy and neural network optimization.",
    image: "/VINIT.jpeg",
    links: { linkedin: "#", github: "#", twitter: "#" }
  }
];

interface TeamCardProps {
  member: typeof team[0];
  index: number;
  key?: string | number;
}

function TeamCard({ member, index }: TeamCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className="group relative"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-dark border border-white/5 group-hover:border-blue-500/30 transition-all duration-500"
      >
        {/* Image with hover effect */}
        {member.image ? (
          <img 
            src={member.image} 
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-90 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full bg-white/5 flex items-center justify-center">
            <span className="text-white/10 font-bold text-4xl select-none">
              {member.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
        
        {/* Overlay with info */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
        
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div style={{ transform: "translateZ(20px)" }}>
            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2 block">{member.role}</span>
            <h4 className="text-2xl font-bold mb-4">{member.name}</h4>
            <p className="text-sm text-white/60 mb-6 line-clamp-2 group-hover:line-clamp-none transition-all">
              {member.description}
            </p>
            
            <div className="flex items-center gap-4">
              <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={member.links.github} className="text-white/40 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href={member.links.twitter} className="text-white/40 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Animated border glow */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-500/50 transition-all duration-500 pointer-events-none" />
      </div>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-blue-500 mb-6">Leadership</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">The Core Cartel</h3>
          <p className="text-white/40 max-w-2xl mx-auto">
            A collective of engineers and dreamers building the next era of intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
