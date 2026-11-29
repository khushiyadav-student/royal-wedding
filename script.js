document.addEventListener("DOMContentLoaded", () => {

  const doorScreen = document.getElementById("doorScreen");
  const openBtn = document.getElementById("openBtn");
  const mainWebsite = document.getElementById("mainWebsite");

  const weddingMusic = document.getElementById("weddingMusic");
  const musicBtn = document.getElementById("musicBtn");

  let musicPlaying = false;
  let petalsStarted = false;

  // OPEN WEDDING INVITATION

  openBtn.addEventListener("click", () => {

    if (openBtn.disabled) return;

    openBtn.disabled = true;

    // Start music after user's tap
    weddingMusic.play()
      .then(() => {
        musicPlaying = true;
        musicBtn.textContent = "♫ Music On";
      })
      .catch((error) => {
        musicPlaying = false;
        musicBtn.textContent = "♫ Play Music";
        console.log("Music could not start:", error);
      });

    // Start curtain and opening image animation
    doorScreen.classList.add("opening");

    // Show main website after smooth opening animation
    setTimeout(() => {

      doorScreen.style.display = "none";
      mainWebsite.hidden = false;

      window.scrollTo(0, 0);

      startPetals();

    }, 3800);

  });


  // MUSIC CONTROL

  musicBtn.addEventListener("click", async () => {

    if (musicPlaying) {

      weddingMusic.pause();
      musicPlaying = false;
      musicBtn.textContent = "♫ Play Music";

    } else {

      try {
        await weddingMusic.play();
        musicPlaying = true;
        musicBtn.textContent = "♫ Music On";

      } catch (error) {
        console.log("Music could not start:", error);
        musicBtn.textContent = "♫ Play Music";
      }

    }

  });


  // KEEP MUSIC STATE UPDATED

  weddingMusic.addEventListener("ended", () => {

    musicPlaying = false;
    musicBtn.textContent = "♫ Play Music";

  });


  weddingMusic.addEventListener("pause", () => {

    if (!weddingMusic.ended) {
      musicPlaying = false;
      musicBtn.textContent = "♫ Play Music";
    }

  });


  // FALLING FLOWER PETALS

  function startPetals() {

    if (petalsStarted) return;

    petalsStarted = true;

    const flowers = ["✿", "❀", "❁", "✾"];

    setInterval(() => {

      const petal = document.createElement("div");

      petal.className = "petal";
      petal.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

      petal.style.left = Math.random() * 100 + "vw";
      petal.style.fontSize = (12 + Math.random() * 14) + "px";
      petal.style.animationDuration = (6 + Math.random() * 5) + "s";

      document.body.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, 12000);

    }, 650);

  }

});