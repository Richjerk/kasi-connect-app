import { useEffect, useState } from "react";
import axios from "axios";

export default function MenuView({ businessId, onAddToCart }) {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/menu/${businessId}`)
      .then(res => setMenu(res.data));
  }, [businessId]);

  return (
    <div>
      <h3>Menu</h3>

      {menu.map(item => (
        <div key={item._id} style={{ borderBottom: "1px solid #ccc" }}>
          <p><strong>{item.name}</strong></p>
          <p>R{item.price}</p>

          <button onClick={() => onAddToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}