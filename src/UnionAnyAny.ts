let finger :string | number ="three";

let apirequest: "success" | "pending" | "error" ="pending";

apirequest="success";

let airlineseat: "aisle" |"window" |"middle" ="middle"; // union in this we  can give the values which we have allowed.

airlineseat="window";

const orders=["12","20","28","42"]

let currentorder : string | undefined;

for(let order of orders){
    if(order === "28"){
        currentorder =order;
        break;
    }
}

console.log(currentorder);
