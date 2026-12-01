import { TRIP_DAYS, ACTIVITIES } from "./data/itinerary.js";

const TRIP_START_DATE = "2027-01-22";
const DAY_INDEX_BY_ISO = {
  "2027-01-22": 0,
  "2027-01-23": 1,
  "2027-01-24": 2,
  "2027-01-25": 3
};

function parseHHMM(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

const SLOTS = ACTIVITIES.map((item, index) => {
  const dayOffset = DAY_INDEX_BY_ISO[item.dateISO] ?? 0;
  const startOrd = dayOffset * 1440 + parseHHMM(item.start);
  const isLate = item.displayTime.includes("Late");
  // Extend "Late" evening slots until 01:30 CET next morning so late-night checks stay on the active evening
  const endOrd = isLate
    ? dayOffset * 1440 + 25 * 60 + 30
    : dayOffset * 1440 + parseHHMM(item.end);
  return { ...item, index, startOrd, endOrd, isLate };
});

const cetFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Vienna",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});

export function getCETParts(nowMs = Date.now()) {
  const parts = {};
  for (const p of cetFormatter.formatToParts(new Date(nowMs))) {
    if (p.type !== "literal") parts[p.type] = p.value;
  }
  const dateISO = `${parts.year}-${parts.month}-${parts.day}`;
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const minutesOfDay = hour * 60 + minute;
  const clockLabel = `${parts.weekday} ${parts.hour}:${parts.minute} CET`;
  return { dateISO, minutesOfDay, clockLabel };
}

export function computeTargetState(nowMs = Date.now()) {
  const { dateISO, minutesOfDay, clockLabel } = getCETParts(nowMs);

  // Before 22 Jan 2027 CET -> default to Day 1 Stop #1
  if (dateISO < TRIP_START_DATE) {
    return {
      targetIndex: 0,
      mode: "pretrip",
      progressPct: 0,
      badgeText: `Stop 1 of ${SLOTS.length} · Starts Fri 22 Jan`,
      clockLabel
    };
  }

  // Compute ordinal minutes relative to 2027-01-22 00:00 CET
  const [y, mo, d] = dateISO.split("-").map(Number);
  const utcDayDiff = Math.round(
    (Date.UTC(y, mo - 1, d) - Date.UTC(2027, 0, 22)) / 86400000
  );
  const currentOrd = utcDayDiff * 1440 + minutesOfDay;

  const lastEndOrd = SLOTS[SLOTS.length - 1].endOrd;
  if (currentOrd >= lastEndOrd) {
    return {
      targetIndex: 0,
      mode: "posttrip",
      progressPct: 0,
      badgeText: `Stop 1 of ${SLOTS.length} · Trip Complete`,
      clockLabel
    };
  }

  for (let i = 0; i < SLOTS.length; i++) {
    const slot = SLOTS[i];
    if (currentOrd >= slot.startOrd && currentOrd < slot.endOrd) {
      const duration = Math.max(1, slot.endOrd - slot.startOrd);
      const elapsed = currentOrd - slot.startOrd;
      const progressPct = Math.min(100, Math.max(4, Math.round((elapsed / duration) * 100)));
      const minsLeft = slot.endOrd - currentOrd;
      const leftText = slot.isLate
        ? "Evening Chill"
        : minsLeft >= 60
          ? `${Math.floor(minsLeft / 60)}h ${minsLeft % 60}m left`
          : `${minsLeft}m left`;
      return {
        targetIndex: i,
        mode: "live",
        progressPct,
        badgeText: `LIVE NOW · ${leftText}`,
        clockLabel
      };
    }

    if (currentOrd < slot.startOrd) {
      return {
        targetIndex: i,
        mode: "upcoming",
        progressPct: 0,
        badgeText: `NEXT UP · Starts ${slot.start}`,
        clockLabel
      };
    }
  }

  return {
    targetIndex: 0,
    mode: "pretrip",
    progressPct: 0,
    badgeText: `Stop 1 of ${SLOTS.length}`,
    clockLabel
  };
}

// ================= DOM CONTROLLER =================
function initApp() {
  if (typeof document === "undefined") return;

  const els = {
    html: document.documentElement,
    metaTheme: document.getElementById("meta-theme-color"),
    cetClock: document.getElementById("cet-clock"),
    btnJumpNow: document.getElementById("btn-jump-now"),
    dayStrip: document.getElementById("day-strip"),
    dayBannerTitle: document.getElementById("day-banner-title"),
    dayBannerBudget: document.getElementById("day-banner-budget"),
    card: document.getElementById("activity-card"),
    statusBadge: document.getElementById("status-badge"),
    costPill: document.getElementById("activity-cost"),
    timeRange: document.getElementById("activity-time"),
    title: document.getElementById("activity-title"),
    costNote: document.getElementById("activity-cost-note"),
    liveProgress: document.getElementById("live-progress"),
    liveProgressFill: document.getElementById("live-progress-fill"),
    rankBanner: document.getElementById("rank-banner"),
    summary: document.getElementById("activity-summary"),
    choicesList: document.getElementById("choices-list"),
    practicalNote: document.getElementById("practical-note"),
    routesStack: document.getElementById("routes-stack"),
    placesSection: document.getElementById("places-section"),
    placesWrap: document.getElementById("places-wrap"),
    btnUpNext: document.getElementById("btn-up-next"),
    upNextKicker: document.getElementById("up-next-kicker"),
    upNextTitle: document.getElementById("up-next-title"),
    btnPrev: document.getElementById("btn-prev-stop"),
    btnNext: document.getElementById("btn-next-stop"),
    btnAllStops: document.getElementById("btn-all-stops"),
    triggerCounter: document.getElementById("trigger-counter"),
    sheetBackdrop: document.getElementById("sheet-backdrop"),
    btnCloseSheet: document.getElementById("btn-close-sheet"),
    sheetBody: document.getElementById("sheet-body")
  };

  let targetState = computeTargetState();
  let currentIndex = targetState.targetIndex;
  let userHasNavigated = false;

  // Support deep-linking via URL hash (#d2-belvedere)
  const hashId = window.location.hash.replace(/^#/, "");
  if (hashId) {
    const found = SLOTS.findIndex((s) => s.id === hashId);
    if (found >= 0) {
      currentIndex = found;
      userHasNavigated = found !== targetState.targetIndex;
    }
  }

  // Build 4 Day Pills
  TRIP_DAYS.forEach((day, dIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-pill";
    btn.id = `tab-${day.id}`;
    btn.setAttribute("role", "tab");
    btn.dataset.dayIndex = String(dIdx);
    btn.innerHTML = `
      <span class="day-pill-date">${day.shortLabel}</span>
      <span class="day-pill-city">${day.cityShort}</span>
    `;
    btn.addEventListener("click", () => {
      // If today has the live/upcoming target stop, jump there; otherwise jump to first stop of that day
      const targetDay = SLOTS[targetState.targetIndex].dayIndex;
      const nextIdx =
        targetState.mode === "live" && targetDay === dIdx
          ? targetState.targetIndex
          : SLOTS.findIndex((s) => s.dayIndex === dIdx);
      if (nextIdx >= 0) goToIndex(nextIdx, nextIdx > currentIndex ? "next" : "prev");
    });
    els.dayStrip.appendChild(btn);
  });

  // Build All-Stops Sheet once, update selection dynamically
  function buildSheet() {
    els.sheetBody.innerHTML = "";
    TRIP_DAYS.forEach((day, dIdx) => {
      const group = document.createElement("div");
      group.className = "sheet-day-group";

      const heading = document.createElement("div");
      heading.className = "sheet-day-heading";
      heading.innerHTML = `<span>${day.fullTitle}</span><span>${day.dayTotal}</span>`;
      group.appendChild(heading);

      SLOTS.filter((s) => s.dayIndex === dIdx).forEach((slot) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "sheet-stop-btn";
        row.dataset.stopIndex = String(slot.index);
        const rankPrefix = slot.rank ? `[#${slot.rank.num}] ` : "";
        row.innerHTML = `
          <span class="sheet-stop-time">${slot.displayTime}</span>
          <span class="sheet-stop-title">${rankPrefix}${slot.title}</span>
          <span class="sheet-stop-cost">${slot.cost}</span>
        `;
        row.addEventListener("click", () => {
          closeSheet();
          goToIndex(slot.index, slot.index >= currentIndex ? "next" : "prev");
        });
        group.appendChild(row);
      });

      els.sheetBody.appendChild(group);
    });
  }
  buildSheet();

  function render(direction = null) {
    const slot = SLOTS[currentIndex];
    const day = TRIP_DAYS[slot.dayIndex];

    // Theme switch (Vienna terracotta vs Prague pine teal)
    els.html.setAttribute("data-theme", day.theme);
    if (els.metaTheme) {
      els.metaTheme.setAttribute("content", day.theme === "prague" ? "#19676c" : "#af3d2c");
    }

    // Clock + "Now" reset pill
    els.cetClock.textContent = targetState.clockLabel;
    const isAtTarget = currentIndex === targetState.targetIndex;
    els.btnJumpNow.hidden = isAtTarget;
    els.btnJumpNow.textContent =
      targetState.mode === "live" || targetState.mode === "upcoming" ? "Now ↺" : "Start ↺";

    // Day pills active state
    els.dayStrip.querySelectorAll(".day-pill").forEach((pill) => {
      const active = Number(pill.dataset.dayIndex) === slot.dayIndex;
      pill.setAttribute("aria-selected", active ? "true" : "false");
    });

    // Day banner
    els.dayBannerTitle.textContent = day.fullTitle;
    els.dayBannerBudget.textContent = `Day est. ${day.dayTotal}`;

    // Status badge & live progress
    const isLiveCard = isAtTarget && targetState.mode === "live";
    const isUpcomingCard = isAtTarget && targetState.mode === "upcoming";
    els.statusBadge.className = `status-badge${isLiveCard ? " is-live" : ""}`;
    if (isLiveCard) {
      els.statusBadge.innerHTML = `<span class="live-indicator" aria-hidden="true"></span><span>${targetState.badgeText}</span>`;
      els.liveProgress.hidden = false;
      els.liveProgressFill.style.width = `${targetState.progressPct}%`;
    } else if (isUpcomingCard) {
      els.statusBadge.textContent = targetState.badgeText;
      els.liveProgress.hidden = true;
    } else {
      els.statusBadge.textContent = `Stop ${currentIndex + 1} of ${SLOTS.length} · ${slot.city}`;
      els.liveProgress.hidden = true;
    }

    // Core text
    els.costPill.textContent = slot.cost;
    els.timeRange.textContent = slot.displayTime;
    els.title.textContent = slot.title;
    els.costNote.textContent = slot.costNote || "";
    els.costNote.hidden = !slot.costNote;

    // Paid Rank badge
    if (slot.rank) {
      els.rankBanner.hidden = false;
      const isPriority = slot.rank.num <= 2;
      els.rankBanner.className = `rank-banner${isPriority ? " is-priority" : ""}`;
      els.rankBanner.textContent = `${isPriority ? "★" : "•"} ${slot.rank.label}`;
    } else {
      els.rankBanner.hidden = true;
    }

    els.summary.textContent = slot.summary;

    // Choices (Option A / Option B)
    if (slot.choices && slot.choices.length > 0) {
      els.choicesList.hidden = false;
      els.choicesList.innerHTML = slot.choices
        .map(
          (c) => `
          <div class="choice-item">
            <span class="choice-badge">${c.badge}</span>
            <span class="choice-title">${c.title}</span>
            <span class="choice-detail">${c.detail}</span>
          </div>
        `
        )
        .join("");
    } else {
      els.choicesList.hidden = true;
      els.choicesList.innerHTML = "";
    }

    // Practical Note
    if (slot.note) {
      els.practicalNote.hidden = false;
      els.practicalNote.textContent = slot.note;
    } else {
      els.practicalNote.hidden = true;
    }

    // Primary Route CTA Buttons
    if (slot.routes && slot.routes.length > 0) {
      els.routesStack.hidden = false;
      els.routesStack.innerHTML = slot.routes
        .map((r, idx) => {
          const icon = r.mode === "walking" ? "🚶" : "🚆";
          const cls = idx === 0 ? "route-btn" : "route-btn is-secondary";
          return `
            <a class="${cls}" href="${r.url}" target="_blank" rel="noopener noreferrer">
              <span class="route-btn-left">
                <span aria-hidden="true">${icon}</span>
                <span>${r.label}</span>
              </span>
              <span class="route-arrow" aria-hidden="true">↗</span>
            </a>
          `;
        })
        .join("");
    } else {
      els.routesStack.hidden = true;
      els.routesStack.innerHTML = "";
    }

    // Places & Ticket Chips
    if (slot.places && slot.places.length > 0) {
      els.placesSection.hidden = false;
      els.placesWrap.innerHTML = slot.places
        .map((p) => {
          const icon = p.kind === "info" ? "🎟️" : "📍";
          return `
            <a class="place-chip" href="${p.url}" target="_blank" rel="noopener noreferrer">
              <span class="place-chip-icon" aria-hidden="true">${icon}</span>
              <span>${p.name}</span>
            </a>
          `;
        })
        .join("");
    } else {
      els.placesSection.hidden = true;
      els.placesWrap.innerHTML = "";
    }

    // Up Next Peek Strip
    if (currentIndex < SLOTS.length - 1) {
      const nextSlot = SLOTS[currentIndex + 1];
      const nextDayPrefix =
        nextSlot.dayIndex !== slot.dayIndex ? `${TRIP_DAYS[nextSlot.dayIndex].shortLabel} · ` : "";
      els.btnUpNext.hidden = false;
      els.upNextKicker.textContent = "Up Next";
      els.upNextTitle.textContent = `${nextDayPrefix}${nextSlot.displayTime} — ${nextSlot.title}`;
    } else {
      els.btnUpNext.hidden = true;
    }

    // Bottom Navigation Controls
    els.btnPrev.disabled = currentIndex === 0;
    els.btnNext.disabled = currentIndex === SLOTS.length - 1;
    els.triggerCounter.textContent = `Stop ${currentIndex + 1} / ${SLOTS.length}`;

    // Update URL hash quietly
    window.history.replaceState(null, "", `#${slot.id}`);

    // Subtle directional transition
    if (direction) {
      els.card.classList.remove("anim-next", "anim-prev");
      void els.card.offsetWidth;
      els.card.classList.add(direction === "next" ? "anim-next" : "anim-prev");
    }
  }

  function goToIndex(nextIndex, direction = "next", fromAuto = false) {
    const clamped = Math.max(0, Math.min(SLOTS.length - 1, nextIndex));
    if (!fromAuto) {
      userHasNavigated = clamped !== targetState.targetIndex;
    }
    currentIndex = clamped;
    render(direction);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Controls
  els.btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) goToIndex(currentIndex - 1, "prev");
  });

  els.btnNext.addEventListener("click", () => {
    if (currentIndex < SLOTS.length - 1) goToIndex(currentIndex + 1, "next");
  });

  els.btnUpNext.addEventListener("click", () => {
    if (currentIndex < SLOTS.length - 1) goToIndex(currentIndex + 1, "next");
  });

  els.btnJumpNow.addEventListener("click", () => {
    targetState = computeTargetState();
    userHasNavigated = false;
    const dir = targetState.targetIndex >= currentIndex ? "next" : "prev";
    goToIndex(targetState.targetIndex, dir, true);
  });

  // Slide-up All-Stops Sheet
  function openSheet() {
    els.sheetBackdrop.hidden = false;
    els.btnAllStops.setAttribute("aria-expanded", "true");
    els.sheetBody.querySelectorAll(".sheet-stop-btn").forEach((btn) => {
      const active = Number(btn.dataset.stopIndex) === currentIndex;
      btn.classList.toggle("is-selected", active);
      if (active) {
        requestAnimationFrame(() => btn.scrollIntoView({ block: "center" }));
      }
    });
  }

  function closeSheet() {
    els.sheetBackdrop.hidden = true;
    els.btnAllStops.setAttribute("aria-expanded", "false");
  }

  els.btnAllStops.addEventListener("click", openSheet);
  els.btnCloseSheet.addEventListener("click", closeSheet);
  els.sheetBackdrop.addEventListener("click", (e) => {
    if (e.target === els.sheetBackdrop) closeSheet();
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (!els.sheetBackdrop.hidden) {
      if (e.key === "Escape") closeSheet();
      return;
    }
    if (e.key === "ArrowRight" && currentIndex < SLOTS.length - 1) {
      goToIndex(currentIndex + 1, "next");
    } else if (e.key === "ArrowLeft" && currentIndex > 0) {
      goToIndex(currentIndex - 1, "prev");
    }
  });

  // Horizontal touch swipe on the main stage
  let touchStartX = 0;
  let touchStartY = 0;
  els.card.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  els.card.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && currentIndex < SLOTS.length - 1) {
          goToIndex(currentIndex + 1, "next");
        } else if (dx > 0 && currentIndex > 0) {
          goToIndex(currentIndex - 1, "prev");
        }
      }
    },
    { passive: true }
  );

  // Live CET clock auto-refresh every 30s without interrupting manual browsing
  setInterval(() => {
    const prevTarget = targetState.targetIndex;
    targetState = computeTargetState();
    if (!userHasNavigated && targetState.targetIndex !== prevTarget) {
      currentIndex = targetState.targetIndex;
      render("next");
    } else {
      render(null);
    }
  }, 30000);

  render(null);

  // Register offline Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

initApp();
