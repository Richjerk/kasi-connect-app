import { useState } from "react";
import axios from "axios";

function RegisterBusiness({ location }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    phone: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/businesses`), {
        ...form,
        location,
      });

      alert("✅ Business registered successfully");

      setForm({
        name: "",
        category: "",
        phone: "",
      });
    } catch (err) {
      console.error(err);
      alert("❌ Failed to register business");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>🏪 Register Township Business</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Business Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
          required
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="WhatsApp Number"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
          required
        />
        <br />
        <br />

        <button type="submit">✅ Register Business</button>
      </form>
    </div>
  );
}

export default RegisterBusiness;