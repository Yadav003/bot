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
const { searchBooks, buildSearchMessage, buildSearchKeyboard } = require("../services/openLibrary");
const { searchState } = require("../state/searchState");

const SEARCH_PAGE_SIZE = 5;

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

    // ── Search pagination ────────────────────────────────
    if (data === "search_more") {
      const pendingSearch = searchState.get(chatId);

      if (!pendingSearch || !pendingSearch.query || !pendingSearch.nextPage) {
        bot.sendMessage(chatId, "ℹ️ No more results to show.");
        return;
      }

      try {
        const { query, nextPage } = pendingSearch;
        const { books, total } = await searchBooks(query, nextPage, SEARCH_PAGE_SIZE);
        const offset = (nextPage - 1) * SEARCH_PAGE_SIZE;
        const message = buildSearchMessage(query, books, offset, total);
        const hasMore = offset + books.length < total;

        if (hasMore) {
          searchState.set(chatId, {
            mode: "search_resources",
            query,
            nextPage: nextPage + 1,
          });
        } else {
          searchState.delete(chatId);
        }

        bot.sendMessage(chatId, message, {
          reply_markup: buildSearchKeyboard(books, hasMore),
        });
      } catch (error) {
        searchState.delete(chatId);
        bot.sendMessage(
          chatId,
          "⚠️ Sorry, something went wrong while loading more results."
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
