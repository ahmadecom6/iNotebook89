import { useContext } from "react";
import noteContext from "../context/notes/noteContext";

interface Note {
  _id: string;
  title: string;
  description: string;
  tag: string;
}

interface NoteItemProps {
  note: Note;
  updateNote: (note: Note) => void;
}

function NoteItem({ note, updateNote }: NoteItemProps) {
  const context = useContext(noteContext);
  const { deleteNote } = context;

  return (
    <div className="col-md-3">
      <div className="card my-3">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <h6 className="card-title">{note.title}</h6>

            <div className="d-flex">
              <i
                className="fa-solid fa-trash mx-2"
                style={{ cursor: "pointer" }}
                onClick={() => deleteNote(note._id)}
              ></i>

              <i
                className="fa-regular fa-pen-to-square mx-2"
                style={{ cursor: "pointer" }}
                onClick={() => updateNote(note)}
              ></i>
            </div>
          </div>

          <p className="card-text">{note.description}</p>
        </div>
      </div>
    </div>
  );
}

export default NoteItem;