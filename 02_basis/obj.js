////// ++++++OBJ part 1 L-16 +++++++++//////////
 
//singleton : construct se object bane toh singleton,otherwise not
// eg: object.create
// yaha pr discussion hoga only object literals ke liye
//object literals 
const sym=Symbol("key1")
const jsuser={
    //key : value
    name:"Hitesh",
    "fullname": "Hitesh chaurasiya",// special type
    age : 12,
    location:"jaipur",
    email:"hitesh@google",
    isLoggedIn:["monday","saturday"],
    [sym]: "key1"// symbol ko aise hi represent karte hai obje me
}
//console.log(jsuser);// for all things inside objects
//console.log(jsuser.name);

//most relevant method jo bhi use kar skte haiii*********

//console.log(jsuser["email"]);// accha bhi rahega use karna

//console.log(jsuser["fullname"]);
 //console.log(jsuser[sym]);// datatype=symbol
//console.log(typeof sym);// datatype =string

// change  the values in objext while accesing 
jsuser.name="harshit"
// console.log(jsuser.name);
//Object.freeze(jsuser);// Freeze karne se value change nhi hoti hai
// jsuser.name="rahulraj@"
// //console.log(jsuser.name);

// //     *********   FUNCTIONS  **********
// jsuser.greeting= function(){
// console.log("Hello JS user");
    
// }
// jsuser.greetingtwo= function(){
//    console.log(`Hello JS user,${this.name}`);
    
// }
// // output
// console.log(jsuser.greeting);/// [function(anonymous)]
// console.log(jsuser.greeting());// Hello JS user
// console.log(jsuser.greetingtwo);// [function(anonymous)]
// console.log(jsuser.greetingtwo());// Hello JS user,rahulraj@






/// OBJECT Part 2 \\\\\\\\\\\ l-17







//const tinderuser= new Object();///singleton obejc hai
// const tinderuser={} // yeh non singleton objext haai
// tinderuser.id="123"
// tinderuser.name=" sammy"
// tinderuser.isLoggedIn=false
// const regularuser={
//     email : " some@gmail.com",
//     fullname :{
//         usernamefullname:{
//             firstname: "Aniket ",
//             lastname:  "Raj"
//         }
//     }

// }
// //console.log(regularuser);
// //console.log(regularuser.email);
// //console.log(regularuser.fullname);
// //console.log(regularuser.fullname.usernamefullname.firstname);
// //console.log(tinderuser);


// // MERGIUNG OF OBJECTS
//  const Obj1 ={1:"a",2:"b"}// target

//  const Obj2 = {3:"c",4:"d"}// source
//  // structure of object.assign(target,source): and this {},thsi is not compulsory 
//  //const Obj3=Object.assign({},Obj1,Obj2)// methods to combin it
//  //const Obj3 ={Obj1,Obj2}


//  // old method spread like in array 
//  const Obj3={...Obj1,...Obj2}
//   //console.log(Obj3);

//   const users=[
//     {
    
//     },
//   {
      
//   }
// ]
// //user[1].email
// // console.log(tinderuser);
// // console.log(Object.keys(tinderuser));
// // console.log(Object.values(tinderuser));
// // console.log(Object.entries(tinderuser));

// //console.log(tinderuser.hasownproperty('isLoggedIn'));



// //// part 3/////
// const course={
//   coursename: 'js in hindi',
//   price: "990",
//   courseInstructor:"hitesh"
// }// access
//   //
//   // console.log(course.courseInstructor);
   
// const {courseInstructor: Instructor}=course// de construct kar diya object which becomes reuseability
// //console.log(courseInstructorInstructor);
// console.log(Instructor);

// /// API   ///// 
//JSON format : it is a data format that used  to send date throuth API(applications programming interface)
// // Rules :
// // 📌 Rules of JSON: java script object nototaion
// // 1:Keys must be in double quotes
// // 2:Strings must be in double quotes
// // 3:No functions
// // 4:No comments
// // {  // 
// //     "name": "Nitesh",
// //     "age": "Rahul",
// //     "mob": "pankaj"
// // }
// [
//     {},
//     {},
//     {}
// ]