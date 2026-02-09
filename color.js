const grid = document.getElementById("grid");

// Array of colors
const colors = [
  "red", "blue", "green", "orange", "purple", "pink",
  "yellow", "teal", "brown", "cyan", "magenta", "lime",
  "gold", "coral", "navy", "olive", "maroon", "indigo",
  "skyblue", "tomato", "salmon", "khaki", "orchid", "plum",
  "steelblue", "seagreen", "chocolate", "crimson", "darkcyan", "darkorange",
  "darkviolet", "dodgerblue", "firebrick", "forestgreen", "hotpink", "mediumslateblue"
];

// Create cells
for (let i = 0; i < 36; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
   grid.appendChild(cell);

  // Each box color
  cell.addEventListener("click", () => {
    cell.style.backgroundColor = colors[i];
  });

 
}
