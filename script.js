// Declare global variables
let numRows = 0;
let numCols = 0;
let colorSelected = "white"; 

const table = document.getElementById("grid");

// Add a row
function addR() {
    let row = table.insertRow();
    numRows++;

    // If table is empty, assume 1 column
    let cols = table.rows[0] ? table.rows[0].cells.length : 1;
    numCols = cols

    for (let i = 0; i < cols; i++) {
        let cell = row.insertCell();
        cell.onclick = colorCell;
    }
}

// Add a column
function addC() {
    if (table.rows.length === 0) {
        addR(); 
        return;
    }


    for (let row of table.rows) {
        let cell = row.insertCell();
        cell.onclick = colorCell;
    }
    numCols++;
}

// Remove a row
function removeR() {
    if (table.rows.length > 0) {
        table.deleteRow(-1);
        numRows--;
    }
}

// Remove a column
function removeC() {
    if (table.rows.length === 0) return;

    let cols = table.rows[0].cells.length;
    if (cols === 0) return;


    for (let row of table.rows) {
        row.deleteCell(-1);
    }
    numCols--;
}

// Set global variable for selected color
function selectColor(){
    colorSelected = document.getElementById("selectedColorId").value;
    console.log("Selected color:", colorSelected);
}

// Color a single cell (when clicked)
function colorCell() {
    this.style.backgroundColor = colorSelected;
}


// Fill all uncolored cells
function fillU(){
    const cells = table.querySelectorAll("td");
    for (let cell of cells) {
        if (!cell.style.backgroundColor || cell.style.backgroundColor === "white") {
            cell.style.backgroundColor = colorSelected;
        }
    }
}

// Fill all cells
function fillAll(){
    const cells = table.querySelectorAll("td");
    for (let cell of cells) {
        cell.style.backgroundColor = colorSelected;
    }
}

// Clear all cells
function clearAll(){
    const cells = table.querySelectorAll("td");
    for (let cell of cells) {
        cell.style.backgroundColor = "white";
    }
}