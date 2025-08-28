

const sudanAreas = ["الخرطوم", "مدني", "الأبيض", "بورتسودان", "الفاشر", "الدمازين", "كسلا", "دنقلا", "كوستي", "سواكن", "القضارف", "سنار", "الرهد", "الجنينة"];
const prices = {
  "الخرطوم-مدني": 3000,
  "الخرطوم-الأبيض": 5000,
  "مدني-الأبيض": 4000,

  // بقية المناطق ممكن نضيفها لاحقًا

};

const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const tripTypeSelect = document.getElementById('tripType');
const passengersInput = document.getElementById('passengers');
const priceSpan = document.getElementById('price');
const form = document.getElementById('bookingForm');
const ticketDiv = document.getElementById('ticketResult');
// إنشاء القوائم
sudanAreas.forEach(area => {
  const option1 = document.createElement('option');
  option1.value = area;
  option1.textContent = area;
  fromSelect.appendChild(option1);
  const option2 = document.createElement('option');
  option2.value = area;
  option2.textContent = area;
  toSelect.appendChild(option2);
});
function calculatePrice() {
  const from = fromSelect.value;
  const to = toSelect.value;
  const tripType = tripTypeSelect.value;
  const passengers = parseInt(passengersInput.value);
  const key = `${from}-${to}`;
  let basePrice = prices[key] || 3500; // سعر افتراضي
  if (tripType === "ذهاب وعودة") basePrice *= 1.8;
  const totalPrice = basePrice * passengers;
  priceSpan.textContent = totalPrice;
}
fromSelect.addEventListener('change', calculatePrice);
toSelect.addEventListener('change', calculatePrice);
tripTypeSelect.addEventListener('change', calculatePrice);
passengersInput.addEventListener('input', calculatePrice);
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const refNum = Math.floor(Math.random() * 100000);
  const from = fromSelect.value;
  const to = toSelect.value;
  const passengers = passengersInput.value;
  const tripType = tripTypeSelect.value;
  const price = priceSpan.textContent;
  ticketDiv.innerHTML = `

    <h3>🎫 التذكرة</h3>
    <p>الرحلة: ${tripType}</p>
    <p>من: ${from} إلى ${to}</p>
    <p>عدد الركاب: ${passengers}</p>
    <p>السعر الكلي: ${price} جنيه</p>
    <p>رقم الحجز: #${refNum}</p>
  `;
});