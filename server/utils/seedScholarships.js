const Scholarship = require("../models/Scholarship");

const defaultScholarships = [
  {
    title: "National Merit Scholarship",
    description: "Supports academically excellent students in undergraduate programs.",
    eligibility: "Minimum 85% in previous qualifying examination.",
    amount: 50000,
    deadline: new Date("2026-09-30"),
    category: "Merit-based",
  },
  {
    title: "State Government Higher Education Grant",
    description: "Financial support for students pursuing higher education in state institutions.",
    eligibility: "Resident of the state with annual family income below 4 lakh.",
    amount: 40000,
    deadline: new Date("2026-08-15"),
    category: "Government",
  },
  {
    title: "Future Leaders Private Scholarship",
    description: "Private foundation scholarship for students with leadership achievements.",
    eligibility: "Demonstrated leadership in school or college activities.",
    amount: 30000,
    deadline: new Date("2026-07-20"),
    category: "Private",
  },
  {
    title: "Need-Based Student Aid Program",
    description: "Helps students from economically weaker backgrounds continue studies.",
    eligibility: "Annual family income below 2.5 lakh and valid income certificate.",
    amount: 60000,
    deadline: new Date("2026-10-10"),
    category: "Need-based",
  },
  {
    title: "Women in STEM Scholarship",
    description: "Encourages women students pursuing science, technology, engineering, and math.",
    eligibility: "Female students enrolled in STEM programs with at least 75% marks.",
    amount: 55000,
    deadline: new Date("2026-11-05"),
    category: "Merit-based",
  },
  // Government Scholarships
  {
    title: "Prime Minister Scholarship Scheme",
    description: "Prestigious scholarship for students pursuing post-graduation in excellence fields.",
    eligibility: "Minimum 80% in graduation and enrolled in recognized university.",
    amount: 100000,
    deadline: new Date("2026-12-31"),
    category: "Government",
  },
  {
    title: "Central Sector Scholarship Scheme",
    description: "National scholarship for economically disadvantaged merit students.",
    eligibility: "Annual family income below 4.5 lakh, merit-based selection.",
    amount: 75000,
    deadline: new Date("2026-11-15"),
    category: "Government",
  },
  {
    title: "SC/ST Post Matric Scholarship",
    description: "Educational support for scheduled caste and scheduled tribe students.",
    eligibility: "Belong to SC/ST category, annual family income below 5 lakh.",
    amount: 70000,
    deadline: new Date("2026-10-20"),
    category: "Government",
  },
  {
    title: "OBC National Scholarship",
    description: "Support for economically poor other backward class students.",
    eligibility: "OBC certificate holder, annual family income below 3 lakh.",
    amount: 65000,
    deadline: new Date("2026-11-30"),
    category: "Government",
  },
  {
    title: "Minority Communityship Program",
    description: "Educational assistance for students from minority communities.",
    eligibility: "Minority community member with merit, annual income below 6 lakh.",
    amount: 50000,
    deadline: new Date("2027-01-15"),
    category: "Government",
  },
  {
    title: "Sports Excellence Scholarship",
    description: "Government support for nationally recognized sports players pursuing studies.",
    eligibility: "State or national level sports participant with 60% marks minimum.",
    amount: 80000,
    deadline: new Date("2026-12-15"),
    category: "Government",
  },
  // Private Scholarships
  {
    title: "TechVision Private Foundation Scholarship",
    description: "Supports students pursuing computer science and IT careers.",
    eligibility: "CS/IT engineering students with 80% marks and coding skills.",
    amount: 45000,
    deadline: new Date("2026-09-15"),
    category: "Private",
  },
  {
    title: "Excellence in Arts Private Grant",
    description: "Private sponsorship for performing and visual arts students.",
    eligibility: "Portfolio submission and 70% academic average.",
    amount: 35000,
    deadline: new Date("2026-08-30"),
    category: "Private",
  },
  {
    title: "Corporate Social Responsibility Fund",
    description: "Private sector funding for disadvantaged but meritorious students.",
    eligibility: "Below poverty line, minimum 75% marks in academics.",
    amount: 40000,
    deadline: new Date("2026-10-05"),
    category: "Private",
  },
  {
    title: "Philanthropic Medical Education Fund",
    description: "Private donation for medical and allied health students.",
    eligibility: "Pursuing MBBS/nursing/pharmacy, entrance exam qualifiers.",
    amount: 90000,
    deadline: new Date("2026-12-20"),
    category: "Private",
  },
  {
    title: "Innovation & Research Grant",
    description: "Private funding for students with research-oriented projects.",
    eligibility: "Submitted research proposal, 75% academic score minimum.",
    amount: 55000,
    deadline: new Date("2027-01-30"),
    category: "Private",
  },
  {
    title: "Skill Development Scholarship",
    description: "Industry-backed scholarship for vocational and skill training.",
    eligibility: "Enrolled in recognized vocational institute programs.",
    amount: 25000,
    deadline: new Date("2026-09-10"),
    category: "Private",
  },
  {
    title: "Teacher Excellence Fund",
    description: "Private scholarship specifically for teacher education programs.",
    eligibility: "Pursuing B.Ed or M.Ed with 70% marks and passion for teaching.",
    amount: 30000,
    deadline: new Date("2026-11-20"),
    category: "Private",
  },
  {
    title: "Environmental Studies Private Award",
    description: "Support for students focused on sustainability and environmental science.",
    eligibility: "Environmental science/ecology program students, 75% marks minimum.",
    amount: 35000,
    deadline: new Date("2026-10-25"),
    category: "Private",
  },
];

const seedScholarships = async () => {
  try {
    // Check existing scholarships by title to avoid duplicates
    for (const scholarship of defaultScholarships) {
      const exists = await Scholarship.findOne({ title: scholarship.title });
      if (!exists) {
        await Scholarship.create(scholarship);
      }
    }
    console.log("Scholarships synchronized with database.");
  } catch (error) {
    console.error("Error seeding scholarships:", error.message);
  }
};

module.exports = seedScholarships;
