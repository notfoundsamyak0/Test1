import { motion } from "framer-motion";
import bgImage from "../path/to/Green Silk Wallpaper Iphone.jpg"; // adjust path as needed

export default function HomePage() {
  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center text-center px-6"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Google Fonts for rich typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400..900&display=swap');

        .gold-text {
          background: linear-gradient(270deg, #FFD54A, #F6C72E, #FFB300, #FFD54A);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: waveFlow 8s ease infinite;
        }

        @keyframes waveFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* Full-page silk background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url(/green-silk.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Soft dark overlay for contrast */}
      <div className="absolute inset-0 -z-10 bg-black/40" />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <h1 className="text-7xl md:text-9xl font-extrabold tracking-widest drop-shadow-xl uppercase [font-family:'Cinzel',serif] gold-text">
          FALKON
        </h1>
        <p className="mt-6 text-xl md:text-3xl text-neutral-200 max-w-3xl mx-auto italic leading-relaxed [font-family:'Playfair_Display',serif]">
          Where Old Money Sophistication Meets Modern Street Style
        </p>
        <div className="mt-10 flex gap-6 justify-center">
          <button className="px-10 py-3 rounded-2xl bg-white text-black text-lg md:text-xl font-semibold shadow-xl hover:bg-neutral-200 transition uppercase tracking-wide [font-family:'Cinzel',serif]">
            Shop Now
          </button>
          <button className="px-10 py-3 rounded-2xl border border-white text-white text-lg md:text-xl font-semibold hover:bg-white hover:text-black transition uppercase tracking-wide [font-family:'Cinzel',serif]">
            Explore Collection
          </button>
        </div>
      </motion.div>
    </div>
  );
}
