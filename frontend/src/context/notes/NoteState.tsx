import { useState, type ReactNode } from "react";
import NoteContext from "./noteContext";

interface Note {
  _id: string;
  user?: string;
  title: string;
  description: string;
  tag: string;
  date?: string;
}

interface NoteStateProps {
  children: ReactNode;
}

function NoteState({ children }: NoteStateProps) {
  const host = "http://localhost:5000";

  const [notes, setNotes] = useState<Note[]>([]);

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNmE2ZjQwOWY3M2UwYWFlYTY1YTAzZWY1In0sImlhdCI6MTc4NTY3NTkzNX0.7aCWnN44prwovAn-Fabkx3DVcZHZcO6JouwyBdieoNE";

  // Get all Notes
  const getNotes = async () => {
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "auth-token": token,
      },
    });

    const json = await response.json();

    if (Array.isArray(json)) {
      setNotes(json);
    } else {
      console.log(json);
    }
  };

  // Add a Note
  const addNote = async (
    title: string,
    description: string,
    tag: string
  ) => {
    const response = await fetch(`${host}/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": token,
      },
      body: JSON.stringify({
        title,
        description,
        tag,
      }),
    });

    const note: Note = await response.json();

    setNotes(notes.concat(note));
  };

  // Delete a Note
  const deleteNote = async (id: string) => {
    await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token": token,
      },
    });

    const newNotes = notes.filter((note) => note._id !== id);
    setNotes(newNotes);
  };

  // Edit a Note
  const editNote = async (
    id: string,
    title: string,
    description: string,
    tag: string
  ) => {
    await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token": token,
      },
      body: JSON.stringify({
        title,
        description,
        tag,
      }),
    });

    const newNotes = JSON.parse(JSON.stringify(notes));

    for (let index = 0; index < newNotes.length; index++) {
      const element = newNotes[index];

      if (element._id === id) {
        element.title = title;
        element.description = description;
        element.tag = tag;
        break;
      }
    }

    setNotes(newNotes);
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        getNotes,
        addNote,
        deleteNote,
        editNote,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
}

export default NoteState;