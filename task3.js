// Async function to fetch weather data
async function getWeather(city) {
    try {
        // Check if city name is empty
        if (!city) {
            throw new Error("City name is missing.");
        }
        // Fetch weather data from API
        const response = await fetch(`https://wttr.in/${city}?format=j1`);
        // Check if response is valid
        if (!response.ok) {
            throw new Error("Unable to fetch weather data.");
        }
        // Convert response into JSON
        const data = await response.json();
        const temperature = data.current_condition[0].temp_C;
        console.log(`Weather in ${city}`);
        console.log(`Temperature: ${temperature}°C`);
    }
    catch (error) {
        console.log(`Unable to fetch weather for "${city}".`);
        console.log(error.message);
    }
    finally {
        console.log("Weather check complete.");
        console.log("----------------------------");
    }
}
// Call function with any valid city
getWeather("Haripur");
// Call function with an invalid city
getWeather("");