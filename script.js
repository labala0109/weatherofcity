const apiKey = '2bba39ccbfb163588cd7729a6583f307';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

const locationInput = document.getElementById('locationInput');
const searchButton = document.getElementById('searchButton');
const locationElement = document.getElementById('location');
const temperatureElement = document.getElementById('temperature');
const descriptionElement = document.getElementById('description');

searchButton.addEventListener('click', () => {
  const location = locationInput.value;
  if (location) {
    fetchWeather(location);
  }
});

function fetchWeather(location) {
  const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      locationElement.textContent = data.name;
      temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
      const condition = data.weather[0].main.toLowerCase();
      const temp = data.main.temp;
      descriptionElement.textContent = data.weather[0].description;

      document.body.className = '';
      removeEffects();

      const conditionMap = {
        haze: 'mist',
        drizzle: 'rain',
        fog: 'fog',
        smoke: 'mist'
      };

      let mappedCondition = conditionMap[condition] || condition;

      

      document.body.classList.add(mappedCondition);

      // Trigger visual effects
      if (mappedCondition === 'snow') createSnowflakes();
      else if (mappedCondition === 'rain') createRaindrops();
      else if (mappedCondition === 'clear') createclear();
      else if (mappedCondition === 'sunny') createSunnyGlow();
      else if (mappedCondition === 'clouds') createClouds();
      else if (mappedCondition === 'thunderstorm') createThunderFlash();
      else if (mappedCondition === 'mist' || mappedCondition === 'fog') createMistLayer();
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
    });
}

function removeEffects() {
  document.querySelectorAll('.effect-layer').forEach(el => el.remove());
}

function createSnowflakes() {
  const layer = document.createElement('div');
  layer.className = 'effect-layer snowfall';
  for (let i = 0; i < 50; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.animationDuration = `${Math.random() * 5 + 5}s`;
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
}

function createRaindrops() {
  const layer = document.createElement('div');
  layer.className = 'effect-layer rainfall';
  for (let i = 0; i < 100; i++) {
    const drop = document.createElement('div');
    drop.className = 'raindrop';
    drop.style.left = `${Math.random() * 100}vw`;
    drop.style.animationDuration = `${Math.random() * 0.5 + 0.5}s`;
    layer.appendChild(drop);
  }
  document.body.appendChild(layer);
}

function createSunnyGlow() {
  const glow = document.createElement('div');
  glow.className = 'effect-layer sunny-glow';
  document.body.appendChild(glow);
}
function createclear() {
  const glow = document.createElement('div');
  glow.className = 'effect-layer clear-glow';
  document.body.appendChild(glow);
}


function createClouds() {
  const layer = document.createElement('div');
  layer.className = 'effect-layer';
  for (let i = 0; i < 5; i++) {
    const cloud = document.createElement('div');
    cloud.className = 'cloud';
    cloud.style.top = `${Math.random() * 50 + 10}%`;
    cloud.style.animationDuration = `${Math.random() * 20 + 20}s`;
    layer.appendChild(cloud);
  }
  document.body.appendChild(layer);
}

function createThunderFlash() {
  const flash = document.createElement('div');
  flash.className = 'effect-layer thunder-flash';
  document.body.appendChild(flash);
}

function createMistLayer() {
  const mist = document.createElement('div');
  mist.className = 'effect-layer mist-layer';
  document.body.appendChild(mist);
}
