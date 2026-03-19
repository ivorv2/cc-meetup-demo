function formatDate(date) {
  return new Date(date).toISOString().split("T")[0];
}

function slugify(text) {
  return text.toLowerCase().replace(/\s+/g, "-");
}

module.exports = { formatDate, slugify };
