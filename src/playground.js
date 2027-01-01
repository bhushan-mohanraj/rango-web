import init, { compile_string } from "../pkg/rango_compiler.js";

const editor = document.getElementById("editor");
const output = document.getElementById("right");

function compile() {
  output.innerHTML = compile_string(editor.value);
}

fetch("/example.rg")
  .then((response) => response.text())
  .then((text) => (editor.value = text))
  .then(() =>
    init().then(() => {
      compile();
      editor.addEventListener("input", () => {
        compile();
      });
    }),
  );
