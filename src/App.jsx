import "./css/App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import Prise from "./components/Prise";
import Footer from "./components/Footer";
import Cards from "./components/Cards";

function App() {
  return (
    <div>
      <Header />
      <Main />
      <Cards />
      <Prise />
      <Footer />
    </div>
  );
}

export default App;
