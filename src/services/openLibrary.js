const https = require("https");

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";

        res.on("data", (chunk) => {
          data += chunk;
        });

        res.on("end", () => {
          if (res.statusCode < 200 || res.statusCode >= 300) {
            reject(new Error(`Request failed (${res.statusCode})`));
            return;
          }

          try {
            resolve(JSON.parse(data));
          } catch (error) {
            reject(error);
          }
        });
      })
      .on("error", reject);
  });
}

async function searchBooks(query, page, limit) {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
  });

  const url = `https://openlibrary.org/search.json?${params.toString()}`;
  const data = await fetchJson(url);
  const docs = Array.isArray(data.docs) ? data.docs : [];

  return {
    total: Number.isFinite(data.numFound) ? data.numFound : 0,
    books: docs.map((doc) => ({
      title: doc.title || "Untitled",
      author: Array.isArray(doc.author_name) ? doc.author_name[0] : "",
      url: doc.key
        ? `https://openlibrary.org${doc.key}`
        : `https://openlibrary.org/search?q=${encodeURIComponent(query)}`,
    })),
  };
}

function buildSearchMessage(query, books, offset, total) {
  if (!books.length) {
    return `❌ No results found for "${query}".\nTry another keyword.`;
  }

  const lines = books.map((book, index) => {
    const author = book.author ? ` — ${book.author}` : "";
    return `📘 ${offset + index + 1}. ${book.title}${author}`;
  });

  const shownStart = offset + 1;
  const shownEnd = offset + books.length;
  const footer = total
    ? `\n\nShowing ${shownStart}-${shownEnd} of ${total}`
    : "";

  return (
    `✨ Search results\n` +
    `🔎 “${query}”\n\n` +
    `${lines.join("\n")}\n` +
    `\nTap a button below to open a book.${footer}`
  );
}

function buildSearchKeyboard(books, hasMore) {
  const rows = books
    .filter((book) => book.url)
    .map((book) => [{ text: "Visit book", url: book.url }]);

  if (hasMore) {
    rows.push([{ text: "See more", callback_data: "search_more" }]);
  }

  return rows.length ? { inline_keyboard: rows } : undefined;
}

module.exports = { searchBooks, buildSearchMessage, buildSearchKeyboard };
