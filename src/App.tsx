import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function WordsPullUp({ 
  text, 
  className, 
  showAsterisk = false 
}: { 
  text: string; 
  className?: string; 
  showAsterisk?: boolean; 
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  
  const words = text.split(" ");
  
  return (
    <div ref={containerRef} className={cn("flex flex-wrap relative", className)}>
      {words.map((word, i) => {
        const isLastWord = i === words.length - 1;
        const lastCharIndex = word.lastIndexOf("a");
        const hasAsterisk = showAsterisk && isLastWord && lastCharIndex !== -1;
        
        let wordContent: React.ReactNode = word;
        
        if (hasAsterisk) {
          const beforeA = word.substring(0, lastCharIndex + 1);
          const afterA = word.substring(lastCharIndex + 1);
          wordContent = (
            <>
              {beforeA}
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
              {afterA}
            </>
          );
        }
        
        return (
          <div key={i} className="overflow-hidden pb-2 mr-[0.25em] last:mr-0 relative">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="relative"
            >
              {wordContent}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

function WordsPullUpMultiStyle({ 
  segments, 
  className 
}: { 
  segments: { text: string; className?: string }[]; 
  className?: string; 
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  
  // Flatten all words with their respective styles
  const wordsWithStyles = segments.flatMap(segment => 
    segment.text.split(" ").map(word => ({
      word,
      className: segment.className
    }))
  );

  return (
    <div ref={containerRef} className={cn("inline-flex flex-wrap justify-center", className)}>
      {wordsWithStyles.map((item, i) => {
        if (!item.word) return null; // Handle empty strings from split
        return (
          <div key={i} className="overflow-hidden pb-1 mr-[0.25em]">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={item.className}
            >
              {item.word}
            </motion.div>
          </div>
        )
      })}
    </div>
  );
}

function AnimatedLetter({ children, progress, index, total }: { children: React.ReactNode; progress: any; index: number; total: number }) {
  const charProgress = index / total;
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);
  
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  
  return (
    <motion.span style={{ opacity }}>
      {children}
    </motion.span>
  );
}

function ScrollLinkedText({ text, className }: { text: string; className?: string }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });
  
  const characters = text.split("");
  
  return (
    <p ref={containerRef} className={className}>
      {characters.map((char, i) => (
        <AnimatedLetter key={i} progress={scrollYProgress} index={i} total={characters.length}>
          {char}
        </AnimatedLetter>
      ))}
    </p>
  );
}

function HeroSection() {
  return (
    <section className="h-screen w-full bg-black p-4 md:p-6 relative">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background Video */}
        <video 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Noise overlay */}
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
        
        {/* Navbar */}
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
          <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 flex items-center justify-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
            {["Our story", "Collective", "Workshops", "Programs", "Inquiries"].map(item => (
              <a 
                key={item} 
                href="#" 
                className="text-[10px] sm:text-xs md:text-sm transition-colors duration-300 font-medium whitespace-nowrap"
                style={{ color: "rgba(225, 224, 204, 0.8)" }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#E1E0CC"}
                onMouseLeave={(e) => e.currentTarget.style.color = "rgba(225, 224, 204, 0.8)"}
              >
                {item}
              </a>
            ))}
          </div>
        </nav>
        
        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
          <div className="grid grid-cols-12 gap-6 items-end">
            <div className="col-span-12 md:col-span-8">
              <WordsPullUp 
                text="Prisma" 
                showAsterisk={true}
                className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]"
              />
            </div>
            
            <div className="col-span-12 md:col-span-4 flex flex-col items-start md:items-end gap-6 md:pb-6">
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2] md:text-left lg:text-right max-w-sm"
              >
                Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
              </motion.p>
              
              <motion.button 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center bg-primary rounded-full pl-6 pr-1 py-1 gap-4 hover:gap-6 transition-all duration-300 ease-[0.16,1,0.3,1]"
              >
                <span className="text-black font-medium text-sm sm:text-base whitespace-nowrap">Join the lab</span>
                <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shrink-0">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="bg-black py-24 md:py-32 px-4 md:px-6 relative">
      <div className="bg-[#101010] rounded-[2rem] p-8 md:p-16 lg:p-24 max-w-6xl mx-auto flex flex-col items-center text-center">
        <span className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-12">Visual arts</span>
        
        <WordsPullUpMultiStyle 
          segments={[
            { text: "I am Marcus Chen, ", className: "font-normal text-[#E1E0CC]" },
            { text: "a self-taught director. ", className: "font-serif italic text-[#E1E0CC]" },
            { text: "I have skills in color grading, visual effects, and narrative design.", className: "font-normal text-[#E1E0CC]" }
          ]}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] mb-16"
        />
        
        <ScrollLinkedText 
          text="Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
          className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
        />
      </div>
    </section>
  );
}

function FeatureCard({ 
  number, 
  title, 
  iconUrl, 
  items, 
  delay 
}: { 
  number: string; 
  title: string; 
  iconUrl: string; 
  items: string[]; 
  delay: number;
}) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div 
      ref={cardRef}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#212121] rounded-2xl p-6 flex flex-col h-full lg:h-[480px]"
    >
      <div className="flex items-center gap-4 mb-8">
        <img src={iconUrl} alt={title} className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover" />
        <div>
          <div className="text-gray-500 text-xs mb-1">({number})</div>
          <h3 className="text-[#E1E0CC] font-medium">{title}</h3>
        </div>
      </div>
      
      <div className="flex-1 space-y-4 mb-8">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-gray-400 text-sm leading-snug">{item}</p>
          </div>
        ))}
      </div>
      
      <a href="#" className="flex items-center gap-2 text-primary text-sm font-medium hover:opacity-80 transition-opacity mt-auto">
        Learn more <ArrowRight className="w-4 h-4 -rotate-45" />
      </a>
    </motion.div>
  );
}

function FeaturesSection() {
  return (
    <section className="min-h-screen bg-black py-24 px-4 md:px-6 relative">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="mb-16 md:mb-24 text-center">
          <WordsPullUpMultiStyle 
            segments={[
              { text: "Studio-grade workflows for visionary creators.", className: "text-[#E1E0CC]" }
            ]}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal block mb-2"
          />
          <WordsPullUpMultiStyle 
            segments={[
              { text: "Built for pure vision. Powered by art.", className: "text-gray-500" }
            ]}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal block"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1">
          {/* Card 1 - Video */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl overflow-hidden relative h-[400px] lg:h-[480px]"
          >
            <video 
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-6 left-6">
              <p className="text-[#E1E0CC] font-medium">Your creative canvas.</p>
            </div>
          </motion.div>
          
          <FeatureCard 
            number="01"
            title="Project Storyboard."
            iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
            items={[
              "Visual timeline mapping",
              "Drag-and-drop asset organization",
              "Real-time team collaboration",
              "Export to industry standard formats"
            ]}
            delay={0.15}
          />
          
          <FeatureCard 
            number="02"
            title="Smart Critiques."
            iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
            items={[
              "AI-powered visual analysis",
              "Contextual creative notes",
              "Direct integration with major NLEs"
            ]}
            delay={0.3}
          />
          
          <FeatureCard 
            number="03"
            title="Immersion Capsule."
            iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
            items={[
              "Intelligent notification silencing",
              "Curated ambient soundscapes",
              "Calendar and schedule syncing"
            ]}
            delay={0.45}
          />
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="bg-black min-h-screen text-[#E1E0CC] selection:bg-primary selection:text-black font-sans">
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
    </div>
  );
}

export default App;
