// The pilot is a static reader and works without JavaScript.
document.documentElement.classList.add("js");
function revealLinkedDetails() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
revealLinkedDetails();
window.addEventListener("hashchange", revealLinkedDetails);
