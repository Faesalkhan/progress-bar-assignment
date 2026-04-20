const inputs = document.querySelectorAll(".track");
const progress = document.getElementById("progress");
const screens = document.querySelectorAll(".screen");
const allInputsLength = document.querySelectorAll(".field").length;

let completed = new Set();
let currentScreen = 0;

function showScreen(index) {
  screens.forEach((s, i) => {
    s.classList.toggle("active", i === index);
  });
}

function isScreenComplete(screen) {
  const fields = screen.querySelectorAll(".track");

  return [...fields].every((field) => {
    if (field.type === "radio") {
      return document.querySelector(`input[name="${field.name}"]:checked`);
    }
    if (field.tagName === "SELECT") {
      return field.value !== "";
    }
    return field.value.trim().length >= 3;
  });
}

document.querySelectorAll(".next").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!isScreenComplete(screens[currentScreen])) {
      alert("Please fill all fields before continuing");
      return;
    }

    if (currentScreen < screens.length - 1) {
      currentScreen++;
      showScreen(currentScreen);
    }
  });
});

document.querySelectorAll(".back").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentScreen > 0) {
      currentScreen--;
      showScreen(currentScreen);
    }
  });
});

function isScreenComplete(screen) {
  const fields = screen.querySelectorAll(".track");

  return [...fields].every((field) => {
    if (field.type === "radio") {
      return document.querySelector(`input[name="${field.name}"]:checked`);
    }
    if (field.tagName === "SELECT") {
      return field.value !== "";
    }
    return field.value.trim().length >= 3;
  });
}

function updateProgress() {
  const percent = (completed.size / allInputsLength) * 100;
  progress.style.width = percent + "%";
}

document.querySelectorAll(".text-input").forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value.trim().length >= 3) {
      completed.add(index);
    } else {
      completed.delete(index);
    }
    updateProgress();
  });
});

document.querySelectorAll(".select-input").forEach((select, index) => {
  const i = [...inputs].indexOf(select);
  select.addEventListener("change", () => {
    if (select.value !== "") {
      completed.add(i);
    } else {
      completed.delete(i);
    }
    updateProgress();
  });
});

document.querySelectorAll(".radio-input").forEach((radio) => {
  radio.addEventListener("change", () => {
    const name = radio.name;
    document.querySelectorAll(`input[name="${name}"]`).forEach((r) => {
      const i = [...inputs].indexOf(r);
      completed.delete(i);
    });
    const i = [...inputs].indexOf(radio);
    completed.add(i);
    updateProgress();
  });
});
