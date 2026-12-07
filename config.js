/*
 * Edit this file to update your portfolio details.
 * Leave a link as "" to hide its button (no invented URLs are used).
 */
window.PORTFOLIO = {
  // Home section
  cvPath: "./Subhasmita_Pradhan(final_resume).pdf",       // put your PDF here
  photoPath: "profile.jpeg",       // replace with your photo, e.g. assets/images/profile.jpg

  // Education: update the placeholders with your real details
  education: [
    { qualification: "Master of Computer Applications (MCA)", institution: "ITER,SOA University", year: "2026", icon: "cap" },
    { qualification: "Bachelor of Computer Applications (BCA)", institution: "Trident Academy Of Creative Technology", year: "2026", icon: "book" },
    { qualification: "Higher Secondary (12th)", institution: "Jupiter Women's Science Higher Secondary School", year: "2022", icon: "school" },
    { qualification: "Matriculation (10th)", institution: "Srimad Bhagwad Gita Vidya Mandir", year: "2020", icon: "school" }
  ],

  // Skills (icon = devicon name, optional)
  skills: [
    { title: "Programming Languages", items: [
      { name: "Python", icon: "python/python-original" },
      { name: "Java", icon: "java/java-original" },
      { name: "C", icon: "c/c-original" } ] },
    { title: "Web Technologies", items: [
      { name: "HTML", icon: "html5/html5-original" },
      { name: "CSS", icon: "css3/css3-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "React.js", icon: "react/react-original" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" } ] },
    { title: "Database & Backend", items: [
      { name: "Firebase", icon: "firebase/firebase-original" },
      { name: "Cloud Firestore", icon: "firebase/firebase-plain" },
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "PostgreSQL", icon: "postgresql/postgresql-original" } ] },
    { title: "Tools & Technologies", items: [
      { name: "Git & GitHub", icon: "github/github-original" },
      { name: "VS Code", icon: "vscode/vscode-original" } ] }
  ],

  // Projects: set image to your screenshot; add liveUrl / githubUrl to show buttons
  projects: [
    {
      title: "Medikart – Digital Healthcare Platform",
      description: "A unified healthcare platform connecting patients, doctors, hospitals, laboratories and pharmacies.",
      features: [
        "Smart appointment booking and queue management.",
        "Digital health records and AI assistance.",
        "Pharmacy and diagnostic coordination."
      ],
      tech: ["React", "TypeScript", "Node.js", "Python", "Firebase"],
      image: "medinet.png",
      liveUrl: "",
      githubUrl: ""
    },
    {
      title: "MediFinder – Pharmacy Locator",
      description: "A platform that helps users locate nearby pharmacies and check medicine availability.",
      features: [
        "Nearby pharmacy discovery using maps.",
        "Medicine stock checking and reservation.",
        "Separate user and pharmacy dashboards."
      ],
      tech: ["React", "Firebase", "PostgreSQL", "Leaflet"],
      image: "medifinder.jpeg",
      liveUrl: "",
      githubUrl: ""
    }
  ],

  achievements: [
    { html: "Secured <strong>2nd Runner-Up position</strong> in Smart India Hackathon (SIH) 2025.", featured: true, icon: "trophy" },
    { html: "Participated in team-based software development and problem-solving activities.", icon: "team" },
    { html: "Completed specialized training and certification in Python.", icon: "cert" }
  ],

  // Contact: leave "" to show the placeholder text
  contact: {
  email: "subhasmitapradhan552@gmail.com",
  phone: "8658061617",            // e.g. "+91 XXXXXXXXXX", hidden if empty
  location: "Bhubaneswar, Odisha, India",
  githubUrl: "https://github.com/subhasmitapradhan552-maker",
  linkedinUrl: "https://www.linkedin.com/in/subhasmita-pradhan-0921a9358",
  instagramUrl: ""      // hidden if empty
},

  // EmailJS: add the IDs from your EmailJS account to enable direct form submissions.
  // The email template should use {{from_name}}, {{reply_to}}, and {{message}}.
  emailjs: {
    publicKey: "rculW-aG5n-wYUMjr",
    serviceId: "service_c5r7f0r",
    templateId: "template_1vy5clv"
  }
};
