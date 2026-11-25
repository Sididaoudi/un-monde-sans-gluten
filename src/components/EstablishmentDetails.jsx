// ce composant s'occupe de dessiner  la "carte" d'un produit

import { useParams } from "react-router-dom";
import restaurants from "../Data/Restaurants";
import bakeries from "../Data/Bakeries";
import pizzerias from "../Data/Pizzerias";
import hotels from "../Data/Hotels";
import Container from "../components/Container";
import { FaArrowRight } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { FaTag } from "react-icons/fa6";
import { MdOutlineEuroSymbol } from "react-icons/md";

import { MapContainer, TileLayer, Marker, Popup} from "react-leaflet";

function EstablishmentDetails() {
  /*
        J'utilise params l'outil qui permet de lire

        l'URL actuelle et de récupérer l'ID du produit sur lequel 

        je me trouve
    */
  let params = useParams();

  /*
        Je créer une variable qui permet d'afficher le restaurant

        sur lequel j'ai cliqué, currentRestaurant prends comme valeur

        mon tableau restaurants, puis j'applique find, qui permet 

        de trouver le restaurant, en paramètre je mets le nom "restaurant"

        Pour chaque restaurant je vérifie que l'ID du restaurant est égale

        à l'ID qui se trouve dans l'URL
    */

  let allProducts = [...restaurants, ...bakeries, ...pizzerias, ...hotels];

  // find = son seul rôle est de chercher un élément dans un tableau.
  let currentProduct = allProducts.find(
    (product) => Number(product.id) === Number(params.id),
  );

  // Si le produit n'existe pas, le code s'arrête
  // si currentProduct est une valeur considérée comme fausse.
  if (!currentProduct) {
    return (
      <main className="max-w-2xl mx-auto p-5 text-center">
        <p className="text-xl font-bold ">
          Ce produit n'existe pas
        </p>
      </main>
    );
  }


  console.log(currentProduct.openingHours);

  return (
    <main className="flex flex-col gap-12 mb-16">
      {/* Header = Hero */}
      <header className="mt-6">
        <Container>
          <img
            src={`${import.meta.env.BASE_URL}${currentProduct.img}`}
            alt={currentProduct.name}
            className="aspect-3/2 object-cover rounded-md w-full lg:aspect-16/9"
          />
          <div className="flex flex-col gap-2 mt-5">
            <h1 className="font-extrabold leading-[1.3] text-2xl">
              {currentProduct.name}
            </h1>
            <span className="inline-flex items-center text-base gap-2">
              <FaTag className="text-red-400" />
              {`${currentProduct.categories.join(" • ")} `}
            </span>
          </div>

          <div className="flex flex-col gap-2 mt-5">
            <p className="font-bold text-base flex items-center gap-2">
              <LuMapPin />
              {currentProduct.address} {currentProduct.zipCode}{" "}
              {currentProduct.city}
            </p>
            <p className="text-base flex items-center gap-2">
              <MdOutlineEuroSymbol />
              {currentProduct?.minPrice} - {currentProduct?.maxPrice} €
            </p>
          </div>

          <a
            href={currentProduct.website}
            className="group mt-5 inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lien vers l'établissement{" "}
            <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1 " />
          </a>
        </Container>
      </header>

      {/* Section */}
      <section>
        <Container>
          <h2 className="font-extrabold leading-[1.3] text-xl mb-4">
            Informations pratiques
          </h2>
          {/* Grid Elle organise les blocs Horaires et Localisation et gère l'espace entre eux. Elle n'est pas le conteneur de la carte elle-même. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 ">
            {/* Div localisation. */}
            <div className="lg:col-start-2 lg:col-span-2 p-3 rounded-md border border-gray-200 ">
              <h3 className="font-medium leading-[1.2] text-base">
                Localisation
              </h3>
              {/*Div dédiée à la carte */}
              <div className="h-[256px] md:h-[288px] lg:h-[320px] w-full overflow-hidden rounded-md">
                <MapContainer
                  className="h-full w-full"
                  center={[currentProduct.latitude, currentProduct.longitude]}
                  zoom={13}
                  scrollWheelZoom={false}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <Marker
                    position={[
                      currentProduct.latitude,
                      currentProduct.longitude,
                    ]}
                  >
                    <Popup>{currentProduct.name}</Popup>
                  </Marker>
                </MapContainer>
              </div>
              {/*Fin de la Div dédiée à la carte */}
            </div>
            {/*Fin de la Div localisation. */}
            <div className="lg:col-start-1 lg:row-start-1 p-3  rounded-md border border-gray-200 gap-4">
              <h3 className="font-medium leading-[1.2] text-base">
                Heures d'ouverture
              </h3>

              <ul className="flex flex-col gap-2">
                {currentProduct.openingHours.map((label) => (
                  <li key={label.label} className="mt-2">
                    {label.label}

                    {label.hours.length > 0 ? (
                      label.hours.map((hour) => (
                        <span key={hour.open} className="flex mt-2">
                          {hour.open.replace(":00", "h")} à{" "}
                          {hour.close.replace(":00", "h")}
                        </span>
                      ))
                    ) : (
                      <span> Fermé</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="flex">
        <Container>
          <h2 className="font-extrabold leading-[1.3] text-xl mb-4">Menu</h2>
          <p>
            {currentProduct.menuUrl && (
              <a href={currentProduct.menuUrl} target="_blank" rel="noreferrer">
                Consulter la carte
              </a>
            )}
          </p>
        </Container>
      </section>

      <section className="flex flex-col gap-2">
        <Container>
          <h2 className="font-extrabold leading-[1.3] text-xl mb-4">
            Description de l'établissement
          </h2>
          <p>{currentProduct.about}</p>
        </Container>
      </section>

      {/* <section>
        <Container>
          <h2 className="font-extrabold leading-[1.3] text-xl mb-4">
            {reviewsForCurrentEstablishment.length} avis
          </h2>
          <ul className="flex flex-col gap-5 ">
            {reviewsForCurrentEstablishment.map((review) => (
              <li key={review.id}>
                <article className="flex flex-col gap-3 border-b-[0.0625rem] border-solid border-[#d8d9db]  w-full">
                  <div className="flex items-center gap-2">
                    <div className="shrink-0 w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center">
                      {review.firstName.substring(0, 1)}
                    </div>
                    <h3> {review.firstName}</h3>
                  </div>

                  <div className="flex items-center gap-2 ">
                    <div className="flex space-x-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <div key={i} className="">
                          {i < review.note ? (
                            <FaStar className="text-[#da3743]" />
                          ) : (
                            <CiStar className="text-[#77797e]" />
                          )}
                        </div>
                      ))}
                    </div>

                    <p>Publié le {review.reviewDate}</p>
                  </div>
                  <p className="leading-[24px]">{review.review}</p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section> */}
    </main>
  );
}

export default EstablishmentDetails;
