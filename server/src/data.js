// In-memory data. No real people, no real notes.
export const users = [
  { id: 1, name: "Ada Example", email: "ada@example.test", role: "admin", token: "token-ada" },
  { id: 2, name: "Bob Example", email: "bob@example.test", role: "member", token: "token-bob" },
];

export const notes = [
  { id: 1, ownerId: 1, title: "Ada's plan", body: "Private note for Ada." },
  { id: 2, ownerId: 2, title: "Bob's list", body: "Private note for Bob." },
];
