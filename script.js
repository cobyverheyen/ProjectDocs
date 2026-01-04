document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("weekBtn");
  const drop = document.getElementById("dropdown");
  const dlist = document.getElementById("list");


  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    drop.classList.toggle("hidden");
  });


  document.addEventListener("click", () => {
    drop.classList.add("hidden");
  });

  dlist.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", (e) => {
      drop.classList.add("hidden");
    });
  });
});
