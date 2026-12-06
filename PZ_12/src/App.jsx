

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <ProductList />
        <About />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}

export default App;