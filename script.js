$(".mobile__btn").on("click", function () {
  $(".mobile__menu").toggleClass("closed");
});
$(".close").on("click", function () {
  $(".mobile__menu").toggleClass("closed");
});

const images = [
  "./images/header/slider (1).png",
  "./images/header/slider (2).png",
  "./images/header/slider (1).png",
  "./images/header/slider (1).png",
  "./images/header/slider (2).png",
];
let currentImage = 0;
const imagesEl = $(".slider .images");
let inAnim = false;

$(document).ready(function () {
  const imgEl = document.createElement("img");
  imgEl.src = images[0];
  imgEl.classList.add("viewed");
  imagesEl.append(imgEl);
  const imgEl2 = document.createElement("img");
  imgEl2.src = images[1];
  imgEl2.classList.add("nextimg");
  imagesEl.append(imgEl2);
});

$(".next").on("click", function () {
  if (inAnim) return;
  inAnim = true;
  $(".viewed").hide("fast");
  const lastimg = $(".viewed");
  $(".nextimg").animate(
    {
      left: "-=10",
      top: "-=10",
    },
    300,
    function () {
      const el = $(".nextimg");
      el.removeClass("nextimg");
      el.addClass("viewed");
      const imgEl2 = document.createElement("img");
      imgEl2.src =
        images[
          currentImage + 2 >= images.length
            ? currentImage + 2 - images.length
            : currentImage + 2
        ];
      imgEl2.classList.add("nextimg");
      imgEl2.style.opacity = 0;
      imagesEl.append(imgEl2);
      $(".nextimg").animate(
        {
          opacity: 1,
        },
        300,
        function () {
          lastimg.remove();
          inAnim = false;
        }
      );
      currentImage += 1;
      if (currentImage >= images.length) currentImage = 0;
    }
  );
});
$(".prev").on("click", function () {
  if (inAnim) return;
  inAnim = true;
  const nextimg = $(".nextimg");
  nextimg.animate({ opacity: 0 }, 300, () => {
    nextimg.remove();
    const viewed = $(".viewed");
    viewed.animate(
      {
        left: "+=10",
        top: "+=10",
      },
      300,
      () => {
        viewed.removeClass("viewed");
        viewed.addClass("nextimg");
        inAnim = false;
      }
    );
    const newEl = document.createElement("img");
    newEl.src = images[currentImage - 1 < 0 ? images.length - 1 : currentImage - 1];
    newEl.classList.add("viewed");
    const jqEl = $(newEl).hide();
    imagesEl.append(jqEl);
    jqEl.show("fast");
    currentImage -= 1;
    if(currentImage < 0) currentImage = images.length - 1
  });
});
