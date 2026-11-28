const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");

const fields = {
  fullName: document.getElementById("fullName"),
  email: document.getElementById("email"),
  mobile: document.getElementById("mobile"),
  dob: document.getElementById("dob"),
  gender: document.getElementById("gender"),
  course: document.getElementById("course"),
  password: document.getElementById("password"),
  confirmPassword: document.getElementById("confirmPassword")
};

function setValidity(field, isValid) {
  field.classList.toggle("is-invalid", !isValid);
  field.classList.toggle("is-valid", isValid);
  return isValid;
}

function validateForm() {
  let valid = true;
  valid = setValidity(fields.fullName, fields.fullName.value.trim().length >= 2) && valid;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  valid = setValidity(fields.email, emailPattern.test(fields.email.value.trim())) && valid;

  const mobilePattern = /^\d{10}$/;
  valid = setValidity(fields.mobile, mobilePattern.test(fields.mobile.value.trim())) && valid;

  valid = setValidity(fields.dob, fields.dob.value !== "") && valid;
  valid = setValidity(fields.gender, fields.gender.value !== "") && valid;
  valid = setValidity(fields.course, fields.course.value !== "") && valid;
  valid = setValidity(fields.password, fields.password.value.length >= 8) && valid;
  valid = setValidity(
    fields.confirmPassword,
    fields.confirmPassword.value.length > 0 &&
    fields.confirmPassword.value === fields.password.value
  ) && valid;

  return valid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.className = "alert d-none";
  if (!validateForm()) {
    message.textContent = "Please check the highlighted fields and correct the errors.";
    message.className = "alert alert-danger";
    return;
  }

  message.textContent = "Registration form validated successfully! This is a demo: no information has been saved or sent.";
  message.className = "alert alert-success";
  form.reset();
  form.querySelectorAll(".is-valid, .is-invalid").forEach((field) => {
    field.classList.remove("is-valid", "is-invalid");
  });
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("is-invalid", "is-valid");
    message.className = "alert d-none";
  });
  field.addEventListener("change", () => {
    field.classList.remove("is-invalid", "is-valid");
    message.className = "alert d-none";
  });
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    form.querySelectorAll(".is-valid, .is-invalid").forEach((field) => {
      field.classList.remove("is-valid", "is-invalid");
    });
    message.className = "alert d-none";
  }, 0);
});
