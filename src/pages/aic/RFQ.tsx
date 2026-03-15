import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Send, Upload } from "lucide-react";
import { toast } from "sonner";

const navItems = [
  { label: "Home", path: "/aic" },
  { label: "Insulation Jackets", path: "/aic/jackets" },
  { label: "Sheet Metal", path: "/aic/sheet-metal" },
  { label: "Manufacturing", path: "/aic/manufacturing" },
  { label: "Industries", path: "/aic/industries" },
  { label: "Calculator", path: "/aic/calculator" },
  { label: "RFQ", path: "/aic/rfq" },
];

const RFQ = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="AIC Engineering" items={navItems} basePath="/aic" />
    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader light label="Get a Quote" title="Request for Quotation" description="Complete the form below and our team will respond within 24 hours." />
      </div>
    </section>
    <section className="section-padding">
      <div className="container mx-auto max-w-2xl">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={(e) => { e.preventDefault(); toast.success("RFQ submitted successfully (demo)"); }}
          className="space-y-6"
        >
          {[
            { label: "Full Name", type: "text", placeholder: "John Smith" },
            { label: "Company", type: "text", placeholder: "Acme Industrial Ltd" },
            { label: "Email Address", type: "email", placeholder: "john@acme.com" },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-sm font-medium text-foreground mb-2 font-display">{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-foreground mb-2 font-display">Product Type</label>
            <select className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors">
              <option>Select a product type</option>
              <option>Insulation Jackets</option>
              <option>Sheet Metal Products</option>
              <option>Pipe Cladding</option>
              <option>Custom Fabrication</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2 font-display">Quantity</label>
            <input
              type="number"
              placeholder="100"
              className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2 font-display">Upload Drawing</label>
            <div
              onClick={() => toast.info("File upload (demo only)")}
              className="border-2 border-dashed border-border rounded-md p-8 text-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all"
            >
              <Upload className="mx-auto mb-2 text-muted-foreground" size={32} />
              <p className="text-sm text-muted-foreground">Drag & drop or click to browse</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-md font-display font-semibold text-sm uppercase tracking-wide hover:bg-accent/90 transition-colors"
          >
            <Send size={16} /> Submit RFQ
          </button>
        </motion.form>
      </div>
    </section>
    <Footer brand="AIC Engineering" basePath="/aic" links={navItems} />
  </div>
);

export default RFQ;
