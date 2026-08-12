import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Categories } from "./components/Categories";
import { B2BSection } from "./components/B2BSection";
import { ShowcaseStrip } from "./components/ShowcaseStrip";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-alfa-paper">
      <Header />
      <main>
        <Hero />
        <Categories />
        <B2BSection />
        <ShowcaseStrip />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
