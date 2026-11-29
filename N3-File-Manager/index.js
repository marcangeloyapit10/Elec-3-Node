
const fs = require("fs");
const path = require("path");

// Folder where all text files will be stored
const filesFolder = path.join(__dirname, "files");

// Make sure the files folder exists
if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder);
}

// Get command-line arguments
const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];

// Build the file path using path.join()
const filePath = path.join(filesFolder, fileName || "");

// CREATE FILE
function createFile() {
    if (!fileName || !content) {
        console.log("Please provide a file name and content.");
        return;
    }

    if (fs.existsSync(filePath)) {
        console.log("File already exists!");
        return;
    }

    fs.writeFileSync(filePath, content);
    console.log(`File created successfully: ${fileName}`);
}

// READ FILE
function readFile() {
    if (!fileName) {
        console.log("Please provide a file name.");
        return;
    }

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    const data = fs.readFileSync(filePath, "utf8");

    console.log("\nFile Content:");
    console.log(data);
}

// UPDATE FILE (APPEND CONTENT)
function updateFile() {
    if (!fileName || !content) {
        console.log("Please provide a file name and text to append.");
        return;
    }

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    fs.appendFileSync(filePath, "\n" + content);
    console.log(`File updated successfully: ${fileName}`);
}

// DELETE FILE
function deleteFile() {
    if (!fileName) {
        console.log("Please provide a file name.");
        return;
    }

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    fs.unlinkSync(filePath);
    console.log(`File deleted successfully: ${fileName}`);
}

// LIST ALL FILES
function listFiles() {
    const files = fs.readdirSync(filesFolder);

    if (files.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("\n===== FILE MANAGER =====");

    files.forEach((file) => {
        const fullPath = path.join(filesFolder, file);
        const extension = path.extname(file);
        const baseName = path.basename(file);
        const contents = fs.readFileSync(fullPath, "utf8");

        console.log("\n-------------------------");
        console.log("Full Path:", fullPath);
        console.log("File Name:", baseName);
        console.log("Extension:", extension);
        console.log("Contents:", contents);
    });
}

// COMMAND HANDLER
switch (command) {
    case "create":
        createFile();
        break;

    case "read":
        readFile();
        break;

    case "update":
        updateFile();
        break;

    case "delete":
        deleteFile();
        break;

    case "list":
        listFiles();
        break;

    default:
        console.log("\nInvalid command!");
        console.log("\nAvailable commands:");
        console.log('node index.js create notes.txt "Hello"');
        console.log("node index.js read notes.txt");
        console.log('node index.js update notes.txt "New text"');
        console.log("node index.js delete notes.txt");
        console.log("node index.js list");
}
