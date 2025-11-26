export async function onRequestPost(context) {
  const { username, password } = await context.request.json();

  if (username === "admin" && password === "1234") {
    return Response.json({ success: true, username });
  }

  return Response.json({ success: false, message: "Invalid login" });
}