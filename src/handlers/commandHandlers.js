// ============================================================
// src/handlers/commandHandlers.js
// ------------------------------------------------------------
// Handles Telegram slash commands like /start and /help.
// Add any new slash commands here.
// ============================================================

const { mainMenuKeyboard } = require("../utils/keyboards");

/**
 * Registers all slash-command handlers on the bot instance.
 *
 * @param {TelegramBot} bot - The bot instance from node-telegram-bot-api
 */
function registerCommandHandlers(bot) {

  // ── /start ─────────────────────────────────────────────────
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const firstName = msg.from.first_name || "Student"; // Personalise greeting

    bot.sendMessage(
      chatId,
      `📚 *Welcome to Notes & Books Hub, ${firstName}!*\n\n` +
      `Your one-stop place for:\n` +
      `• 📄 Subject-wise Study Notes\n` +
      `• 📖 Free Books & PDFs\n` +
      `• 📝 Previous Year Papers\n` +
      `• 🔍 Topic Search\n\n` +
      `Use the menu below to get started 👇`,
      {
        parse_mode: "Markdown",
        reply_markup: mainMenuKeyboard,
      }
    );
  });

  // ── /help ──────────────────────────────────────────────────
  bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;

    bot.sendMessage(
      chatId,
      `ℹ️ *How to use this bot:*\n\n` +
      `📚 *Notes* — Browse subject-wise study notes\n` +
      `📖 *Books* — Search for free books by name\n` +
      `🔍 *Search Resources* — Search any study topic\n` +
      `📝 *Previous Papers* — Access PYQ papers\n` +
      `📢 *Join Channel* — Get full resource access\n\n` +
      `Tap any button in the menu to begin 👇`,
      {
        parse_mode: "Markdown",
        reply_markup: mainMenuKeyboard,
      }
    );
  });

}

module.exports = { registerCommandHandlers };
