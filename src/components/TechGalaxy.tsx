import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Smartphone, Code2, Server, Database, Globe, X } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { planets, type Planet } from "@/data/portfolio";

const icons: Record<string, typeof Code2> = {
  mobile: Smartphone,
  frontend: Code2,
  backend: Server,
  databases: Database,
  gis: Globe,
};

// orbit diameter (% of container) and rotation period (s) for each planet
const orbits = [
  { size: 36, dur: 40 },
  { size: 52, dur: 55 },
  { size: 68, dur: 70 },
  { size: 83, dur: 85 },
  { size: 98, dur: 100 },
];

export function TechGalaxy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<Planet | null>(null);
  const [selected, setSelected] = useState<Planet | null>(null);

  const active = hovered ?? selected;
  const total = (p: Planet) => p.groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Technical <span className="gradient-text">Galaxy</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto mb-4" />
          <p className="text-center text-muted-foreground mb-10">
            Hover a planet to explore. Click to inspect core specifications.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10" aria-label="Mobile Platforms">
            <span className="text-sm font-semibold text-muted-foreground mr-1">Mobile Platforms</span>
            {(planets.find((p) => p.id === "mobile")?.groups[0]?.items ?? []).map((item) => (
              <Badge
                key={item}
                variant="secondary"
                className={item === "Flutter" ? "text-sm px-3 py-1 bg-gradient-to-r from-accent to-primary text-primary-foreground" : "text-sm px-3 py-1"}
              >
                {item}
              </Badge>
            ))}
          </div>

          <div className="galaxy relative mx-auto w-full max-w-[560px] aspect-square">
            {/* Sun */}
            <div className="absolute inset-0 m-auto w-[18%] h-[18%] rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-[0_0_60px_hsl(35_95%_55%/0.6)] flex items-center justify-center text-[10px] sm:text-xs font-bold text-white text-center leading-tight">
              Ahmed
            </div>

            {planets.map((planet, i) => {
              const Icon = icons[planet.id] ?? Code2;
              const { size, dur } = orbits[i % orbits.length];
              const delay = `-${(i / planets.length) * dur}s`;
              const isSelected = selected?.id === planet.id;
              return (
                <div
                  key={planet.id}
                  className="orbit"
                  style={{ width: `${size}%`, height: `${size}%`, animationDuration: `${dur}s`, animationDelay: delay }}
                >
                  <button
                    type="button"
                    aria-label={planet.name}
                    className="planet-holder"
                    style={{ animationDuration: `${dur}s`, animationDelay: delay }}
                    onMouseEnter={() => setHovered(planet)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(planet)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setSelected(isSelected ? null : planet)}
                  >
                    <span
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br ${planet.color} text-white shadow-lg transition-transform duration-300 hover:scale-125 ${
                        isSelected ? "ring-4 ring-accent/60 scale-110" : ""
                      }`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Hover / selection caption */}
          <div className="mt-8 min-h-[64px] text-center">
            {active ? (
              <>
                <p className="text-xl font-semibold">{active.name}</p>
                <p className="text-muted-foreground">
                  {active.tagline} · {total(active)} skills
                </p>
              </>
            ) : (
              <p className="text-muted-foreground">Select a planet to begin.</p>
            )}
          </div>

          {/* Core specifications */}
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass p-6 mt-4">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Core specifications</p>
                      <h3 className="text-2xl font-bold">{selected.name}</h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Close"
                      onClick={() => setSelected(null)}
                      className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {selected.groups.map((group) => (
                      <div key={group.label}>
                        <h4 className="text-sm font-semibold text-accent mb-2">{group.label}</h4>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <Badge key={item} variant="secondary" className="hover:bg-accent/20 transition-colors">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
