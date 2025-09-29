const burger = document.getElementById("burger");
const menuHidden = document.getElementById("menu");
// Tabs functionality
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");
// Tabs logic
const tabs = document.querySelectorAll('.tab-btn');
const pricingCards = document.getElementById('pricing-cards');
// Special card button
const specialCardBtn = document.getElementById('specialCardBtn');



let isOpen = false;

burger.addEventListener("click", () => {
  isOpen = !isOpen;
  menuHidden.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (
    isOpen &&
    !menuHidden.contains(e.target) &&
    e.target !== burger
  ) {
    isOpen = false;
    menuHidden.classList.remove("open");
  }
});



tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // remove active
    tabBtns.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));

    // add active
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});



tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('text-white', 'border-b-2', 'border-white'));
    tabs.forEach(t => t.classList.add('text-gray-400'));

    tab.classList.remove('text-gray-400');
    tab.classList.add('text-white', 'border-b-2', 'border-white');

    if (tab.dataset.tab === "full") {
      pricingCards.innerHTML = `
        <div class="bg-[#2a2a2a] p-8 rounded-2xl shadow-lg border border-gray-700">
          <div class="flex items-baseline justify-between mb-6">
            <h3 class="text-4xl font-bold">$120</h3>
            <span class="text-gray-300">One-time</span>
          </div>
          <p class="mb-6 text-gray-400">Pay once and travel freely</p>
          <ul class="space-y-4 text-left">
            <li class="flex items-center gap-3">✅ <span>Up to 4 travelers</span></li>
            <li class="flex items-center gap-3">✅ <span>Personal guide</span></li>
            <li class="flex items-center gap-3">✅ <span>Priority support</span></li>
            <li class="flex items-center gap-3">✅ <span>All discounts included</span></li>
          </ul>
        </div>
        <div class="bg-[#2a2a2a] p-8 rounded-2xl shadow-lg border border-gray-700">
          <div class="flex items-baseline justify-between mb-6">
            <h3 class="text-4xl font-bold">$200</h3>
            <span class="text-gray-300">One-time</span>
          </div>
          <p class="mb-6 text-gray-400">Premium all-in-one plan</p>
          <ul class="space-y-4 text-left">
            <li class="flex items-center gap-3">✅ <span>Unlimited travelers</span></li>
            <li class="flex items-center gap-3">✅ <span>Private guide</span></li>
            <li class="flex items-center gap-3">✅ <span>VIP customer support</span></li>
            <li class="flex items-center gap-3">✅ <span>50% discounts</span></li>
          </ul>
        </div>`;
    } else {
      location.reload(); // Quick reset to monthly state (can replace with original HTML render if modular)
    }
  });
});


specialCardBtn.addEventListener('click', () => {
  alert("Special Deal button clicked!");
});