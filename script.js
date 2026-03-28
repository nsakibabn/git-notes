function addNote() {
  const input = document.getElementById("noteInput");
  const noteText = input.value;

  if (noteText === "") return;

  const li = document.createElement("li");
  li.textContent = noteText;

  document.getElementById("notesList").appendChild(li);

  input.value = "";
}