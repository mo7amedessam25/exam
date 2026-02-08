let country = null;
let countryCode = null;
let year = null;
let countryData = null;

document.addEventListener("DOMContentLoaded", function () {
  populateCountrySelect();

  document
    .getElementById("global-country-select")
    .addEventListener("change", handleCountryChange);
});

function populateCountrySelect() {
  fetch("https://date.nager.at/api/v3/AvailableCountries")
    .then((res) => res.json())
    .then((countries) => {
      let select = document.getElementById("global-country-select");
      select.innerHTML = '<option value="">Select Country</option>';

      for (let i = 0; i < countries.length; i++) {
        let option = document.createElement("option");
        option.value = countries[i].countryCode;
        option.textContent = countries[i].name;
        select.appendChild(option);
      }
    });
}

function handleCountryChange() {
  let countryCode = document.getElementById("global-country-select").value;
  if (!countryCode) return;

  fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
    .then((res) => res.json())
    .then((data) => {
      let country = data[0];

      updateSelectedDestination(country);
      updateCountryInfo(country);
      updateCitySelect(country);
    });
}

function updateSelectedDestination() {
  let countryCode = document.getElementById("global-country-select").value;

  if (!countryCode) return;

  fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
    .then((res) => res.json())
    .then((data) => {
      let box = "";
      let country = data[0];

      updateCitySelect(country);
      box = `
       <div class="selected-destination">
                  <div class="selected-flag">
                    <img id="selected-country-flag" src="${country.flags.png}" alt="Egypt">
                  </div>
                  <div class="selected-info">
                    <span class="selected-country-name" id="selected-country-name">${country.name.common}</span>
                    <span class="selected-city-name" id="selected-city-name">• ${country.capital[0]}</span>
                  </div>
                  <button class="clear-selection-btn" id="clear-selection-btn">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
                </div> `;
      document.getElementById("selected-destination").innerHTML = box;
    });
}

function updateCitySelect(country) {
  let citySelect = document.getElementById("global-city");
  citySelect.innerHTML = "";

  let option = document.createElement("option");
  option.value = country.capital[0];
  option.textContent = country.capital[0];
  citySelect.appendChild(option);
}

let timeInterval = null;

function updateDashboardInfo() {
  countryCode = document.getElementById("global-country-select").value;
  if (!countryCode) return;
  fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
    .then((res) => res.json())
    .then((data) => {
      country = data[0];

      year = document.getElementById("global-year").value;

      /* ---------- helpers ---------- */
      const capital = country.capital?.[0] ?? "N/A";
      const population = country.population?.toLocaleString() ?? "N/A";
      const area = country.area?.toLocaleString() + " km²";
      const continent = country.continents?.[0] ?? "N/A";
      const callingCode =
        (country.idd?.root ?? "") + (country.idd?.suffixes?.[0] ?? "");
      const drivingSide = country.car?.side ?? "N/A";
      const weekStart = country.startOfWeek ?? "N/A";

      const currencies = Object.entries(country.currencies || {})
        .map(
          ([code, cur]) =>
            `<span class="extra-tag">${cur.name} (${code} ${cur.symbol ?? ""})</span>`,
        )
        .join("");

      const languages = Object.values(country.languages || {})
        .map((lang) => `<span class="extra-tag">${lang}</span>`)
        .join("");

      const borders = (country.borders || [])
        .map((b) => `<span class="extra-tag border-tag">${b}</span>`)
        .join("");

      /* ---------- build box ---------- */
      let box = "";

      box += `
        <div class="section-header">
          <h2><i class="fa-solid fa-flag"></i> Country Information</h2>
        </div>

        <div id="dashboard-country-info" class="dashboard-country-info">

          <div class="dashboard-country-header">
            <img src="${country.flags.png}" class="dashboard-country-flag">
            <div class="dashboard-country-title">
              <h3>${country.name.common}</h3>
              <p class="official-name">${country.name.official}</p>
              <span class="region">
                <i class="fa-solid fa-location-dot"></i>
                ${country.region} • ${country.subregion ?? ""}
              </span>
            </div>
          </div>

          <div class="dashboard-local-time">
            <div class="local-time-display">
              <i class="fa-solid fa-clock"></i>
              <span class="local-time-value" id="country-local-time">--:--</span>
              <span class="local-time-zone">${country.timezones?.[0] ?? ""}</span>
            </div>
          </div>

          <div class="dashboard-country-grid">

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-building-columns"></i>
              <span class="label">Capital</span>
              <span class="value">${capital}</span>
            </div>

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-users"></i>
              <span class="label">Population</span>
              <span class="value">${population}</span>
            </div>

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-ruler-combined"></i>
              <span class="label">Area</span>
              <span class="value">${area}</span>
            </div>

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-globe"></i>
              <span class="label">Continent</span>
              <span class="value">${continent}</span>
            </div>

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-phone"></i>
              <span class="label">Calling Code</span>
              <span class="value">${callingCode}</span>
            </div>

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-car"></i>
              <span class="label">Driving Side</span>
              <span class="value">${drivingSide}</span>
            </div>

            <div class="dashboard-country-detail">
              <i class="fa-solid fa-calendar-week"></i>
              <span class="label">Week Starts</span>
              <span class="value">${weekStart}</span>
            </div>

          </div>

          <div class="dashboard-country-extras">

            <div class="dashboard-country-extra">
              <h4><i class="fa-solid fa-coins"></i> Currency</h4>
              <div class="extra-tags">${currencies}</div>
            </div>

            <div class="dashboard-country-extra">
              <h4><i class="fa-solid fa-language"></i> Languages</h4>
              <div class="extra-tags">${languages}</div>
            </div>

            <div class="dashboard-country-extra">
              <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
              <div class="extra-tags">${borders}</div>
            </div>

          </div>

          <div class="dashboard-country-actions">
            <a href="${country.maps.googleMaps}" target="_blank" class="btn-map-link">
              <i class="fa-solid fa-map"></i> View on Google Maps
            </a>
          </div>

        </div>
      `;

      /* ---------- insert box ---------- */
      document.getElementById("dashboard-country-info-section").innerHTML = box;

      /* ---------- start local time ---------- */
      setTimeout(() => {
        startLocalTime(country.timezones?.[0]);
      }, 0);
    });
}

function startLocalTime(timezone) {
  if (timeInterval) clearInterval(timeInterval);

  function updateTime() {
    const now = new Date();

    // Check if timezone is valid (not just a UTC offset like "UTC-04:00")
    let timeString;
    try {
      if (!timezone || timezone.startsWith("UTC")) {
        // If it's a UTC offset or invalid, just show UTC time
        timeString = now.toLocaleTimeString("en-US", {
          timeZone: "UTC",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
      } else {
        timeString = now.toLocaleTimeString("en-US", {
          timeZone: timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
      }
    } catch (e) {
      // Fallback to UTC if timezone is invalid
      timeString = now.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }

    const el = document.getElementById("country-local-time");
    if (el) el.textContent = timeString;
  }

  updateTime();
  timeInterval = setInterval(updateTime, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
  populateCountrySelect();

  document
    .getElementById("global-country-select")
    .addEventListener("change", updateSelectedDestination);

  document
    .getElementById("global-search-btn")
    .addEventListener("click", updateDashboardInfo);
});

function displa() {}

// dashboard???????????????????????????
let all = document.querySelectorAll(".nav-item");
for (let i = 0; i < all.length; i++) {
  all[i].addEventListener("click", function () {
    for (let i = 0; i < all.length; i++) {
      all[i].classList.remove("active");
    }
    this.classList.add("active");
  });
}
function clearActive() {
  for (let i = 0; i < all.length; i++) {
    all[i].classList.remove("active");
  }
}

// Show selected view [function]
function showPage(pageId) {
  const views = document.querySelectorAll("section.view");
  views.forEach((view) => view.classList.remove("active"));

  // Show selected view
  const selectedView = document.getElementById(pageId);
  if (selectedView) {
    selectedView.classList.add("active");
  }
}

// al Dashboard title bdel TOP HEADER
let pageTitle = document.getElementById("page-title");
let pageSubtitle = document.getElementById("page-subtitle");

function updateDashboardTitel() {
  let dashboardtitel = document.getElementById("dashboard");
  dashboardtitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Dashboard";
    pageSubtitle.innerHTML = "Welcome back! Ready to plan your next adventure?";
  });
}
function updateholidaystitelTitel() {
  let holidaystitel = document.getElementById("holidays");
  holidaystitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Holidays";
    pageSubtitle.innerHTML = "Explore public holidays around the world";
  });
}
function updateeventstitelTitel() {
  let eventsstitel = document.getElementById("events");
  eventsstitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Events";
    pageSubtitle.innerHTML = "Find concerts, sports, and entertainment";
  });
}
function updateweather() {
  let weatherstitel = document.getElementById("weather");
  weatherstitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Weather";
    pageSubtitle.innerHTML = "Check forecasts for any destination";
  });
}
function updatweekends() {
  let longtitel = document.getElementById("long-weekends");
  longtitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Long Weekends";
    pageSubtitle.innerHTML = "Find the perfect mini-trip opportunities";
  });
}
function updatcurrencytitel() {
  let currencytitel = document.getElementById("currency");
  currencytitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Currency";
    pageSubtitle.innerHTML = "Convert currencies with live exchange rates";
  });
}
function updatsuntimestitel() {
  let suntimestitel = document.getElementById("sun-times");
  suntimestitel.addEventListener("click", function () {
    pageTitle.innerHTML = "Sun Times";
    pageSubtitle.innerHTML = "Check sunrise and sunset times worldwide";
  });
}
function updatmyplans() {
  let myplans = document.getElementById("my-plans");
  myplans.addEventListener("click", function () {
    pageTitle.innerHTML = "My Plans";
    pageSubtitle.innerHTML = "Your saved holidays and events";
  });
}
updateDashboardTitel();
updateholidaystitelTitel();
updateeventstitelTitel();
updateweather();
updatweekends();
updatcurrencytitel();
updatsuntimestitel();
updatmyplans();

//  Holidays
function getHolidays() {
  return fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  )
    .then((res) => res.json())
    .then((resalt) => {
      displayHolidays(resalt);
    });
}
function displayHolidays(holidaydata) {
  let holidaysCard = document.getElementById("holidays-content");
  let htmldisplayHoliday = "";

  for (let i = 0; i < holidaydata.length; i++) {
    const holidayDate = new Date(holidaydata[i].date);
    const day = holidayDate.getDate();
    const month = holidayDate.toLocaleString("en", { month: "short" });
    const weekday = holidayDate.toLocaleString("en", { weekday: "long" });
    const type = holidaydata[i].types.join(", ");

    htmldisplayHoliday += `
      <div class="holiday-card">
        <div class="holiday-card-header">
          <div class="holiday-date-box">
            <span class="day">${day}</span>
            <span class="month">${month}</span>
          </div>
          <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
        </div>
        <h3>${holidaydata[i].localName}</h3>
        <p class="holiday-name">${holidaydata[i].name}</p>
        <div class="holiday-card-footer">
          <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${weekday}</span>
          <span class="holiday-type-badge">${type}</span>
        </div>
      </div>`;
  }

  holidaysCard.innerHTML = htmldisplayHoliday;
}
document.getElementById("holidays").addEventListener("click", function () {
  runWithLoader(getHolidays, "Loading holidays...");
});

// Long Event
function getEvent() {
  return fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&${country}&eg=US&size=20`,
  )
    .then((res) => res.json())
    .then((resalt) => {
      displayevent(resalt);
    });
}
function displayevent(data) {
  let eventcard = document.getElementById("events-content");
  let htmldisplayWeek = "";

  for (let i = 0; i < data.length; i++) {
    htmldisplayWeek += `
            <div class="event-card">
              <div class="event-card-image">
                <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop"
                  alt="Jazz Night">
                <span class="event-card-category">Music</span>
                <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
              </div>
              <div class="event-card-body">
                <h3>Jazz Night Live in Cairo</h3>
                <div class="event-card-info">
                  <div><i class="fa-regular fa-calendar"></i>Feb 15, 2026 at 20:00</div>
                  <div><i class="fa-solid fa-location-dot"></i>Cairo Opera House, Cairo</div>
                </div>
                <div class="event-card-footer">
                  <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
                  <a href="#" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>`;
  }

  eventcard.innerHTML = htmldisplayWeek;
}
document.getElementById("events").addEventListener("click", function () {
  runWithLoader(getEvent, "Loading events...");
});




document.addEventListener("DOMContentLoaded", function () {
  populateCountrySelect();

  document
    .getElementById("global-country-select")
    .addEventListener("change", updateSunTimes);
  document
    .getElementById("sun-date")
    .addEventListener("change", updateSunTimes);
});
function populateCountrySelect() {
  fetch("https://date.nager.at/api/v3/AvailableCountries")
    .then((res) => res.json())
    .then((countries) => {
      let select = document.getElementById("global-country-select");
      select.innerHTML = '<option value="">Select Country</option>';
      countries.forEach((c) => {
        let option = document.createElement("option");
        option.value = c.countryCode;
        option.textContent = c.name;
        select.appendChild(option);
      });
    });
}

function updateSunTimes() {
  let countryCode = document.getElementById("global-country-select").value;
  if (!countryCode) return;

  fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`)
    .then((res) => res.json())
    .then((data) => {
      countryData = data[0];
      updateSelectionBadge();
      fetchSunTimes();
    });
}

function updateSelectionBadge() {
  if (!countryData) return;
  document.querySelector(".selection-flag").src = countryData.flags.png;
  document.querySelector(".selection-flag").alt = countryData.name.common;
  document.querySelector(".current-selection-badge span").textContent =
    countryData.name.common;
  document.querySelector(".selection-city").textContent =
    `• ${countryData.capital?.[0] ?? ""}`;
}

function formatTime(time) {
  return new Date(time).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fetchSunTimes() {
  if (!countryData) return;

  let dateInput =
    document.getElementById("sun-date")?.value ||
    new Date().toISOString().split("T")[0];
  let lat = countryData.latlng?.[0] ?? 0;
  let lng = countryData.latlng?.[1] ?? 0;

  fetch(
    `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${dateInput}&formatted=0`,
  )
    .then((res) => res.json())
    .then((data) => {
      displaySunTimes(data.results, countryData.name.common, dateInput);
    });
}

function displaySunTimes(results, country, dateInput) {
  let suncard = document.getElementById("sun-times-content");

  let dayLengthSeconds = results.day_length;
  let dayHours = Math.floor(dayLengthSeconds / 3600);
  let dayMinutes = Math.floor((dayLengthSeconds % 3600) / 60);
  let daylightPercent = ((dayLengthSeconds / 86400) * 100).toFixed(1);
  let nightSeconds = 86400 - dayLengthSeconds;
  let nightHours = Math.floor(nightSeconds / 3600);
  let nightMinutes = Math.floor((nightSeconds % 3600) / 60);

  let dateObj = new Date(dateInput);
  let options = {
    month: "long",
    day: "numeric",
    weekday: "long",
    year: "numeric",
  };
  let formattedDate = dateObj.toLocaleDateString("en-US", options);

  suncard.innerHTML = `
    <div class="sun-main-card">
      <div class="sun-main-header">
        <div class="sun-location">
          <h2><i class="fa-solid fa-location-dot"></i>${country}</h2>
          <p>Sun times for your selected location</p>
        </div>
        <div class="sun-date-display">
          <div class="date">${formattedDate.split(", ")[1]} ${formattedDate.split(", ")[2]}</div>
          <div class="day">${formattedDate.split(", ")[0]}</div>
        </div>
      </div>

      <div class="sun-times-grid">
        <div class="sun-time-card dawn">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dawn</div>
          <div class="time">${formatTime(results.civil_twilight_begin)}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        <div class="sun-time-card sunrise">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunrise</div>
          <div class="time">${formatTime(results.sunrise)}</div>
          <div class="sub-label">Golden Hour Start</div>
        </div>
        <div class="sun-time-card noon">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Solar Noon</div>
          <div class="time">${formatTime(results.solar_noon)}</div>
          <div class="sub-label">Sun at Highest</div>
        </div>
        <div class="sun-time-card sunset">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunset</div>
          <div class="time">${formatTime(results.sunset)}</div>
          <div class="sub-label">Golden Hour End</div>
        </div>
        <div class="sun-time-card dusk">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dusk</div>
          <div class="time">${formatTime(results.civil_twilight_end)}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        <div class="sun-time-card daylight">
          <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
          <div class="label">Day Length</div>
          <div class="time">${dayHours}h ${dayMinutes}m</div>
          <div class="sub-label">Total Daylight</div>
        </div>
      </div>
    </div>

    <div class="day-length-card">
      <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
      <div class="day-progress">
        <div class="day-progress-bar">
          <div class="day-progress-fill" style="width:${daylightPercent}%"></div>
        </div>
      </div>
      <div class="day-length-stats">
        <div class="day-stat">
          <div class="value">${dayHours}h ${dayMinutes}m</div>
          <div class="label">Daylight</div>
        </div>
        <div class="day-stat">
          <div class="value">${daylightPercent}%</div>
          <div class="label">of 24 Hours</div>
        </div>
        <div class="day-stat">
          <div class="value">${nightHours}h ${nightMinutes}m</div>
          <div class="label">Darkness</div>
        </div>
      </div>
    </div>
  `;
}











// Holidays This Year
function updateHolidayStat() {
  const countryCode = document.getElementById("global-country-select").value;
  const year = document.getElementById("global-year").value;

  if (!countryCode) return;

  fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`)
    .then((res) => res.json())
    .then((holidays) => {
      const statHolidays = document.getElementById("stat-holidays");
      statHolidays.textContent = holidays.length;
    })
    .catch((err) => {
      console.error("Error fetching holidays:", err);
    });
}


document.getElementById("global-search-btn").addEventListener("click", () => {
  updateDashboardInfo();
  updateHolidayStat(); 
});














//  Toast Container
const btn = document.getElementById("global-search-btn");
btn.addEventListener("click", () => {
  showToast("Exploring Albania, Tirana!");
});
function showToast(text) {
  const container = document.getElementById("toast-container");

  const toast = document.createElement("p");
  toast.className = "toast";
  toast.textContent = text;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}

// loader
function showLoader(text = "Loading...") {
  const overlay = document.getElementById("loading-overlay");
  const loadingText = document.getElementById("loading-text");
  loadingText.textContent = text;
  overlay.classList.remove("hidden");
}
function hideLoader() {
  const overlay = document.getElementById("loading-overlay");
  overlay.classList.add("hidden");
}
function runWithLoader(apiFn, text) {
  showLoader(text);

  apiFn()
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      hideLoader();
    });
}
