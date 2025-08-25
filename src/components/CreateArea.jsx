import React, { useState } from "react";

function CreateArea(props) {
  const [note, setNote] = useState({ title: "", content: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setNote(prevNote => ({ ...prevNote, [name]: value }));
  }

  function submitNote(event) {
    event.preventDefault();
    if (!note.title.trim() && !note.content.trim()) return;

    props.onAdd({
      ...note,
      id: crypto.randomUUID(),
      status: "Open",
    });

    setNote({ title: "", content: "" });
  }

  return (
    <div>
      <form>
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="What needs to be done?"
        />
        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Add task details…"
          rows="3"
        />
        <button
          onClick={submitNote}
          disabled={!note.title.trim() && !note.content.trim()}
        >
          ADD
        </button>
      </form>
    </div>
  );
}

export default CreateArea;