// Output area

let output = document.getElementById("output");


// -----------------------------------
// 1. Simple Arrow Function
// -----------------------------------

let add = (a, b) => {
    return a + b;
};

let result1 = add(10, 20);

output.innerHTML +=
"<h3>Simple Function</h3>";

output.innerHTML +=
"Addition Result : " + result1 + "<br><br>";


// -----------------------------------
// 2. Array map() Example
// -----------------------------------

let numbers = [1, 2, 3, 4, 5];

let squares = numbers.map(num => num * num);

output.innerHTML +=
"<h3>Array map() Example</h3>";

output.innerHTML +=
"Original Array : " + numbers + "<br>";

output.innerHTML +=
"Squared Array : " + squares + "<br><br>";


// -----------------------------------
// 3. Callback Example
// -----------------------------------

let greet = (name, callback) => {

    output.innerHTML +=
    "<h3>Callback Example</h3>";

    output.innerHTML +=
    "Hello " + name + "<br>";

    callback();
};

let message = () => {

    output.innerHTML +=
    "Welcome to JavaScript";
};

greet("Sriram", message);