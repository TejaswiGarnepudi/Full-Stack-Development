const fetchData = async(cityName)=>{
        const apiKey = '711782558d8856eec89af8dcb0e0bac8'
        const error = document.getElementById("error");
        const output = document.getElementById("output");
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`);
        if(!response.ok){
            error.textContent("failed to fetch")
            return
        }
        const data = await response.json();
        console.log(data)
        const temp = Math.floor(data.main.temp)

    output.innerHTML=`
    <h1>${data.name}</h1>
    <h1>${temp}°C</h1>
    <h1>${data.weather[0].description}</h1>`
    }
const callerfunc =  () => {
    const searchInput = document.getElementById('searchInput').value.trim(); 
    const error = document.getElementById("error")
    error.style.color="red"
    if(!searchInput){
        error.textContent="Enter city name.."
    }
    console.log(searchInput)
    fetchData(searchInput)
}
