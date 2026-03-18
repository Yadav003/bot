// ============================================================
// src/bot.js
// ------------------------------------------------------------
// Creates and wires up the Telegram bot.
// All handler registrations happen here in one place, making
// it easy to see the full picture and add new handler files.
// ============================================================

const TelegramBot = require("node-telegram-bot-api");
const { BOT_TOKEN }  = require("./config/config");

// Import handler registration functions
const { registerCommandHandlers }  = require("./handlers/commandHandlers");
const { registerMessageHandlers }  = require("./handlers/messageHandlers");
const { registerCallbackHandlers } = require("./handlers/callbackHandlers");

/**
 * Creates the bot instance, registers all handlers, and returns it.
 *
 * @returns {TelegramBot} The configured bot instance
 */
function createBot() {

  // Validate token before creating the bot
  if (!BOT_TOKEN) {
    console.error("❌ BOT_TOKEN is missing. Please add it to your .env file.");
    process.exit(1);
  }

  // Create bot instance with long-polling enabled
  const bot = new TelegramBot(BOT_TOKEN, { polling: true });

  // Register all handlers
  registerCommandHandlers(bot);   // /start, /help
  registerMessageHandlers(bot);   // Keyboard button presses
  registerCallbackHandlers(bot);  // Inline button presses

  // Log polling errors without crashing
  bot.on("polling_error", (error) => {
    console.error(`[polling_error] ${error.message}`);
  });

  return bot;
}

module.exports = { createBot };
