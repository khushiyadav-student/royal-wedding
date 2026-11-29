
document.addEventListener("DOMContentLoaded", () => {

  const doorScreen = document.getElementById("doorScreen");
  const openBtn = document.getElementById("openBtn");
  const mainWebsite = document.getElementById("mainWebsite");

  const music = document.getElementById("weddingMusic");
  const musicBtn = document.getElementById("musicBtn");

  let opened = false;
  let playing = false;

  // OPEN INVITATION
  openBtn.addEventListener("click", async () => {

    if (opened) return;

    opened = true;
    openBtn.disabled = true;

    doorScreen.classList.add("opening");

    // Music starts after visitor taps
    try {
      await music.play();
      playing = true;
      musicBtn.textContent = "♫ Music On";
    } catch (error) {
      playing = false;
      musicBtn.textContent = "♫ Music Off";
    }

    musicBtn.hidden = false;

    // Reveal the invitation
    setTimeout(() => {

      doorScreen.style.display = "none";
      mainWebsite.hidden = false;

      window.scrollTo(0, 0);

      revealSections();
      startPetals();

    }, 2600);

  });


  // MUSIC CONTROL
  musicBtn.addEventListener("click", async () => {

    if (!playing) {

      try {
        await music.play();
        playing = true;
        musicBtn.textContent = "♫ Music On";
      } catch (error) {
        musicBtn.textContent = "♫ Music unavailable";
      }

    } else {

      music.pause();
      playing = false;
      musicBtn.textContent = "♫ Music Off";

    }

  });


  // COUNTDOWN
  const weddingDate = new Date(
    "2026-12-10T00:00:00+05:30"
  ).getTime();

  function updateCountdown() {

    const difference = weddingDate - Date.now();

    if (difference <= 0) {
      document.getElementById("countdown").innerHTML =
        "<h3>The Wedding Day Is Here!</h3>";
      return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
      String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(seconds).padStart(2, "0");

  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  // SECTION REVEAL
  function revealSections() {

    const sections = document.querySelectorAll(".section-reveal");

    sections.forEach(section => {

      section.style.opacity = "0";
      section.style.transform = "translateY(35px)";
      section.style.transition =
        "opacity 1s ease, transform 1s ease";

    });

    const observer = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    sections.forEach(section => observer.observe(section));

  }


  // FALLING PETALS
  function startPetals() {

    const flowers = ["✿", "❀", "✾", "❁"];

    setInterval(() => {

      if (document.hidden) return;

      const petal = document.createElement("span");

      petal.className = "petal";

      petal.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

      petal.style.left = Math.random() * 100 + "vw";
      petal.style.fontSize =
        (12 + Math.random() * 18) + "px";

      petal.style.animationDuration =
        (5 + Math.random() * 7) + "s";

      document.body.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, 14000);

    }, 700);

  }

});
