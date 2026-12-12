import cars from "../data/cars";
import CarCard from "../components/CarCard";
import { useNavigate } from "react-router-dom";

function AllPopularCars() {
  const navigate = useNavigate();
  function handleRent(car) {
  navigate("/rental-summary", {
    state: { car }
  });
}

    const carsElements = cars.map((car, index) => {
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
  <div>
    <h1>All Popular Cars</h1>

    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
      {carsElements}
    </section>
  </div>
);
}    


export default AllPopularCars;