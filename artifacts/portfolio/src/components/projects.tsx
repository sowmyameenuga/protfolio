import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Projects() {
  const projects = [
    {
      title: "AI-powered Zero Trust Network Security",
      details: [
        "Built a network intrusion detection system using Random Forest and LSTM neural networks.",
        "Implemented zero trust security architecture to ensure no implicit trust across network layers.",
        "Achieved high classification accuracy in distinguishing normal traffic from malicious packets.",
        "Preprocessed real-world network datasets (NSL-KDD) with feature scaling and encoding.",
        "Compared model performance using metrics such as accuracy, precision, recall, and F1-score.",
      ],
      tags: ["Python", "Machine Learning", "Random Forest", "LSTM", "TensorFlow", "NSL-KDD"],
    },
    {
      title: "Deadline-Aware Task Management System",
      details: [
        "Designed a cloud-based task management platform with intelligent deadline prioritization.",
        "Implemented automated scheduling algorithms that dynamically reorder tasks by urgency.",
        "Leveraged cloud infrastructure for scalable storage and real-time multi-user collaboration.",
        "Built a clean dashboard interface for tracking task progress, deadlines, and assignments.",
        "Integrated REST API endpoints for seamless communication between frontend and backend.",
      ],
      tags: ["Cloud Computing", "Java", "SQL", "REST API"],
    },
    {
      title: "Login & Signup System",
      details: [
        "Developed a complete user authentication system with registration and login flows.",
        "Implemented server-side session management and secure password hashing (MD5/bcrypt).",
        "Designed a MySQL database schema to store user credentials and profile data safely.",
        "Built responsive frontend forms with client-side and server-side validation.",
        "Protected routes to prevent unauthorized access to authenticated-only pages.",
      ],
      tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-testid={`card-project-${idx}`}
            >
              <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300 border-border group bg-card">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors leading-snug">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                  <ul className="space-y-2">
                    {project.details.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20 border-none text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
