import CarCard from "./CarCard";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function Recommended({searchTerm}) {
  const navigate = useNavigate();
  const [visibleCars, setVisibleCars]= useState(4)
 const { data: cars, loading, error } = useFetch(
  `${import.meta.env.VITE_API_URL}/cars`
);

  

  if (loading) {
    return <p>Loading cars...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  const filteredCars = cars.filter((car) =>
  car.name.toLowerCase().includes(searchTerm.toLowerCase())
);

  function handleRent(car) {
  navigate("/rental-summary", {
    state: { selectedCar: car }
  });
}


  

   

          const carsElements = filteredCars.slice(0, visibleCars).map((car, index) => {
              return (
                <CarCard 
                  onRent={() => handleRent(car)}
                  key={car.id}
                  name={car.name}
                  price={car.price}
                  category={car.category}
                  fuel={car.fuel}
                  passengers={car.passengers}
                  image={car.image}
                  slash_price={car.slash_price}
                />
              );
            });

   
    
    return (
        <section className="popular-cars grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 md:p-6 max-w-7xl mx-auto ">

            {/* popular car header */}
            <div className="flex justify-between items-center col-span-full">
            <h2 className="text-sm font-medium text-slate-400">Recommendation car</h2>
            </div>

                      {carsElements}

            
           

        
           


           

             {/* more cars section */}
<div className="relative flex justify-center items-center mt-8 mb-4 col-span-full">

  <button
    onClick={() => setVisibleCars(visibleCars + 4)}
    type="button"
    className="bg-blue-500 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-sm cursor-pointer "
  >
    Show more car
  </button>

  <span className="absolute right-0 text-sm text-slate-400">
    120 Car
  </span>

</div>




        </section>

       




        

        

    )
}



export default Recommended;