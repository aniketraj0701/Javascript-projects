
// higher order array


const coding=["js","cpp","ruby","java"]
// coding.forEach(function name(item){  // using normal function
//     console.log(item);
    
// }

//   coding.forEach((item)=>{   /// using arrow functin
//     console.log(item);
    
//   })


//   function printme(item){
//     console.log(item);
    
//   }
//   coding.forEach(printme)

// for each can access multiple items like index of arr,item of arr,and the whole lst of arr
// coding.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
    
// })


// very very important:
const mycoding=[
    {
        languagename:"javascript",
        languagefilename:"js"
    },
    {
        languagename:"python",
        languagefilename:"py"
    },
    {
        languagename: "java",
        languagefilename: "java"
    }
]

mycoding.forEach((item )=>{
    console.log(item.languagefilename,item.languagename);
    
})