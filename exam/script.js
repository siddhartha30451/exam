const form = document.getElementById("myForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const phone = document.getElementById("phone");
const fullnameError = document.getElementById("fullnameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const phoneError = document.getElementById("phoneError");
const successMessage = document.getElementById("successMessage");
function validateName() {
  if (fullname.value.trim() === "") {
    fullnameError.textContent = "Full Name is required";
    fullname.classList.add("error");
    return false;
  } else {
    fullnameError.textContent = "";
    fullname.classList.remove("error");
    return true;
  }
}
function validateEmail() {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email";
    email.classList.add("error");
    return false;
  } else {
    emailError.textContent = "";
    email.classList.remove("error");
    return true;
  }
}
function validatePassword() {
  const regex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
  if (!regex.test(password.value)) {
    passwordError.textContent =
      "Password must be 6+ chars and include letters & numbers";
    password.classList.add("error");
    return false;
  } else {
    passwordError.textContent = "";
    password.classList.remove("error");
    return true;
  }
}
function validatePhone() {
  const regex = /^[0-9]{10}$/;
  if (!regex.test(phone.value)) {
    phoneError.textContent = "Phone must be 10 digits";
    phone.classList.add("error");
    return false;
  } else {
    phoneError.textContent = "";
    phone.classList.remove("error");
    return true;
  }
}
fullname.addEventListener("input", validateName);
email.addEventListener("input", validateEmail);
password.addEventListener("input", validatePassword);
phone.addEventListener("input", validatePhone);
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const valid =
    validateName() && validateEmail() && validatePassword() && validatePhone();

  if (valid) {
    successMessage.style.display = "block";
    form.reset();
  } else {
    successMessage.style.display = "none";
  }
});