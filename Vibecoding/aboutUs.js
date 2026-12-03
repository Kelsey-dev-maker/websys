// ===== 5. SHOP SCHEDULE: "View schedule" button in the About us map card =====
(function () {
  const openBtn = document.getElementById("hours-toggle");
  const modal = document.getElementById("hours-modal");
  const closeBtn = document.getElementById("hours-close");
  const list = document.getElementById("hours-list");
  if (!openBtn || !modal || !closeBtn || !list) return;

  // highlight today's row (based on Cebu time)
  const todayName = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Manila"
  });
  list.querySelectorAll("li").forEach((li) => {
    if (li.firstElementChild.textContent === todayName) li.classList.add("is-today");
  });

  function openHours() {
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    openBtn.setAttribute("aria-expanded", "true");
    closeBtn.focus();
  }
  function closeHours() {
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    openBtn.setAttribute("aria-expanded", "false");
    openBtn.focus();
  }

  openBtn.addEventListener("click", openHours);
  closeBtn.addEventListener("click", closeHours);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeHours(); }); // click outside
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeHours();
  });
})();