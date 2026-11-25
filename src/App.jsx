// import des composants
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Accueil from './pages/Accueil';
import Navbar from './components/Navbar';
import Listing from './pages/Listing';
import EstablishmentDetails from "./components/EstablishmentDetails";
import Footer from "./components/Footer";

function App() {


  return (
    // BrowserRouter engloble toute la structure
    <BrowserRouter
      basename={import.meta.env.PROD ? "/un-monde-sans-gluten/" : ""}
    >
      {/* Appel du composant Navbar */}
      <Navbar />

      {/* Routes = permet d'analyser l'URL actuelle
        et de chercher dans sa liste quelle route 
        correspond
      */}
      <Routes>
        {/* Route = permet de définir le chemin des liens */}
        <Route path="/" element={<Accueil />}></Route>
        {/* Route Dynamique = utiliser ":" car ils permettent de 
          "capturer" ce qui se trouve après le slash en lui donnant 
          le nom "id"
        */}

        {/* Tous les établissements */}
        <Route path="/listes" element={<Listing />}></Route>

        {/* Toutes les catégories*/}
        <Route path="/listes/:categories" element={<Listing />}></Route>


        {/* Toutes les catégories d'une ville, pour la catégorie ça peut être restaurant, pizzeria, boulangeries, ou magasins à la place de :category, idem pour la ville*/}
        <Route path="/listes/:categories/:city" element={<Listing />}></Route>

        <Route
          path="/:categories/:id/:slug"
          element={<EstablishmentDetails />}
        ></Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;