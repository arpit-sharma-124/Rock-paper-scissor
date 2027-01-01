let user_points=0
let comp=0

const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg")
const user_score=document.querySelector("#user")
const computer_score=document.querySelector("#comp")


console.log(msg)
const draw=()=>{
    console.log("its a draw")
    msg.innerText="Its a Draw";
    msg.style.backgroundColor="pink";
}

const generate=()=>{
const choice=["rock","paper","scissor"];
const randomidx=Math.floor(Math.random()*3);
return choice[randomidx];
}

showwinner=(user,comp_choice)=>{
    if(user){
        console.log("you win");
        msg.innerText=`You Won computer >>>${comp_choice}`;
        msg.style.backgroundColor="green";
        user_points+=1
        user_score.innerText=user_points;

    }
    else{
        msg.innerText=`you loose computer >>>>${comp_choice}`;
        console.log("you loose");
        msg.style.backgroundColor="red";
        comp+=1;
        computer_score.innerText=comp;
    }   
}

const playgame=((userchoice)=>{
console.log("userchoice :",userchoice);
const computer=generate();
console.log("computer_choice :",computer);

if (userchoice===computer){
    draw();
}
else{
    let userwin=true
    if(userchoice==="rock"){
        userwin=computer==="paper"?false:true;
    }
    else if(userchoice==="paper"){
userwin=computer==="scissor"?false:true;
    }
    else{
        userwin=computer==="rock"?false:true;
    }
    showwinner(userwin,computer)
}
});




choices.forEach((choice)=>{
console.log(choice)
choice.addEventListener("click",()=>{
    const userchoice=choice.getAttribute("id")
    // console.log("clicked",choiceId)
    playgame(userchoice)
})
});
