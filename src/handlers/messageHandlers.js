// ============================================================
// src/handlers/messageHandlers.js
// ------------------------------------------------------------
// Handles messages from the reply keyboard (the persistent
// buttons at the bottom of the chat).
// Each "if" block maps to one keyboard button label.
// ============================================================

const { subjectKeyboard, channelButton, mainMenuKeyboard } = require("../utils/keyboards");
const { CHANNEL_NAME } = require("../config/config");
const { isUserSubscribed, sendSubscriptionPrompt } = require("../middlewares/subscriptionCheck");

/**
 * Registers the general message handler on the bot instance.
 *
 * @param {TelegramBot} bot - The bot instance
 */
function registerMessageHandlers(bot) {

  bot.on("message", async (msg) => {
    const text   = msg.text;
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    // Ignore empty messages and slash commands
    // (slash commands are handled by commandHandlers.js)
    if (!text || text.startsWith("/")) return;

    // ── Subscription gate ─────────────────────────────────
    // Every button press goes through this check first.
    const subscribed = await isUserSubscribed(bot, userId);
    if (!subscribed) {
      await sendSubscriptionPrompt(bot, chatId);
      return;
    }

    // ── 📚 Notes ──────────────────────────────────────────
    if (text === "📚 Notes") {
      bot.sendMessage(chatId, "📚 *Choose a Subject:*", {
        parse_mode: "Markdown",
        reply_markup: subjectKeyboard,
      });
      return;
    }

    // ── 📖 Books ──────────────────────────────────────────
    if (text === "📖 Books") {
      bot.sendMessage(
        chatId,
        `📖 *Find Free Books*\n\n` +
        `Send me the name of any book and I will search it for you.\n\n` +
        `📌 Examples:\n` +
        `• Database System Concepts\n` +
        `• Operating System Concepts\n` +
        `• Introduction to Algorithms`,
        { parse_mode: "Markdown" }
      );
      return;
    }

    // ── 🔍 Search Resources ───────────────────────────────
    if (text === "🔍 Search Resources") {
      bot.sendMessage(
        chatId,
        `🔎 *Search Study Resources*\n\n` +
        `Type any topic and I will find relevant resources.\n\n` +
        `📌 Examples:\n` +
        `• DBMS Normalization\n` +
        `• Process Scheduling\n` +
        `• TCP/IP Model`,
        { parse_mode: "Markdown" }
      );
      return;
    }

    // ── 📝 Previous Papers ────────────────────────────────
    if (text === "📝 Previous Papers") {
      bot.sendMessage(
        chatId,
        `📝 *Previous Year Papers*\n\n` +
        `Access previous year question papers from our channel.\n\n` +
        `Tap the button below to open the channel 👇`,
        {
          parse_mode: "Markdown",
          reply_markup: channelButton,
        }
      );
      return;
    }

    // ── 📢 Join Channel ───────────────────────────────────
    if (text === "📢 Join Channel") {
      bot.sendMessage(
        chatId,
        `📢 Join *${CHANNEL_NAME}* to access the complete library of:\n\n` +
        `📄 Notes  |  📖 Books  |  📝 Papers  |  🎯 Tips`,
        {
          parse_mode: "Markdown",
          reply_markup: channelButton,
        }
      );
      return;
    }

    // ── Unknown message — prompt the user ─────────────────
    bot.sendMessage(
      chatId,
      `❓ I didn't understand that.\n\nUse the menu buttons below or type /help for guidance.`,
      { reply_markup: mainMenuKeyboard }
    );
  });

}

module.exports = { registerMessageHandlers };
