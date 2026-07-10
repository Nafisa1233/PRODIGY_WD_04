const apiKey = "084f583547eefa4630b951825141df0d";

async function getWeather() {

    const city = document.getElementById("city").value;

    if(city===""){

        alert("Please Enter City Name");
        return;

    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod!="200"){

            alert("City Not Found");
            return;

        }

        document.getElementById("cityName").innerHTML=data.name;

        document.getElementById("temp").innerHTML="🌡 Temperature : "+data.main.temp+" °C";

        document.getElementById("condition").innerHTML="☁ Weather : "+data.weather[0].main;

        document.getElementById("humidity").innerHTML="💧 Humidity : "+data.main.humidity+"%";

        document.getElementById("wind").innerHTML="🌬 Wind Speed : "+data.wind.speed+" m/s";

    }

    catch(error){

        alert("Something went wrong");

    }

}