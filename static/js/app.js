(() => {
  "use strict";

  const INVENTORY = {
    flights: [
      {
        id: "ma-402",
        code: "MA 402",
        carrier: "Meridian Air",
        title: "JFK → LHR · Atlantic Red-Eye",
        origin: "JFK",
        originCity: "New York",
        dest: "LHR",
        destCity: "London",
        depart: "19:40",
        durationMins: 415,
        durationLabel: "6h 55m",
        direct: true,
        stopsLabel: "Nonstop",
        gate: "B14",
        cabin: "MAIN CABIN",
        price: 486,
        badge: "Nonstop",
        notes: "Carry-on + hot dinner included"
      },
      {
        id: "aj-118",
        code: "AJ 118",
        carrier: "Aurelia Jet",
        title: "ORD → FCO · Mediterranean Direct",
        origin: "ORD",
        originCity: "Chicago",
        dest: "FCO",
        destCity: "Rome",
        depart: "20:25",
        durationMins: 550,
        durationLabel: "9h 10m",
        direct: true,
        stopsLabel: "Nonstop",
        gate: "M08",
        cabin: "ECONOMY FLEX",
        price: 612,
        badge: "Best Value",
        notes: "Free seat choice & priority boarding"
      },
      {
        id: "hw-709",
        code: "HW 709",
        carrier: "Helvetia Wings",
        title: "BOS → ZRH · Alpine Overnight",
        origin: "BOS",
        originCity: "Boston",
        dest: "ZRH",
        destCity: "Zurich",
        depart: "21:50",
        durationMins: 520,
        durationLabel: "8h 40m",
        direct: false,
        stopsLabel: "1 Stop (DUB)",
        gate: "E04",
        cabin: "SAVER FARE",
        price: 438,
        badge: "Lowest Fare",
        notes: "1h 05m transfer at Dublin Terminal 2"
      },
      {
        id: "sk-305",
        code: "SK 305",
        carrier: "Nordic Line",
        title: "EWR → CPH · Copenhagen Express",
        origin: "EWR",
        originCity: "Newark",
        dest: "CPH",
        destCity: "Copenhagen",
        depart: "18:15",
        durationMins: 465,
        durationLabel: "7h 45m",
        direct: true,
        stopsLabel: "Nonstop",
        gate: "C82",
        cabin: "PLUS CABIN",
        price: 534,
        badge: "Fastest",
        notes: "Fast-track security + lounge voucher"
      }
    ],
    rail: [
      {
        id: "tgv-9211",
        code: "TGV 9211",
        carrier: "EuroRail Express",
        title: "PAR → ZRH · Lyria High-Speed",
        origin: "PAR",
        originCity: "Paris Gare de Lyon",
        dest: "ZRH",
        destCity: "Zurich HB",
        depart: "09:22",
        durationMins: 244,
        durationLabel: "4h 04m",
        direct: true,
        stopsLabel: "Direct Rail",
        gate: "TRK 07",
        cabin: "2ND CLASS",
        price: 94,
        badge: "Direct",
        notes: "Power outlet, Wi-Fi & bistro car"
      },
      {
        id: "fr-9624",
        code: "FR 9624",
        carrier: "Linea Rossa",
        title: "ROM → MIL · Freccia Executive",
        origin: "ROM",
        originCity: "Roma Termini",
        dest: "MIL",
        destCity: "Milano Centrale",
        depart: "11:10",
        durationMins: 179,
        durationLabel: "2h 59m",
        direct: true,
        stopsLabel: "Direct Rail",
        gate: "TRK 11",
        cabin: "BUSINESS QUIET",
        price: 78,
        badge: "Fastest",
        notes: "Complimentary espresso & quiet coach"
      },
      {
        id: "ns-9142",
        code: "NS 9142",
        carrier: "NorthSea Rail",
        title: "LON → AMS · Channel Connection",
        origin: "LON",
        originCity: "St Pancras Intl",
        dest: "AMS",
        destCity: "Amsterdam Centraal",
        depart: "10:04",
        durationMins: 282,
        durationLabel: "4h 42m",
        direct: false,
        stopsLabel: "1 Transfer (BRU)",
        gate: "TRK 09",
        cabin: "STD PREMIER",
        price: 116,
        badge: "Flexible",
        notes: "28-min cross-platform connection in Brussels"
      }
    ],
    stays: [
      {
        id: "stay-rom",
        code: "HTL-ROM",
        carrier: "Piazza Vault Hotel",
        title: "Rome Termini Transit Suites",
        origin: "ROM",
        originCity: "Check-In 14:00",
        dest: "FCO",
        destCity: "Leonardo Express",
        depart: "14:00",
        durationMins: 60,
        durationLabel: "1 Night",
        direct: true,
        stopsLabel: "Station Walkway",
        gate: "RM 412",
        cabin: "TRANSIT SUITE",
        price: 174,
        badge: "Rail Access",
        notes: "Direct station corridor · 07:00 early check-in"
      },
      {
        id: "stay-zrh",
        code: "HTL-ZRH",
        carrier: "Helvetia Stay",
        title: "Zurich Airport Runway Loft",
        origin: "ZRH",
        originCity: "Terminal 2",
        dest: "ZRH",
        destCity: "3-Min Shuttle",
        depart: "15:00",
        durationMins: 45,
        durationLabel: "1 Night",
        direct: true,
        stopsLabel: "Airport Direct",
        gate: "RM 806",
        cabin: "SOUNDPROOF LOFT",
        price: 210,
        badge: "Crew Favorite",
        notes: "04:30 early breakfast · Acoustic glass"
      },
      {
        id: "stay-lon",
        code: "HTL-LON",
        carrier: "Thames Gate Inn",
        title: "London Paddington Aero House",
        origin: "PAD",
        originCity: "Paddington",
        dest: "LHR",
        destCity: "15m Express",
        depart: "15:00",
        durationMins: 90,
        durationLabel: "1 Night",
        direct: false,
        stopsLabel: "15m Express Link",
        gate: "RM 219",
        cabin: "CLUB KING",
        price: 188,
        badge: "Business Ready",
        notes: "Mobile key check-in · High-speed desk"
      }
    ]
  };

  const state = {
    mode: "flights",
    query: "",
    directOnly: false,
    sortBy: "price",
    travelers: 1,
    selectedId: "ma-402"
  };

  const toastEl = document.getElementById("aero-toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3200);
  }

  // Mobile nav toggle
  const menuBtn = document.querySelector(".aero-menu-btn");
  const navEl = document.getElementById("aero-nav");
  if (menuBtn && navEl) {
    menuBtn.addEventListener("click", () => {
      const open = navEl.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Live Departure Board status cycler
  const boardCycleBtn = document.getElementById("board-cycle-btn");
  const boardRows = document.getElementById("board-rows");
  const boardClock = document.getElementById("board-clock");
  const statuses = [
    { label: "BOARDING", tone: "live" },
    { label: "ON TIME", tone: "ok" },
    { label: "FINAL CALL", tone: "warn" },
    { label: "GATE OPEN", tone: "live" }
  ];
  let statusTick = 0;

  if (boardCycleBtn && boardRows) {
    boardCycleBtn.addEventListener("click", () => {
      statusTick += 1;
      const pills = boardRows.querySelectorAll(".board-status");
      pills.forEach((pill, idx) => {
        const next = statuses[(idx + statusTick) % statuses.length];
        pill.textContent = next.label;
        pill.className = "board-status board-status--" + next.tone;
      });
      if (boardClock) {
        const minute = String((35 + statusTick * 4) % 60).padStart(2, "0");
        boardClock.textContent = "UTC 19:" + minute;
      }
      showToast("Simulated departure board telemetry refreshed.");
    });
  }

  // Comparator elements
  const listEl = document.getElementById("itinerary-list");
  if (!listEl) return;

  const modeTabs = document.querySelectorAll(".mode-tab");
  const formEl = document.getElementById("comparator-form");
  const typeInput = document.getElementById("comparator-type");
  const queryInput = document.getElementById("comparator-query");
  const directCheck = document.getElementById("direct-only");
  const sortSelect = document.getElementById("sort-select");
  const paxDec = document.getElementById("pax-dec");
  const paxInc = document.getElementById("pax-inc");
  const paxCount = document.getElementById("pax-count");
  const saveStubBtn = document.getElementById("bp-save-btn");

  if (typeInput && INVENTORY[typeInput.value]) {
    state.mode = typeInput.value;
  }
  if (queryInput && queryInput.value.trim()) {
    state.query = queryInput.value.trim();
  }

  function filteredItems() {
    const items = (INVENTORY[state.mode] || INVENTORY.flights).slice();
    const needle = state.query.toLowerCase();
    const matches = items.filter((item) => {
      if (state.directOnly && !item.direct) return false;
      if (!needle) return true;
      const haystack = [
        item.code,
        item.carrier,
        item.title,
        item.origin,
        item.originCity,
        item.dest,
        item.destCity,
        item.notes
      ].join(" ").toLowerCase();
      return haystack.includes(needle);
    });

    matches.sort((a, b) => {
      if (state.sortBy === "duration") return a.durationMins - b.durationMins;
      return a.price - b.price;
    });
    return matches;
  }

  function updateBoardingPass(item) {
    if (!item) return;
    const total = item.price * state.travelers;
    const unitLabel = state.mode === "stays" ? "per room / night" : "per traveler";
    const paxLabel = state.travelers === 1 ? "1 Adult" : state.travelers + " Adults";

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    set("bp-carrier", item.carrier.toUpperCase());
    set("bp-class", item.cabin);
    set("bp-origin", item.origin);
    set("bp-origin-city", item.originCity);
    set("bp-dest", item.dest);
    set("bp-dest-city", item.destCity);
    set("bp-code", item.code);
    set("bp-gate", item.gate);
    set("bp-time", item.depart);
    set("bp-duration", item.durationLabel);
    set("bp-pax", paxLabel);
    set("bp-stops", item.stopsLabel);
    set("bp-total", "$" + total.toLocaleString("en-US"));
    set("bp-unit", "$" + item.price + " " + unitLabel + " · Simulated fare");
  }

  function renderList() {
    const items = filteredItems();
    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="itinerary-empty">No simulated routes match those filters. Try clearing the search or turning off Nonstop only.</div>';
      return;
    }

    if (!items.some((item) => item.id === state.selectedId)) {
      state.selectedId = items[0].id;
    }

    listEl.innerHTML = items
      .map((item) => {
        const total = item.price * state.travelers;
        const selectedClass = item.id === state.selectedId ? " is-selected" : "";
        return (
          '<button type="button" class="itinerary-card' +
          selectedClass +
          '" data-id="' +
          item.id +
          '">' +
          "<div>" +
          '<div class="itinerary-card__meta">' +
          '<span class="itinerary-code">' +
          item.code +
          "</span>" +
          '<span class="itinerary-pill">' +
          item.badge +
          "</span>" +
          '<span class="itinerary-per">' +
          item.durationLabel +
          " · " +
          item.stopsLabel +
          "</span>" +
          "</div>" +
          "<h3>" +
          item.title +
          "</h3>" +
          '<p class="itinerary-sub">' +
          item.carrier +
          " · " +
          item.notes +
          "</p>" +
          "</div>" +
          '<div class="itinerary-price-col">' +
          '<span class="itinerary-price">$' +
          total.toLocaleString("en-US") +
          "</span>" +
          '<span class="itinerary-per">' +
          state.travelers +
          " × $" +
          item.price +
          "</span>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");

    const selected = items.find((item) => item.id === state.selectedId) || items[0];
    updateBoardingPass(selected);
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mode = tab.dataset.mode || "flights";
      if (typeInput) typeInput.value = state.mode;
      modeTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderList();
    });
  });

  if (queryInput) {
    queryInput.addEventListener("input", () => {
      state.query = queryInput.value.trim();
      renderList();
    });
  }

  if (formEl) {
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      state.query = queryInput ? queryInput.value.trim() : "";
      renderList();
      showToast("Filtered simulated " + state.mode + " departures.");
    });
  }

  if (directCheck) {
    directCheck.addEventListener("change", () => {
      state.directOnly = directCheck.checked;
      renderList();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sortBy = sortSelect.value;
      renderList();
    });
  }

  function updatePax(delta) {
    state.travelers = Math.max(1, Math.min(6, state.travelers + delta));
    if (paxCount) paxCount.textContent = String(state.travelers);
    renderList();
  }

  if (paxDec) paxDec.addEventListener("click", () => updatePax(-1));
  if (paxInc) paxInc.addEventListener("click", () => updatePax(1));

  listEl.addEventListener("click", (event) => {
    const card = event.target.closest(".itinerary-card");
    if (!card) return;
    state.selectedId = card.dataset.id;
    renderList();
  });

  if (saveStubBtn) {
    saveStubBtn.addEventListener("click", () => {
      const code = document.getElementById("bp-code")?.textContent || "DEMO";
      const total = document.getElementById("bp-total")?.textContent || "";
      showToast("Demo boarding stub " + code + " (" + total + ") ready — simulated preview only.");
    });
  }

  renderList();
})();
