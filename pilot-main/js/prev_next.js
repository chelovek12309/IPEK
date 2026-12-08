function getDayFromUrl() {
  const path = window.location.pathname.split("/").filter(Boolean);
  return path[path.length - 1] || "";
}

const currentDay = getDayFromUrl();
const prevNextApiUrl = `/api/get_prev_next?date=${currentDay}`;

async function fetchPrevNext() {
  try {
    const res = await fetch(prevNextApiUrl);
    if (!res.ok) throw new Error("Ошибка prev/next: " + res.status);

    const data = await res.json();
    // формат: { day, prev, next }

    const prevLink = document.getElementById("prev-day");
    const nextLink = document.getElementById("next-day");

    if (prevLink && data.prev) {
      prevLink.href = data.prev;
    }

    if (nextLink && data.next) {
      nextLink.href = data.next;
    }
  } catch (e) {
    console.error(e);
  }
}

fetchPrevNext();
