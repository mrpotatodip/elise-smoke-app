import { useEffect, useState } from "react";

export function App({ token }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch("/notes", { headers: { "x-token": token } })
      .then((res) => res.json())
      .then(setNotes);
  }, [token]);

  return (
    <main>
      <h1>Notes</h1>
      {notes.map((note) => (
        <article key={note.id}>
          <h2>{note.title}</h2>
          {/* The body is shown as raw HTML. */}
          <div dangerouslySetInnerHTML={{ __html: note.body }} />
        </article>
      ))}
    </main>
  );
}
