const fs =
  require("uxp").storage.localFileSystem;

const photoshop =
  require("photoshop");

const core = photoshop.core;
const app = photoshop.app;

const store = {
  folder: null,
  outputFolder: null,
  files: [],
  currentIndex: 0,
};

async function loadFolder() {

  console.log("Selecting folder...");

  const folder =
    await fs.getFolder();

  if (!folder) {

    console.log(
      "Folder not selected"
    );

    return;
  }

  console.log(
    "Folder selected:",
    folder.name
  );

  store.folder = folder;

  let outputFolder;

  try {

    console.log(
      "Checking output folder..."
    );

    outputFolder =
      await folder.getEntry(
        "output"
      );

    console.log(
      "Output folder exists"
    );

  } catch {

    console.log(
      "Creating output folder..."
    );

    outputFolder =
      await folder.createFolder(
        "output"
      );

    console.log(
      "Output folder created"
    );
  }

  store.outputFolder =
    outputFolder;

  console.log(
    "Reading main folder entries..."
  );

  let entries =
    await folder.getEntries();

  entries = entries.sort(
    (a, b) =>
      a.name.localeCompare(
        b.name
      )
  );

  console.log(
    "Total entries:",
    entries.length
  );

  console.log(
    "Reading output entries..."
  );

  const outputEntries =
    await outputFolder.getEntries();

  console.log(
    "Output entries:",
    outputEntries.length
  );

  const editedNames =
    outputEntries.map(
      (e) => e.name
    );

  console.log(
    "Edited names:",
    editedNames
  );

  store.files =
    entries.filter((file) => {

      const lower =
        file.name.toLowerCase();

      const isImage =
        lower.endsWith(".jpg") ||
        lower.endsWith(".jpeg") ||
        lower.endsWith(".png");

      return isImage;
    });

  console.log(
    "All image files:",
    store.files.map(
      (f) => f.name
    )
  );

  store.currentIndex =
    editedNames.length;

  console.log(
    "Recovered index:",
    store.currentIndex
  );

  if (
    store.currentIndex >=
    store.files.length
  ) {

    console.log(
      "All images completed"
    );

    alert(
      "All images edited"
    );

    return;
  }

  console.log(
    "Opening image from recovered index..."
  );

  await openCurrentFile();

  console.log(
    "Image opened"
  );

  document.getElementById(
    "saveNext"
  ).disabled = false;
}

async function openCurrentFile() {

  console.log(
    "Current index:",
    store.currentIndex
  );

  const file =
    store.files[
      store.currentIndex
    ];

  if (!file) {

    console.log(
      "No file found"
    );

    alert("Done");

    return;
  }

  console.log(
    "Opening file:",
    file.name
  );

  await core.executeAsModal(
    async () => {

      await app.open(file);

    },
    {
      commandName:
        "Open Image",
    }
  );

  console.log(
    "Photoshop open complete"
  );
}

module.exports = {
  store,
  loadFolder,
  openCurrentFile,
};