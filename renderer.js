const editor = document.getElementById('editor');
const charCount = document.getElementById('charCount');
let currentFilePath = null;


editor.addEventListener('input', () => {
  charCount.innerText = `${editor.value.length} caractères`;
});


document.getElementById('openBtn').addEventListener('click', async () => {
  const result = await window.api.openFile();
  if (result) {
    editor.value = result.content;
    currentFilePath = result.filePath;
    document.title = `Bloc-Notes — ${path.basename(currentFilePath)}`;
  }
});


document.getElementById('saveBtn').addEventListener('click', async () => {
  const path = await window.api.saveFile({ content: editor.value, filePath: currentFilePath });
  if (path) currentFilePath = path;
});