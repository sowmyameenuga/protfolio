import { motion } from "framer-motion";
import { Code2, Brain, GraduationCap, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Engineering solutions with purpose.
            </h3>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am a Computer Science Engineering student specializing in
                Artificial Intelligence. I am passionate about software
                development, problem solving, and building innovative technology
                solutions.
              </p>
              <p>
                My journey in tech is driven by a deep curiosity about how systems
                work and how we can make them better. Whether it's crafting
                secure network architectures or building intuitive user
                interfaces, I approach every project with dedication and an
                analytical mindset.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
                <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm uppercase tracking-wide mb-1">Education</p>
                  <p className="text-foreground font-medium">B.E Computer Science Engineering</p>
                  <p className="text-muted-foreground text-sm">(Artificial Intelligence)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
                <div className="p-2 bg-amber-500/10 rounded-lg shrink-0">
                  <Trophy className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm uppercase tracking-wide mb-1">Achievement</p>
                  <p className="text-foreground font-medium">SheShines@Hexaware</p>
                  <p className="text-muted-foreground text-sm">Women Coding Challenge — Runner Up</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              {
                icon: <Code2 className="w-6 h-6 text-primary" />,
                value: "2+",
                label: "Years Coding",
              },
              {
                icon: <Brain className="w-6 h-6 text-primary" />,
                value: "AI",
                label: "Specialist",
              },
              {
                icon: <GraduationCap className="w-6 h-6 text-primary" />,
                value: "3+",
                label: "Major Projects",
              },
              {
                icon: <Trophy className="w-6 h-6 text-amber-500" />,
                value: "1st",
                label: "Competition Win",
              },
            ].map((stat, idx) => (
              <Card
                key={idx}
                className="bg-card border-none shadow-md hover:shadow-lg transition-shadow"
                data-testid={`card-stat-${idx}`}
              >
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="p-3 bg-primary/10 rounded-full mb-4">
                    {stat.icon}
                  </div>
                  <h4 className="text-3xl font-bold text-foreground mb-1">{stat.value}</h4>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
