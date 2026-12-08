const apiUrl = "/api/get_list";
const listContainer = document.getElementById("list");
const refreshInterval = 5000;

const MONTHS = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
const SPECIAL_KEYS = new Set(["Текущий месяц", "Другое", ...MONTHS]);

function toggleContent(btn, contentId) {
  const el = document.getElementById(contentId);
  if (!el) return;
  el.style.display = el.style.display === "none" ? "grid" : "none";
}

function renderList(data) {
  const openStates = {};
  document.querySelectorAll(".schedule-grid").forEach(el => {
    openStates[el.id] = el.style.display !== "none";
  });

  listContainer.innerHTML = "";
  let idx = 0;

  function addBlock(key, values, isOpenByDefault) {
    if (!Array.isArray(values) || values.length === 0) return;

    const contentId = "content-" + key.replace(/\s+/g, "_");
    const button = document.createElement("button");
    button.className = "title";
    button.innerText = key;
    button.setAttribute("onclick", `toggleContent(this, "${contentId}")`);

    const content = document.createElement("div");
    content.id = contentId;
    content.className = "schedule-grid";

    values.forEach(value => {
      const a = document.createElement("a");
      a.href = `/raspo/${value}`;
      a.className = "schedule-grid-card";
      a.innerHTML = `<p>${value}</p>`;
      content.appendChild(a);
    });

    if (openStates.hasOwnProperty(contentId)) {
      content.style.display = openStates[contentId] ? "grid" : "none";
    } else {
      content.style.display = isOpenByDefault ? "grid" : "none";
    }

    listContainer.appendChild(button);
    listContainer.appendChild(content);
    idx++;
  }

  // 1) Все остальное (не месяц, не Другое, не Текущий месяц) — в порядке ответа сервера, открыты
  for (const key in data) {
    if (!data.hasOwnProperty(key)) continue;
    if (SPECIAL_KEYS.has(key)) continue;
    addBlock(key, data[key], true);
  }

  // 2) Другое — открыт
  addBlock("Другое", data["Другое"], true);

  // 3) Текущий месяц — открыт
  const currentMonth = data["Текущий месяц"];
  if (currentMonth && data[currentMonth]) {
    addBlock(currentMonth, data[currentMonth], true);
  }

  // 4) Остальные месяцы в обратном порядке (декабрь → январь), закрыты
  const otherMonths = MONTHS.filter(m => m !== currentMonth);
  for (const month of [...otherMonths].reverse()) {
    addBlock(month, data[month], false);
  }
}

async function fetchData() {
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error("Ошибка: " + res.status);
    const data = await res.json();
    renderList(data);
  } catch (e) {
    console.error(e);
  } finally {
    setTimeout(fetchData, refreshInterval);
  }
}

fetchData();
