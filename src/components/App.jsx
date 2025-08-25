import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Task from "./Task";
import CreateArea from "./CreateArea";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const columns = ["Open", "In Progress", "Done"];

function App() {
  const [notes, setNotes] = useState([]);

  function addNote(newNote) {
    setNotes(prevNotes => [...prevNotes, newNote]);
  }

  function deleteNote(id) {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  }

  function onDragEnd(result) {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === draggableId
          ? { ...note, status: destination.droppableId }
          : note
      )
    );
  }

  function onDragUpdate(update) {
    const { draggableId, destination } = update;
    if (!destination) return;
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === draggableId && note.status !== destination.droppableId
          ? { ...note, status: destination.droppableId }
          : note
      )
    );
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />

      <DragDropContext onDragEnd={onDragEnd} onDragUpdate={onDragUpdate}>
        <div className="board">
          {columns.map(col => (
            <div
              key={col}
              className={`column ${col.replace(" ", "").toLowerCase()}`}
            >
              <h2>{col}</h2>
              <Droppable droppableId={col}>
                {provided => (
                  <div
                    className="droppable-area"
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {notes.filter(note => note.status === col).length === 0 && (
                      <div className="empty-column">
                        <span>🗂 No tasks yet</span>
                      </div>
                    )}

                    {notes
                      .filter(note => note.status === col)
                      .map((note, index) => (
                        <Draggable
                          key={note.id}
                          draggableId={note.id}
                          index={index}
                        >
                          {provided => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                ...provided.draggableProps.style,
                                userSelect: "none",
                              }}
                            >
                              <Task
                                id={note.id}
                                title={note.title}
                                content={note.content}
                                status={note.status}
                                onDelete={deleteNote}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      <Footer />
    </div>
  );
}

export default App;