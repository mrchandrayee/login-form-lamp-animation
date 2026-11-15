const stage = document.querySelector(".stage");
const lampToggle = document.getElementById("lampToggle");
const pullCord = document.getElementById("pullCord");
const form = document.getElementById("loginForm");
const message = document.getElementById("formMessage");
const inputs = [...document.querySelectorAll(".input-box input")];

function setLamp(isOn) {
  stage.classList.toggle("lit", isOn);
  lampToggle.setAttribute("aria-pressed", String(isOn));
}

lampToggle.addEventListener("click", () => {
  setLamp(!stage.classList.contains("lit"));
});

pullCord.addEventListener("click", () => {
  setLamp(!stage.classList.contains("lit"));
  pullCord.animate(
    [{ transform: "translateY(0)" }, { transform: "translateY(8px)" }, { transform: "translateY(0)" }],
    { duration: 260, easing: "ease-out" }
  );
});

inputs.forEach((input) => {
  const update = () => input.parentElement.classList.toggle("has-value", input.value.length > 0);
  input.addEventListener("input", update);
  input.addEventListener("blur", update);
  update();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    message.textContent = "Please enter username and password.";
    return;
  }

  // Front-end demonstration only; no credentials are sent or stored.
  message.textContent = "Demo sign-in submitted successfully.";
});

setLamp(true);
