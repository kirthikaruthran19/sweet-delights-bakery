import "./RecommendedProducts.css";

function RecommendedProducts({
  addRecommendedItem,
}) {

  const products = [
    {
      id: 101,
      name: "Premium Candles",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300",
    },
    {
      id: 102,
      name: "Party Popper",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300",
    },
    {
      id: 103,
      name: "Greeting Card",
      price: 80,
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300",
    },
  ];

  return (
    <div className="recommended-section">

      <h2>
        Frequently Bought Together
      </h2>

      <div className="recommended-grid">

        {products.map((item) => (

          <div
            className="recommended-card"
            key={item.id}
          >

            <img
              src={item.image}
              alt={item.name}
            />

            <div className="recommended-info">

              <h4>
                {item.name}
              </h4>

              <p>
                ₹{item.price}
              </p>

            </div>

            <button
              onClick={() =>
                addRecommendedItem(
                  item
                )
              }
            >
              Add
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RecommendedProducts;