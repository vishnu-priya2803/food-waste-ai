// ==========================================
// Calculate Distance Between Two Locations
// Haversine Formula
// ==========================================

const calculateDistance = (
  lat1,
  lon1,
  lat2,
  lon2
) => {

  // Radius of Earth (Kilometers)
  const R = 6371;

  // Convert Degrees to Radians
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  // Haversine Formula
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c =
    2 * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  const distance = R * c;

  return Number(distance.toFixed(2));
};

// ==========================================
// Convert Degrees to Radians
// ==========================================

const toRadians = (degree) => {
  return degree * (Math.PI / 180);
};

module.exports = calculateDistance;