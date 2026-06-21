import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import profilePhoto from "@assets/sowmya_image_1782018974298.jpg";

export default function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
        <motion.div 
          className="flex-1 text-center md:text-left flex flex-col items-center md:items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-4">
            Hi, I'm <span className="text-primary">Sowmya</span> Meenuga
          </h1>
          
          <div className="h-8 md:h-10 mb-6">
            <motion.p 
              className="text-lg md:text-2xl text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              CSE AI Student | Python Developer | Aspiring Software Engineer
            </motion.p>
          </div>
          
          <p className="text-base text-muted-foreground mb-8 max-w-lg">
            I build intelligent, scalable solutions and craft seamless digital experiences.
            Specializing in Artificial Intelligence and passionate about solving complex problems.
          </p>
          
          <div className="flex items-center gap-4">
            <Button 
              size="lg" 
              onClick={() => scrollTo("#projects")}
              className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
            >
              View Projects
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => scrollTo("#contact")}
              className="rounded-full"
            >
              Contact Me
            </Button>
          </div>
        </motion.div>
        
        <motion.div 
          className="flex-1 flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-primary to-accent shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-background bg-background">
              <img 
                src={profilePhoto} 
                alt="Sowmya Meenuga" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
