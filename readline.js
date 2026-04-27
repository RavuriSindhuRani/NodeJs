var readline = require('readline');
const rl = readline.createInterface({
    input:process.stdin,
    output: process.stdout
})

rl.question('enter your name',(a) => {
    console.log(`Hello ${a} WELCOME TO HYDERABAD`);


rl.question('enter your age', (age) => {
    if(age > 18){
        console.log('eligible for voting');
    }
    else{
        console.log('not eligible for voting');
    }
});
});