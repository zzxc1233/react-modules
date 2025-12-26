import "./App.css";
import { Provider } from "./components/ui/provider"

import Header from "./components/header";
import MainContent from "./components/MainContect";
import ProductSection from "./components/ProductSection";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <Provider>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </Provider>
  );
}

export default App;
