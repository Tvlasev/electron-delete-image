// index.js
const { openFile, show_contextmenu, delete_file } = window.electron;

document.querySelector("#select-file").onclick = async () => {
  const file = await openFile();
  if (file) document.querySelector("img").src = file;
};

document.querySelector("img").onauxclick = () => {
  show_contextmenu(document.querySelector("img").src);
};

document.querySelector("#delete-file").onclick = () => {
  const src = document.querySelector("img").src;
  if (!src) return;
  if (window.confirm("Are you sure you want to delete this file?")) {
    delete_file(src);
  }
};
