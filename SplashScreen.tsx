import * as Location from 'expo-location';

export interface DetectedPlace {
  city: string;
  area?: string;
  region?: string;
  latitude: number;
  longitude: number;
}

/**
 * Detect the device's current city via geolocation + reverse geocoding.
 * Works on web (navigator.geolocation under the hood) and native.
 * Throws with a friendly message if permission is denied or it fails.
 */
export async function detectCurrentPlace(): Promise<DetectedPlace> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Location permission denied. Pick your city manually.');
  }

  const pos = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  const { latitude, longitude } = pos.coords;

  // BigDataCloud free client endpoint — no API key, works on web + native.
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
  );
  if (!res.ok) throw new Error('Could not resolve your location.');
  const data = await res.json();

  const city: string =
    data.city || data.locality || data.principalSubdivision || '';
  if (!city) throw new Error('Could not determine your city.');

  return {
    city,
    area: data.locality && data.locality !== city ? data.locality : undefined,
    region: data.principalSubdivision || undefined,
    latitude,
    longitude,
  };
}
