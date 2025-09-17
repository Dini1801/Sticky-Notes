const addBtn = document.getElementById("add");
const notesContainer = document.getElementById("notes");

function updateStorage() {
  const notes = document.querySelectorAll(".note");
  const data = [];
  notes.forEach(note => data.push(note.value));
  localStorage.setItem("notes", JSON.stringify(data));
}

function addNote(text = "") {
  const note = document.createElement("textarea");
  note.classList.add("note");
  note.value = text;

  note.addEventListener("input", updateStorage);
  note.addEventListener("dblclick", () => {
    note.remove();
    updateStorage();
  });

  notesContainer.appendChild(note);
  updateStorage();
}

addBtn.addEventListener("click", () => addNote());

// Load saved notes
const savedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
savedNotes.forEach(note => addNote(note));
