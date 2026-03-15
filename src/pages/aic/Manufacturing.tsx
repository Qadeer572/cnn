import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Scissors, Layers, RotateCcw, Shirt, Flame } from "lucide-react";

import cncImg from "@/assets/manufacturing-cnc.jpg";

const navItems = [
  { label: "Home", path: "/aic" },
  { label: "Insulation Jackets", path: "/aic/jackets" },
  { label: "Sheet Metal", path: "/aic/sheet-metal" },
  { label: "Manufacturing", path: "/aic/manufacturing" },
  { label: "Industries", path: "/aic/industries" },
  { label: "Calculator", path: "/aic/calculator" },
  { label: "RFQ", path: "/aic/rfq" },
];

const capabilities = [
  { icon: Scissors, title: "CNC Cutting", desc: "High-precision CNC plasma and laser cutting for complex profiles and shapes." },
  { icon: Layers, title: "Sheet Metal Fabrication", desc: "Complete fabrication services including bending, forming, and welding." },
  { icon: RotateCcw, title: "Rolling & Swaging", desc: "Industrial rolling and swaging for cylindrical and conical components." },
  { icon: Shirt, title: "Industrial Sewing", desc: "Heavy-duty industrial sewing for insulation jacket manufacturing." },
  { icon: Flame, title: "High Temperature Systems", desc: "Specialist fabrication for extreme temperature insulation systems." },
];

const Manufacturing = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />

    {/* Hero */}
    <section className="relative pt-20">
      <img src={cncImg} alt="Manufacturing" className="w-full h-[50vh] object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4">
          <SectionHeader light label="Capabilities" title="Manufacturing Excellence" description="State-of-the-art manufacturing capabilities delivering precision engineering solutions." />
        </div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-6">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-start gap-6 bg-card border border-border rounded-lg p-6 hover-lift"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <c.icon className="text-accent" size={28} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-1">{c.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <Footer brand="AIC Engineering" basePath="/aic" links={navItems} />
  </div>
);

export default Manufacturing;
