// BibTeX copy button.
(function () {
  var copy = document.getElementById("copy-bib");
  if (copy && navigator.clipboard) {
    var label = copy.textContent;
    var resetTimer;
    copy.addEventListener("click", function () {
      var text = document.getElementById("bib-text").textContent;
      navigator.clipboard.writeText(text).then(function () {
        copy.textContent = copy.dataset.copied;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () { copy.textContent = label; }, 1500);
      });
    });
  } else if (copy) {
    copy.hidden = true;
  }
})();
