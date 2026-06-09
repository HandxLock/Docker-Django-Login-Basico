const requestCodeForm = document.getElementById("requestCodeForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

const REQUEST_CODE_URL = "http://localhost:8000/api/auth/request-code/";

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

function setError(input, errorElement, message) {
  input.classList.add("input-error");
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.classList.remove("input-error");
  errorElement.textContent = "";
}

function resetFormMessages() {
  formMessage.textContent = "";
  formMessage.classList.remove("success", "error");
}

function setFormMessage(message, type = "") {
  formMessage.textContent = message;
  formMessage.classList.remove("success", "error");
  if (type) {
    formMessage.classList.add(type);
  }
}

function validateForm() {
  let isValid = true;
  resetFormMessages();
  const emailValue = emailInput.value.trim();
  clearError(emailInput, emailError);

  if (!emailValue) {
    setError(emailInput, emailError, "El correo electrónico es obligatorio.");
    isValid = false;
  } else if (!validateEmail(emailValue)) {
    setError(emailInput, emailError, "Ingresa un correo electrónico válido.");
    isValid = false;
  }

  return isValid;
}

function setLoadingState(isLoading) {
  submitBtn.disabled = isLoading;
  submitBtn.querySelector(".btn-text").textContent = isLoading
    ? "Enviando..."
    : "Enviar código";
}

requestCodeForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  setLoadingState(true);

  const payload = {
    email: emailInput.value.trim()
  };

  try {
    const response = await fetch(REQUEST_CODE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (response.ok) {
      setFormMessage("Código enviado. Revisa tu correo.", "success");
      setTimeout(() => {
        window.location.href = "change-password.html";
      }, 2000);
    } else {
      const errorMessage = data.message || data.detail || "Error al enviar el código.";
      setFormMessage(errorMessage, "error");
    }
  } catch (error) {
    console.error("Error en request-code:", error);
    setFormMessage("Error de red. Por favor, intenta nuevamente.", "error");
  } finally {
    setLoadingState(false);
  }
});
