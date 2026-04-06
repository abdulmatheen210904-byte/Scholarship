const adminLoading = document.getElementById("adminLoading");
const adminApplicationsBody = document.getElementById("adminApplicationsBody");
const adminEmpty = document.getElementById("adminEmpty");
const adminMessage = document.getElementById("adminMessage");
const statusFilter = document.getElementById("statusFilter");
const filterBtn = document.getElementById("filterBtn");
const logoutBtn = document.getElementById("logoutBtn");
const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const approvedCount = document.getElementById("approvedCount");
const rejectedCount = document.getElementById("rejectedCount");
const holdingCount = document.getElementById("holdingCount");

const showAdminMessage = (text, type = "error") => {
  adminMessage.textContent = text;
  adminMessage.className = `message ${type}`;
};

const hideAdminMessage = () => {
  adminMessage.textContent = "";
  adminMessage.className = "message hidden";
};

const getStatusClass = (status) => {
  const value = (status || "").toLowerCase();
  if (value === "approved") return "status-badge approved";
  if (value === "rejected") return "status-badge rejected";
  if (value === "holding") return "status-badge holding";
  return "status-badge pending";
};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");

const handleUnauthorized = (statusCode) => {
  if (statusCode === 401) {
    window.location.href = "/index.html";
    return;
  }

  if (statusCode === 403) {
    window.location.href = "/dashboard.html";
  }
};

const createDocsMarkup = (documents) => {
  if (!documents || typeof documents !== "object") {
    return "-";
  }

  const docs = [
    { label: "Aadhaar", href: documents.aadhaarCard },
    { label: "Student ID", href: documents.studentIdCard },
    { label: "Marksheet", href: documents.marksheet },
    { label: "Photo", href: documents.passportPhoto },
  ].filter((doc) => typeof doc.href === "string" && doc.href.trim());

  if (!docs.length) {
    return "-";
  }

  return `
    <div class="doc-links">
      ${docs
        .map(
          (doc) =>
            `<a href="${escapeHtml(doc.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.label)}</a>`
        )
        .join("")}
    </div>
  `;
};

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const maskBankNumber = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  if (!digits) {
    return "-";
  }
  if (digits.length <= 4) {
    return digits;
  }
  return `${"*".repeat(Math.max(0, digits.length - 4))}${digits.slice(-4)}`;
};

const renderSummary = (applications) => {
  const total = applications.length;
  const pending = applications.filter((app) => app.status === "Pending").length;
  const holding = applications.filter((app) => app.status === "Holding").length;
  const approved = applications.filter((app) => app.status === "Approved").length;
  const rejected = applications.filter((app) => app.status === "Rejected").length;

  totalCount.textContent = total;
  pendingCount.textContent = pending;
  holdingCount.textContent = holding;
  approvedCount.textContent = approved;
  rejectedCount.textContent = rejected;
};

const renderApplications = (applications) => {
  adminApplicationsBody.innerHTML = applications
    .map(
      (app) => `
      <tr>
        <td>${escapeHtml(app.studentName || app.userId?.name || "-")}</td>
        <td>${escapeHtml(app.userId?.email || "-")}</td>
        <td>
          <div class="admin-meta">
            <span><strong>Aadhaar:</strong> ${app.aadhaarNumber ? `**** **** ${escapeHtml(String(app.aadhaarNumber).slice(-4))}` : "-"}</span>
            <span><strong>Category:</strong> ${escapeHtml(app.category || "-")}</span>
            <span><strong>Course:</strong> ${escapeHtml(app.courseDegree || "-")}</span>
          </div>
        </td>
        <td>
          <div class="admin-meta">
            <span><strong>Scholarship:</strong> ${escapeHtml(app.scholarshipName || "-")}</span>
            <span><strong>Institution:</strong> ${escapeHtml(app.institutionName || app.userId?.institutionName || "-")}</span>
            <span><strong>Application ID:</strong> ${escapeHtml(app._id || "-")}</span>
          </div>
        </td>
        <td>
          <div class="admin-meta">
            <span><strong>Year:</strong> ${escapeHtml(app.yearOfStudy || "-")}</span>
            <span><strong>Income:</strong> INR ${Number(app.annualFamilyIncome || 0).toLocaleString("en-IN")}</span>
            <span><strong>Bank:</strong> ${maskBankNumber(app.bankAccountNumber)}</span>
            <span><strong>IFSC:</strong> ${escapeHtml(app.ifscCode || "-")}</span>
            <span><strong>Submitted:</strong> ${formatDate(app.createdAt)}</span>
          </div>
        </td>
        <td><span class="${getStatusClass(app.status)}">${escapeHtml(app.status || "Pending")}</span></td>
        <td>${createDocsMarkup(app.documents)}</td>
        <td>
          <div class="action-buttons">
            <button class="view-form-btn" data-toggle-details="${app._id}">View Form</button>
            <button class="holding-btn" data-id="${app._id}" data-status="Holding">Hold</button>
            <button class="approve-btn" data-id="${app._id}" data-status="Approved">Approve</button>
            <button class="reject-btn" data-id="${app._id}" data-status="Rejected">Reject</button>
          </div>
        </td>
      </tr>
      <tr class="details-row hidden" data-details-row="${app._id}">
        <td colspan="8">
          <div class="details-box">
            <h4>Submitted Application Form</h4>
            <div class="details-grid">
              <div><strong>Student Name:</strong> ${escapeHtml(app.studentName || app.userId?.name || "-")}</div>
              <div><strong>Email:</strong> ${escapeHtml(app.userId?.email || "-")}</div>
              <div><strong>Aadhaar:</strong> ${app.aadhaarNumber ? `**** **** ${escapeHtml(String(app.aadhaarNumber).slice(-4))}` : "-"}</div>
              <div><strong>Institution:</strong> ${escapeHtml(app.institutionName || app.userId?.institutionName || "-")}</div>
              <div><strong>Scholarship:</strong> ${escapeHtml(app.scholarshipName || "-")}</div>
              <div><strong>Course:</strong> ${escapeHtml(app.courseDegree || "-")}</div>
              <div><strong>Year of Study:</strong> ${escapeHtml(app.yearOfStudy || "-")}</div>
              <div><strong>Category:</strong> ${escapeHtml(app.category || "-")}</div>
              <div><strong>Family Income:</strong> INR ${Number(app.annualFamilyIncome || 0).toLocaleString("en-IN")}</div>
              <div><strong>Bank Account:</strong> ${maskBankNumber(app.bankAccountNumber)}</div>
              <div><strong>IFSC Code:</strong> ${escapeHtml(app.ifscCode || "-")}</div>
              <div><strong>Submitted On:</strong> ${formatDate(app.createdAt)}</div>
              <div><strong>Status:</strong> ${escapeHtml(app.status || "Pending")}</div>
              <div><strong>Application ID:</strong> ${escapeHtml(app._id || "-")}</div>
            </div>
            ${createDocsMarkup(app.documents)}
          </div>
        </td>
      </tr>
    `
    )
    .join("");

  adminEmpty.classList.toggle("hidden", applications.length > 0);
};

const loadApplications = async () => {
  hideAdminMessage();
  adminLoading.classList.remove("hidden");

  try {
    const selectedStatus = statusFilter.value;
    const query =
      selectedStatus && selectedStatus !== "All"
        ? `?status=${encodeURIComponent(selectedStatus)}`
        : "";

    const response = await fetch(`/api/admin/applications${query}`);
    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      handleUnauthorized(response.status);
      return;
    }

    if (!response.ok) {
      showAdminMessage(data.message || "Failed to load applications.");
      return;
    }

    renderApplications(data.applications || []);
    renderSummary(data.applications || []);
  } catch (error) {
    showAdminMessage("Could not connect to server.");
  } finally {
    adminLoading.classList.add("hidden");
  }
};

const updateStatus = async (applicationId, status) => {
  hideAdminMessage();

  try {
    const response = await fetch(`/api/admin/application/${applicationId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      handleUnauthorized(response.status);
      return;
    }

    if (!response.ok) {
      showAdminMessage(data.message || "Failed to update status.");
      return;
    }

    showAdminMessage(`Application ${status.toLowerCase()} successfully.`, "success");
    await loadApplications();
  } catch (error) {
    showAdminMessage("Could not connect to server.");
  }
};

adminApplicationsBody.addEventListener("click", async (event) => {
  const detailsButton = event.target.closest("button[data-toggle-details]");
  if (detailsButton) {
    const detailsId = detailsButton.dataset.toggleDetails;
    const detailsRow = adminApplicationsBody.querySelector(`[data-details-row="${detailsId}"]`);
    if (!detailsRow) {
      return;
    }

    const isHidden = detailsRow.classList.contains("hidden");
    detailsRow.classList.toggle("hidden", !isHidden);
    detailsButton.textContent = isHidden ? "Hide Form" : "View Form";
    return;
  }

  const button = event.target.closest("button[data-id][data-status]");
  if (!button) {
    return;
  }

  await updateStatus(button.dataset.id, button.dataset.status);
});

filterBtn.addEventListener("click", loadApplications);

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "/index.html";
});

loadApplications();
