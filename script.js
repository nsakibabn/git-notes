function addNote() {
  const input = document.getElementById("noteInput");
  const noteText = input.value;

  if (noteText === "") return;

  const li = document.createElement("li");
  li.textContent = noteText;

  // delete button
  const btn = document.createElement("button");
  btn.textContent = "Delete";
  btn.onclick = function () {
    li.remove();
  };

  li.appendChild(btn);

  document.getElementById("notesList").appendChild(li);

  input.value = "";
}