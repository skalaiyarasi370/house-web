const cards = Array.from(document.querySelectorAll(".card"));

window.onload = () => {
filterImages("nature"); 
};

function filterImages(category){
cards.forEach(card => card.style.display = "none");
const result = cards.filter(card => card.dataset.category === category);
result.forEach(card => card.style.display = "block");

}