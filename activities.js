document.getElementById("save-notes").addEventListener("click", () => {
  const notes = ["TESSERA · Hong Kong field notes"];
  for (const lesson of document.querySelectorAll(".lesson")) {
    notes.push(lesson.querySelector("h2").textContent, lesson.querySelector("label").textContent,
      lesson.querySelector("textarea").value.trim());
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([notes.join("\n\n")], {type:"text/plain;charset=utf-8"}));
  link.download = "TESSERA-reflections.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
