import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import cladding from "@/assets/product-cladding.jpg";
import bend from "@/assets/product-bend.jpg";
import valveBox from "@/assets/product-valve-box.jpg";
import cncImg from "@/assets/manufacturing-cnc.jpg";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Sheet Metal Products", path: "/products" },
  { label: "Drawing Upload", path: "/drawing" },
];

const products = [
  { title: "Pipe Cladding", image: cladding, description: "Aluminium and stainless steel pipe cladding for industrial insulation protection." },
  { title: "Aluminium Bends", image: bend, description: "Precision-formed aluminium bends and elbows for pipe insulation systems." },
  { title: "Stainless Steel Bends", image: bend, description: "High-grade stainless steel bends for corrosive and high-temperature environments." },
  { title: "Valve Boxes", image: valveBox, description: "Custom fabricated valve boxes designed for easy access and thermal efficiency." },
  { title: "Tank Cladding Panels", image: cladding, description: "Large format cladding panels for tanks, vessels, and storage systems." },
  { title: "Flat Sheets", image: cncImg, description: "Cut-to-size flat sheets in aluminium, stainless steel, and galvanised steel." },
];

const SheetMetalProducts = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="CNN Engineering" items={navItems} basePath="/" />

    {/* Page header */}
    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader
          light
          label="Our Products"
          title="Sheet Metal Products"
          description="Complete range of precision-manufactured sheet metal products for industrial insulation and engineering applications."
        />
      </div>
    </section>

    {/* Product grid */}
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>

    <Footer brand="CNN Engineering" basePath="/" links={navItems} />
  </div>
);

export default SheetMetalProducts;
