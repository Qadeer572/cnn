import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Factory, Thermometer } from "lucide-react";

const sites = [
  {
    brand: "CNN Engineering",
    path: "/cnn",
    icon: Factory,
    desc: "Industrial Sheet Metal & Engineering Solutions — products, manufacturing services, and drawing upload tools.",
    tag: "Sheet Metal",
  },
  {
    brand: "AIC Engineering",
    path: "/aic",
    icon: Thermometer,
    desc: "Global Industrial Insulation & Energy Efficiency — jackets, cladding, energy calculator, and RFQ system.",
    tag: "Insulation",
  },
];

const Index = () => (
  <div className="min-h-screen bg-white flex flex-col">

    {/* Top bar */}
    <header className="w-full bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between">
      <span className="font-display text-xl font-bold text-foreground tracking-tight">
        Industrial <span style={{ color: "#CC312F" }}>Showreel</span>
      </span>
      <span className="text-sm text-gray-400 font-body">Demo Platform</span>
    </header>

    {/* Hero area */}
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <span
          className="inline-block text-xs font-display font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border"
          style={{ color: "#CC312F", borderColor: "#CC312F", background: "#fff5f5" }}
        >
          Interactive Demo
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-4xl md:text-6xl font-bold text-foreground text-center mb-5 leading-tight max-w-3xl"
      >
        Industrial Engineering
        <br />
        <span style={{ color: "#CC312F" }}>Demo Sites</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-gray-500 text-lg text-center max-w-xl mb-14 leading-relaxed"
      >
        Select a website to preview. Both are fully responsive, interactive demonstration sites.
      </motion.p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full mx-auto">
        {sites.map((site, i) => (
          <motion.div
            key={site.path}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
          >
            <Link
              to={site.path}
              className="group block bg-white border border-gray-200 rounded-2xl p-8 hover:border-red-400 hover:shadow-xl transition-all duration-300"
              style={{ boxShadow: "0 2px 16px 0 rgba(0,0,0,0.06)" }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: "#fff0f0" }}
              >
                <site.icon size={28} style={{ color: "#CC312F" }} />
              </div>

              {/* Tag */}
              <span
                className="inline-block text-xs font-semibold uppercase tracking-wider mb-3 px-2 py-0.5 rounded"
                style={{ color: "#E94F1D", background: "#fff5f0" }}
              >
                {site.tag}
              </span>

              {/* Title */}
              <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                {site.brand}
              </h2>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                {site.desc}
              </p>

              {/* CTA */}
              <span
                className="inline-flex items-center gap-2 font-display font-semibold text-sm group-hover:gap-3 transition-all duration-200"
                style={{ color: "#CC312F" }}
              >
                Enter Site <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Bottom bar */}
    <footer
      className="w-full text-center text-xs text-white py-4 px-6"
      style={{ backgroundColor: "#383445" }}
    >
      © {new Date().getFullYear()} Industrial Showreel Kit &nbsp;·&nbsp; Demo Presentation Only
    </footer>

  </div>
);

export default Index;
