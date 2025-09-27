let arr=[1,2,3,4,5,6];
arr.push(7);       // add value at last
arr.pop();               // delete value last


arr.unshift(0); /// add value at start
arr.shift();    // delete from start

arr.splice(2,1);// delete value from 2 index and how many that is one

let newarr= arr.slice(0,5)   // index se ek pehle tak delete krega (1,2,3,4,5 delete)

arr.reverse(); // reverse array

let newarray=arr.sort(function(a,b){
    return a-b;                                 // ascending order if b-a its descending
});

let arrone=[12,34,13,45,233,44]
arr.forEach(function(val){
    console.log(val+5);               // har  value mei 5 add ho jaiga
});


//map sir tab use krna hai jab apko new array bannana hai pichle array ke data ke basis per

// map dikhte hi sath man mei ek blank array bnalo 
// jab ek array se nya array bnega aur vo nya array khuch values ko rkhega 

let arrtwo=arr.map(function(value){
    return 12;                         // new array bnega jisme mei 6 baar 12 hoga
});


let arrthree= [1,3,5,7,8,3,7,890,24,56]
arr.filter(function(values){               // agr true likha to new array mei jaiga
    if(values>4)return 4;      // 4 se badi values iss array ki new array mei jaingi
});


let arrfour=[3,5,7,4,2,5,6,4]
let answer=arr.reduce(function(accumulator,value1){    // 36 answer
return accumulator + value1;
    
},0);








