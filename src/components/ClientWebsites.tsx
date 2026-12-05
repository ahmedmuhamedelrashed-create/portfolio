import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Globe } from "lucide-react";
import { clientSites } from "@/data/portfolio";

export function ClientWebsites() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="clients" className="section-padding bg-muted/30" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Client <span className="gradient-text">Websites</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto mb-4" />
          <p className="text-center text-muted-foreground mb-10">Front-end work built for clients.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clientSites.map((site) => (
              <Card key={site.url} className="glass p-5 flex flex-col gap-4 hover-lift">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <Badge variant="outline" className="text-xs">Client work</Badge>
                </div>
                <h3 className="text-lg font-semibold">{site.title}</h3>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-accent to-primary hover:opacity-90 text-primary-foreground"
                  asChild
                >
                  <a href={site.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit site
                  </a>
                </Button>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
