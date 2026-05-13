const photoshop = require("photoshop");

const app = photoshop.app;
const core = photoshop.core;

const {
  store,
  openCurrentFile,
} = require("./folder");

async function saveAndNext() {

  console.log("Save started");

  const doc = app.activeDocument;

  if (!doc) {

    console.log("No active document");

    return;
  }

  await core.executeAsModal(
    async () => {

      console.log("Entered modal");

      const width =
        doc.width;

      const height =
        doc.height;

      console.log("Width:", width);
      console.log("Height:", height);

if (width > height) {

  if (width > 3000) {

    console.log("Resizing width...");

    const ratio =
      3000 / width;

    const newHeight =
      Math.round(height * ratio);

    console.log(
      "New size:",
      3000,
      newHeight
    );

    await doc.resizeImage(
      3000,
      newHeight
    );

    console.log("Width resized");
  }

} else {

  if (height > 3000) {

    console.log("Resizing height...");

    const ratio =
      3000 / height;

    const newWidth =
      Math.round(width * ratio);

    console.log(
      "New size:",
      newWidth,
      3000
    );

    await doc.resizeImage(
      newWidth,
      3000
    );

    console.log("Height resized");
  }
}

      const fileName =
        store.files[
          store.currentIndex
        ].name;

      console.log(
        "Saving:",
        fileName
      );

      const saveFile =
        await store.outputFolder.createFile(
          fileName,
          {
            overwrite: true,
          }
        );

      console.log(
        "Output file created"
      );

      await doc.saveAs.jpg(
        saveFile,
        {
          quality: 12,
        }
      );

      console.log("JPEG saved");

      await doc.closeWithoutSaving();

      console.log(
        "Original document closed"
      );

    },
    {
      commandName: "Save Next",
    }
  );

  store.currentIndex++;

  console.log(
    "Next index:",
    store.currentIndex
  );

  const autoNext =
    document.getElementById(
      "autoNext"
    );

  if (autoNext.checked) {

    console.log(
      "Opening next image..."
    );

    await openCurrentFile();
  }
}

module.exports = {
  saveAndNext,
};