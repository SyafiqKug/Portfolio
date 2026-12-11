import React from "react";
import { useLanguageMode } from "@/portfolio/language";

const Footer: React.FC = () => {
  const isMalay = useLanguageMode() === "ms";

  return (
    <footer className="bg-gray-800 text-white py-0.5">
      <div className="container mx-auto text-center">
        <div className="text-xs">© {new Date().getFullYear()} Muhammad Syafiq Bin Abd Razak. {isMalay ? "Hak Cipta Terpelihara." : "All Rights Reserved."}</div>
      </div>
    </footer>
  );
};

export default Footer;
