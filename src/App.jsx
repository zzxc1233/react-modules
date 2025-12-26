import "./App.css";
import { Header } from "./components/header.jsx";
import { MainContent } from "./components/main-content.jsx";
import { ProductSection } from "./components/production-section.jsx";
import { FAQ } from "./components/faq.jsx";
import { Footer } from "./components/footer.jsx";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
