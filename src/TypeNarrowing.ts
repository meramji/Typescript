function getchai (kind : string | number){
if(typeof kind === "string"){
    return  `Making ${kind} chai ...`;
}
return `chai order: ${kind}`; // In this ts narrow the type by condition applied.
}

function orderchai (size: "small" | "medium" | "large" | number){
    if(size === "small"){
        return "small cutting chai";
    }
    if(size === "medium" || size === "large"){
        return "make extra chai";
    }
    return `chai order ${size}`;
}
