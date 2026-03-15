import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { Upload, FileImage, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

import drawingImg from "@/assets/engineering-drawing.jpg";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Sheet Metal Products", path: "/products" },
  { label: "Drawing Upload", path: "/drawing" },
];

const DrawingDemo = () => (
  <div className="min-h-screen bg-background">
    <Navbar brand="CNN Engineering" items={navItems} basePath="/" />

    <section className="industrial-gradient pt-28 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeader
          light
          label="Engineering Tools"
          title="Drawing Upload & Preview"
          description="Upload your engineering drawings for instant analysis and quoting."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Upload area */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              onClick={() => toast.success("Drawing uploaded successfully (demo)")}
              className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all"
            >
              <Upload className="mx-auto mb-4 text-muted-foreground" size={48} />
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">Upload Drawing</h3>
              <p className="text-muted-foreground text-sm mb-4">Drag & drop or click to browse</p>
              <p className="text-xs text-muted-foreground">Supports: DXF, DWG, PDF, STEP, IGES</p>
            </div>

            <div className="mt-6 space-y-3">
              {["Instant format detection", "Automatic dimension extraction", "Material specification analysis"].map((f) => (
                <div key={f} className="flex items-center gap-3 text-sm text-foreground">
                  <CheckCircle className="text-accent" size={16} />
                  {f}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="bg-muted px-4 py-3 flex items-center gap-2 border-b border-border">
                <FileImage size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Engineering Drawing Preview</span>
              </div>
              <div className="p-2">
                <img
                  src={drawingImg}
                  alt="Engineering drawing preview"
                  className="w-full rounded"
                />
              </div>
              <div className="px-4 py-3 border-t border-border bg-muted/50 text-xs text-muted-foreground">
                Sample: Industrial piping schematic — P&ID Layout Rev.3
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <Footer brand="CNN Engineering" basePath="/" links={navItems} />
  </div>
);

export default DrawingDemo;
