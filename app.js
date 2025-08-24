const cards = document.querySelectorAll(".card");
const body = document.body;

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((c) => {
      c.classList.remove("active");
      c.style.boxShadow = "0 8px 20px rgba(0,0,0,0.4)";
    });

    card.classList.add("active");

    const color = card.getAttribute("data-color");

    card.style.boxShadow = `
      0 0 15px ${color}66,   
      0 0 30px ${color}55,   
      0 0 45px ${color}33    
    `;
  });
});