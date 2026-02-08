type direction ="left" | "right" | "up" | "down"; // Litrerals means giving exact values not string

function move (d : direction){
    console.log(d);
}

const d ="left";
move(d); // TS keeps literal type "left"

let d2 ="left"; // TS widens to string.
// move(d2);
//let can be assihned later it is the reason ts does not allos it and const cannot be changed later.

let d3:direction ="left";
move(d3);