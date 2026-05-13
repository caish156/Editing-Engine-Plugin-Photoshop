const {
  loadFolder,
} = require("./folder");

const {
  saveAndNext,
} = require("./save");

function initEditor() {

  const loadFolderBtn =
    document.getElementById("loadFolder");

  const saveNextBtn =
    document.getElementById("saveNext");

  loadFolderBtn.addEventListener(
    "click",
    loadFolder
  );

  saveNextBtn.addEventListener(
    "click",
    saveAndNext
  );
document.addEventListener(
  "keydown",
  async (e) => {

    console.log(e.key);

    if (e.key === "1") {

      e.preventDefault();

      await saveAndNext();
    }
  }
);
}

module.exports = {
  initEditor,
};