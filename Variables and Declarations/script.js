// var , let , const
// declaraction and initialization

var a; // declare krna
var a=12; // declare and initialize

// window mei add hota hai
// function scoped hota hai
// phirse declare kr skte ho error nahin aiga

var b=18;
var b=65;

let c=13; // block scoped 
let c=98;  // cannot be redeclared , will show error

const car="Mercedes"; // cannot be redeclared or reassigned , block scoped



//Scope (global , block , functional)

var e=18;    //global scope open

function virat(){
    var f=18;         // function scope
}


{
    let s= sweden;  // block scope
}

// Reassignment and Redeclaration

var t=12;
t=45;

var t=876;    // redeclaration possible with var


let n= 24;
n=87;


let n=876;    // redeclaration not possible with let will give an error



function abcd{
    if(true){
        var m=10;
    }
}

var m=89;


// Temporal Dead Zones -- utna area jitne mei JS ko pta hai ki variable exist krta hai per vo apko value nahin de skta.

console.log(g); // Error -- cannot defined g


// if i write 

let g=12;     // Error -- cannot access g before initialization



// IN CASE OF VAR

console.log(l);   // error - undefined


var l=78;





// HOISTING -- ek variable ko jab js mei banate hai to vo variable 2 hisson mei divide ho jata hai and uska declare part upar chla jata hai and initialization part neeche reh jata hai

console.log(z);

var z=89;

var z= undefined;
z=89;


// var----- hoist----- undefined
// let-----hoist ------X (Reference Error)
// const------hoist------X (Reference Error)



// QUESTIONS:

var v =3;    // global scope
{
    var v=8;  // global scope
}

console.log(v);    // Answer is 9 v will overide 3 as 8



let y= 10;  // block scope // global scope
{
    let y=87;
    console.log("Inside:" , a);
}
console.log("Outside:" , a);   // Answer is  Inside:20 , Outside:10




















