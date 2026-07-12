// for 
for (let index = 0; index < 10; index++) {
    const element = index;
   // console.log(element);

}
//
// console.log(element);

for (let i = 0; i <=10; i++) {
   // console.log(`outer loop value:${i}`);
    for (let j = 0; j <=10; j++) {
      // console.log(`linner loop value ${j}and inner loop4{i}`);
      // console.log(i+'*'+j+'='+i*j);
    }
    
}
/// BREAK AND CONTINUE
//  for (let index = 0; index <=20; index++) {
//     if(index==5){
//         console.log("Detected 5")
//       //  break;
//        continue;
        
//     }
//     console.log(`value of i is${index}`);
    
    
 //}



 ///// WHILE ///////
  let index=0;
  while(index<=10){
    console.log(`value of index is${index}`);
    index=index+2;
  }

  let myarray=['flash',"batman","supeerman"]
  let arr=0;
  while(arr<myarray.length){
    console.log(`value is ${myarray[arr]}`);
    arr=arr+1;
    
  }

  // do while loop/////
  let score=11;
  // let score=1
  do {
    console.log(`score is ${score}`);
    score++;
  } while(score<=10){
   

  }


  