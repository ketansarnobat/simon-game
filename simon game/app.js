let gameSeq=[];
let userSeq=[];
let started=false;
let level=0;
let btns=["yellow","red","purple","green"];
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("started");
        started=true;
        levelup();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function levelup(){
    userSeq=[];
    level++;
    h2.innerText=` level${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);
    gameFlash(randBtn);
    

}
function checkAns(idx){
    
    if (userSeq[idx] === gameSeq[idx]){
         
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }

    }else{
        h2.innerText='game over press any key';
    }

}


function btnPress(){
    let btn=this;
    console.log(btn);
    userFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);

}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

