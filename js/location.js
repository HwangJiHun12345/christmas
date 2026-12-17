const title = document.querySelector("[data-location-title]");
const description = document.querySelector("[data-location-description]");
const image = document.querySelector("[data-location-image]");
const mapLink = document.querySelector("[data-location-map]");
const note = document.querySelector("[data-location-note]");

if (!title || !description || !image || !mapLink || !note) {
  console.error("The location detail page is missing required content.");
} else {
  const placeId = new URLSearchParams(window.location.search).get("id");
  const isValidPlaceId = placeId !== null && /^[1-5]$/.test(placeId);

  if (!isValidPlaceId) {
    title.textContent = "장소를 찾을 수 없습니다";
    description.textContent = "목록으로 돌아가 장소를 다시 선택해 주세요.";
    image.setAttribute("aria-label", "장소를 찾을 수 없습니다.");
    mapLink.hidden = true;
    note.hidden = true;
  } else {
    title.textContent = `장소 ${placeId}`;
    document.title = `장소 ${placeId} | 크리스마스 행사 안내`;
    description.textContent = "장소 사진과 자세한 설명은 추후 추가할 예정입니다.";
    image.setAttribute("aria-label", `장소 ${placeId} 사진을 추가할 예정입니다.`);

    for (let number = 1; number <= 5; number += 1) {
      image.classList.remove(`location-art--${number}`);
    }

    image.classList.add(`location-art--${placeId}`);
  }
}
