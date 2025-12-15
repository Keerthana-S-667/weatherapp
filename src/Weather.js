import { useState, useEffect } from "react";
import axios from "axios";
import "./Weather.css";
import mistImg from "./assets/mist.gif";
import rainImg from "./assets/raingif.gif";
import cloudImg from "./assets/cloud.gif";
import sunnyImg from "./assets/sunny.gif";
import defaultImg from "./assets/default.jpg";
function Weatheruse() {
  const [weatherData, setWeatherData] = useState(null);

  const URL =
    "https://api.weatherapi.com/v1/current.json?key=f27d72bb41594fd086765652250912&q=Chennai&aqi=no";

  useEffect(() => {
    async function fetchWeather() {
      try {
        const response = await axios.get(URL);
        setWeatherData(response.data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    }
    fetchWeather();
  }, []);

let desc = "";
let bgImage = defaultImg; // default to an imported image

if (weatherData) {
  const text = weatherData.current.condition.text || "";
  console.log(text);

  if (text === "Mist") {
    desc = "Expect a misty start to the day. The mist should disappear by late morning.";
    bgImage = mistImg;
  } 
  else if (text.includes("Rain") || text.includes("Drizzle") || text.includes("Showers")) {
    desc = "It's rainy today. Carry your umbrella!";
    bgImage = rainImg;   
  } 
  else if (text.includes("Cloud")) {
    desc = "Cloudy skies expected throughout the day.";
    bgImage = cloudImg;
  } 
  else if (text.includes("Sunny") || text.includes("Clear")) {
    desc = "A bright and sunny day ahead!";
    bgImage = sunnyImg;
  }
  else {
    desc = text;
    bgImage = defaultImg;  
  }
}


  return (
    <div className="Container" style={{ backgroundImage: `url(${bgImage})` }}>

      {!weatherData && <p>Loading...</p>}

      {weatherData && (
        <div className="card1">

          <div className="leftcard">
          <div className="location">
            <p>
              <img className="locIcon" src="location.jpg" alt="location" />
              {weatherData.location.name}, Tamilnadu
            </p>
          </div>

          
          <div className="celciusBox">
            <h1 className="bigTemp">{weatherData.current.temp_c}°C</h1>
            <p className="weades">{weatherData.current.condition.text} Day</p>
            <p className="descText">{desc}</p>
          </div>

          
         
<div className="smallCardRow">

  <div className="smallCard">
    <img src="fahrenheit.jpg" className="iconSmall" alt="fahrenheit icon" />
    <h3>Fahrenheit</h3>
    <p>{weatherData.current.temp_f}°F</p>
  </div>

  <div className="smallCard">
    <img src="precipitate.jpg" className="iconSmall" alt="precipitation icon" />
    <h3>Precipitate</h3>
    <p>{weatherData.current.precip_mm} mm</p>
  </div>

  <div className="smallCard">
    <img src="humidity.jpg" className="iconSmall" alt="humidity icon" />
    <h3>Humidity</h3>
    <p>{weatherData.current.humidity}%</p>
  </div>

  <div className="smallCard">
    <img src="wind.jpg" className="iconSmall" alt="wind icon" />
    <h3>Wind</h3>
    <p>{weatherData.current.wind_kph} kph</p>
  </div>

</div>
<div className="dateandquote">
    <p>Date and Time: {weatherData.location.localtime}</p>
</div>
</div>
<div className="rightcard">
        <div className="hourlyforecast">
          <p><img className="hourlyicon" src="hourly.jpg" alt="hourly icon" /> Hourly Forecast</p>
          <p>________________________________________________________</p>
          <div className="hourlyBoxes">
          <div className="hourlybox1">
            <p>Now</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
            </div>
          <div className="hourlybox2">
            <p>15.00</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="hourlybox3">
            <p>16.00</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="hourlybox4">
            <p>17.00</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="hourlybox5">
            <p>18.00</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          
          </div>
        </div>
        <div className="dailyforecast">
          
          <p><img className="dailyicon" src="daily.jpg" alt="daily icon" /> Daily Forecast</p>
          <p>________________________________________________________</p>
          <div className="dailyBoxes">
          <div className="dailybox1">
            <p>Today</p>
            <p style={{ opacity: 0.4 }}>12/12</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="dailybox2">
            <p>Saturday</p>
            <p style={{ opacity: 0.4 }}>13/12</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="dailybox3">
            <p>Sunday</p>
            <p style={{ opacity: 0.4 }}>14/12</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="dailybox4">
            <p>Monday</p>
            <p style={{ opacity: 0.4 }}>15/12</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          <div className="dailybox5">
            <p>Tuesday</p>
            <p style={{ opacity: 0.4 }}>16/12</p>
            <p>28 °C</p>
            <img className="dailyicon" src="climaicon.jpg" alt="sunny icon" />
          </div>
          
          </div>
        </div>

</div>
        </div>
      )}
      
    </div>
  );
}
export default Weatheruse;
