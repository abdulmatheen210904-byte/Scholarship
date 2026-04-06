const applicationsLoading = document.getElementById("applicationsLoading");
const applicationCards = document.getElementById("applicationCards");
const applicationsEmpty = document.getElementById("applicationsEmpty");
const logoutBtn = document.getElementById("logoutBtn");

const formatDate = (dateValue) =>
  new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getStatusClass = (status) => {
  const value = (status || "").toLowerCase();
  if (value === "approved") return "status-badge approved";
  if (value === "rejected") return "status-badge rejected";
  if (value === "holding") return "status-badge holding";
  return "status-badge pending";
};

const handleUnauthorized = () => {
  window.location.href = "/index.html";
};

const renderApplications = (applications) => {
  applicationCards.innerHTML = applications
    .map(
      (app) => `
      <article class="scholarship-card application-card">
        <div class="app-top-row">
          <h3>${app.scholarshipName}</h3>
          <span class="${getStatusClass(app.status)}">${app.status}</span>
        </div>
        <p><strong>Category:</strong> ${app.category}</p>
        <p><strong>Family Income:</strong> INR ${Number(app.annualFamilyIncome).toLocaleString("en-IN")}</p>
        <p><strong>Submitted On:</strong> ${formatDate(app.createdAt)}</p>
        <div class="doc-links">
          <a href="${app.documents.aadhaarCard}" target="_blank" rel="noopener noreferrer">Aadhaar</a>
          <a href="${app.documents.studentIdCard}" target="_blank" rel="noopener noreferrer">Student ID</a>
          <a href="${app.documents.marksheet}" target="_blank" rel="noopener noreferrer">Marksheet</a>
          <a href="${app.documents.passportPhoto}" target="_blank" rel="noopener noreferrer">Photo</a>
        </div>
      </article>
    `
    )
    .join("");

  applicationsEmpty.classList.toggle("hidden", applications.length > 0);
};

const loadApplications = async () => {
  try {
    const response = await fetch("/api/applications/user");
    const data = await response.json();

    if (response.status === 401) {
      handleUnauthorized();
      return;
    }

    if (!response.ok) {
      applicationsLoading.textContent = data.message || "Failed to load applications.";
      return;
    }

    applicationsLoading.classList.add("hidden");
    renderApplications(data.applications || []);
  } catch (error) {
    applicationsLoading.textContent = "Could not connect to server.";
  }
};

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  handleUnauthorized();
});

loadApplications();
