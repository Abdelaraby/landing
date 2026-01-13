import Header from "./components/Header";
import Landing from "./components/Landing";
import About from "./components/About";
import Cards from "./components/Cards";
import Inspiration from "./components/Inspiration";
import Hotels from "./components/Hotels";
import Popular from "./components/Popular";
import Footprint from "./components/Footprint";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="">
        <div className="container mx-auto">
          <Header />
          <Landing />
          <About />
          <Cards />
          <Inspiration />
          <Hotels />
          <Popular />
          <Footprint />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
