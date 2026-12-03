import restaurants from "../Data/Restaurants";
import bakeries from "../Data/Bakeries";
import hotels from "../Data/Hotels";
import pizzeria from "../Data/Pizzerias";
import ProductCard from "../components/ProductCard";

function MostPopularCategories() {
  let allProducts = [...restaurants, ...bakeries, ...hotels, ...pizzeria];


  let allRestaurants = [...restaurants];

  let restaurantDisplay = allRestaurants;

  let numberofRestaurant = restaurantDisplay.length;


  let allBakeries = [...bakeries];

  let bakeriesDisplay = allBakeries;

  let numberofBakeries = bakeriesDisplay.length;


  let allPizzeria = [...pizzeria];

  let pizzeriaDisplay = allPizzeria;

  let numberofPizzeria = pizzeriaDisplay.length;

  let allHotels = [...hotels];

  let hotelsDisplay = allHotels;

  let numberofHotels = hotelsDisplay.length;
  return (
    <section className=" bg-[#F8F8F7] overflow-hidden py-32 ">
      {/* Div container */}
      <div className="max-w-[960px] z-10 relative flex items-center justify-center mx-auto flex-col">
        <div className="mb-10">
          <h2 className="text-black text-4xl font-bold mb-10 text-center">
            Les catégories les plus populaires
          </h2>
        </div>

        {/* class="categories__item__list"*/}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center w-full">
          {/*categories__item */}
          <div className="bg-white shadow-md text-center  rounded-md pt-10 pb-4  ">
            <img
              src={`${import.meta.env.BASE_URL}categories/cat-2.png`}
              alt="Restaurant"
              className="h-20 w-20 mx-auto"
            />
            <h5 className="font-bold text-[#323232] mt-5 mb-1">Restaurants</h5>
            <span className="text-sm font-semibold text-[#707070]">
              {numberofRestaurant}
            </span>
          </div>
          <div className="bg-white shadow-md text-center  rounded-md pt-10 pb-4 ">
            <img
              src={`${import.meta.env.BASE_URL}categories/boutique.png`}
              alt="Boulangerie"
              className="h-20 w-20 mx-auto"
            />
            <h5 className="font-bold text-[#323232] mt-5 mb-1">Boulangeries</h5>
            <span className="text-sm font-semibold text-[#707070]">
              {numberofBakeries}
            </span>
          </div>

          <div className="bg-white shadow-md text-center rounded-md pt-10 pb-4 ">
            <img
              src={`${import.meta.env.BASE_URL}categories/cat-5.png`}
              alt="Magasins"
              className="h-20 w-20 mx-auto"
            />
            <h5 className="font-bold text-[#323232] mt-5 mb-1">Magasins</h5>
            <span className="text-sm font-semibold text-[#707070]">
              10 Magasins
            </span>
          </div>

          <div className="bg-white shadow-md text-center rounded-md pt-10 pb-4">
            <img
              src={`${import.meta.env.BASE_URL}categories/pizzeria.png`}
              alt="Pizzeria"
              className="h-20 w-20 mx-auto"
            />
            <h5 className="font-bold text-[#323232] mt-5 mb-1">Pizzeria</h5>
            <span className="text-sm font-semibold text-[#707070]">
              {numberofPizzeria}
            </span>
          </div>

          <div className="bg-white shadow-md text-center rounded-md pt-10 pb-4">
            <img
              src={`${import.meta.env.BASE_URL}categories/cat-3.png`}
              alt="Hôtels"
              className="h-20 w-20 mx-auto"
            />
            <h5 className="font-bold text-[#323232] mt-5 mb-1">Hôtels</h5>
            <span className="text-sm font-semibold text-[#707070]">
              {numberofHotels}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MostPopularCategories;
