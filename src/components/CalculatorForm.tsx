import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Leaf, Clock, Zap } from "lucide-react";

const CalculatorForm = () => {
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState({
    pipeDiameter: "",
    surfaceTemp: "",
    ambientTemp: "",
    operatingHours: "",
    insulationThickness: "",
    energyCost: "",
  });

  const fields = [
    { key: "pipeDiameter", label: "Pipe Diameter (mm)", placeholder: "150" },
    { key: "surfaceTemp", label: "Surface Temperature (°C)", placeholder: "250" },
    { key: "ambientTemp", label: "Ambient Temperature (°C)", placeholder: "20" },
    { key: "operatingHours", label: "Operating Hours/Year", placeholder: "8760" },
    { key: "insulationThickness", label: "Insulation Thickness (mm)", placeholder: "50" },
    { key: "energyCost", label: "Energy Cost (£/kWh)", placeholder: "0.12" },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-6">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-sm font-medium text-foreground mb-2 font-display">{f.label}</label>
            <input
              type="number"
              placeholder={f.placeholder}
              value={formData[f.key as keyof typeof formData]}
              onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
              className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
            />
          </div>
        ))}
      </div>

      <button
        onClick={() => setShowResults(true)}
        className="mt-8 w-full md:w-auto inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-10 py-4 rounded-md font-display font-semibold text-sm uppercase tracking-wide hover:bg-accent/90 transition-colors"
      >
        <Calculator size={18} /> Calculate Savings
      </button>

      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { icon: Zap, label: "Energy Saving", value: "£2,500/year", color: "text-accent" },
              { icon: Leaf, label: "CO₂ Reduction", value: "1.5 tons/year", color: "text-emerald-500" },
              { icon: Clock, label: "Payback Period", value: "8 months", color: "text-industrial-orange" },
            ].map((r) => (
              <div key={r.label} className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                <r.icon className={`mx-auto mb-3 ${r.color}`} size={32} />
                <p className="text-sm text-muted-foreground font-display uppercase tracking-wide mb-1">{r.label}</p>
                <p className="text-3xl font-display font-bold text-foreground">{r.value}</p>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CalculatorForm;
