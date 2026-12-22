const starfield = document.querySelector(".starfield");
const isSmallScreen = window.matchMedia("(max-width: 600px)").matches;
const isUhdScreen = window.matchMedia("(min-width: 2560px) and (min-height: 1440px)").matches;
const starCount = isSmallScreen ? 46 : isUhdScreen ? 336 : 84;

for (let index = 0; index < starCount; index += 1) {
  const star = document.createElement("span");
  const size = (Math.random() * 2.2 + 0.8) * (isUhdScreen ? 1.35 : 1);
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

const crossfadePanel = document.querySelector(".crossfade-panel");

if (crossfadePanel && !reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  const cursorTrail = crossfadePanel.querySelector(".crossfade-cursor-trail");
  let lastPoint = null;
  let trailSample = 0;

  const addTrailParticle = (className, x, y) => {
    const particle = document.createElement("span");
    const duration = Math.random() * 220 + 520;

    particle.className = className;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty("--trail-duration", `${duration.toFixed(0)}ms`);
    particle.style.setProperty("--trail-drift-x", `${(Math.random() * 24 - 12).toFixed(1)}px`);
    particle.style.setProperty("--trail-drift-y", `${(Math.random() * 24 - 12).toFixed(1)}px`);
    particle.style.setProperty("--trail-turn", `${Math.random() * 100 - 50}deg`);
    cursorTrail.append(particle);
    window.setTimeout(() => particle.remove(), duration + 50);
  };

  crossfadePanel.addEventListener("pointermove", (event) => {
    const bounds = crossfadePanel.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    if (lastPoint && Math.hypot(x - lastPoint.x, y - lastPoint.y) < 12) {
      return;
    }

    lastPoint = { x, y };
    addTrailParticle("crossfade-cursor-trail__dot", x, y);

    if (trailSample % 4 !== 3) {
      addTrailParticle("crossfade-cursor-trail__sparkle", x, y);
    }

    trailSample += 1;
  });

  crossfadePanel.addEventListener("pointerleave", () => {
    lastPoint = null;
  });
}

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
  addSnowflakes(document.querySelector(".snowfall"), 110, 3, 5);

  const shootingStarCount = isSmallScreen ? 3 : isUhdScreen ? 8 : 5;

  for (let index = 0; index < shootingStarCount; index += 1) {
    const shootingStar = document.createElement("span");
    const duration = Math.random() * 10 + 16;

    shootingStar.className = "shooting-star";
    shootingStar.style.setProperty("--shooting-x", `${Math.random() * 70 + 12}%`);
    shootingStar.style.setProperty("--shooting-y", `${Math.random() * 38 + 6}%`);
    const shootingStarScale = isUhdScreen ? 1.5 : 1;

    shootingStar.style.setProperty("--shooting-length", `${(Math.random() * 36 + 36) * shootingStarScale}px`);
    shootingStar.style.setProperty("--shooting-duration", `${duration.toFixed(1)}s`);
    shootingStar.style.setProperty("--shooting-delay", `${(-Math.random() * duration).toFixed(1)}s`);
    starfield.append(shootingStar);
  }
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
  const dialogCard = locationDialog.querySelector(".location-modal__card");
  const dialogImage = locationDialog.querySelector("[data-location-dialog-image]");
  const dialogImageLabel = locationDialog.querySelector("[data-location-dialog-image-label]");
  const dialogDescription = locationDialog.querySelector("[data-location-dialog-description]");
  const placeOneCards = locationDialog.querySelector("[data-place-one-cards]");
  const dialogSchedule = locationDialog.querySelector("[data-location-dialog-schedule]");
  const dialogInfo = locationDialog.querySelector("[data-location-dialog-info]");
  const dialogAddress = locationDialog.querySelector("[data-location-dialog-address]");
  const dialogPhone = locationDialog.querySelector("[data-location-dialog-phone]");
  const dialogPhoneRow = locationDialog.querySelector("[data-location-dialog-phone-row]");
  const dialogHours = locationDialog.querySelector("[data-location-dialog-hours]");
  const dialogMenu = locationDialog.querySelector("[data-location-dialog-menu]");
  const dialogMap = locationDialog.querySelector("[data-location-dialog-map]");
  const closeDialogButton = locationDialog.querySelector("[data-location-dialog-close]");
  const naverMapPlaces = {
    "2": {
      name: "크램드밀",
      address: "광주광역시 동구 동명로26번길 17 가동",
      phone: "0507-1463-1294",
      hours: "11:00–22:00 · 브레이크타임 15:00–17:00 · 매주 화요일 휴무",
      mapUrl: "https://map.naver.com/p/search/%ED%81%AC%EB%9E%A8%EB%93%9C%EB%B0%80?c=15.00,0,0,0,dh&placePath=%2Fhome%3Ffrom%3Dmap%26fromPanelNum%3D1%26additionalHeight%3D76%26timestamp%3D202612221618%26locale%3Dko%26svcName%3Dmap_pcv5%26searchText%3D%ED%81%AC%EB%9E%A8%EB%93%9C%EB%B0%80"
    },
    "3": {
      name: "롯데백화점 광주점",
      address: "광주광역시 동구 독립로 268",
      phone: "062-221-0313",
      hours: "월–목 10:30–20:00 · 금–일 10:30–20:30 · 지점 휴점일 별도",
      mapUrl: "https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%EA%B4%91%EC%A3%BC%EC%A0%90/place/12133962?c=15.00,0,0,0,dh&placePath=%2Fhome%3Fbk_query%3D%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%EA%B4%91%EC%A3%BC%EC%A0%90%26entry%3Dbmp%26from%3Dmap%26fromPanelNum%3D2%26timestamp%3D202612221619%26locale%3Dko%26svcName%3Dmap_pcv5%26searchText%3D%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%EA%B4%91%EC%A3%BC%EC%A0%90"
    },
    "4": {
      name: "크리스피크림도넛 롯데백광주점",
      address: "광주광역시 동구 독립로 268, 롯데백화점 광주점 지하 1층",
      phone: "",
      hours: "백화점 영업시간에 따라 운영 시간이 달라질 수 있습니다.",
      mapUrl: "https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%ED%81%AC%EB%A6%AC%EC%8A%A4%ED%94%BC/place/1054553067?c=15.00,0,0,0,dh&placePath=%2Fhome%3Fbk_query%3D%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%ED%81%AC%EB%A6%AC%EC%8A%A4%ED%94%BC%26entry%3Dbmp%26from%3Dmap%26fromPanelNum%3D2%26timestamp%3D202612221620%26locale%3Dko%26svcName%3Dmap_pcv5%26searchText%3D%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%ED%81%AC%EB%A6%AC%EC%8A%A4%ED%94%BC"
    },
    "5": {
      name: "국립아시아문화전당(ACC)",
      address: "광주광역시 동구 문화전당로 38",
      phone: "1899-5566",
      hours: "화·목·금·일 10:00–18:00 · 수·토 10:00–20:00 · 월요일 및 1월 1일 휴관 (시설·행사별 상이)",
      mapUrl: "https://map.naver.com/p/search/ACC/place/37039338?c=15.00,0,0,0,dh&placePath=%2Fhome%3Fbk_query%3DACC%26entry%3Dbmp%26fromPanelNum%3D2%26locale%3Dko%26searchText%3DACC%26svcName%3Dmap_pcv5%26timestamp%3D202612221620%26filterType%3D%EC%97%85%EC%B2%B4"
    }
  };
  let openingCard = null;

  if (!dialogTitle || !dialogCard || !dialogImage || !dialogImageLabel || !dialogDescription || !dialogSchedule || !dialogInfo || !dialogAddress || !dialogPhone || !dialogPhoneRow || !dialogHours || !dialogMenu || !dialogMap || !closeDialogButton) {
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

      const locationInfo = naverMapPlaces[placeId] ?? null;

      if (locationInfo) {
        window.location.assign(locationInfo.mapUrl);
        return;
      }

      dialogCard.classList.toggle("location-modal__card--image-third", ["2", "3", "4", "5"].includes(placeId));
      dialogCard.classList.toggle("location-modal__card--with-menu", placeId === "2");
      dialogCard.classList.toggle("location-modal__card--with-place-one", placeId === "1");
      dialogTitle.textContent = locationInfo ? locationInfo.name : placeId === "1" ? "집" : `장소 ${placeId}`;
      dialogDescription.hidden = placeId === "1";
      dialogDescription.textContent = "장소 사진과 자세한 설명은 추후 추가할 예정입니다.";
      if (placeOneCards) {
        placeOneCards.hidden = placeId !== "1";
      }
      dialogSchedule.hidden = true;
      dialogInfo.hidden = !locationInfo;
      dialogMenu.hidden = placeId !== "2";
      dialogMap.hidden = !locationInfo;

      if (locationInfo) {
        dialogAddress.textContent = locationInfo.address;
        dialogPhoneRow.hidden = !locationInfo.phone;
        dialogPhone.textContent = locationInfo.phone;
        dialogPhone.href = locationInfo.phone ? `tel:${locationInfo.phone.replace(/-/g, "")}` : "";
        dialogHours.textContent = locationInfo.hours;
        dialogMap.href = locationInfo.mapUrl;
      } else {
        dialogPhoneRow.hidden = false;
      }

      dialogImage.classList.remove("location-art--1", "location-art--2", "location-art--3", "location-art--4", "location-art--5");
      dialogImage.classList.add(`location-art--${placeId}`);
      dialogImageLabel.textContent = "장소 사진 준비 중";
      dialogImage.setAttribute("aria-label", `${locationInfo ? locationInfo.name : placeId === "1" ? "집" : `장소 ${placeId}`} 사진 준비 중`);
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

const placesMessageButton = document.querySelector("[data-open-places-message]");
const placesMessageDialog = document.querySelector("#places-message-dialog");
const closePlacesMessageButton = placesMessageDialog?.querySelector("[data-close-places-message]");
const placesMessageSnow = placesMessageDialog?.querySelector(".places-message-snow");

if (placesMessageButton && placesMessageDialog && closePlacesMessageButton && placesMessageSnow) {
  let closeTimer = null;

  const closePlacesMessage = () => {
    if (closeTimer !== null) {
      return;
    }

    placesMessageSnow.classList.remove("is-active");
    const fadeDuration = reducedMotion.matches ? 0 : 1000;
    closeTimer = window.setTimeout(() => {
      placesMessageDialog.close();
      closeTimer = null;
    }, fadeDuration);
  };

  placesMessageButton.addEventListener("click", () => {
    if (!placesMessageDialog.open) {
      placesMessageDialog.showModal();
    }

    if (!reducedMotion.matches && placesMessageSnow.childElementCount === 0) {
      addSnowflakes(placesMessageSnow, 110, 3, 5);
    }

    void placesMessageSnow.offsetWidth;
    placesMessageSnow.classList.add("is-active");
  });

  closePlacesMessageButton.addEventListener("click", closePlacesMessage);

  placesMessageDialog.addEventListener("click", (event) => {
    if (event.target === placesMessageDialog) {
      closePlacesMessage();
    }
  });

  placesMessageDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closePlacesMessage();
  });
}
