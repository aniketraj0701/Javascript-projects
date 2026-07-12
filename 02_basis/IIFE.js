//IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)

// function chai(){
//     console.log(`DB CONNECTED`);
    
// }
// chai()

// this is better way to write using concept of IIFE :to resolve the global 
(function chai(){
    //named iife that is "chai"
    console.log(`DB CONNECTED`);
    
}) ();// yaha pr semicolon very *** very important

((name)=>{
    console.log(`DB CONNNECTED TWO ${name}`);
    
})('rahul')

// if you write two IIFE AT THE SAME TIME THEN ALWAYSS END WITH SEMICOLON REMEMBER THAT POINTS

