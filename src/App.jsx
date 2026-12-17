import { useState } from "react";
import Hero from "./sections/Hero";
import ServicesHero from "./sections/ServicesHero";
import SchemesShowcase from "./sections/SchemesShowcase";
import BusinessSuchnaHero from "./sections/BusinessSuchnaHero";
import SuccessStoriesPage from "./sections/SuccessStoriesPage";
import ContactPage from "./sections/ContactPage";
import DigitalMarketingPage from "./sections/DigitalMarketingPage";
import InsideGrowthoraPage from "./sections/InsideGrowthoraPage";
import UpdatesTicker from "./sections/UpdatesTicker";

import "./App.css";

function App() {
  const [currentTab, setCurrentTab] = useState("inside");

  return (
    <main>
      {/* Sleek Hero Switcher Bar to easily test & present all heroes */}
      <div className="hero-switcher">
        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "home" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("home")}
        >
          Home Hero
        </button>

        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "services" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("services")}
        >
          Services Hero ✨
        </button>

        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "schemes" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("schemes")}
        >
          Schemes Hero
        </button>

        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "suchna" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("suchna")}
        >
          Business Suchna
        </button>

        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "success" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("success")}
        >
          Success Stories
        </button>

        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "contact" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("contact")}
        >
          Contact
        </button>

        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "digital" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("digital")}
        >
          Digital Marketing
        </button>
        <button
          type="button"
          className={`hero-switch-btn ${currentTab === "inside" ? "is-active" : ""}`}
          onClick={() => setCurrentTab("inside")}
        >
          Inside Growthora
        </button>
      </div>

      {currentTab === "home" && <Hero />}
      {currentTab === "services" && <ServicesHero />}
      {currentTab === "schemes" && <SchemesShowcase />}
      {currentTab === "suchna" && <BusinessSuchnaHero />}
      {currentTab === "success" && <SuccessStoriesPage />}
      {currentTab === "contact" && <ContactPage />}
      {currentTab === "digital" && <DigitalMarketingPage />}
      {currentTab === "inside" && <InsideGrowthoraPage />}

      {currentTab !== "schemes" &&
        currentTab !== "digital" &&
        currentTab !== "success" &&
        currentTab !== "contact" &&
        currentTab !== "inside" && (
        <UpdatesTicker variant={currentTab === "suchna" ? "suchna" : "default"} />
      )}
    </main>
  );
}

export default App;
