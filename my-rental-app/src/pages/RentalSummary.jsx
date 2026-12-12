import {useLocation, useNavigate} from "react-router-dom";

function RentalSummary() {
    const location = useLocation();
    const navigate = useNavigate();
    const car = location.state?.selectedCar;
    if (!car) {
        return <p>no car selected. please go back and select a car.</p>
    }
    
    return (
    <div>
      <h1>Rental Summary</h1>
      <button onClick={() => navigate(-1)}>
  Go Back
</button>
      <p>Selected car: {car.name}</p>
        <p>Price: {car.price}</p>
        <p>Category: {car.category}</p>
        <p>Fuel: {car.fuel}</p>
        <p>Passengers: {car.passengers}</p>
        <img 
        src={car.image} 
        alt={car.name}
          className="w-64 h-40 object-contain"
        />
        <p>Slash Price: {car.slash_price}</p>
    </div>
  );
}

export default RentalSummary;