// const buttons=document.querySelectorAll('.button')
// // console.log(buttons);

// const body=document.querySelector('body')
// buttons.forEach(function(button){
//    // console.log(button);

//    button.addEventListener('click',function(e){
//     console.log(e);
//     console.log(e.target);
//     if(e.target.id=='grey'){
//         body.style.backgroundColor=e.target.id// grey= e.target
//     }
//     if(e.target.id=='white'){
//         body.style.backgroundColor=e.target.id
//     }
//     if(e.target.id=='yellow'){
//         body.style.backgroundColor=e.target.id
//     }
//     if(e.target.id=='blue'){
//         body.style.backgroundColor=e.target.id
//     }
//    }) ;
// });

// // optimise code for same project of script.js

const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(button => {
  button.addEventListener('click', e => {
    body.style.backgroundColor = e.target.id;
  });
});


