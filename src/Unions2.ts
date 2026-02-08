type Admin={role:"admin",permissions:string[]}; // Objects unions
type Customer ={role:"customer",loyaltyPoints:number};
// string[] means array of strings.

function describeuser (u :Admin | Customer){
if(u.role==="admin"){
    console.log(u.permissions);
}
else{
    console.log(u.loyaltyPoints);
}
}

function describeuserInoperator (u :Admin | Customer){
if("permissions" in u){
    console.log(u.role,"Admin user");
}
else{
    console.log(u.loyaltyPoints,"Customers")
}
}

const arrofunion :(string |number)[]=["1",5,"a","b",7];

const unionsofarr :string[] |number[] =Math.random()>0.1?["x","y"]:[1,2];
