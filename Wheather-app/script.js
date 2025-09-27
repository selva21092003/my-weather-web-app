window.onload = function() {
    document.getElementById("city-name").value="new york"
    search()
};

const appId="";

async function getWheather(city) {
    let data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${appId}&units=Metric`)
    data = await data.json()
    console.log(data)
    return data
}


async function search() {
    const cityName = document.getElementById("city-name").value
    if (cityName == "") {
        document.getElementsByClassName("alert")[0].textContent = "The field is empty!!"
        return
    }
    document.getElementsByClassName("alert")[0].textContent = ""
    const data = await getWheather(cityName)
    if (data.cod == 404) {
        document.getElementById("temp").textContent = "City not found"
        document.getElementById("d-city-name").textContent = "please check it"
        document.getElementById("image").setAttribute("src", "https://png.pngtree.com/png-vector/20190916/ourmid/pngtree-block-icon-for-your-project-png-image_1731069.jpg")
        document.getElementsByClassName("info-container")[0].style.display="none"
        return
    }
    document.getElementById("city-name").value=""
    document.getElementsByClassName("info-container")[0].style.display="flex"
    document.getElementById("temp").textContent = data.main.temp
    document.getElementById("d-city-name").textContent = data.name
    document.getElementById("humidity").textContent = data.main.humidity
    document.getElementById("windSpeed").textContent = data.wind.speed
    const icon = data.weather[0].icon
    document.getElementById("image").setAttribute("src", `https://openweathermap.org/img/wn/${icon}@2x.png`)

}