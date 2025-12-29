
const fetchWeather = async () => {
  try {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=10.85&longitude=76.27&current_weather=true";

    const response = await fetch(url);
    const data = await response.json();

    console.log("Weather Data:");
    console.log("Temperature:", data.current_weather.temperature);
    console.log("Wind Speed:", data.current_weather.windspeed);
  } catch (error) {
    console.log("Error fetching weather data:", error.message);
  }
};

fetchWeather();


const findMax = numbers => {
  let max = numbers[0];

  for (let num of numbers) {
    if (num > max) {
      max = num;
    }
  }
  return max;
};

const values = [12, 45, 7, 89, 34];
console.log("Maximum Value:", findMax(values));


const findMaxClean = numbers => Math.max(...numbers);
console.log("Maximum Value (Refactored):", findMaxClean(values));

