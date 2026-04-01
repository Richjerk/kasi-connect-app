import { useEffect, useState } from "react";
import axios from "axios";

export default function AIRecommendations({ location }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!location) return;

    const fetchSuggestions = async () => {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/recommendations", {
        params: { lat: location.lat, lng: location.lng }
      });
      setSuggestions(res.data);
      setLoading(false);
    };

    fetchSuggestions();
  }, [location]);

  if (loading) return <p>Loading recommendations...</p>;

  return (
    <div>
      <h3>Nearby Spaza Shops & Food</h3>
      <ul>
        {suggestions.map(b => (
          <li key={b._id}>{b.name} - {b.address}</li>
        ))}
      </ul>
    </div>
  );
}