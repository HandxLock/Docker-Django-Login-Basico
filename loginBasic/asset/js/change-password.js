const changePasswordForm = document.getElementById("changePasswordForm");
const emailInput = document.getElementById("email");
const codeInput = document.getElementById("code");
const newPasswordInput = document.getElementById("newPassword");
const emailError = document.getElementById("emailError");
const codeError = document.getElementById("codeError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");
const togglePasswordBtn = document.getElementById("togglePassword");

const CHANGE_PASSWORD_URL = "http://localhost:8000/api/auth/change-password/";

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
  const codeValue = codeInput.value.trim();
  const passwordValue = newPasswordInput.value.trim();

  clearError(emailInput, emailError);
  clearError(codeInput, codeError);
  clearError(newPasswordInput, passwordError);

  if (!emailValue) {
    setError(emailInput, emailError, "El correo electrónico es obligatorio.");
    isValid = false;
  } else if (!validateEmail(emailValue)) {
    setError(emailInput, emailError, "Ingresa un correo electrónico válido.");
    isValid = false;
  }

  if (!codeValue) {
    setError(codeInput, codeError, "El código es obligatorio.");
    isValid = false;
  } else if (codeValue.length !== 6) {
    setError(codeInput, codeError, "El código debe tener 6 dígitos.");
    isValid = false;
  }

  if (!passwordValue) {
    setError(newPasswordInput, passwordError, "La contraseña es obligatoria.");
    isValid = false;
  } else if (passwordValue.length < 8) {
    setError(newPasswordInput, passwordError, "La contraseña debe tener al menos 8 caracteres.");
    isValid = false;
  } else if (!/[A-Z]/.test(passwordValue)) {
    setError(newPasswordInput, passwordError, "Debe contener al menos una letra mayúscula.");
    isValid = false;
  } else if (!/[a-z]/.test(passwordValue)) {
    setError(newPasswordInput, passwordError, "Debe contener al menos una letra minúscula.");
    isValid = false;
  } else if (!/[0-9]/.test(passwordValue)) {
    setError(newPasswordInput, passwordError, "Debe contener al menos un número.");
    isValid = false;
  } else if (!/[!@#$%^&*]/.test(passwordValue)) {
    setError(newPasswordInput, passwordError, "Debe contener al menos un carácter especial (!@#$%^&*).");
    isValid = false;
  }

  return isValid;
}

function setLoadingState(isLoading) {
  submitBtn.disabled = isLoading;
  submitBtn.querySelector(".btn-text").textContent = isLoading
    ? "Cambiando..."
    : "Cambiar contraseña";
}

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = newPasswordInput.type === "password";
  newPasswordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Ocultar" : "Mostrar";
  togglePasswordBtn.setAttribute("aria-pressed", String(isPassword));
  togglePasswordBtn.setAttribute(
    "aria-label",
    isPassword ? "Ocultar contraseña" : "Mostrar contraseña"
  );
});

codeInput.addEventListener("input", () => {
  if (codeInput.value.trim().length === 6) {
    clearError(codeInput, codeError);
  }
});

changePasswordForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  setLoadingState(true);

  const payload = {
    email: emailInput.value.trim(),
    code: codeInput.value.trim(),
    new_password: newPasswordInput.value.trim()
  };

  try {
    const response = await fetch(CHANGE_PASSWORD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (response.ok) {
      setFormMessage("Contraseña actualizada correctamente. Redirigiendo al login...", "success");
      setTimeout(() => {
        window.location.href = "../index.html";
      }, 2000);
    } else {
      const errorMessage = data.detail || data.message || "Error al cambiar la contraseña.";
      setFormMessage(errorMessage, "error");
    }
  } catch (error) {
    console.error("Error en change-password:", error);
    setFormMessage("Error de red. Por favor, intenta nuevamente.", "error");
  } finally {
    setLoadingState(false);
  }
});
