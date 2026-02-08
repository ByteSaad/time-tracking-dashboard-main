/* ================================
   DOM ELEMENT REFERENCES
   ================================ */

// Timeframe buttons
const timeframeButtons = document.querySelectorAll(".timeframe-btn");

// All activity content cards
const activityContents = document.querySelectorAll(".activity-content");

/* ================================
   DATA STORAGE
   ================================ */

// Will hold all activities data fetched from data.json
// Initialized as empty array to avoid undefined errors
let activitiesData = [];

/* ================================
   FETCH DATA
   ================================ */

async function getData() {
  try {
    let response = await fetch("data.json");
    activitiesData = await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

/* ================================
   UI UPDATE FUNCTION
   ================================ */

// Updates current and previous hours based on timeframe
function updateUI(timeframe) {
  activityContents.forEach((content, index) => {
    let current = content.querySelector(".current-hours-value");
    let previous = content.querySelector(".previous-hours-value");

    current.textContent = activitiesData[index].timeframes[timeframe].current;
    previous.textContent = activitiesData[index].timeframes[timeframe].previous;
  });
}

/* ================================
   TIMEFRAME BUTTON HANDLING
   ================================ */

timeframeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Determine selected timeframe
    const timeframe = btn.classList.contains("timeframe-btn--daily")
      ? "daily"
      : btn.classList.contains("timeframe-btn--weekly")
        ? "weekly"
        : "monthly";

    // Reset all buttons state
    timeframeButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });

    // Activate selected button
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");

    // Update dashboard data
    updateUI(timeframe);
  });
});

// Fetch data on page load
getData();
