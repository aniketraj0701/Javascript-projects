





// // // const balance=1000;
// // // // unreadable code 
// // // //if(balance>500)console.log("test"),console.log("test2");

// // // if(balance<500){
// // //     console.log("less than");
    
// // // } else if(balance<750){
// // //     console.log("less than 750");
// // // }
// // // else if(balance<900){
// // //     console.log("less than 500");
    

// // // }
// // // else {
// // //     console.log("less than 100");
    
// // // }

// // // const userLogged=true;
// // // const debitcard= true;
// // // const loggedInFromGoogle=false;
// // // const loggedInFromEmail=true;
// // // if(userLogged && debitcard&& 2==2){//compulsory for ture if both ture
// // //     console.log("allow to buy courses");
    
// // // }
// // // // else {
// // // //     console.log("not allow");
    
// // // // }

// // // if(loggedInFromEmail || loggedInFromGoogle){// multiple condition ko chexk karnan anyone bhi sahi then sahi
// // //     console.log("allow to vist ");
    



// // /////// ++++++ SWITCH+++++++++++




// // // switch (key) {
// // //     case value:
        
// // //         break;

// // //     default:
// // //         break;
// // // }
// // const month=2;
// // switch (month) {
    
// //     case 1:
// //         console.log("january");
        
// //         break;
// //     case 2:
// //         console.log("FEBy");
        
// //        break;
// //     case 3:
// //         console.log("March");
        
// //         break;
// //     case 4:
// //         console.log("april");
        
// //         break;
// //     case 5:
// //         console.log("may");
        
// //         break;
// //     default:console.log("noone");
    
// //         break;
// // }



// ////// TRUTHY///////////

// // const username="hiteshgmaol";
// // if(username){
// //     console.log("got your username");
    
// // }else{
// //     console.log("dont have your username");
    
// // }

// // /// falsy values :
// // false,0,-0,BignInt0n,"",null,undefined,NaN

// //truthy values:
// // "0",'false'," ",[],{},function(){}
// const username=[]
// if(username.length===0){
//     console.log("array is empty");
    
// }
// const emptyobj={}
// if(Object.keys(emptyobj).length==0){
//     console.log("object is empty");
    

// }


//////+++++ NULLISH COALESCING OPERATAOR(??):NULL DEFINED
let val1;
//val1=5??10
//val1=null??10
// val1=undefined??null
val1=null??undefined??10
val1=
//val1=null??10??25
console.log(val1);


//terniary opearator 
 //condition ? true; false
 const iceTeaprice=100;
 //iceTeaprice <=80? console.log("less than 80"):console.log("more than 80");
 
 
 