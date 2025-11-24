let birthmonth = prompt("Please enter your birth month (1-12):", "9");

birthmonth = parseInt(birthmonth);

switch (birthmonth) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Please enter a month as a number from 1-12");
        break;
}


let count = 1;
for (let i = 1; i <= 4; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += count + " ";
        count++;
    }
    console.log(row);
}




for(let i = 0; i < 1000; i++){
    if(i % 13 == 0){
        console.log(i);
    }
}



function multi2(a,b){
    return a*b
}
console.log(multi2(5,4));

function areaTri(x,y){
    return x*y
}
console.log(areaTri(10,15));


function pandigital(num) {

    const numStr = num.toString();

    for (let i = 1; i <= 9; i++) {
        if (!numStr.includes(i.toString())) {
            return false;
        }
    }
    
    console.log("pandigital");
    return true;
}

console.log(pandigital(18973478463289));


let drink = prompt("Enter your favorite drink:").toLowerCase();

switch(drink) {
    case "banana":
        console.log(`The price of a banana drink is 20 dollars`);
        break;
    case "apple":
        console.log(`The price of an apple drink is 15 dollars`);
        break;
    case "orange":
        console.log(`The price of an orange drink is 18 dollars`);
        break;
    case "strawberry":
        console.log(`The price of a strawberry drink is 22 dollars`);
        break;
    case "mango":
        console.log(`The price of a mango drink is 25 dollars`);
        break;
    case "pineapple":
        console.log(`The price of a pineapple drink is 19 dollars`);
        break;
    case "coffee":
        console.log(`The price of a coffee drink is 30 dollars`);
        break;
    case "tea":
        console.log(`The price of a tea drink is 12 dollars`);
        break;
    case "chocolate":
        console.log(`The price of a chocolate drink is 28 dollars`);
        break;
    case "vanilla":
        console.log(`The price of a vanilla drink is 17 dollars`);
        break;
    default:
        console.log(`Sorry, we don't have ${drink} drink available`);
        break;
}



function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}