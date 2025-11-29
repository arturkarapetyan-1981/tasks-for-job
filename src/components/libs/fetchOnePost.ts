export async function fetchOnePost() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");

  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }

  return res.json();
}
