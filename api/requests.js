export async function onRequestGet() {
  const data = [
    { id: 1, requester: "Ali", date: "2025-01-01", status: "Open", description: "Need access" },
    { id: 2, requester: "Sara", date: "2025-01-02", status: "Closed", description: "Issue resolved" }
  ];

  return Response.json(data);
}