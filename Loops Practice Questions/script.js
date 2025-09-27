// Print numbers from 1-10

for( let i=1; i<11;i++){
    console.log(i);
}


//Print numbers from 10 to 1 

for( let j=10; j>0;j--){
    console.log(j);
}

// with while loop

let k=20;
while(k>0){
    console.log(k);
    k--;
}


//Print even numbers 1-20 using for loop

for(let l=1; l<21;l++){
    if(l%2===0){
        console.log(l);
    }
}

// print odd numbers 1-15 while loop

let m=1;
while(m<16){
      if(m%2===1){
        console.log(m)
      }
    m++;
}


// print the multiplication table of 5

for (let n=1; n<11;n++){
    console.log(5*n);
}


//sum of numbers 1-100

let sum=0;
for(let o=1; o<101;o++){
    sum= sum + o;
}


// print all numbers between 1-50 divisible by 3


for (let p=1; p<51;p++){
    if(p%3===0){
        console.log(p);
    }
}


// Ask the user for a number and print whether each number from 1 to that number is even or odd

let val=prompt("give a number")
for(let q=1; q<=val;q++){
    if(q%2===0){
        console.log(`${q} is even`);

    }
    else{
        console.log(`${q} is odd`);
    }
}


// BMI Calculator
function bmi(weight,height){
    return weight / (height * height) ;
}
 
console.log(bmi(56,1.6));