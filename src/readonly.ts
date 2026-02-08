const j :readonly number[] =[3,7,8,9];
const i :ReadonlyArray<number> =[5,8,6,5];
const k=[7,8,0];

k[0]=8;// mutable

// j.push(5);
// j[0]=8;

function sum(num :readonly number[]):number{
    let s=0;
    for(const n of num) s=s+n;
    return s;
}

console.log(sum(k));
