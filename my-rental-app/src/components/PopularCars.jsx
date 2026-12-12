import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import cars from "../data/cars"


function PopularCars({searchTerm}) {
    const navigate = useNavigate();
    const filteredCars = cars.filter((car) =>
  car.name.toLowerCase().includes(searchTerm.toLowerCase())
);
    function handleRent(car){
        navigate("/rental-summary", 
            { state: { car } 
            });
    }

  
           const carsElements = filteredCars.map((car, index) => {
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
                )
           })


    return (
        <section className="popular-cars grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 md:p-6 max-w-7xl mx-auto">
            {/* popular car header */}
            <div className="flex justify-between items-center col-span-full">
            <h2 className="text-sm font-medium text-slate-400">Popular Car</h2>
           <button
  onClick={() => navigate("/all-popular-cars")}
  className="text-blue-600 hover:text-blue-700 cursor-pointer"
>
  View All
</button>
            </div>

            {/* popular car cards */}
          

              {carsElements}

            
        </section>
    );
}

export default PopularCars;