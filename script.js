const dateInput = document.getElementById("pickup-date");
if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localToday;
}
document.getElementById("year").textContent = new Date().getFullYear();

const locationButton = document.getElementById("location-button");
const locationInput = document.getElementById("gps-location");
const locationStatus = document.getElementById("location-status");
locationButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatus.textContent = "GPS sharing is not supported by this browser. Please type your address instead.";
    return;
  }
  locationStatus.textContent = "Requesting your location…";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      const mapUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
      locationInput.value = mapUrl;
      locationStatus.textContent = "Location added successfully.";
      locationButton.textContent = "Location added ✓";
    },
    () => {
      locationStatus.textContent = "Could not access location. Check your browser permission or enter your address above.";
    },
    { enableHighAccuracy: true, timeout: 12000 }
  );
});
function generateBookingCode() {
  const date = new Date();
  const datePart = date.toISOString()
    .slice(0, 10)
    .replace(/-/g, "");

  const uniquePart = crypto.randomUUID()
    .split("-")[0]
    .toUpperCase();

  return `EWD-${datePart}-${uniquePart}`;
}
const bookingForm = document.querySelector('form[name="laundry-booking"]');

if (bookingForm) {
  bookingForm.addEventListener("submit", function () {
    const bookingCode = generateBookingCode();

    document.getElementById("booking-code").value = bookingCode;

    sessionStorage.setItem("lastBookingCode", bookingCode);
  });
}