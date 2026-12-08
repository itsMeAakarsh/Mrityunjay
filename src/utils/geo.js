export function toRadians(value) {
  return (value * Math.PI) / 180
}

export function calculateDistance(lat1, lng1, lat2, lng2) {
  const earthRadiusKm = 6371
  const deltaLat = toRadians(lat2 - lat1)
  const deltaLng = toRadians(lng2 - lng1)

  const haversineValue =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(deltaLng / 2) ** 2

  const arcDistance = 2 * Math.atan2(Math.sqrt(haversineValue), Math.sqrt(1 - haversineValue))

  return earthRadiusKm * arcDistance
}

export function formatDistance(distance) {
  if (typeof distance !== 'number' || Number.isNaN(distance)) {
    return 'Distance unavailable'
  }

  if (distance < 1) {
    return `${Math.round(distance * 1000)} m away`
  }

  return `${distance.toFixed(1)} km away`
}
