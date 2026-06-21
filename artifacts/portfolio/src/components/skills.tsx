import { motion } from "framer-motion";
import { 
  SiPython, SiHtml5, SiMysql, 
  SiFigma 
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { FaJava } from "react-icons/fa";
import { BrainCircuit } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Skills() {
  const skillCategories = [
    {
      title: "Proficient",
      skills: [
        { name: "Python", level: 90, icon: <SiPython className="text-[#3776AB]" /> },
        { name: "HTML", level: 85, icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS", level: 80, icon: <FaCss3Alt className="text-[#1572B6]" /> },
        { name: "SQL", level: 75, icon: <SiMysql className="text-[#4479A1]" /> },
      ]
    },
    {
      title: "Intermediate",
      skills: [
        { name: "Java", level: 60, icon: <FaJava className="text-[#007396]" /> },
      ]
    },
    {
      title: "Currently Learning",
      skills: [
        { name: "DSA", level: 45, icon: <BrainCircuit className="text-primary" /> },
      ]
    },
    {
      title: "Familiar With",
      skills: [
        { name: "Figma", level: 50, icon: <SiFigma className="text-[#F24E1E]" /> },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="bg-card rounded-xl p-6 shadow-sm border border-border">
              <h3 className="text-xl font-semibold mb-6 text-foreground">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <div className="text-xl">{skill.icon}</div>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
