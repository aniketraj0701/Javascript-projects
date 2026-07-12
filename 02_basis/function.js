// // console.log("A");
// // console.log("B");
// // console.log('c');
// // console.log("d");
// // console.log("e");

// // if we have to make it 10 times its diff so we make function to make it easy 
// function saymyname(){
//  console.log("A");
// console.log("B");
// console.log('c');
// console.log("d");
// console.log("e");

// }
// //saymyname();// sayname-> this only make the references of function

// // function addtwonumber(number1,number2){// inside function me isko parameters bolte hai
// //     console.log(number1+ number2);
// // }
// //addtwonumber("3","4")// while calling function isko argument pass karte hai 
// //addtwonumber(3,4)
// // addtwonumber("3",4)
// // addtwonumber(4,"a")
// // addtwonumber("a","b")
// // addtwonumber('a','b')
// // addtwonumber('a',4.5)
// // addtwonumber(3,null)
// // addtwonumber(3.4,5)
// // addtwonumber(5,5.6)
// // addtwonumber(3.5+4.6)//
// function addtwonumber(number1,number2){// inside function me isko parameters bolte hai
//     console.log(number1+ number2);
//     let result =number1 + number2;
//     return result;
// }
// //const result=addtwonumber(3,4)
// //console.log("Result:",result);

// function loginusermessage(username){
//     if(username==undefined){// we can write the same thing in parametes as !username
//         console.log("pleasa enter a username");
//         return;
//     }
//     return `${username} just logged in`
//     // return is used to end the fuction in it means no furthur loop/conditions
// }
// //console.log(loginusermessage("hitesh"))
// // console.log(loginusermessage('hitesh'))
// // console.log(loginusermessage(" "))
// //console.log(loginusermessage())// yaha pr null nhi aata hai it gives the undefined of the line because no aruments is passes through 
// //
// // we can pass by it as a default vale for example
// function loginusermessage(username="sam"){
//     if(username==undefined){// we can write the same thing in parametes as !username
//         console.log("pleasa enter a username");
//         return;
//     }
//     return `${username} just logged in`
//     // return is used to end the fuction in it means no furthur loop/conditions
// }
// // console.log(loginusermessage())// default value 
// // console.log(loginusermessage("Rohan"))





// /////// +++++ PART 2++++++++/////







// // function calculatecartprice(num1){
// //     return num1;
// // }
// // console.log(calculatecartprice(2));
// // console.log(calculatecartprice(2,4,100,400));// both givees the ans2 in both cases to resolve we use spread or rest method using ...obj1

// // reset operator used here 
// function calculatecartprice(...num1){// using rest or spread it stores elements in a single array
//     return num1;
// }
// console.log(calculatecartprice(2));
//  //console.log(calculatecartprice(2,4,100,400));

// // if values passs along with number
// function calculatecartprice(vall1,val2,...num1){// using rest operator or spread operaror it stores elements in a single array
//     return num1;
// }
// console.log(calculatecartprice(2));
// console.log(calculatecartprice(2,4,100,400));
// // // val1 and val2 are2 and 4 

// // object pass in function and use it 

// const user={
//     username:"Rahul",
//     price:99
// }
// function handleobject(anyobject){
//     console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
// }
// //handleobject(user)
// handleobject({
//     username: "sam",
//     price: 399
// })
// // above is the also way to called it

// const newarray=[200,400,600,800]
// function returnsecondvalue(getarray){
//     return getarray[1]

// }
// console.log(returnsecondvalue(newarray));
// // this is how fucntion passed through array and use it


























//// PRACTICE///

// function addtwonumber(number1,number2){// inside function me isko parameters bolte hai
//     console.log(number1+ number2);
// //    let result =number1 + number2;
// //     return result;
// };
// addtwonumber(2,3);
//  const result=addtwonumber(2.3);
//  console.log(result);
//  console.log( typeof result);

function calculatecartprice(val1,val2,...num1){// using rest or spread it stores elements in a single array
    return num1;
}
console.log(calculatecartprice(2));
console.log(calculatecartprice(2,"3",8,9));
