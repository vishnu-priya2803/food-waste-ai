function FoodCard({food}) {

  return (
    <div
      style={{
        border:"1px solid gray",
        borderRadius:"10px",
        padding:"20px",
        margin:"20px",
        width:"300px"
      }}
    >

      <h3>{food.name}</h3>

      <p>Quantity : {food.quantity}</p>

      <p>Expiry : {food.expiry}</p>

      <p>Location : {food.location}</p>

      <button>Request Food</button>

    </div>
  );
}

export default FoodCard;