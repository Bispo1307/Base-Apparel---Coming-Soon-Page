const form = document.getElementById("form");
const inputEmail = document.getElementById("inputEmail");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  checkEmail();
});

form.addEventListener("input", () => {
  checkEmail();
});

function checkEmail() {
  const formItem = inputEmail.parentElement;
  const valueEmail = inputEmail.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (valueEmail === "" || !regexEmail.test(valueEmail)) {
    formItem.classList.add("error");
  } else {
    formItem.classList.remove("error");
  }
}
