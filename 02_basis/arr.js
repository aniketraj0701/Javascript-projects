// // array
// //////////   PART 1//////
// // Declaration of arrays in different forms 
//  const myarr=[0,1,2,3,4,5,true,"ani",]
// // const myHeros=["anil","rahul"]
// // const myarr2=new Array(1,2,4,55,67,8)
// // // console.log(myarr);
// // // console.log(myarr[7]);
// // // console.log(myarr2);

// // // javascript arry-copy-operation create shallow copies
// // // a shallow copy of an obj is a copy whose property shares the same refernces of the object from which the copy was made;
// // // deep copy dont share the references 


// // // Aray method
// myarr.push(2)
// myarr.push(999)

// console.log(myarr);
// myarr.pop()
// console.log(myarr)


// // // unshif and shift:
// // // unshift()= add elements at the beginning and shift all the elments by one index from their prespectivve positon
// // //shift = is used ot delete the beginning element
// myarr.unshift(91);
// console.log(myarr);
// myarr.shift()
// //console.log(myarr);
// // questioninga and indexing waali  
// // console.log(myarr.includes(5));    true
// // console.log(myarr.includes(15));   false
// // console.log(myarr.indexOf(3));      3
// // console.log(myarr.indexOf(13));     -1



// // join : add the element of an array into a string separated  by specified separator 
// const newarr=myarr.join()
// console.log(newarr);
// // console.log(newarr);
// // console.log(typeof newarr);


// /// slice and splice
// // slice is portion of an array given by (start,end)end not inclusive
// //splice is a portion of an array given by(start,end is inclusive)
// //but in slice array will be same while the splice it changes as per the condition
// console.log("A",myarr);
// const myn1=myarr.slice(3,5)
// console.log(myn1);

// console.log("B",myarr);
// const myn2=myarr.splice(1,3)
//  console.log("c",myarr);
//  console.log(myn2);

// /// PART 2////

// //////++++++++ METHODE 1++++++++++++++++////////
// // this is not good method to access or push into the array it becomes array of array
const marvel_heros=["shaktiman","tigher","sher"]
const dc_heros=["arjun","karan","yuddhister"]
//marvel_heros.push(dc_heros)
//console.log(marvel_heros);
// accesing
//console.log(marvel_heros[3][1]);// 3rd indexof dc ka 1 element

////++++++++ METHOD 2/////////////
// concat=> to merge the two arrays
 const allheros=marvel_heros.concat(dc_heros)
//console.log(allheros);

///// METHOD 3 +++++++++ ////
 // USING SPREAD OUT TECHNIQUES LKE GLASS FALL FROM HEIGHT IT SCATTERED
 const alltogetherhero=[...marvel_heros,...dc_heros]
 //console.log(alltogetherhero);
 
//console.log(...allheros);



// flat used to merge arrayof arrayof array
const another_array=[1,,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_array=another_array.flat(Infinity)
console.log(real_another_array);


//checking
// "FROM" IS used to make the data types into array 
console.log(Array.isArray("hitesh"));// value check karta hai ki array me hai ki nhi
console.log(Array.from("hitesh")); //string se array
console.log(Array.from({name:"hitesh"}));//interesting key ka array or string ka ??so empty result



let score1 =100
let score2 = 200
let score3 =300
console.log(Array.of(score1,score2 ,score3));


/////PRACTICE///
 const array=[1,3,45,6];
// console.log(typeof array);
// console.log(array[1]);
// console.log(array);


// const myHeros=["a","bi","cid"];
// console.log(typeof myHeros);
// console.log(myHeros[1]);


// const arr=[0,1,"45"];
// console.log(typeof arr);
// console.log(arr[1]);


// const marrays=new Array(3,4,5);
// console.log(typeof marrays);
// console.log(marrays[1]);
 
// console.log("A",array);
// const myn1=array.slice(1,3);
// console.log(myn1);
// console.log("B",array);

// const myn2=array.splice(1,3)
// console.log(myn2);
// console.log("C",array);



