(function () {
  var copyCaBtn = document.getElementById("copyCaBtn");
  var caAddressEl = document.getElementById("caAddress");

  if (copyCaBtn && caAddressEl) {
    copyCaBtn.addEventListener("click", function () {
      var textToCopy = caAddressEl.textContent.trim();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(function () {
          copyCaBtn.textContent = "Copied";
          setTimeout(function () { copyCaBtn.textContent = "Copy"; }, 1500);
        });
      } else {
        var ta = document.createElement("textarea");
        ta.value = textToCopy;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          copyCaBtn.textContent = "Copied";
          setTimeout(function () { copyCaBtn.textContent = "Copy"; }, 1500);
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }
})();