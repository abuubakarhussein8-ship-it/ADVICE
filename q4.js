/*
  Full Name: Abuubkar Hussein Ali
  Registration Number: 24BITO25
  Question Number: 4
*/

const adviceButton = document.querySelector("#advice-button");
const adviceText = document.querySelector("#advice-text");
const slipId = document.querySelector("#slip-id");
const adviceStatus = document.querySelector("#advice-status");

function loadAdvice() {
  adviceButton.disabled = true;
  adviceText.textContent = "Loading advice...";
  slipId.textContent = "...";
  adviceStatus.textContent = "";

  // Date.now() adds a changing query value so the API/browser cache returns a fresh tip on each click.
  fetch(`https://api.adviceslip.com/advice?t=${Date.now()}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("The advice service did not respond correctly.");
      }

      return response.json();
    })
    .then((data) => {
      // The nested advice text is found at data.slip.advice.
      adviceText.textContent = `"${data.slip.advice}"`;
      slipId.textContent = data.slip.id;
      adviceStatus.textContent = "New advice loaded successfully.";
    })
    .catch(() => {
      adviceText.textContent = "Sorry, advice could not be loaded right now.";
      slipId.textContent = "Unavailable";
      adviceStatus.textContent = "Please check your internet connection and try again.";
    })
    .finally(() => {
      adviceButton.disabled = false;
    });
}

adviceButton.addEventListener("click", loadAdvice);
