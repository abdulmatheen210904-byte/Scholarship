const tabs = document.querySelectorAll(".tab-btn");
const adminModeBadge = document.getElementById("adminModeBadge");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminSignupForm = document.getElementById("adminSignupForm");
const adminMessageBox = document.getElementById("adminMessageBox");
const adminLoginBtn = document.getElementById("adminLoginBtn");
const adminSignupBtn = document.getElementById("adminSignupBtn");
const backToStudentPortal = document.getElementById("backToStudentPortal");
const backToStudentPortalFromSignup = document.getElementById("backToStudentPortalFromSignup");
const adminAadhaarInput = document.getElementById("adminAadhaar");
const adminMobileInput = document.getElementById("adminMobile");

const showMessage = (text, type = "error") => {
  adminMessageBox.textContent = text;
  adminMessageBox.className = `message ${type}`;
};

const hideMessage = () => {
  adminMessageBox.textContent = "";
  adminMessageBox.className = "message hidden";
};

const setButtonLoading = (button, loading, loadingText, fallbackText) => {
  if (loading) {
    button.disabled = true;
    button.dataset.originalText = button.textContent;
    button.textContent = loadingText;
    return;
  }

  button.disabled = false;
  button.textContent = button.dataset.originalText || fallbackText;
};

const enforceDigits = (input, maxLength) => {
  if (!input) {
    return;
  }

  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, maxLength);
  });
};

const openLoginTab = () => {
  tabs.forEach((btn) => btn.classList.remove("active"));
  document.querySelector('.tab-btn[data-tab="login"]').classList.add("active");
  adminLoginForm.classList.add("active");
  adminSignupForm.classList.remove("active");
  adminModeBadge.textContent = "Admin Portal Login";
};

const openSignupTab = () => {
  tabs.forEach((btn) => btn.classList.remove("active"));
  document.querySelector('.tab-btn[data-tab="signup"]').classList.add("active");
  adminSignupForm.classList.add("active");
  adminLoginForm.classList.remove("active");
  adminModeBadge.textContent = "Admin Portal Signup";
};

enforceDigits(adminAadhaarInput, 12);
enforceDigits(adminMobileInput, 10);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    hideMessage();
    if (tab.dataset.tab === "login") {
      openLoginTab();
      return;
    }
    openSignupTab();
  });
});

backToStudentPortal.addEventListener("click", () => {
  window.location.href = "/index.html";
});

backToStudentPortalFromSignup.addEventListener("click", () => {
  window.location.href = "/index.html";
});

adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideMessage();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  if (!email || !password) {
    showMessage("Please enter email and password.");
    return;
  }

  try {
    setButtonLoading(adminLoginBtn, true, "Logging in...", "Login");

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

    if (!data.user || data.user.role !== "admin") {
      await fetch("/api/auth/logout", { method: "POST" });
      showMessage("Only admin can access this portal.");
      return;
    }

    showMessage("Login successful. Redirecting...", "success");
    window.location.href = "/admin.html";
  } catch (error) {
    showMessage("Server error. Please try again.");
  } finally {
    setButtonLoading(adminLoginBtn, false, "", "Login");
  }
});

adminSignupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideMessage();

  const payload = {
    name: document.getElementById("adminName").value.trim(),
    aadhaarNumber: document.getElementById("adminAadhaar").value.trim(),
    institutionName: document.getElementById("adminInstitution").value.trim(),
    dateOfBirth: document.getElementById("adminDob").value,
    location: document.getElementById("adminLocation").value.trim(),
    email: document.getElementById("adminSignupEmail").value.trim(),
    mobileNumber: document.getElementById("adminMobile").value.trim(),
    password: document.getElementById("adminSignupPassword").value.trim(),
    adminAccessCode: document.getElementById("adminAccessCode").value.trim(),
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
    setButtonLoading(adminSignupBtn, true, "Creating account...", "Create Account");

    const response = await fetch("/api/auth/admin-signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Signup failed.");
      return;
    }

    showMessage("Admin signup successful. Please log in.", "success");
    adminSignupForm.reset();
    openLoginTab();
    document.getElementById("adminEmail").value = payload.email;
    document.getElementById("adminPassword").focus();
  } catch (error) {
    showMessage("Server error. Please try again.");
  } finally {
    setButtonLoading(adminSignupBtn, false, "", "Create Account");
  }
});
