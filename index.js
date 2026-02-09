const menu = document.getElementById("context-menu");

document.addEventListener("contextmenu", e => {
  e.preventDefault();
  menu.style.display = "block";
  menu.style.left = e.pageX + "px";
  menu.style.top = e.pageY + "px";
});

document.addEventListener("click", () => {
  menu.style.display = "none";
});

menu.addEventListener("click", e => {
  const action = e.target.dataset.action;

  if (action === "refresh") {
    location.reload();
  }

  if (action === "sleep") {
    document.body.innerHTML = "<h1 style='text-align:center;margin-top:40vh;font-family:sans-serif;'>😴 Website Sleeping...</h1>";
  }

  if (action === "copy") {
    navigator.clipboard.writeText(document.body.innerText);
    alert("Contents copied!");
  }
});
