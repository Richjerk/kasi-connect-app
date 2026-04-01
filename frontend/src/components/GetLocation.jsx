function GetLocation({ setLocation }) {
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error(error);
        alert("Failed to get location");
      }
    );
  };

  return (
    <button
      onClick={getUserLocation}
      style={{
        padding: "10px 15px",
        border: "none",
        borderRadius: "8px",
        background: "#2563eb",
        color: "white",
        cursor: "pointer",
        marginBottom: "20px",
      }}
    >
      📍 Get My Location
    </button>
  );
}

export default GetLocation;