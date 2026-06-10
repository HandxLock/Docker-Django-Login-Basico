

const registerForm = document.getElementById("registerForm");
const nombresInput = document.getElementById("nombres");
const apellidosInput = document.getElementById("apellidos");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const nombresError = document.getElementById("nombresError");
const apellidosError = document.getElementById("apellidosError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");
const togglePasswordBtn = document.getElementById("togglePassword");

const REGISTER_URL = "http://localhost:8000/api/auth/register/";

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
  } else {
    formMessage.classList.remove("success", "error");
  }
}

function validateForm() {
  let isValid = true;
  resetFormMessages();
  const nombresValue = nombresInput.value.trim();
  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value.trim();
  const apellidosValue = apellidosInput.value.trim();
  clearError(nombresInput, nombresError);
  clearError(apellidosInput, apellidosError);
  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);
  if (!nombresValue) {
    setError(nombresInput, nombresError, "El nombre es obligatorio.");
    isValid = false;
  } else if (nombresValue.length < 3) {
    setError(nombresInput, nombresError, "El nombre debe tener al menos 3 caracteres.");
    isValid = false;
  }
  if (!apellidosValue) {
    setError(apellidosInput, apellidosError, "El apellido es obligatorio.");
    isValid = false;
  } else if (apellidosValue.length < 3) {
    setError(apellidosInput, apellidosError, "El apellido debe tener al menos 3 caracteres.");
    isValid = false;
  }
  if (!emailValue) {
    setError(emailInput, emailError, "El correo electrónico es obligatorio.");
    isValid = false;
  } else if (!validateEmail(emailValue)) {
    setError(emailInput, emailError, "Ingresa un correo electrónico válido.");
    isValid = false;
  }
  if (!passwordValue) {
    setError(passwordInput, passwordError, "La contraseña es obligatoria.");
    isValid = false;
  } else if (passwordValue.length < 8) {
    setError(passwordInput, passwordError, "La contraseña debe tener al menos 8 caracteres.");
    isValid = false;
  } else if (!/[A-Z]/.test(passwordValue)) {
    setError(passwordInput, passwordError, "La contraseña debe contener al menos una letra mayúscula.");
    isValid = false;
  } else if (!/[a-z]/.test(passwordValue)) {
    setError(passwordInput, passwordError, "La contraseña debe contener al menos una letra minúscula.");
    isValid = false;
  } else if (!/[0-9]/.test(passwordValue)) {
    setError(passwordInput, passwordError, "La contraseña debe contener al menos un número.");
    isValid = false;
  } else if (!/[!@#$%^&*]/.test(passwordValue)) {
    setError(passwordInput, passwordError, "La contraseña debe contener al menos un carácter especial (!@#$%^&*).");
    isValid = false;
  }
  return isValid;
}

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Ocultar" : "Mostrar";
  togglePasswordBtn.setAttribute("aria-pressed", String(isPassword));
  togglePasswordBtn.setAttribute(
    "aria-label",
    isPassword ? "Ocultar contraseña" : "Mostrar contraseña",
  );
});

function setLoadingState(isLoading) {
  if (isLoading) {
    setFormMessage("Registrando...", "success");
    registerForm.querySelectorAll("input, button").forEach(el => el.disabled = true);
  } else {
    registerForm.querySelectorAll("input, button").forEach(el => el.disabled = false);
  }

}

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  setLoadingState(true);

  const payload = {
    nombres: nombresInput.value.trim(),
    apellidos: apellidosInput.value.trim(),
    email: emailInput.value.trim(),
    password: passwordInput.value.trim()
  };

  try {
    const response = await fetch(REGISTER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (response.ok) {
      setFormMessage("Registro exitoso. Redirigiendo al login...", "success");
      setTimeout(() => {
        window.location.href = "../index.html";
      }, 2000);
    } else {
      const errorMessage =
        data.email?.[0] ||
        data.message ||
        "Error desconocido durante el registro.";

      setFormMessage(errorMessage, "error");
    }
  } catch (error) {
    console.error("Error en registro:", error);
    setFormMessage("Error de red. Por favor, intenta nuevamente.", "error");
  } finally {
    setLoadingState(false);
  }
});

