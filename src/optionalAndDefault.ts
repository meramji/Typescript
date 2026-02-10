function greet (name?:string) :string{
    const upperRes =name?name?.toUpperCase():"Guest";
    return `hello ${upperRes}`;
}

console.log(greet("gop"));
console.log(greet());

function greetDefault (name:string ="Default"):string{
    return `hello ${name.toUpperCase()}`;
}

console.log(greetDefault());


function connect(host:string,port?:number,secure?:boolean){
    const p =port ?? 80;
    const s =secure ?? false;
 //the symbol ?? means if secure is not null or undefined then use secure else false.
    return `${host} ${p} ${secure}`;
}

console.log(connect("localhost"));
