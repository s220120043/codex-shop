const header = document.querySelector("[data-header]");
const menuList = document.querySelector("[data-menu-list]");
const tabButtons = document.querySelectorAll("[data-menu-tab]");
const bookingForm = document.querySelector(".booking-form");
const formNote = document.querySelector("[data-form-note]");
const dateInput = document.querySelector('input[name="date"]');

const menus = {
  dinner: [
    {
      name: "炭烤和牛",
      desc: "低温熟成和牛、柚子胡椒汁、烤甜葱，油脂丰润但收口清爽。",
      price: "¥238",
    },
    {
      name: "椒麻海鲈鱼",
      desc: "现流海鲈鱼、青花椒油、莴笋丝和柑橘醋，层次明亮。",
      price: "¥168",
    },
    {
      name: "花椒冰淇淋",
      desc: "轻麻花椒、焦糖脆片、盐渍梨，适合作为晚餐结尾。",
      price: "¥58",
    },
  ],
  lunch: [
    {
      name: "番茄牛腩饭",
      desc: "慢炖牛腩、手工番茄酱汁、温泉蛋，附今日例汤。",
      price: "¥78",
    },
    {
      name: "藤椒鸡沙拉",
      desc: "舒肥鸡胸、烤南瓜、混合香草叶，轻盈但有风味。",
      price: "¥68",
    },
    {
      name: "午间双人组",
      desc: "两份主菜、一份小食和两杯茶饮，适合工作日快速小聚。",
      price: "¥158",
    },
  ],
  drinks: [
    {
      name: "桂花金汤力",
      desc: "金酒、桂花露、汤力水和柠檬皮，清爽带一点花香。",
      price: "¥68",
    },
    {
      name: "青梅气泡茶",
      desc: "冷泡乌龙、青梅糖浆、苏打水，无酒精也很有层次。",
      price: "¥42",
    },
    {
      name: "自然酒三杯组",
      desc: "由侍酒师按当日菜单搭配，包含白、橙、红各一杯。",
      price: "¥128",
    },
  ],
};

function renderMenu(type) {
  menuList.innerHTML = menus[type]
    .map(
      (dish) => `
        <article class="dish-card">
          <div>
            <h3>${dish.name}</h3>
            <p>${dish.desc}</p>
          </div>
          <span>${dish.price}</span>
        </article>
      `,
    )
    .join("");
}

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.menuTab);
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get("name") || "您";
  formNote.textContent = `${name}，预订信息已收到，我们会尽快联系确认。`;
  bookingForm.reset();
});

window.addEventListener("scroll", updateHeader, { passive: true });
dateInput.min = new Date().toISOString().slice(0, 10);
renderMenu("dinner");
updateHeader();
