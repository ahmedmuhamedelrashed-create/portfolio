import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github, Smartphone } from "lucide-react";
import { projects, GITHUB_PROFILE } from "@/data/portfolio";

type Filter = "all" | "mobile" | "frontend";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "mobile", label: "Mobile (Flutter)" },
  { id: "frontend", label: "Frontend" },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState<Filter>("all");

  // The grid holds the nine Flutter apps. "Frontend" jumps to the client websites section.
  const visible = projects;

  const choose = (id: Filter) => {
    if (id === "frontend") {
      document.getElementById("clients")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setFilter(id);
  };

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-xs tracking-[0.3em] text-muted-foreground mb-3">
            PORTFOLIO // معرض الأعمال الرقمية
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto mb-8" />

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {filters.map((f) => (
              <Button
                key={f.id}
                size="sm"
                variant={filter === f.id && f.id !== "frontend" ? "default" : "outline"}
                className={
                  filter === f.id && f.id !== "frontend"
                    ? "bg-gradient-to-r from-accent to-primary text-primary-foreground hover:opacity-90"
                    : "glass hover:bg-accent/10"
                }
                onClick={() => choose(f.id)}
              >
                {f.label}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project, index) => {
              const Icon = Smartphone;
              return (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                  transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.06 }}
                >
                  <Card className="glass p-6 h-full flex flex-col hover-lift">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Flutter App
                      </Badge>
                    </div>

                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

                    <p dir="auto" className="text-muted-foreground mb-4 flex-1">
                      {project.description}
                    </p>

                    {project.note && (
                      <p className="text-xs text-muted-foreground mb-4 rounded-md bg-muted/50 p-2 break-words">
                        {project.note}
                      </p>
                    )}

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        {project.github && (
                          <Button variant="outline" size="sm" className="flex-1 glass hover:bg-accent/10" asChild>
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              GitHub
                            </a>
                          </Button>
                        )}
                        <Button
                          size="sm"
                          className="flex-1 bg-gradient-to-r from-accent to-primary hover:opacity-90 text-primary-foreground"
                          asChild
                        >
                          <a href={project.live} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="glass hover:bg-accent/10" asChild>
              <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                View All Projects on GitHub
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
