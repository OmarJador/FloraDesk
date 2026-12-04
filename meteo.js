import axios from 'https://cdn.jsdelivr.net/npm/axios@1.3.5/+esm';


getCityMeteo()

async function getCityMeteo() {
    const city = document.getElementById("ville-meteo")
    city.addEventListener("change", async event => {
        console.log(event.target.value)
        let urlGeo = `https://geocoding-api.open-meteo.com/v1/search?name=${event.target.value}&count=1&language=fr&format=json&countryCode=MA`
        let rspGeo = await axios.get(urlGeo)
        let dataGeo = rspGeo.data
        let cityName = dataGeo.results[0].name
        let cityLong = dataGeo.results[0].longitude
        let cityLat = dataGeo.results[0].latitude


        let urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${cityLat}&longitude=${cityLong}&daily=precipitation_probability_mean&current=temperature_2m,precipitation,wind_speed_10m,weather_code&forecast_days=1`
        let rspMeteo = await axios.get(urlMeteo)
        let dataMeteo = rspMeteo.data
        let cityMeteo = dataMeteo.current
        let wmoCode = cityMeteo.weather_code
        let rspWMO = await axios.get("WMO.json")
        let wmoData = rspWMO.data
        let wmoStatus = wmoData[wmoCode]


        villeNom.textContent = `${cityName} · Météo en direct aujourd'hui`
        villeTempe.textContent = `${cityMeteo.temperature_2m}${dataMeteo.current_units.temperature_2m}`
        villeStatus.textContent = `${wmoStatus}`
        villeVentPreci.textContent = `${cityMeteo.wind_speed_10m} km/h Vitesse du vent · ${dataMeteo.daily.precipitation_probability_mean[0]} % Precipitation`
        if(dataMeteo.daily.precipitation_probability_mean[0]>=60){messagePrecipitation.textContent = `Risque de pluie : réduire l'arrosage extérieur`}
        if(cityMeteo.temperature_2m>=30){messageChaleur.textContent = `Forte chaleur : surveiller l'hydratation`}

    })

}