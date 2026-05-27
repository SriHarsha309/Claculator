let display = document.getElementById("display");

let scientificPanel = document.getElementById("scientificPanel");

let historyPanel = document.getElementById("historyPanel");

let converterPanel = document.getElementById("converterPanel");

let historyList = document.getElementById("historyList");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        // Stores current expression
        let expression = display.value;

        // Calculates result
        let result = eval(expression);

        // Shows result on display
        display.value = result;

        // Creates new list item
        let li = document.createElement("li");

        // Adds calculation text
        li.textContent = `${expression} = ${result}`;

        // Adds history item to history list
        historyList.appendChild(li);

    }
    catch(error){

        // Handles invalid expressions
        display.value = "Error";

    }
}

function toggleSign(){
    if(display.value){
        display.value = display.value*-1;
    }
}

/*
Hide all panels first
*/
function hideAllPanels(){

    scientificPanel.style.display = "none";

    historyPanel.style.display = "none";

    converterPanel.style.display = "none";

    document.querySelector(".calculator")
    .classList.remove("active");
}



/*
Scientific Toggle
*/
function toggleScientific(){

    let isVisible =
    scientificPanel.style.display === "grid";

    hideAllPanels();

    if(!isVisible){

        scientificPanel.style.display = "grid";

        document.querySelector(".calculator")
        .classList.add("active");
    }
}



/*
History Toggle
*/
function toggleHistory(){

    let isVisible =
    historyPanel.style.display === "block";

    hideAllPanels();

    if(!isVisible){

        historyPanel.style.display = "block";

        document.querySelector(".calculator")
        .classList.add("active");
    }
}


/*
Converter Toggle
*/
function toggleConverter(){

    let isVisible =
    converterPanel.style.display === "block";

    hideAllPanels();

    if(!isVisible){

        converterPanel.style.display = "block";

        document.querySelector(".calculator")
        .classList.add("active");
    }
}



function convertToMeter(){

    // Getting cm input value
    let cm = document.getElementById("cmInput").value;

    // Conversion logic
    let meter = cm / 100;

    // Showing result
    document.getElementById("convertResult").textContent =
    `${cm} cm = ${meter} meter`;
}

