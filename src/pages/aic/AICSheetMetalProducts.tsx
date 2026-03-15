import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import cladding from "@/assets/product-cladding.jpg";
import bend from "@/assets/product-bend.jpg";
import valveBox from "@/assets/product-valve-box.jpg";

const navItems = [
  { label: "Home", path: "/aic" },
  { label: "Insulation Jackets", path: "/aic/jackets" },
  { label: "Sheet Metal", path: "/aic/sheet-metal" },
  { label: "Manufacturing", path: "/aic/manufacturing" },
  { label: "Industries", path: "/aic/industries" },
  { label: "Calculator", path: "/aic/calculator" },
  { label: "RFQ", path: "/aic/rfq" },
];

const products = [
  { title: "Pipe Cladding", image: cladding, description: "Aluminium and stainless steel pipe cladding for insulation protection." },
  { title: "Aluminium Bends", image: bend, description: "Precision-formed aluminium bends for pipe insulation systems." },
  { title: "Stainless Steel Bends", image: bend, description: "Corrosion-resistant stainless steel bends for demanding environments." },
  { title: "Valve Boxes", image: valveBox, description: "Custom fabricated valve boxes for thermal insulation." },
  { title: "Tank Cladding Panels", image: cladding, description: "Large format cladding panels for tanks and vessels." },
  { title: "Flat Sheets", image: cladding, description: "Cut-to-size flat sheets in various materials and gauges." },
];

const AICSheetMetalProducts = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />
    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader light label="Products" title="Sheet Metal Products" description="Industrial insulation cladding products manufactured to the highest standards." />
      </div>
    </section>
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => <ProductCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
    <Footer brand="AIC Engineering" basePath="/aic" links={navItems} />
  </div>
);

export default AICSheetMetalProducts;
