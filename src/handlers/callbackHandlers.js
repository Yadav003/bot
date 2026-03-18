// ============================================================
// src/handlers/callbackHandlers.js
// ------------------------------------------------------------
// Handles inline button presses (callback_query events).
// These are the buttons *inside* messages (not the reply keyboard).
//
// Naming convention for callback_data:
//   subject_<key>  — a subject resource button (e.g. subject_dbms)
//   check_subscription — "I've Joined" button
// ============================================================

const { resources }    = require("../data/resources");
const { channelButton } = require("../utils/keyboards");
const { isUserSubscribed, sendSubscriptionPrompt } = require("../middlewares/subscriptionCheck");

/**
 * Registers the callback_query handler on the bot instance.
 *
 * @param {TelegramBot} bot - The bot instance
 */
function registerCallbackHandlers(bot) {

  bot.on("callback_query", async (query) => {
    const data   = query.data;
    const chatId = query.message.chat.id;
    const userId = query.from.id;

    // Always acknowledge the callback to remove the loading spinner
    bot.answerCallbackQuery(query.id);

    // ── "I've Joined" subscription check button ────────────
    if (data === "check_subscription") {
      const subscribed = await isUserSubscribed(bot, userId);

      if (subscribed) {
        bot.sendMessage(
          chatId,
          `✅ *Subscription confirmed!*\n\n` +
          `Welcome aboard! You now have full access to all study resources.\n` +
          `Use the menu buttons to get started 🎉`,
          { parse_mode: "Markdown" }
        );
      } else {
        bot.sendMessage(
          chatId,
          `❌ You haven't joined the channel yet.\n\n` +
          `Please join and then tap *"I've Joined"* again.`,
          { parse_mode: "Markdown" }
        );
      }
      return;
    }

    // ── Subject resource buttons ───────────────────────────
    // callback_data format: "subject_<key>"  e.g. "subject_dbms"
    if (data.startsWith("subject_")) {
      const subjectKey = data.replace("subject_", ""); // Extract key: "dbms", "os", etc.
      const subject    = resources.subjects[subjectKey];

      if (subject) {
        bot.sendMessage(chatId, subject.description, {
          parse_mode: "Markdown",
          reply_markup: channelButton,
        });
      } else {
        // Fallback for unknown subject keys
        bot.sendMessage(chatId, "⚠️ Subject not found. Please try again from the menu.");
      }
      return;
    }

  });

}

module.exports = { registerCallbackHandlers };
