import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote }) {
  return (
    <div>
      {notes.map((note, index) => (
        <NoteItem
          key={index}
          note={note}
          deleteNote={() => deleteNote(index)}
        />
      ))}
    </div>
  );
}

export default NoteList;