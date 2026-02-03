async function getData() {
  const textBoxElem = document.getElementById("textBox");
  const city = textBoxElem.value || "London";

  const resultDiv = document.getElementById("ref");

  // Loading state
  resultDiv.innerHTML = `
    <div class="weather-card">
      <div class="weather-info">
        <h1>Loading...</h1>
        <h2>⏳</h2>
      </div>
    </div>
  `;

  try {
    const API = `https://api.weatherapi.com/v1/current.json?key=62088a1a74f34653b6f53748250411&q=${city}`;
    const res = await axios.get(API);
    const data = res.data;

    const mainDis = `
      <div class="weather-card">
        <div class="weather-info">
          <h1>${data.location.name}, ${data.location.country}</h1>
          <h2>${data.current.temp_c}°C</h2>
          <p style="opacity:0.8; margin-top:8px;">
            ${data.current.condition.text}
          </p>
        </div>
        <div class="weather-icon">
          <img src="${data.current.condition.icon}" alt="weather icon">
        </div>
      </div>
    `;

    resultDiv.innerHTML = mainDis;

  } catch (error) {
    resultDiv.innerHTML = `
      <div class="weather-card">
        <div class="weather-info">
          <h1>City not found ❌</h1>
          <p style="opacity:0.7;">Please enter a valid city name</p>
        </div>
      </div>
    `;
  }
}

// Load default city on page load
getData();