function SumAllNumbers(...g:number[]):number{ // ...g is rest parameter it just collect data aand makes an array.
    return g.reduce((s,n)=>s +n,0);
}

console.log(SumAllNumbers(1,2,3,4));

//Tuple rest

