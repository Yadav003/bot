

const {
  subjectKeyboard,
  channelButton,
  mainMenuKeyboard,
} = require("../utils/keyboards");
const { CHANNEL_NAME } = require("../config/config");
const { isUserSubscribed, sendSubscriptionPrompt } = require("../middlewares/subscriptionCheck");
const { searchBooks, buildSearchMessage, buildSearchKeyboard } = require("../services/openLibrary");
const { searchState } = require("../state/searchState");

const SEARCH_PAGE_SIZE = 5;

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
      searchState.delete(chatId);
      bot.sendMessage(chatId, "📚 *Choose a Subject:*", {
        parse_mode: "Markdown",
        reply_markup: subjectKeyboard,
      });
      return;
    }

    // ── 📖 Books ──────────────────────────────────────────
    if (text === "📖 Books") {
      searchState.set(chatId, { mode: "search_resources" });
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
      searchState.set(chatId, { mode: "search_resources" });
      bot.sendMessage(
        chatId,
        `🔎 *Search Books*\n\n` +
        `Type the book name and I will search it for you.\n\n` +
        `📌 Examples:\n` +
        `• DBMS\n` +
        `• OS\n` +
        `• Introduction to Algorithms`,
        { parse_mode: "Markdown" }
      );
      return;
    }

    // ── 📝 Previous Papers ────────────────────────────────
    if (text === "📝 Previous Papers") {
      searchState.delete(chatId);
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
      searchState.delete(chatId);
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

    // ── Search Resources query handling ──────────────────
    const pendingSearch = searchState.get(chatId);
    if (pendingSearch && pendingSearch.mode === "search_resources") {
      const query = text.trim();
      if (!query) return;

      try {
        const { books, total } = await searchBooks(query, 1, SEARCH_PAGE_SIZE);
        const message = buildSearchMessage(query, books, 0, total);
        const hasMore = books.length > 0 && books.length < total;

        if (hasMore) {
          searchState.set(chatId, {
            mode: "search_resources",
            query,
            nextPage: 2,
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
          "⚠️ Sorry, something went wrong while searching. Please try again."
        );
      }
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
