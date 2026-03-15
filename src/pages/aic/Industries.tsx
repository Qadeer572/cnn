import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import IndustryCard from "@/components/IndustryCard";

import oilGas from "@/assets/industry-oil-gas.jpg";
import power from "@/assets/industry-power.jpg";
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

const industries = [
  { title: "Oil & Gas", image: oilGas, description: "Upstream, midstream, and downstream insulation solutions." },
  { title: "Petrochemical", image: oilGas, description: "High-performance thermal management for petrochemical processing." },
  { title: "Power Generation", image: power, description: "Nuclear, thermal, and renewable energy insulation systems." },
  { title: "Hydrogen", image: cncImg, description: "Next-generation insulation for hydrogen production and storage." },
  { title: "Industrial Processing", image: power, description: "General industrial insulation for manufacturing facilities." },
];

const Industries = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />
    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader light label="Sectors" title="Industries We Serve" description="Delivering insulation excellence across the world's most demanding industrial sectors." />
      </div>
    </section>
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => <IndustryCard key={ind.title} {...ind} />)}
        </div>
      </div>
    </section>
    <Footer brand="AIC Engineering" basePath="/aic" links={navItems} />
  </div>
);

export default Industries;
