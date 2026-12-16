function hostOk() {
  document.getElementById("msgs").innerHTML = "<span style='color:#f1c40f; text-shadow: 0 0 20px rgba(241,196,15,0.9);'>GOLDHEN v2.4b18.14 UNLOCKED</span>";
  document.getElementById("submsg").innerHTML = "KERNEL PATCHED • ENJOY YOUR SYSTEM";
  var core = document.querySelector(".core-dot");
  if (core) {
    core.style.background = "radial-gradient(circle, #ffffff 0%, #f1c40f 65%, transparent 100%)";
  }
}

function hostFail() {
  document.getElementById("msgs").innerHTML = "<span style='color:#ff4757; text-shadow: 0 0 18px rgba(255,71,87,0.8);'>EXPLOIT FAILED • REBOOT PS4</span>";
  document.getElementById("submsg").innerHTML = "Memory allocation failed. Restart console and retry.";
}

function hostAlready() {
  document.getElementById("msgs").innerHTML = "<span style='color:#00a8ff; text-shadow: 0 0 18px rgba(0,168,255,0.8);'>GOLDHEN ALREADY ACTIVE</span>";
  document.getElementById("submsg").innerHTML = "System is already running unlocked.";
}
