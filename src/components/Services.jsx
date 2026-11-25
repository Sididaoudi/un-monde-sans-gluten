
import restaurants from "../Data/Restaurants";
import hotels from "../Data/Hotels";
import bakeries from "../Data/Bakeries";
import pizzerias from "../Data/Pizzerias";
import ProductCard from "../components/ProductCard";
import { useState } from "react";



function Services() {
  // variable d'état local
  // au début j'affiche uniquement les restaurants
  const [productDisplay, setProductDisplay] = useState("restaurant");


  let allProducts = [...restaurants, ...hotels, ...bakeries, ...pizzerias]; // je fais une copie de mes tableaux

  let productByAlphabeticOrber = allProducts.filter((product) => product.categories.includes(productDisplay));

  return (
    <section className="w-full bg-sombre py-32 overflow-hidden">
      {/* Div container */}
      <div className="w-full z-10 relative px-4 flex items-center justify-center flex-col gap-4">
        <div className="flex flex-col gap-4 text-creme">
          <h2 className=" text-4xl font-bold  text-center">
            Les adresses incontournables
          </h2>
          <p className="text-center">Les mieux notés par la communauté</p>
        </div>

        {/*class="most__search__tab" */}
        <div className="text-center border-b-2 border-solid border-[#e1e1e1] mb-12">
          <ul className="flex flex-wrap pl-0 mb-0 text-creme">
            <li className="mb-0 mr-10">
              <button
                onClick={() => setProductDisplay("restaurant")}
                className="cursor-pointer"
              >
                <span
                  className={
                    productDisplay === "restaurant"
                      ? "  left-0 bottom-0 text-[#F23250] "
                      : "mr-1"
                  }
                >
                  Restaurants
                </span>
              </button>
            </li>

            <li className="mb-0 mr-10">
              <button
                onClick={() => setProductDisplay("pizzeria")}
                className="cursor-pointer"
              >
                <span
                  className={
                    productDisplay === "pizzeria"
                      ? " cursor-pointer left-0 bottom-0 text-red-500  font-semibold"
                      : "mr-1"
                  }
                >
                  Pizzeria
                </span>
              </button>
            </li>
            <li className="mb-0 mr-10">
              <button
                onClick={() => setProductDisplay("boulangerie")}
                className="cursor-pointer"
              >
                <span
                  className={
                    productDisplay === "boulangerie"
                      ? " cursor-pointer left-0 bottom-0 text-red-500  font-semibold"
                      : "mr-1 cursor-pointer"
                  }
                >
                  Boulangeries
                </span>
              </button>
            </li>
            <li className="mb-0 mr-10">
              <button
                onClick={() => setProductDisplay("hotels")}
                className="cursor-pointer"
              >
                <span
                  className={
                    productDisplay === "hotels"
                      ? "cursor-pointer left-0 bottom-0 text-red-500  font-semibold"
                      : "mr-1 "
                  }
                >
                  Hôtels
                </span>
              </button>
            </li>
          </ul>
        </div>

        {/*class="tab-content" */}
        <div>
          {/* tab-pane active*/}
          <div role="tabpanel" className="">
            {/* class="row" */}
            <div>
              <ul className="max-w-7xl  mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer">
                {productByAlphabeticOrber.slice(0, 6).map((product) => (
                  <li key={product.id}>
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
                      Tags={product.Tags}
                      city={product.city}
                      openingHours={product.openingHours}
                      categories={product.categories}
                      category={productDisplay}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
