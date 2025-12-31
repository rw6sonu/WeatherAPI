const today = new Date();
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const dayName = days[today.getDay()];
const date = today.getDate();
const monthName = months[today.getMonth()];
const year = today.getFullYear();

// default image
const defaultIcon = "C:/Javascript/Weather-API/assets/images/cloud img.png";

document.getElementById("currentDate").innerHTML = `
    <h2 class="text-center">${dayName}</h2>
    <p class="text-center">${date} ${monthName} ${year}</p>
    <div style="text-align:center;">
        <img src="${defaultIcon}" width="90">
    </div>
`;


document.getElementById("weekly-weather").style.display = "none";

function getWeather() {

    const city = document.getElementById("city").value;
    const apiKey = "5a31335d191d029ee9e77b9692d9a144";

    if (city === "") {
        alert("Please enter the city name:- ");
        return;
    }

    document.getElementById("cityWeather").innerHTML = "";
    document.getElementById("weatherDetail").innerHTML = "";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {

            document.getElementById("weatherDetail").innerHTML =
                `<h1 class="text-center">${Math.round(data.main.temp)}&deg;C</h1>`;

            document.getElementById("cityWeather").insertAdjacentHTML("afterbegin", `
                <h3 style="color:black;">${data.name}</h3>
                <p style="color:black;">Temperature: ${data.main.temp} °C</p>
                <p style="color:black;">Humidity: ${data.main.humidity}%</p>
                <p style="color:black;">Condition: ${data.weather[0].main}</p>
                <p style="color:black;"> Wind: ${data.wind.speed} m/s</p>
            `);
        });


        fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`)
.then(response => response.json())
.then( data => {

        const weekly = document.getElementById("weekly-weather");

        weekly.style.display="flex";
        weekly.innerHTML = "";

        for(let i=8 ; i<=24 ; i+=8){
            
            const forecastDate = new Date(data.list[i].dt_txt);
            const day = days[forecastDate.getDay()];
            const date = forecastDate.getDate();
            const month = months[forecastDate.getMonth()];
            const temp = Math.round(data.list[i].main.temp);
        

        weekly.innerHTML +=
        `
       <div class="day-card col-12">
        <h5>${day}</h5>
        <p>${date} ${month}</p>
        <p>🌡 ${temp} °C</p>
    </div>


        `;
        }
});


}


