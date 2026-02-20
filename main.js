
var fruits = ["Apple", "Mango", "Banana"];


var newFruit = prompt("Koi naya fruit ka naam likho:");


fruits.push(newFruit);
alert("Push ke baad array: " + fruits);


var removed = fruits.pop();
alert("Pop ne ye remove kiya: " + removed);


alert("Final array: " + fruits);