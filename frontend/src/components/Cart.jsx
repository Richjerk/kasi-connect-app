export default function Cart({
  cart,
  placeOrder,
  businessPhone = "27712345678"
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const orderViaWhatsApp = () => {
    const lines = cart.map(
      (item) =>
        `${item.name} x ${item.quantity} = R${
          item.price * item.quantity
        }`
    );

    const message = `
🛒 *New Kasi Connect Order*

${lines.join("\n")}

💰 Total: R${total}

Please confirm delivery time.
    `;

    const url = `https://wa.me/${businessPhone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>🛒 Cart</h3>

      {cart.length === 0 && <p>No items yet</p>}

      {cart.map((item) => (
        <div key={item._id}>
          {item.name} x {item.quantity} = R
          {item.price * item.quantity}
        </div>
      ))}

      <h4>Total: R{total}</h4>

      <button onClick={placeOrder}>
        Place Normal Order
      </button>

      <button
        onClick={orderViaWhatsApp}
        style={{
          marginLeft: "10px",
          background: "green",
          color: "white",
          border: "none",
          padding: "10px",
          cursor: "pointer"
        }}
      >
        Order via WhatsApp
      </button>
    </div>
  );
}