function hostOk() {
  document.getElementById("msgs").innerHTML = "<span style='color:#d4af37; text-shadow: 0 0 15px rgba(212,175,55,0.7);'>GOLDHEN v2.4b18.14 ACTIVATED</span>";
  document.getElementById("submsg").innerHTML = "PAYLOAD INJECTED • SYSTEM UNLOCKED";
}

function hostFail() {
  document.getElementById("msgs").innerHTML = "<span style='color:#ff4757;'>EXPLOIT FAILED • RESTART PS4</span>";
  document.getElementById("submsg").innerHTML = "Kernel did not respond. Reboot and try again.";
}

function hostAlready() {
  document.getElementById("msgs").innerHTML = "<span style='color:#00a8ff;'>GOLDHEN ALREADY ACTIVE</span>";
  document.getElementById("submsg").innerHTML = "Environment is already unlocked.";
};
