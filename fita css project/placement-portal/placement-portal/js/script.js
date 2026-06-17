// PASSWORD TOGGLE

const passwordFields =
  document.querySelectorAll(".password-field");

passwordFields.forEach((field) => {

  const input =
    field.querySelector("input");

  const toggle =
    field.querySelector(".toggle-password");

  if (toggle) {

    toggle.addEventListener("click", () => {

      if (input.type === "password") {

        input.type = "text";

        toggle.classList.remove("bi-eye-fill");

        toggle.classList.add("bi-eye-slash-fill");

      }

      else {

        input.type = "password";

        toggle.classList.remove("bi-eye-slash-fill");

        toggle.classList.add("bi-eye-fill");

      }

    });

  }

});


// TOAST FUNCTION

function showToast(message) {

  const toastContainer =
    document.querySelector("#toastContainer");

  if (!toastContainer) return;

  const toast =
    document.createElement("div");

  toast.className =
    "toast align-items-center text-bg-dark border-0 show mb-3";

  toast.innerHTML = `
  
    <div class="d-flex">

      <div class="toast-body">
        ${message}
      </div>

      <button
        type="button"
        class="btn-close btn-close-white me-2 m-auto"
      ></button>

    </div>

  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {

    toast.remove();

  }, 3000);

}


// REGISTER USER

const registerForm =
  document.querySelector("#registerForm");

if (registerForm) {

  registerForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const name =
      document.querySelector("#registerName").value;

    const email =
      document.querySelector("#registerEmail").value;

    const password =
      document.querySelector("#registerPassword").value;

    const confirmPassword =
      document.querySelector("#confirmPassword").value;

    // PASSWORD CHECK

    if (password !== confirmPassword) {

      showToast("Passwords do not match");

      return;

    }

    // USER OBJECT

    const user = {

      name,
      email,
      password

    };

    // SAVE USER

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    showToast("Registration Successful");

    // REDIRECT

    setTimeout(() => {

      window.location.href = "login.html";

    }, 1500);

  });

}


// LOGIN USER

const loginForm =
  document.querySelector("#loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email =
      document.querySelector("#loginEmail").value;

    const password =
      document.querySelector("#loginPassword").value;

    // GET USER

    const savedUser =
      JSON.parse(localStorage.getItem("user"));

    // VALIDATE

    if (
      savedUser &&
      email === savedUser.email &&
      password === savedUser.password
    ) {

      localStorage.setItem("loggedIn", "true");

      showToast("Login Successful");

      setTimeout(() => {

        window.location.href =
          "dashboard.html";

      }, 1500);

    }

    else {

      showToast("Invalid Email or Password");

    }

  });

}


// PROTECT DASHBOARD

if (
  window.location.pathname.includes("dashboard.html")
) {

  const loggedIn =
    localStorage.getItem("loggedIn");

  if (loggedIn !== "true") {

    window.location.href =
      "login.html";

  }

}


// LOGOUT

const logoutBtn =
  document.querySelector("#logoutBtn");

if (logoutBtn) {

  logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("loggedIn");

    window.location.href =
      "login.html";

  });

}


// PROFILE COMPLETION

const profileInputs =
  document.querySelectorAll(".profile-input");

const progressBar =
  document.querySelector("#profileProgress");

if (
  profileInputs.length > 0 &&
  progressBar
) {

  profileInputs.forEach((input) => {

    input.addEventListener(
      "input",
      updateProgress
    );

  });

}


function updateProgress() {

  let filled = 0;

  profileInputs.forEach((input) => {

    if (input.value.trim() !== "") {

      filled++;

    }

  });

  const percent =
    Math.floor(
      (filled / profileInputs.length) * 100
    );

  progressBar.style.width =
    `${percent}%`;

  progressBar.innerText =
    `${percent}%`;

}


// PROFILE SAVE

const profileForm =
  document.querySelector("#profileForm");

if (profileForm) {

  profileForm.addEventListener("submit", (e) => {

    e.preventDefault();

    localStorage.setItem(
      "profileName",
      document.querySelector("#profileName").value
    );

    localStorage.setItem(
      "profileEmail",
      document.querySelector("#profileEmail").value
    );

    localStorage.setItem(
      "profilePhone",
      document.querySelector("#profilePhone").value
    );

    localStorage.setItem(
      "profileLocation",
      document.querySelector("#profileLocation").value
    );

    localStorage.setItem(
      "profileAbout",
      document.querySelector("#profileAbout").value
    );

    showToast("Profile Saved");

  });

}


// AUTO LOAD PROFILE

window.addEventListener("load", () => {

  const fields = [

    "profileName",
    "profileEmail",
    "profilePhone",
    "profileLocation",
    "profileAbout"

  ];

  fields.forEach((id) => {

    const savedData =
      localStorage.getItem(id);

    const element =
      document.querySelector(`#${id}`);

    if (savedData && element) {

      element.value = savedData;

    }

  });

});


// JOB SEARCH FILTER

const searchInput =
  document.querySelector("#jobSearch");

if (searchInput) {

  searchInput.addEventListener("keyup", () => {

    const value =
      searchInput.value.toLowerCase();

    const jobs =
      document.querySelectorAll(".job-item");

    jobs.forEach((job) => {

      const text =
        job.innerText.toLowerCase();

      if (text.includes(value)) {

        job.style.display = "block";

      }

      else {

        job.style.display = "none";

      }

    });

  });

}


// APPLY BUTTONS

const applyButtons =
  document.querySelectorAll(".apply-btn");

applyButtons.forEach((button) => {

  button.addEventListener("click", () => {

    showToast("Application Submitted");

  });

});


// DARK MODE

const themeToggle =
  document.querySelector("#themeToggle");


// LOAD SAVED THEME

window.addEventListener("load", () => {

  const savedTheme =
    localStorage.getItem("theme");

  if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

  }

});


// TOGGLE THEME

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (
      document.body.classList.contains("dark-mode")
    ) {

      localStorage.setItem(
        "theme",
        "dark"
      );

    }

    else {

      localStorage.setItem(
        "theme",
        "light"
      );

    }

  });

}