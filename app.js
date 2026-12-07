
/* THE LINK UP GROUP APP */

document.addEventListener("DOMContentLoaded", () => {

  console.log("THE LINK UP GROUP APP imeanza kufanya kazi.");

  // Mfumo wa kubadilisha menyu
  const menuLinks = document.querySelectorAll(".menu a");

  menuLinks.forEach(link => {

    link.addEventListener("click", event => {

      event.preventDefault();

      menuLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

      const sectionName = link.textContent.trim();

      console.log("Umefungua:", sectionName);

    });

  });

});
