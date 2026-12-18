const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Keep the designed placeholder visible until a matching MP4 is added.
document.querySelectorAll(".video-frame").forEach((frame) => {
  const video = frame.querySelector("video");
  if (!video) return;
  const showVideo = () => frame.classList.add("has-video");
  const showPlaceholder = () => frame.classList.remove("has-video");
  video.addEventListener("loadedmetadata", showVideo);
  video.addEventListener("canplay", showVideo);
  video.addEventListener("error", showPlaceholder);
});
