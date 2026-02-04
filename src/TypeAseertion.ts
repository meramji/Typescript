let response:any ="42";

let numberLength:number=(response as string).length;
// we are telling the to convert it to the string.

type book={
    name:string
}

let bookString ='{"name":"who moved my cheese"}';
let bookobject= JSON.parse(bookString) as book;

console.log(bookobject);