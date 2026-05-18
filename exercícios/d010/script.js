const cityInput = document.getElementById("inputCity")
const weatherform = document.getElementById("WeatherForm")
const cardWeather = document.getElementById("card")
const apiKey = "490d073de864fc76360a7a60332ce582"

weatherform.addEventListener("submit", async event => {
    event.preventDefault()
    const city = cityInput.value

    if(city) {
        try {
            const weatherdata = await getWeatherdata(city)
            displayWeatherInfo(weatherdata)
        }
        catch(error) {
            console.error(error)
            displayError(error)
        }
    }

    else {
        return displayError("Please enter a valid city")
    }
})

async function getWeatherdata(city) {
    const urlApi = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    const findCity = await fetch(urlApi)
    if(!findCity.ok) {
        throw new Error("Please enter a valid city")
    }
    return await findCity.json()
}

function displayWeatherInfo(data) {
    const {name: city, 
           main: {temp, humidity}, 
           weather: [{description, id}]} = data

    cardWeather.textContent = ""
    cardWeather.style.display = "flex"

    const cityDisplay = document.createElement("h1")
    const temperatureDisplay = document.createElement("p")
    const humidityDisplay = document.createElement("p")
    const descriptionDisplay = document.createElement("p")
    const weatherEmoji = document.createElement("p")

    cityDisplay.textContent = `${city}`
    temperatureDisplay.textContent = `${(temp - 273).toFixed(1)} °C`
    humidityDisplay.textContent = `Humidity: ${humidity}%`
    descriptionDisplay.textContent = `${description}`
    weatherEmoji.textContent = getWeatherEmoji(id)

    cityDisplay.classList.add("cityClass")
    temperatureDisplay.classList.add("tempClass")
    humidityDisplay.classList.add("humidityClass")
    descriptionDisplay.classList.add("descClass")
    weatherEmoji.classList.add("emojiClass")

    cardWeather.appendChild(cityDisplay)
    cardWeather.appendChild(temperatureDisplay)
    cardWeather.appendChild(humidityDisplay)
    cardWeather.appendChild(descriptionDisplay)
    cardWeather.appendChild(weatherEmoji)
}

function getWeatherEmoji(weatherID) {

    switch(true) {
        case (200 <= weatherID && weatherID < 300):
            return "⛈️"
        case (300 <= weatherID && weatherID < 400):
            return "🌧️"
        case (500 <= weatherID && weatherID < 504):
            return "🌦️"
        case (weatherID === 511):
            return "❄️"
        case (520 <= weatherID && weatherID < 531):
            return "🌧️"
        case (600 <= weatherID && weatherID < 700):
            return "❄️"
        case (701 <= weatherID && weatherID < 800):
            return "🌥️"
        case (weatherID === 800):
            return "☀️"
        case (weatherID === 801):
            return "🌤️"
        case (802 <= weatherID && weatherID < 804):
            return "☁️"
        default:
            return "?"
        
    }
}

function displayError(error) {
    const errorDisplay = document.createElement("p")
    errorDisplay.textContent = error
    errorDisplay.classList.add("errorClass")

    cardWeather.textContent = ""
    cardWeather.style.display = "flex"
    cardWeather.appendChild(errorDisplay)
}