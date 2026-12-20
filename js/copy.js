// Click on a demo address to copy it to the clipboard.
document.querySelectorAll(".pricing__link").forEach((field) => {
  field.addEventListener("click", () => {
    field.select();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(field.value);
    } else {
      document.execCommand("copy");
    }
    alert("Demo address copied: " + field.value);
  });
});
