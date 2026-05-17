const form = document.getElementById("captcha-form");
const input = document.getElementById("word-input");
const stan = document.getElementById("stan");
const mood = document.getElementById("mood");
const flagOutput = document.getElementById("flag-output");

let cryTimer;

const setState = (state, message) => {
  stan.className = ["stan", state].join(" ");
  mood.textContent = message;
};

const clearCryTimer = () => {
  window.clearTimeout(cryTimer);
  cryTimer = undefined;
};

const normalize = (value) => value.trim().toLowerCase();
const hasKeyword = (text, keyword) => text.includes(keyword);
const revealFlag = () =>
  [
    66, 117, 114, 110, 122, 123, 67, 52, 80, 84, 67, 72, 52, 95, 49, 115, 95,
    82, 52, 68, 49, 67, 52, 65, 76, 76, 125,
  ]
    .map((code) => String.fromCharCode(code))
    .join("");
const showFlag = (visible) => {
  flagOutput.textContent = visible ? revealFlag() : "";
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearCryTimer();
  showFlag(false);

  const answer = normalize(input.value);

  if (hasKeyword(answer, "hairless")) {
    setState("bald laugh told-stan", "Stan laughed so hard that he dropped the flag.");
    showFlag(true);
    return;
  }

  if (hasKeyword(answer, "bald")) {
    setState("bald smirk", "Stan gives you a smug little smirk.");
    return;
  }

  if (!answer) {
    setState("neutral", "Stan is waiting.");
    return;
  }

  setState("frown", `Stan frowns at "${input.value}".`);
  cryTimer = window.setTimeout(() => {
    setState("cry", "Now Stan is crying. Try a kinder word.");
  }, 900);
});
