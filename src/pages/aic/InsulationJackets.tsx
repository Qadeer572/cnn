import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import valveJacket from "@/assets/product-valve-jacket.jpg";
import cladding from "@/assets/product-cladding.jpg";

const navItems = [
  { label: "Home", path: "/aic" },
  { label: "Insulation Jackets", path: "/aic/jackets" },
  { label: "Sheet Metal", path: "/aic/sheet-metal" },
  { label: "Manufacturing", path: "/aic/manufacturing" },
  { label: "Industries", path: "/aic/industries" },
  { label: "Calculator", path: "/aic/calculator" },
  { label: "RFQ", path: "/aic/rfq" },
];

const jackets = [
  { title: "Valve Jackets", image: valveJacket, description: "Custom-fitted removable insulation jackets for all valve types and sizes." },
  { title: "Flange Jackets", image: valveJacket, description: "Precision-designed jackets for pipe flanges, reducing heat loss at connections." },
  { title: "Turbine Jackets", image: cladding, description: "High-performance insulation jackets rated for extreme turbine temperatures." },
  { title: "Tank Jackets", image: cladding, description: "Large-scale insulation solutions for storage tanks and vessels." },
  { title: "High Temperature Jackets", image: valveJacket, description: "Specialist jackets for applications exceeding 650°C with advanced materials." },
];

const InsulationJackets = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />
    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader light label="Products" title="Insulation Jackets" description="Removable and reusable insulation jackets engineered for maximum thermal efficiency." />
      </div>
    </section>
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jackets.map((j) => <ProductCard key={j.title} {...j} />)}
        </div>
      </div>
    </section>
    <Footer brand="AIC Engineering" basePath="/aic" links={navItems} />
  </div>
);

export default InsulationJackets;
