document.addEventListener("DOMContentLoaded", () => {
  let bgAudio = document.getElementById("bgAudio");
  const playBtn = document.getElementById("playSound");
  const stopBtn = document.getElementById("stopSound");

  if (playBtn && stopBtn && bgAudio) {
    playBtn.addEventListener("click", () => {
      bgAudio.play();
    });

    stopBtn.addEventListener("click", () => {
      bgAudio.pause();
      bgAudio.currentTime = 0;
    });
  }
});
