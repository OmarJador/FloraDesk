import axios from 'https://cdn.jsdelivr.net/npm/axios@1.3.5/+esm';


getCityMeteo()

async function getCityMeteo() {
    const city = document.getElementById("ville-meteo")
    const weatherSection = document.getElementById("villeTempe")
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

        villeNom.textContent = ''
        villeTempe.textContent = ''
        villeStatus.textContent = ''
        villeVentPreci.textContent = ''

        weatherSection.innerHTML = `
        <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading…</span>
        </div>
        `
        setTimeout(() => {
            showWeather(cityName, cityMeteo, dataMeteo, wmoStatus)
        }, 2000);

    })

}

function showWeather(a, b, c, d) {
    villeNom.textContent = `${a} · Météo en direct aujourd'hui`
    villeTempe.textContent = `${b.temperature_2m}${c.current_units.temperature_2m}`
    villeStatus.textContent = `${d}`
    villeVentPreci.textContent = `${b.wind_speed_10m} km/h Vitesse du vent · ${c.daily.precipitation_probability_mean[0]} % Precipitation`
    if (c.daily.precipitation_probability_mean[0] >= 60) { messagePrecipitation.textContent = `Risque de pluie : réduire l'arrosage extérieur` }else{messagePrecipitation.textContent = ''}
    if (b.temperature_2m >= 30) { messageChaleur.textContent = `Forte chaleur : surveiller l'hydratation` }else{messageChaleur.textContent = ''}
}