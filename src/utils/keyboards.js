// ============================================================
// src/utils/keyboards.js
// ------------------------------------------------------------
// Contains all reusable keyboard and button layouts.
// Keeping keyboards here avoids repeating inline_keyboard
// objects across multiple handler files.
// ============================================================

const { CHANNEL_LINK, CHANNEL_NAME } = require("../config/config");

// ── Main reply keyboard (shown after /start) ──────────────────
const mainMenuKeyboard = {
  keyboard: [
    ["📚 Notes", "📖 Books"],
    ["🔍 Search Resources", "📝 Previous Papers"],
    ["📢 Join Channel"],
  ],
  resize_keyboard: true, // Makes the keyboard fit the screen
};

// ── Subject chooser (inline buttons inside Notes section) ─────
const subjectKeyboard = {
  inline_keyboard: [
    [{ text: "💾 DBMS", callback_data: "subject_dbms" }],
    [{ text: "🖥 Operating System", callback_data: "subject_os" }],
    [{ text: "🌐 Computer Networks", callback_data: "subject_cn" }],
    [{ text: "⚡ Data Structures & Algorithms", callback_data: "subject_dsa" }],
  ],
};

// ── Single "Open Channel" button ──────────────────────────────
const channelButton = {
  inline_keyboard: [
    [{ text: `📢 Open ${CHANNEL_NAME}`, url: CHANNEL_LINK }],
  ],
};

// ── Subscription prompt buttons ───────────────────────────────
// Shown to users who haven't joined the channel yet
const subscribeButton = {
  inline_keyboard: [
    [{ text: "✅ Join Channel Now", url: CHANNEL_LINK }],
    [{ text: "🔄 I've Joined — Check Again", callback_data: "check_subscription" }],
  ],
};

module.exports = {
  mainMenuKeyboard,
  subjectKeyboard,
  channelButton,
  subscribeButton,
};
