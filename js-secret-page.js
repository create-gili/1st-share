
const secretCode = "pascal"; // Secret word / Geheim Wort 
let typed = "";

document.addEventListener("keydown", function (e) {
  typed += e.key.toLowerCase();

  typed = typed.slice(-secretCode.length);

  if (typed === secretCode) {
    unlockPortal();
  }
});

function unlockPortal() {
  const title = document.getElementById("title");
  title.innerText = "Secret Portal Opening...";
  title.classList.add("glitch");

  setTimeout(() => {
    window.location.href = "secret.html"; // Ziel Seit, destination page
  }, 1500);
}