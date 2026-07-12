const clock=doucument.queryselector('#clock')

setInterval(function(){
    let date=new date();
//console.log(date.tolocalTimestring());
   clock.innerHTML=date.toLoacalestring(); 
},1000);