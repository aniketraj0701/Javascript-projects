const user={
    username:"Hitesh",
    price : 999,
    // current content ko refer karte hai tab hmlog refer karte hai "this" keyword 
    welcomemessage:function(){
        console.log(`${this.username},welcome to website`);//is scccpe ke andar ke variable ko acces karne ke liye this keyword use kar dunga 
      //  console.log(this); // iss current context to print karte hai means before this only user name print hote the ,but after this username,price print both
        
    }
}
// user.welcomemessage()
// user.username="sam"
// user.welcomemessage()
// console.log(this);


// function chai(){
//     let username="anshu"
//     console.log(this.username);                 //inside function this keyword cannt run
// }
// chai();
// console.log(this);


// const chai=function(){
//     let username="anshu"
//     console.log(this.username);
// }
// chai()
// here both are same function which gives same result over through this













// uses of arrow +++++++ start +++++//////



const add=(a,b)=> a+b;
console.log(add(3,2));






const chai=()=> {
    let username="anshu"
    console.log(this.username);
    
}
 chai()

// explict return means return key is used to make the function with the help of arrow
//  const addtwo=(num1,num2)=>{
//     return num1+num2;
// }

// implict return (no use of return and remove curly bracket and work only withthe help of parenthiss)
//const addtwo=(num1,num2)=>(num1+num2)

// how to use this property for objects 

// const addtwo=(num1,num2)=>({username: "Aniket"})

// const adtwo=(num1,num2)=>{username: "Aniket"}// this is not correct way to 


// console.log(addtwo(3,4));
// console.log(adtwo());

