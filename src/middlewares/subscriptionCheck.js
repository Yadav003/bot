// ============================================================
// src/middlewares/subscriptionCheck.js
// ------------------------------------------------------------
// Checks whether a user has joined the required channel
// before they can use the bot.
//
// ⚠️  IMPORTANT SETUP STEP:
//     For this to work, you must add your bot as an ADMIN
//     of the channel (any admin role works).
//     If the bot is not an admin, the check is skipped and
//     all users are granted access automatically.
// ============================================================

const { CHANNEL_USERNAME, CHANNEL_NAME } = require("../config/config");
const { subscribeButton } = require("../utils/keyboards");

/**
 * Checks if a Telegram user is a member of the required channel.
 *
 * HOW TO ENABLE LIVE MEMBERSHIP CHECKING:
 *  1. Create a Telegram channel (not a bot — channels don't end in _bot)
 *  2. Add your bot as an Administrator of that channel
 *  3. Set CHANNEL_USERNAME in .env to the channel's @username
 *  4. Change SUBSCRIPTION_CHECK_ENABLED below to true
 *
 * @param {TelegramBot} bot    - The bot instance
 * @param {number}      userId - Telegram user ID to check
 * @returns {Promise<boolean>} - true if subscribed / check disabled, false otherwise
 */

// ── Set this to true only after completing the 4 steps above ──
const SUBSCRIPTION_CHECK_ENABLED = false;

async function isUserSubscribed(bot, userId) {

  // Check is disabled — grant access to everyone
  if (!SUBSCRIPTION_CHECK_ENABLED) return true;

  try {
    const member = await bot.getChatMember(CHANNEL_USERNAME, userId);
    const activeStatuses = ["creator", "administrator", "member", "restricted"];
    return activeStatuses.includes(member.status);

  } catch (error) {
    console.warn(
      `[subscriptionCheck] Could not verify membership: ${error.message}`
    );
    return true; // Fail open — allow access on error
  }
}

/**
 * Sends a "please subscribe first" message with a join button.
 *
 * @param {TelegramBot} bot    - The bot instance
 * @param {number}      chatId - Chat to send the message to
 */
async function sendSubscriptionPrompt(bot, chatId) {
  await bot.sendMessage(
    chatId,
    `🔒 *Access Restricted*\n\n` +
    `To use this bot, you must first join our official channel:\n\n` +
    `📢 *${CHANNEL_NAME}*\n\n` +
    `The channel has all the study notes, books, and resources.\n` +
    `Join using the button below, then tap *"I've Joined"* ✅`,
    {
      parse_mode: "Markdown",
      reply_markup: subscribeButton,
    }
  );
}

module.exports = { isUserSubscribed, sendSubscriptionPrompt };
