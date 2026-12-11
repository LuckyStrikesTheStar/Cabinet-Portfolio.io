const scene = document.querySelector(".center-sketch");

const rabbits = [
  ...document.querySelectorAll("[data-season]")
];

let selectedSeason = "winter";

function applySeason() {
  if (!scene) {
    return;
  }

  try {
    const sketch = scene.contentWindow;

    if (sketch && typeof sketch.setSeason === "function") {
      sketch.setSeason(selectedSeason);
    }
  } catch (error) {
    console.warn(
      "The restaurant must load from the same website to change seasons.",
      error
    );
  }
}

function selectSeason(season) {
  selectedSeason = season;

  rabbits.forEach(function (button) {
    const isSelected = button.dataset.season === season;

    button.setAttribute(
      "aria-pressed",
      String(isSelected)
    );
  });

  applySeason();
}

rabbits.forEach(function (button) {
  button.addEventListener("click", function () {
    selectSeason(button.dataset.season);
  });
});

if (scene) {
  scene.addEventListener("load", applySeason);
}

selectSeason(selectedSeason);