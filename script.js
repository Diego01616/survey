const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxW3rWnQxTn4o-Ch_Mw0H2IKi-om6THgfX-C3XUfR6Si4Mipuq-UnIGfvYv-yYT5dQ/exec";

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const resultBox = document.getElementById("resultBox");

const nextToStep2 = document.getElementById("nextToStep2");
const nextToStep3 = document.getElementById("nextToStep3");

const form = document.getElementById("surveyForm");
const phoneInput = document.getElementById("telefono");
const submitBtn = document.getElementById("submitBtn");

// Paso 1 -> Paso 2
nextToStep2.addEventListener("click", () => {
  step1.classList.add("hidden");
  step2.classList.remove("hidden");
});

// Paso 2 -> Paso 3 (Formulario)
nextToStep3.addEventListener("click", () => {
  step2.classList.add("hidden");
  step3.classList.remove("hidden");
});

// Formato automático del celular: 300 123 4567
phoneInput.addEventListener("input", (e) => {
  const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
  if (digits.length > 6) {
    e.target.value = `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  } else if (digits.length > 3) {
    e.target.value = `${digits.slice(0, 3)} ${digits.slice(3)}`;
  } else {
    e.target.value = digits;
  }
});

// Envío a Google Sheets -> Paso 4
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const digits = phoneInput.value.replace(/\D/g, "");
  if (digits.length !== 10) {
    alert("Pon un número de 10 dígitos.");
    phoneInput.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  const data = {
    nombre: document.getElementById("nombre").value.trim(),
    apellido: document.getElementById("apellido").value.trim(),
    telefono: `${phoneInput.value}`
  };

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });

    step3.classList.add("hidden");
    resultBox.classList.remove("hidden");
  } catch (err) {
    console.error("Error:", err);
    submitBtn.disabled = false;
    submitBtn.textContent = "Enviar";
    alert("Hubo un error al enviar, intenta de nuevo.");
  }
});