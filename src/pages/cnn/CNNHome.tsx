import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";
import { ArrowRight, Settings, Wrench, Shield, Factory } from "lucide-react";
import { Link } from "react-router-dom";

import heroImg from "@/assets/cnn-hero.jpg";
import cladding from "@/assets/product-cladding.jpg";
import bend from "@/assets/product-bend.jpg";
import valveBox from "@/assets/product-valve-box.jpg";
import cncImg from "@/assets/manufacturing-cnc.jpg";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Sheet Metal Products", path: "/products" },
  { label: "Drawing Upload", path: "/drawing" },
];

const footerLinks = navItems;

const capabilities = [
  { icon: Factory, title: "Sheet Metal Products", desc: "Complete range of industrial cladding, bends, and fabricated components." },
  { icon: Settings, title: "Manufacturing Services", desc: "CNC cutting, rolling, swaging, and precision fabrication." },
  { icon: Wrench, title: "Engineering Capabilities", desc: "Custom engineering solutions from drawing to delivery." },
  { icon: Shield, title: "Quality Assurance", desc: "ISO 9001 certified with rigorous quality control processes." },
];

const CNNHome = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="CNN Engineering" items={navItems} basePath="/" />

    <Hero
      title="Industrial Sheet Metal & Engineering Solutions"
      subtitle="Precision-engineered sheet metal products and manufacturing services for the most demanding industrial applications."
      image={heroImg}
      ctaLabel="View Products"
      ctaLink="/products"
      secondaryLabel="Upload Drawing"
      secondaryLink="/drawing"
    />

    {/* Capabilities */}
    <section className="section-padding">
      <div className="container mx-auto">
        <SectionHeader
          label="What We Do"
          title="Engineering Excellence"
          description="From concept to completion, we deliver precision sheet metal solutions across every industrial sector."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover-lift text-center"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <c.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{c.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Featured Products */}
    <section className="section-padding steel-gradient">
      <div className="container mx-auto">
        <SectionHeader
          label="Products"
          title="Sheet Metal Products"
          description="High-quality sheet metal products manufactured to the highest industry standards."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard title="Pipe Cladding" image={cladding} description="Aluminium and stainless steel pipe cladding for industrial insulation." />
          <ProductCard title="Aluminium Bends" image={bend} description="Precision-formed aluminium bends for pipe insulation systems." />
          <ProductCard title="Valve Boxes" image={valveBox} description="Custom fabricated valve boxes for thermal insulation applications." />
        </div>
        <div className="text-center mt-10">
          <Link to="/products" className="inline-flex items-center gap-2 text-primary font-display font-semibold hover:gap-3 transition-all">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    {/* Manufacturing CTA */}
    <section className="relative py-24 overflow-hidden">
      <img src={cncImg} alt="Manufacturing" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Upload your engineering drawings and get a quote within 24 hours.
          </p>
          <Link
            to="/drawing"
            className="inline-flex items-center gap-2 text-white px-10 py-4 rounded-md font-display font-semibold text-sm uppercase tracking-wide hover:opacity-90 transition-colors"
            style={{ backgroundColor: "#CC312F" }}
          >
            Upload Drawing <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>

    <Footer brand="CNN Engineering" basePath="/" links={footerLinks} />
  </div>
);

export default CNNHome;
