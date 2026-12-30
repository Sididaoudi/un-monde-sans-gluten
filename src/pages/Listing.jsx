// Listing décide quels établissements doivent être affichés.

import restaurants from "../Data/Restaurants";
import bakeries from "../Data/Bakeries";
import hotels from "../Data/Hotels";
import pizzeria from "../Data/Pizzerias";
import stores from "../Data/Stores";
import ProductCard from "../components/ProductCard";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

// la map 
import { MapContainer, TileLayer, Marker, Popup} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Slider } from "radix-ui";

import { FaFilter } from "react-icons/fa";

  // je créer ma variable allProducts qui prends comme valeur toutes mes données

  const allProducts = [...restaurants, ...bakeries, ...hotels, ...pizzeria, ...stores];

function Listing() {
  const [searchParams] = useSearchParams();
  const paramsCity = searchParams.get("city");
  const paramsCategory = searchParams.get("categories"); // ici mettre "categories" comme dans l'URL

  // select par ville, donc pour remplir le select, il faut que je récupère toutes les villes qui existent dans mon fichier
  const [selectedCity, setSelectedCity] = useState("");
  let productsDisplay = allProducts; // variable productsDisplay, elle contient tous les produits (restaurants, pizzeria etc...)

  // si le paramètre category existe, si la catégorie existe
  productsDisplay = allProducts.filter(
    // je parcours mon tableau qui contient tous les établissements afin de ne conserver que ceux qui correspondent à la catégorie recherchée.
    (
      product, // product représente l'établissement que filter() est en train d'examiner.
    ) =>
      (product.categories.includes(paramsCategory) || !paramsCategory) &&
      ((paramsCity || selectedCity).toLowerCase() ===
        product.city.toLowerCase() ||
        (!paramsCity && !selectedCity)),
  );

  // // je récupère toutes les villes qui existent dans mon fichier, avec filtre je pense
  // const cityOptions = allProducts.filter((product) => product.city.toLowerCase() );

  // Extraire uniquement la propriété city de chaque objet de mon tableau : map
  const cities = allProducts.map((city) => city.city); // cities = noms originaux avec majuscules et accents

  // Nettoyer chaque nom de ville (enlever les espaces inutiles autour et uniformiser les majuscules/minuscules si tes données ne sont pas strictes).
  const citiesOptions = cities.map((city) => city.toLowerCase().trim()); // citiesOptions les mêmes villes, mais nettoyées et uniformisées.

  // Retirer les doublons
  const cityWithtoutDuplicates = [...new Set(citiesOptions)];

  // Set vide avant le filtrage
  const mySet = new Set();

  const optionsCities = cities.filter((city, index) => {
    if (mySet.has(citiesOptions[index])) return false; // Vérifier si la ville normalisée existe déjà avec mySet.has(...).
    // Si elle existe déjà : retourner false pour éléminer le doublon

    // Si elle n'existe pas : l'ajouter avec mySet.add(...)
    mySet.add(citiesOptions[index]);

    return true;
    // retourner true pour conserver la ville originale
  });

  // Remettre au propre l'affichage si nécessaire (par exemple, remettre la première lettre en majuscule) et trier par ordre alphabétique
  // const optionsCities = cityWithtoutDuplicates.sort((a, b) => a.localeCompare(b, "fr"));

  // compte le nombre de restaurants boulangeries etc...
  const numberOfProducts = productsDisplay.length;

  // filtre par ville, nom et services

  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const [services, setServices] = useState([]);

  productsDisplay = allProducts.filter(
    (product) =>
      // Si aucune ville n'as été chosiie
      // OU une ville a été choisie
      (!city || product.city.toLowerCase().includes(city.toLowerCase())) &&
      // aucun nom n'a été saisi OU
      (!name || product.name.toLowerCase().includes(name.toLowerCase())) &&
      // aucun service n'a été sélectionné OU
      (!services.length ||
        services.some((service) => product.services.includes(service))),
  );

  return (
    <section className=" mt-[160px] lg:min-h-[calc(100vh-160px)] bg-[#0B0C0B] ">
      {/*Div container */}
      <div className=" z-10 lg:h-full  grid grid-cols-1 lg:grid-cols-12  mx-auto  gap-4">
        <aside className="col-span-1 lg:col-span-2  w-full p-5 h-full bg-[#FAFAFA] flex flex-col gap-4 ">
          {/*filter__title */}
          <div className="flex gap-2 align-middle">
            <FaFilter />
            <h5> Filter</h5>
          </div>
          {/*filter__search */}
          <div className="">
            <input
              type="search"
              name=""
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="votre recherche"
              id=""
              className="border-b-2 border-solid border-[#f7f7f7] focus:outline-none focus:border-transparent"
            />
          </div>

          {/* filter__location */}
          <div>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ville"
              className="border-b-2 border-solid border-[#f7f7f7] focus:outline-none focus:border-transparent"
            />
          </div>

          <label>
            <select
              name=""
              id=""
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value={""}>Choisissez une ville</option>
              {
                // je parcours mon tableau optionsCities avec map
                optionsCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))
              }
            </select>
          </label>

          <div className="relative flex items-center w-full">
            <Slider.Root className="relative flex items-center select-none touch-none w-full h-5">
              <Slider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-gray-200">
                <Slider.Range className="absolute h-full bg-[#F03250]" />
              </Slider.Track>
              <Slider.Thumb className="block h-4 w-4 rounded-full bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer" />
            </Slider.Root>
          </div>

          {/* filter__radius */}
          <div>
            <p>Distance :</p>

            {/*class="price-range-wrap" */}
            <Slider.Root className="relative flex items-center select-none touch-none w-full h-5">
              <Slider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-gray-200">
                <Slider.Range className="absolute h-full bg-[#F03250]" />
              </Slider.Track>
              <Slider.Thumb className="block h-4 w-4 rounded-full bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer" />
            </Slider.Root>
          </div>

          {/* filter__radius */}
          <div>
            <p>Prix:</p>

            {/*class="price-range-wrap" */}
            <Slider.Root className="relative flex items-center select-none touch-none w-full h-5">
              <Slider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-gray-200">
                <Slider.Range className="absolute h-full bg-[#F03250]" />
              </Slider.Track>
              <Slider.Thumb className="block h-4 w-4 rounded-full bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer" />
            </Slider.Root>
          </div>

          {/*filter__tags */}
          <div className="flex flex-col gap-3">
            <h6>Tags</h6>
            <label htmlFor="wifi" id="wifi" className="flex gap-4">
              <input type="checkbox" />
              Wifi gratuit
            </label>
            <label htmlFor="best-rates" id="best-rates" className="flex gap-4">
              <input type="checkbox" />
              Les mieux notés
            </label>
          </div>

          {/*btns */}
          <div className="flex flex-col gap-2">
            <button className=" h-14 border-none font-bold bg-[#f03250] cursor-pointer text-white uppercase px-8">
              Filtrer
            </button>
            <button className=" h-14 border-none font-bold bg-[#F2F2F2] cursor-pointer  uppercase text-black px-8">
              Tout réinitialiser
            </button>
          </div>
        </aside>

        {/* 2. Colonne centrale : Titre fixe + Liste scrollable */}
        <div
          style={{ width: "100%", height: "100%" }}
          className="lg:col-span-7 col-span-1 h-full "
        >
          <section className=" flex flex-col lg:h-full lg:min-h-0 bg-[#0B0C0B] p-4">
            {/* Titre fixe qui ne bouge pas */}
            {/*class="listing__text__top__left" */}
            <div className="flex justify-between items-center mb-3 shrink-0">
              <h5 className="text-[#EFE7D2] font-bold text-lg">
                Etablissements
              </h5>
              <span className="text-sm text-[#EFE7D2]">
                {numberOfProducts} {paramsCategory}
              </span>
            </div>
            {/* Zone scrollable uniquement pour les cartes */}
            <div className="flex-1 lg:overflow-y-auto pr-2 lg:min-h-0 ">
              <ul className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 cursor-pointer">
                {productsDisplay.map((product) => (
                  <li key={product.slug}>
                    <ProductCard
                      id={product.id}
                      slug={product.slug}
                      img={product.img}
                      name={product.name}
                      logoCategory={product.logoCategory}
                      minPrice={product.minPrice}
                      maxPrice={product.maxPrice}
                      tel={product.tel}
                      address={product.address}
                      tags={product.tags}
                      categories={product.categories}
                      openingHours={product.openingHours}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <div className="border-2  w-full h-[400px] lg:h-full border-blue-300 col-span-1 lg:col-span-3">
          <MapContainer
            className="h-full w-full"
            center={[48.8795507, 2.294822]}
            zoom={13}
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {/* Je map pour afficher les restaurants sur la map */}
            {productsDisplay.map((restaurant) => (
              <Marker
                key={restaurant.id}
                position={[restaurant.latitude, restaurant.longitude]}
              >
                <Popup>{restaurant.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
      {/*Fin de la Div container */}
    </section>
  );
}

export default Listing;
