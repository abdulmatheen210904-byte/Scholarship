const applicationForm = document.getElementById("applicationForm");
const applyMessage = document.getElementById("applyMessage");
const submitApplicationBtn = document.getElementById("submitApplicationBtn");
const logoutBtn = document.getElementById("logoutBtn");

const studentNameInput = document.getElementById("studentName");
const aadhaarNumberInput = document.getElementById("aadhaarNumber");
const institutionNameInput = document.getElementById("institutionName");
const scholarshipNameInput = document.getElementById("scholarshipName");
const bankAccountInput = document.getElementById("bankAccountNumber");
const ifscCodeInput = document.getElementById("ifscCode");

const params = new URLSearchParams(window.location.search);
const scholarshipId = params.get("scholarshipId") || "";
const scholarshipNameFromQuery = params.get("scholarshipName") || "";

const showMessage = (text, type = "error") => {
  applyMessage.textContent = text;
  applyMessage.className = `message ${type}`;
};

const hideMessage = () => {
  applyMessage.textContent = "";
  applyMessage.className = "message hidden";
};

const setButtonLoading = (loading) => {
  if (loading) {
    submitApplicationBtn.disabled = true;
    submitApplicationBtn.dataset.originalText = submitApplicationBtn.textContent;
    submitApplicationBtn.textContent = "Submitting...";
  } else {
    submitApplicationBtn.disabled = false;
    submitApplicationBtn.textContent = submitApplicationBtn.dataset.originalText || "Submit Application";
  }
};

const handleUnauthorized = () => {
  window.location.href = "/index.html";
};

const enforceDigits = (input, maxLength) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, maxLength);
  });
};

enforceDigits(bankAccountInput, 18);

ifscCodeInput.addEventListener("input", () => {
  ifscCodeInput.value = ifscCodeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 11);
});

const loadProfileAndScholarship = async () => {
  try {
    const profileResponse = await fetch("/api/user/profile");
    const profileData = await profileResponse.json();

    if (profileResponse.status === 401) {
      handleUnauthorized();
      return;
    }

    if (!profileResponse.ok) {
      showMessage(profileData.message || "Failed to load profile.");
      return;
    }

    studentNameInput.value = profileData.user.name;
    aadhaarNumberInput.value = profileData.user.aadhaarNumber;
    institutionNameInput.value = profileData.user.institutionName;

    if (scholarshipNameFromQuery) {
      scholarshipNameInput.value = scholarshipNameFromQuery;
      return;
    }

    if (scholarshipId) {
      const scholarshipResponse = await fetch(`/api/scholarships/${encodeURIComponent(scholarshipId)}`);
      const scholarshipData = await scholarshipResponse.json();

      if (scholarshipResponse.ok && scholarshipData.scholarship) {
        scholarshipNameInput.value = scholarshipData.scholarship.title;
      }
    }
  } catch (error) {
    showMessage("Could not connect to server.");
  }
};

applicationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideMessage();

  const aadhaarValue = aadhaarNumberInput.value.trim();
  if (!/^\d{12}$/.test(aadhaarValue)) {
    showMessage("Aadhaar number must be 12 digits.");
    return;
  }

  const ifscValue = ifscCodeInput.value.trim().toUpperCase();
  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscValue)) {
    showMessage("Please enter a valid IFSC code.");
    return;
  }

  const formData = new FormData(applicationForm);
  formData.set("aadhaarNumber", aadhaarValue);
  formData.set("ifscCode", ifscValue);

  if (scholarshipId) {
    formData.set("scholarshipId", scholarshipId);
  }

  try {
    setButtonLoading(true);

    const response = await fetch("/api/applications", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.status === 401) {
      handleUnauthorized();
      return;
    }

    if (!response.ok) {
      showMessage(data.message || "Failed to submit application.");
      return;
    }

    showMessage("Application submitted successfully.", "success");
    applicationForm.reset();
    setTimeout(() => {
      window.location.href = "/applications.html";
    }, 1200);
  } catch (error) {
    showMessage("Could not connect to server.");
  } finally {
    setButtonLoading(false);
  }
});

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  handleUnauthorized();
});

loadProfileAndScholarship();
