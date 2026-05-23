const API_BASE = process.env.API_BASE || "http://localhost:5000/api";

const request = async (path, options = {}) => {
  const headers = {};
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  try {
    const response = await fetch(`${API_BASE}${path}`, { headers });
    if (!response.ok) {
      return null;
    }
    return response.json();
  } catch (_error) {
    return null;
  }
};

const markdownToHtml = (content = "") => {
  return content
    .split("\n")
    .map((line) => {
      if (line.startsWith("### ")) return `<h3 id="${slugify(line.slice(4))}">${line.slice(4)}</h3>`;
      if (line.startsWith("## ")) return `<h2 id="${slugify(line.slice(3))}">${line.slice(3)}</h2>`;
      if (line.startsWith("# ")) return `<h1 id="${slugify(line.slice(2))}">${line.slice(2)}</h1>`;
      if (!line.trim()) return "";
      return `<p>${line}</p>`;
    })
    .join("");
};

const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

const getViewerTokenFromContext = (context) => {
  const cookieHeader = context?.req?.headers?.cookie || "";
  const parts = cookieHeader.split(";").map((entry) => entry.trim());
  const tokenCookie = parts.find((entry) => entry.startsWith("viewer_token="));
  if (!tokenCookie) {
    return "";
  }
  return decodeURIComponent(tokenCookie.split("=").slice(1).join("="));
};

module.exports = {
  request,
  markdownToHtml,
  slugify,
  getViewerTokenFromContext
};
