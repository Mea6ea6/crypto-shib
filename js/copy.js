function myFunction1() {
  var copyText = document.getElementById("copie1");
  copyText.select();
  document.execCommand("copy");
  alert("Link copied: " + copyText.value);
}

function myFunction2() {
  var copyText = document.getElementById("copie2");
  copyText.select();
  document.execCommand("copy");
  alert("Link copied: " + copyText.value);
}

function myFunction3() {
  var copyText = document.getElementById("copie3");
  copyText.select();
  document.execCommand("copy");
  alert("Link copied: " + copyText.value);
}