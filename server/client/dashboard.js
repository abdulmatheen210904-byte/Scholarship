const profileLoading = document.getElementById("profileLoading");
const profileGrid = document.getElementById("profileGrid");
const scholarshipLoading = document.getElementById("scholarshipLoading");
const scholarshipList = document.getElementById("scholarshipList");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const searchBtn = document.getElementById("searchBtn");
const logoutBtn = document.getElementById("logoutBtn");

const formatDate = (dateValue) => {
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const renderProfile = (user) => {
  const profileFields = [
    { label: "Name", value: user.name },
    { label: "Aadhaar Number", value: user.aadhaarNumber },
    { label: "Institution", value: user.institutionName },
    { label: "Date of Birth", value: formatDate(user.dateOfBirth) },
    { label: "Location", value: user.location },
    { label: "Email", value: user.email },
    { label: "Mobile", value: user.mobileNumber },
  ];

  profileGrid.innerHTML = profileFields
    .map(
      (field) => `
        <div class="profile-item">
          <span>${field.label}</span>
          <strong>${field.value}</strong>
        </div>
      `
    )
    .join("");

  profileLoading.classList.add("hidden");
  profileGrid.classList.remove("hidden");
};

const renderScholarships = (items) => {
  scholarshipList.innerHTML = items
    .map(
      (item) => `
      <article class="scholarship-card">
        <span class="category-chip">${item.category}</span>
        <h3>${item.title}</h3>
        <p><strong>Description:</strong> ${item.description}</p>
        <p><strong>Eligibility:</strong> ${item.eligibility}</p>
        <p><strong>Amount:</strong> INR ${item.amount.toLocaleString("en-IN")}</p>
        <p><strong>Deadline:</strong> ${formatDate(item.deadline)}</p>
        <a
          class="apply-btn"
          href="/apply.html?scholarshipId=${encodeURIComponent(item._id)}&scholarshipName=${encodeURIComponent(item.title)}"
        >
          Apply Now
        </a>
      </article>
    `
    )
    .join("");

  emptyState.classList.toggle("hidden", items.length > 0);
};

const handleUnauthorized = () => {
  window.location.href = "/index.html";
};

const loadProfile = async () => {
  try {
    const response = await fetch("/api/user/profile");
    const data = await response.json();

    if (response.status === 401) {
      handleUnauthorized();
      return;
    }

    if (!response.ok) {
      profileLoading.textContent = data.message || "Failed to load profile.";
      return;
    }

    renderProfile(data.user);
  } catch (error) {
    profileLoading.textContent = "Could not connect to server.";
  }
};

const loadScholarships = async () => {
  scholarshipLoading.classList.remove("hidden");

  try {
    const query = searchInput.value.trim();
    const category = categoryFilter.value;

    let url = "/api/scholarships";
    if (query) {
      url = `/api/scholarships/search?q=${encodeURIComponent(query)}`;
    } else if (category && category !== "All") {
      url = `/api/scholarships?category=${encodeURIComponent(category)}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    if (response.status === 401) {
      handleUnauthorized();
      return;
    }

    if (!response.ok) {
      scholarshipLoading.textContent = data.message || "Failed to load scholarships.";
      return;
    }

    const scholarships = query && category !== "All"
      ? data.scholarships.filter((s) => s.category === category)
      : data.scholarships;

    renderScholarships(scholarships);
    scholarshipLoading.classList.add("hidden");
  } catch (error) {
    scholarshipLoading.textContent = "Could not connect to server.";
  }
};

searchBtn.addEventListener("click", loadScholarships);
categoryFilter.addEventListener("change", loadScholarships);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    loadScholarships();
  }
});

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  handleUnauthorized();
});

loadProfile();
loadScholarships();
