import { Github, Mail, MapPin, GraduationCap, Smartphone, Phone } from "lucide-react";
import { Card } from "./ui/card";
import profilePhoto from "@/assets/profile-photo.png";
import { GITHUB_PROFILE } from "@/data/portfolio";

const fields = [
  { icon: Smartphone, label: "Role", value: "Mobile Developer & Front-End React Developer" },
  { icon: MapPin, label: "Location", value: "Egypt" },
  { icon: GraduationCap, label: "Education", value: "B.A. Geography (GIS) — Assiut University" },
  { icon: Mail, label: "Email", value: "ahmedmarraba@gmail.com", href: "mailto:ahmedmarraba@gmail.com" },
  { icon: Phone, label: "Phone", value: "+20 10 24797985", href: "tel:+201024797985" },
  { icon: Github, label: "GitHub", value: "ahmedmuhamedelrashed-create", href: GITHUB_PROFILE },
];

export function IdentityCard() {
  return (
    <Card className="glass overflow-hidden hover-lift">
      <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-accent to-primary text-primary-foreground">
        <span className="text-xs font-semibold tracking-[0.25em]">DIGITAL IDENTITY CARD</span>
        <span className="text-xs opacity-80">ID // 001</span>
      </div>

      <div className="p-6 flex flex-col items-center text-center gap-4">
        <img
          src={profilePhoto}
          alt="Ahmed Mohammed Rashed"
          className="w-40 h-40 rounded-full object-cover shadow-glow"
        />
        <div>
          <h3 className="text-2xl font-bold">Ahmed Mohammed Rashed</h3>
          <p className="gradient-text font-semibold">Mobile Developer & Front-End React Developer</p>
        </div>

        <ul className="w-full space-y-2 text-left">
          {fields.map(({ icon: Icon, label, value, href }) => {
            const row = (
              <div className="flex items-center gap-3 rounded-lg bg-muted/40 px-3 py-2">
                <Icon className="w-4 h-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="text-sm font-medium break-words">{value}</p>
                </div>
              </div>
            );
            return (
              <li key={label}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
                    {row}
                  </a>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
}
