const Roles =["admin","user","operator"] as const; //makes the variable readonly

type roles =(typeof Roles)[number];//type of any Roles in array.


function setrole(r :roles){
    console.log(r);
}

setrole("admin");