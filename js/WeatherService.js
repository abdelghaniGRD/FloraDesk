import { setWeatherInLocalStorage } from "./LocalSrorageService.js";

export async function getWeather(city) {
  const locationResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city
    )}&count=1&language=fr&format=json`
  );

  if (!locationResponse.ok) {
    throw new Error("Erreur pendant la recherche de la ville.");
  }

  const locationData = await locationResponse.json();

  if (!locationData.results || locationData.results.length === 0) {
    return null;
  }

  const location = locationData.results[0];
  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code&wind_speed_unit=kmh&timezone=auto`
  );

  if (!weatherResponse.ok) {
    throw new Error("Erreur pendant la recherche de la météo.");
  }

  const weatherData = await weatherResponse.json();

  if (!weatherData.current) {
    throw new Error("Les données météo sont indisponibles.");
  }

  let weather = {
    city: location.name,
    country: location.country,
    temperature: weatherData.current.temperature_2m,
    windSpeed: weatherData.current.wind_speed_10m,
    precipitation: weatherData.current.precipitation,
    weatherCode: weatherData.current.weather_code,
  };

  await setWeatherInLocalStorage(weather);

  return weather;
}

export function getWeatherDescription(code) {
  switch (code) {
    case 0:
      return "Ensoleillé";
    case 1:
      return "Principalement dégagé";
    case 2:
      return "Partiellement nuageux";
    case 3:
      return "Couvert";
    case 45:
    case 48:
      return "Brouillard";
    case 51:
    case 53:
    case 55:
      return "Bruine";
    case 56:
    case 57:
      return "Bruine verglaçante";
    case 61:
    case 63:
    case 65:
      return "Pluie";
    case 66:
    case 67:
      return "Pluie verglaçante";
    case 71:
    case 73:
    case 75:
    case 77:
      return "Neige";
    case 80:
    case 81:
    case 82:
      return "Averses";
    case 85:
    case 86:
      return "Averses de neige";
    case 95:
    case 96:
    case 99:
      return "Orage";
    default:
      return "Conditions variables";
  }
}

export function getCareAdvice(weather) {
  const rainyCodes = [
    51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99,
  ];

  if (weather.precipitation > 0 || rainyCodes.includes(weather.weatherCode)) {
    return "Risque de pluie : réduisez l'arrosage extérieur.";
  }

  if (weather.temperature >= 30) {
    return "Forte chaleur : surveillez l'hydratation des plantes.";
  }

  return "Vérifiez l'humidité du sol avant d'arroser.";
}
