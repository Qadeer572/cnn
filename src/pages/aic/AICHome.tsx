import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import IndustryCard from "@/components/IndustryCard";
import { motion } from "framer-motion";
import { ArrowRight, Thermometer, Factory, Globe, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

import heroImg from "@/assets/aic-hero.jpg";
import valveJacket from "@/assets/product-valve-jacket.jpg";
import cladding from "@/assets/product-cladding.jpg";
import oilGas from "@/assets/industry-oil-gas.jpg";
import power from "@/assets/industry-power.jpg";

const navItems = [
  { label: "Home", path: "/aic" },
  { label: "Insulation Jackets", path: "/aic/jackets" },
  { label: "Sheet Metal", path: "/aic/sheet-metal" },
  { label: "Manufacturing", path: "/aic/manufacturing" },
  { label: "Industries", path: "/aic/industries" },
  { label: "Calculator", path: "/aic/calculator" },
  { label: "RFQ", path: "/aic/rfq" },
];

const footerLinks = navItems;

const highlights = [
  { icon: Thermometer, title: "Insulation Jackets", desc: "Removable and reusable insulation solutions for valves, flanges, and turbines." },
  { icon: Factory, title: "Manufacturing", desc: "State-of-the-art fabrication including CNC cutting and industrial sewing." },
  { icon: Globe, title: "Global Industries", desc: "Serving Oil & Gas, Petrochemical, Power Generation, and Hydrogen sectors." },
  { icon: Leaf, title: "Energy Efficiency", desc: "Calculate your energy savings with our advanced efficiency tools." },
];

const AICHome = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />

    <Hero
      title="Global Industrial Insulation & Energy Efficiency Solutions"
      subtitle="World-leading manufacturer of removable insulation jackets and thermal management systems for industrial applications."
      image={heroImg}
      ctaLabel="View Jackets"
      ctaLink="/aic/jackets"
      secondaryLabel="Energy Calculator"
      secondaryLink="/aic/calculator"
    />

    {/* Highlights */}
    <section className="section-padding">
      <div className="container mx-auto">
        <SectionHeader
          label="Solutions"
          title="Complete Thermal Management"
          description="End-to-end insulation solutions from design and manufacture to installation and energy analysis."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover-lift text-center"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <h.icon className="text-accent" size={28} />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{h.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Featured products */}
    <section className="section-padding steel-gradient">
      <div className="container mx-auto">
        <SectionHeader label="Products" title="Insulation Jackets" description="Custom-manufactured removable insulation jackets for every application." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard title="Valve Jackets" image={valveJacket} description="Custom-fitted removable insulation jackets for valves of all sizes." />
          <ProductCard title="Flange Jackets" image={valveJacket} description="Precision-designed jackets for pipe flanges and connections." />
          <ProductCard title="Turbine Jackets" image={cladding} description="High-temperature insulation jackets for turbine applications." />
        </div>
        <div className="text-center mt-10">
          <Link to="/aic/jackets" className="inline-flex items-center gap-2 text-accent font-display font-semibold hover:gap-3 transition-all">
            View All Jackets <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    {/* Industries */}
    <section className="section-padding">
      <div className="container mx-auto">
        <SectionHeader label="Sectors" title="Industries We Serve" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <IndustryCard title="Oil & Gas" image={oilGas} description="Upstream, midstream and downstream solutions" />
          <IndustryCard title="Power Generation" image={power} description="Nuclear, thermal and renewable energy" />
        </div>
        <div className="text-center mt-10">
          <Link to="/aic/industries" className="inline-flex items-center gap-2 text-accent font-display font-semibold hover:gap-3 transition-all">
            View All Industries <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="industrial-gradient section-padding">
      <div className="container mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Calculate Your Energy Savings
          </h2>
          <p className="text-primary-foreground/60 text-lg mb-8 max-w-xl mx-auto">
            See how much you could save with our insulation solutions.
          </p>
          <Link
            to="/aic/calculator"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-10 py-4 rounded-md font-display font-semibold text-sm uppercase tracking-wide hover:bg-accent/90 transition-colors"
          >
            Energy Calculator <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>

    <Footer brand="AIC Engineering" basePath="/aic" links={footerLinks} />
  </div>
);

export default AICHome;
