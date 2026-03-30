function toggle(element) {
  const content = element.nextElementSibling;

  if (content.style.display === "block") {
    content.style.display = "none";
  } else {
    content.style.display = "block";
  }
}

function copyCode(id) {
  const text = document.getElementById(id).innerText;

  navigator.clipboard.writeText(text).then(() => {
    alert("Copied!");
  });
}