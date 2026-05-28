const cards = document.querySelectorAll(".card");

const modal = document.getElementById("modal");

const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

const closeBtn = document.querySelector(".close");

cards.forEach((card) => {

  card.addEventListener("click", () => {

    const title = card.dataset.title;
    const image = card.dataset.image;
    const desc = card.dataset.desc;

    modalImg.src = image;
    modalTitle.innerText = title;
    modalDesc.innerText = desc;

    modal.classList.add("show");

  });

});

closeBtn.addEventListener("click", () => {

  modal.classList.remove("show");

});

window.addEventListener("click", (e) => {

  if(e.target === modal){
    modal.classList.remove("show");
  }

});