const tabs = document.querySelectorAll(".tab-btn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const messageBox = document.getElementById("messageBox");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const aadhaarInput = document.getElementById("aadhaarNumber");
const mobileInput = document.getElementById("mobileNumber");
const studentPortalBtn = document.getElementById("studentPortalBtn");
const adminPortalBtn = document.getElementById("adminPortalBtn");
const studentLoginLink = document.getElementById("studentLoginLink");
const adminLoginLink = document.getElementById("adminLoginLink");
const homeLink = document.getElementById("homeLink");
const portalHome = document.getElementById("portalHome");
const authSection = document.getElementById("authSection");
const authModeBadge = document.getElementById("authModeBadge");
const backToHomeFromLogin = document.getElementById("backToHomeFromLogin");
const backToHomeFromSignup = document.getElementById("backToHomeFromSignup");

let selectedRole = "student";

const syncTopNavByRole = (mode = "home") => {
  if (!studentLoginLink || !adminLoginLink) {
    return;
  }

  if (mode === "student") {
    studentLoginLink.classList.remove("hidden");
    adminLoginLink.classList.add("hidden");
    return;
  }

  if (mode === "admin") {
    adminLoginLink.classList.remove("hidden");
    studentLoginLink.classList.add("hidden");
    return;
  }

  studentLoginLink.classList.remove("hidden");
  adminLoginLink.classList.remove("hidden");
};

if (window.location.protocol === "file:") {
  window.location.replace("http://localhost:5000/");
}

const enforceDigits = (input, maxLength) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, maxLength);
  });
};

if (aadhaarInput) {
  enforceDigits(aadhaarInput, 12);
}

if (mobileInput) {
  enforceDigits(mobileInput, 10);
}

const showMessage = (text, type = "error") => {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
};

const hideMessage = () => {
  messageBox.textContent = "";
  messageBox.className = "message hidden";
};

const setButtonLoading = (button, loading, label) => {
  if (loading) {
    button.disabled = true;
    button.dataset.original = button.textContent;
    button.textContent = label;
  } else {
    button.disabled = false;
    button.textContent = button.dataset.original || button.textContent;
  }
};

const openLoginTab = () => {
  tabs.forEach((btn) => btn.classList.remove("active"));
  document.querySelector('.tab-btn[data-tab="login"]').classList.add("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
  if (authModeBadge) {
    authModeBadge.textContent = selectedRole === "admin" ? "Admin Login" : "Student Login";
  }
};

const openSignupTab = () => {
  tabs.forEach((btn) => btn.classList.remove("active"));
  document.querySelector('.tab-btn[data-tab="signup"]').classList.add("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
  if (authModeBadge) {
    authModeBadge.textContent = selectedRole === "admin" ? "Admin Signup" : "Student Signup";
  }
};

const scrollToAuth = () => {
  if (authSection) {
    authSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const showPortalHome = () => {
  if (portalHome) portalHome.classList.remove("auth-open");
  if (authSection) {
    authSection.classList.add("hidden");
  }
  syncTopNavByRole("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const showAuthSection = (mode = "login") => {
  if (portalHome) portalHome.classList.add("auth-open");
  if (authSection) {
    authSection.classList.remove("hidden");
  }

  tabs.forEach((tab) => tab.parentElement.classList.remove("hidden"));

  if (mode === "signup") {
    syncTopNavByRole("student");
    openSignupTab();
    document.getElementById("name").focus();
  } else {
    syncTopNavByRole(selectedRole);
    openLoginTab();
    document.getElementById("loginEmail").focus();
  }

  scrollToAuth();
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    hideMessage();
    if (tab.dataset.tab === "login") {
      openLoginTab();
    } else {
      openSignupTab();
    }
  });
});

if (studentPortalBtn) {
  studentPortalBtn.addEventListener("click", () => {
    hideMessage();
    selectedRole = "student";
    showAuthSection("login");
  });
}

if (adminPortalBtn) {
  adminPortalBtn.addEventListener("click", () => {
    hideMessage();
    selectedRole = "admin";
    showAuthSection("login");
  });
}

if (studentLoginLink) {
  studentLoginLink.addEventListener("click", (event) => {
    event.preventDefault();
    hideMessage();
    selectedRole = "student";
    showAuthSection("login");
  });
}

if (adminLoginLink) {
  adminLoginLink.addEventListener("click", (event) => {
    event.preventDefault();
    hideMessage();
    selectedRole = "admin";
    showAuthSection("login");
  });
}

if (homeLink) {
  homeLink.addEventListener("click", (event) => {
    event.preventDefault();
    hideMessage();
    showPortalHome();
  });
}

if (backToHomeFromLogin) {
  backToHomeFromLogin.addEventListener("click", () => {
    hideMessage();
    showPortalHome();
  });
}

if (backToHomeFromSignup) {
  backToHomeFromSignup.addEventListener("click", () => {
    hideMessage();
    showPortalHome();
  });
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideMessage();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showMessage("Please enter email and password.");
    return;
  }

  try {
    setButtonLoading(loginBtn, true, "Logging in...");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Login failed.");
      return;
    }

    showMessage("Login successful. Redirecting...", "success");
    if (data.user && data.user.role === "admin") {
      window.location.href = "/admin.html";
      return;
    }

    window.location.href = "/dashboard.html";
  } catch (error) {
    showMessage("Server error. Please try again.");
  } finally {
    setButtonLoading(loginBtn, false);
  }
});

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideMessage();

  const payload = {
    name: document.getElementById("name").value.trim(),
    aadhaarNumber: document.getElementById("aadhaarNumber").value.trim(),
    institutionName: document.getElementById("institutionName").value.trim(),
    dateOfBirth: document.getElementById("dateOfBirth").value,
    location: document.getElementById("location").value.trim(),
    email: document.getElementById("email").value.trim(),
    mobileNumber: document.getElementById("mobileNumber").value.trim(),
    password: document.getElementById("password").value.trim(),
  };

  if (Object.values(payload).some((value) => !value)) {
    showMessage("Please fill all fields.");
    return;
  }

  if (!/^\d{12}$/.test(payload.aadhaarNumber)) {
    showMessage("Aadhaar number must be 12 digits.");
    return;
  }

  if (!/^\d{10}$/.test(payload.mobileNumber)) {
    showMessage("Mobile number must be 10 digits.");
    return;
  }

  if (payload.password.length < 6) {
    showMessage("Password must be at least 6 characters.");
    return;
  }

  try {
    setButtonLoading(signupBtn, true, "Creating account...");

    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Signup failed.");
      return;
    }

    showMessage("Signup successful. Please log in.", "success");
    signupForm.reset();
    openLoginTab();
    document.getElementById("loginEmail").focus();
  } catch (error) {
    showMessage("Server error. Please try again.");
  } finally {
    setButtonLoading(signupBtn, false);
  }
});
