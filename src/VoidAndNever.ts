let subtitle:string | undefined =undefined;

// void function  does not return a useful thing.

function log(msg:string) : void{
    console.log(msg);
}

// never returns
function hop(msg:string) :never{
  throw new Error(msg);
}
