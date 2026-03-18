// ============================================================
// src/data/resources.js
// ------------------------------------------------------------
// This file is the single source of truth for all study
// resource data. To add a new subject, just add a new entry
// to the `subjects` object below — no other file needs to
// change (except keyboards.js if you want a new button).
// ============================================================

const resources = {
  // ── Subjects ──────────────────────────────────────────────
  subjects: {

    dbms: {
      name: "DBMS",
      emoji: "💾",
      description:
        `💾 *DBMS — Database Management System*\n\n` +
        `📄 Complete DBMS Notes (Unit-wise)\n` +
        `📘 Recommended Books\n` +
        `📝 Important Interview Questions\n` +
        `📂 Previous Year Papers\n\n` +
        `👉 Access all resources in our channel 👇`,
    },

    os: {
      name: "Operating System",
      emoji: "🖥",
      description:
        `🖥 *Operating System Resources*\n\n` +
        `📄 OS Notes (Process, Memory, File Systems)\n` +
        `📘 Recommended Books\n` +
        `📝 OS Interview Questions\n` +
        `📂 Previous Year Papers\n\n` +
        `👉 Access all resources in our channel 👇`,
    },

    cn: {
      name: "Computer Networks",
      emoji: "🌐",
      description:
        `🌐 *Computer Networks Resources*\n\n` +
        `📄 CN Notes (OSI, TCP/IP, Protocols)\n` +
        `📘 Recommended Books\n` +
        `📝 Interview Questions\n` +
        `📂 Previous Year Papers\n\n` +
        `👉 Access all resources in our channel 👇`,
    },

    dsa: {
      name: "Data Structures & Algorithms",
      emoji: "⚡",
      description:
        `⚡ *Data Structures & Algorithms*\n\n` +
        `📄 DSA Notes (Arrays, Trees, Graphs)\n` +
        `📘 Recommended Books\n` +
        `📝 Coding Practice Questions\n` +
        `📂 Previous Year Papers\n\n` +
        `👉 Access all resources in our channel 👇`,
    },

  },
};

module.exports = { resources };
