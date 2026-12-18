const BASE = "https://fakestoreapi.com";
export async function getJSON(path, timeout = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(`${BASE}${path}`, { headers: { Accept: "application/json" }, signal: controller.signal });
    if (!response.ok) throw new Error(`Server returned ${response.status}.`);
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw new Error("Request timed out. Please retry.");
    if (error instanceof TypeError) throw new Error("Network error. Check your internet connection.");
    throw error;
  } finally { clearTimeout(timer); }
}
export const fetchProducts = () => getJSON("/products");
export const fetchCategories = () => getJSON("/products/categories");
