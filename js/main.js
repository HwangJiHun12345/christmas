const starfield = document.querySelector(".starfield");
const starCount = window.matchMedia("(max-width: 600px)").matches ? 46 : 84;

for (let index = 0; index < starCount; index += 1) {
  const star = document.createElement("span");
  const size = Math.random() * 2.2 + 0.8;
  const isCross = index % 13 === 0;

  star.className = isCross ? "star star--cross" : "star";
  star.style.setProperty("--x", `${Math.random() * 100}%`);
  star.style.setProperty("--y", `${Math.random() * 76}%`);
  star.style.setProperty("--size", `${size}px`);
  star.style.setProperty("--opacity", `${Math.random() * 0.52 + 0.34}`);
  star.style.setProperty("--duration", `${Math.random() * 3 + 2.5}s`);
  star.style.setProperty("--delay", `${Math.random() * -5}s`);
  starfield.append(star);
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const addSnowflakes = (container, count, minSize = 2, sizeRange = 3) => {
  if (!container) {
    return;
  }

  for (let index = 0; index < count; index += 1) {
    const flake = document.createElement("span");
    const duration = Math.random() * 11 + 10;

    flake.className = "snowflake";
    flake.style.setProperty("--x", `${Math.random() * 100}%`);
    flake.style.setProperty("--size", `${Math.random() * sizeRange + minSize}px`);
    flake.style.setProperty("--opacity", `${Math.random() * 0.55 + 0.25}`);
    flake.style.setProperty("--duration", `${duration.toFixed(1)}s`);
    flake.style.setProperty("--delay", `${(-Math.random() * duration).toFixed(1)}s`);
    flake.style.setProperty("--drift-start", `${(Math.random() * 16 - 8).toFixed(1)}px`);
    flake.style.setProperty("--drift-mid", `${(Math.random() * 54 - 27).toFixed(1)}px`);
    flake.style.setProperty("--drift-end", `${(Math.random() * 84 - 42).toFixed(1)}px`);
    container.append(flake);
  }
};

if (!reducedMotion.matches) {
  const isSmallScreen = window.matchMedia("(max-width: 600px)").matches;
  const snowfallCount = isSmallScreen ? 32 : 56;
  const crossfadeSnowfallCount = isSmallScreen ? 64 : 112;

  addSnowflakes(document.querySelector(".snowfall"), snowfallCount);
  addSnowflakes(document.querySelector(".crossfade-snowfall"), crossfadeSnowfallCount, 2.4, 3.8);
}

if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  const card = document.querySelector(".christmas-card");
  let frame = 0;

  card.addEventListener("pointermove", (event) => {
    if (frame) {
      window.cancelAnimationFrame(frame);
    }

    frame = window.requestAnimationFrame(() => {
      const bounds = card.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--sky-x", `${offsetX * -8}px`);
      card.style.setProperty("--sky-y", `${offsetY * -6}px`);
    });
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--sky-x", "0px");
    card.style.setProperty("--sky-y", "0px");
  });
}

const crossfadeStage = document.querySelector("[data-crossfade-stage]");

if (crossfadeStage && !reducedMotion.matches) {
  const greeting = crossfadeStage.querySelector(".greeting");
  let crossfadeFrame = 0;

  const updateCrossfade = () => {
    const stageTop = crossfadeStage.getBoundingClientRect().top;
    const viewportHeight = crossfadeStage.querySelector(".christmas-card").offsetHeight;
    const transitionDistance = viewportHeight * 0.9;
    const scrollOffset = Math.max(-stageTop, 0);
    const progress = transitionDistance > 0
      ? Math.min(Math.max(scrollOffset / transitionDistance, 0), 1)
      : 1;
    const pageThreeTransitionStart = Math.max(crossfadeStage.offsetHeight - viewportHeight, 0);
    const pageThreeProgress = Math.min(
      Math.max((scrollOffset - pageThreeTransitionStart) / viewportHeight, 0),
      1
    );

    crossfadeStage.style.setProperty("--crossfade-progress", progress.toFixed(3));
    document.documentElement.style.setProperty("--page-three-progress", pageThreeProgress.toFixed(3));
    greeting.style.setProperty("--greeting-scroll-offset", `${(-64 * progress).toFixed(1)}px`);
    crossfadeFrame = 0;
  };

  const scheduleCrossfade = () => {
    if (crossfadeFrame) {
      return;
    }

    crossfadeFrame = window.requestAnimationFrame(updateCrossfade);
  };

  updateCrossfade();
  window.addEventListener("scroll", scheduleCrossfade, { passive: true });
  window.addEventListener("resize", scheduleCrossfade);
}

const countdown = document.querySelector("[data-countdown-target]");

if (countdown) {
  const targetTime = Date.parse(countdown.dataset.countdownTarget);
  const daysElement = countdown.querySelector("[data-countdown-days]");
  const hoursElement = countdown.querySelector("[data-countdown-hours]");
  const minutesElement = countdown.querySelector("[data-countdown-minutes]");
  const secondsElement = countdown.querySelector("[data-countdown-seconds]");
  const message = document.querySelector("[data-countdown-message]");
  let countdownInterval;

  if (!Number.isFinite(targetTime)) {
    console.error("The countdown target date is invalid.");
    message.textContent = "카운트다운 날짜를 확인할 수 없습니다.";
  } else {
    const updateCountdown = () => {
      const remainingSeconds = Math.floor((targetTime - Date.now()) / 1000);

      if (remainingSeconds <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        message.textContent = "크리스마스가 찾아왔어요. 즐거운 하루 보내세요!";
        window.clearInterval(countdownInterval);
        return;
      }

      const days = Math.floor(remainingSeconds / 86400);
      const hours = Math.floor((remainingSeconds % 86400) / 3600);
      const minutes = Math.floor((remainingSeconds % 3600) / 60);
      const seconds = remainingSeconds % 60;

      daysElement.textContent = String(days).padStart(2, "0");
      hoursElement.textContent = String(hours).padStart(2, "0");
      minutesElement.textContent = String(minutes).padStart(2, "0");
      secondsElement.textContent = String(seconds).padStart(2, "0");
    };

    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
  }
}

const locationGrid = document.querySelector(".location-grid");
const locationDialog = document.querySelector("#location-dialog");

if (locationGrid && locationDialog) {
  const dialogTitle = locationDialog.querySelector("[data-location-dialog-title]");
  const dialogImage = locationDialog.querySelector("[data-location-dialog-image]");
  const dialogImageLabel = locationDialog.querySelector("[data-location-dialog-image-label]");
  const dialogDescription = locationDialog.querySelector("[data-location-dialog-description]");
  const dialogInfo = locationDialog.querySelector("[data-location-dialog-info]");
  const dialogAddress = locationDialog.querySelector("[data-location-dialog-address]");
  const dialogPhone = locationDialog.querySelector("[data-location-dialog-phone]");
  const dialogMap = locationDialog.querySelector("[data-location-dialog-map]");
  const closeDialogButton = locationDialog.querySelector("[data-location-dialog-close]");
  const naverMapPlace = {
    name: "크리스피크림도넛 롯데백화점 광주점",
    address: "광주광역시 동구 독립로 268, 롯데백화점 광주점 지하 1층",
    phone: "0507-1385-1070",
    mapUrl: "https://map.naver.com/p/entry/place/1054553067?lng=126.9120563&lat=35.1545675&placePath=%2Fhome&entry=plt&searchType=place"
  };
  let openingCard = null;

  if (!dialogTitle || !dialogImage || !dialogImageLabel || !dialogDescription || !dialogInfo || !dialogAddress || !dialogPhone || !dialogMap || !closeDialogButton) {
    console.error("The location dialog is missing required content.");
  } else {
    locationGrid.addEventListener("click", (event) => {
      const card = event.target instanceof Element ? event.target.closest(".location-card") : null;

      if (!card || !locationGrid.contains(card)) {
        return;
      }

      const placeId = card.dataset.locationId;

      if (!placeId || !/^[1-5]$/.test(placeId)) {
        console.error("The selected location id is invalid.");
        return;
      }

      const locationInfo = placeId === "4" ? naverMapPlace : null;
      dialogTitle.textContent = locationInfo ? locationInfo.name : `장소 ${placeId}`;
      dialogDescription.hidden = Boolean(locationInfo);
      dialogDescription.textContent = "장소 사진과 자세한 설명은 추후 추가할 예정입니다.";
      dialogInfo.hidden = !locationInfo;
      dialogMap.hidden = !locationInfo;

      if (locationInfo) {
        dialogAddress.textContent = locationInfo.address;
        dialogPhone.textContent = locationInfo.phone;
        dialogPhone.href = `tel:${locationInfo.phone.replace(/-/g, "")}`;
        dialogMap.href = locationInfo.mapUrl;
      }

      dialogImage.classList.remove("location-art--1", "location-art--2", "location-art--3", "location-art--4", "location-art--5");
      dialogImage.classList.add(`location-art--${placeId}`);
      dialogImageLabel.textContent = locationInfo ? "매장 사진 준비 중" : "장소 사진 준비 중";
      dialogImage.setAttribute("aria-label", `${locationInfo ? locationInfo.name : `장소 ${placeId}`} 사진 준비 중`);
      openingCard = card;
      locationDialog.showModal();
    });

    closeDialogButton.addEventListener("click", () => {
      locationDialog.close();
    });

    locationDialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        locationDialog.close();
      }
    });

    locationDialog.addEventListener("click", (event) => {
      if (event.target === locationDialog) {
        locationDialog.close();
      }
    });

    locationDialog.addEventListener("close", () => {
      if (openingCard) {
        openingCard.focus();
      }
    });
  }
}
