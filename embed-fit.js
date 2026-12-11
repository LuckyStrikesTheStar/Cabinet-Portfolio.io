const slot = document.querySelector(".sketch-slot");

if (slot) {
  function fitSketch() {
    const scale = Math.min(
      slot.clientWidth / 960,
      slot.clientHeight / 660
    );

    slot.style.setProperty("--sketch-scale", String(scale));
  }

  const observer = new ResizeObserver(fitSketch);

  observer.observe(slot);

  fitSketch();
}