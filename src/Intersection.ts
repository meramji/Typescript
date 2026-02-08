type Inter1 ={id:string};

type Inter2 ={createdat :number};

type Entity = Inter1 & Inter2; //Intersection means contain both values from A and B

const r :Entity={id:"89j",createdat:67};
