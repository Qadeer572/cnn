import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import CalculatorForm from "@/components/CalculatorForm";

const navItems = [
  { label: "Home", path: "/aic" },
  { label: "Insulation Jackets", path: "/aic/jackets" },
  { label: "Sheet Metal", path: "/aic/sheet-metal" },
  { label: "Manufacturing", path: "/aic/manufacturing" },
  { label: "Industries", path: "/aic/industries" },
  { label: "Calculator", path: "/aic/calculator" },
  { label: "RFQ", path: "/aic/rfq" },
];

const EnergyCalculator = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />
    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader light label="Tools" title="Energy Saving Calculator" description="Calculate potential energy savings and CO₂ reductions with our insulation solutions." />
      </div>
    </section>
    <section className="section-padding">
      <div className="container mx-auto">
        <CalculatorForm />
      </div>
    </section>
    <Footer brand="AIC Engineering" basePath="/aic" links={navItems} />
  </div>
);

export default EnergyCalculator;
