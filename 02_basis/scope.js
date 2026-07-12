/// PART 1 : SCOPE (GLOBALOR BLICK)
let a =100  // global scope  apply for whole
// const b=200
//var c=300 isliye hmlog var ki batt hi nhi karenge
if(true){
    let a =10
    const b=20
    var c=30// here variable inside the scope still get outisde the scope 
 // console.log("INNER:",a);// bolock scope only happens inside cetains blocks of code
  
}
//console.log(a);
//  console.log(b);
// console.log(c);

// best exam
// for(let i=0;i<Array.length();i++){
//     const elemetn =array[i];
// }

/////+++++ PART 2 =++++///////
// NESTED SCOPE//
function one(){
    const username="Hitesh"
    function two(){
        const website=" youtube"
        console.log(username);
        
    }
  //console.log(website);
    two()
    
}
//one()

if(true){
    const username="hitesh"
    if(username=="hitesh"){
        const website="youtube"
        //console.log(username + website);
        
    }
  //  console.log(website); error hai
    
}
//console.log(username);error hai not run so commet


///// +++++++++ INTERESTING +++++++++
//  function addone(num){// isko function bolte hai 
//     return num+1;
//  }
//  addone(5)
//  //console.log(addone(5));
    

//  // same function but different ways
//  const addtwo=function(num){// " EXPRESSION BHI BOLTE HAI"
//     return num +2;
//  }
//  addtwo(5)
//  //console.log(addtwo(5));
 











 // ** IMPORTANT****
 // hosting mens kab access hogi valuees 


 console.log(addtwo(5))
 //addone(5)
 function addone(num){// 
    return num+1;
 }
 addtwo(5)
 const addtwo=function(num){// " EXPRESSION BHI BOLTE HAI"
    return num +2;
 }
 
// isse yeh yaad rakhna ki kis dono same declartaion hai function me but accessing me kon acces ho jaata hau easily