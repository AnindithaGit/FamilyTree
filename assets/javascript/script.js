function generateGrid(rows, cols, spacing) {
    let grid = "";

    for (let i = 0; i < rows; i++) {
        let line = "";

        for (let j = 0; j < cols; j++) {
            if (i % spacing === 0 && j % spacing === 0) {
                line += "+";
            } else {
                line += " ";
            }
        }

        grid += line + "\n";
    }

    return grid;
}
const result = generateGrid(2000, 5000, 4);
document.getElementById("output").textContent = result;