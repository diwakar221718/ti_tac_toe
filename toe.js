let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newbtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true; //playerx,playerO
let count=0;

const winpatterns=[[0,1,2],
                   [3,4,5],
                   [6,7,8],
                   [0,3,6],
                   [1,4,7],
                   [2,5,8],
                   [0,4,8],
                   [2,4,6]
                ]
const resetGame=()=>{
    turnO=true;
    enableboxes();
    count=0;
    msgcontainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        // console.log("box was clicked");
        if (turnO){
            // playero
            box.innerText="O";
            turnO=false;
        }else{
            // playerX
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        count++;
        console.log(count)
        let iswinner=checkwinner();

        if (count===9&&!iswinner){
            gamedraw();
        }

    })
})

const gamedraw=()=>{
    msg.innerText="game was a draw";
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const disableboxes=()=>{
    for (let box of boxes){
        box.disabled=true;
    }
}

const enableboxes=()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showwinner=(winner)=>{
    msg.innerText=`congratulation, winner is ${winner}`;
    msgcontainer.classList.remove("hide")
    disableboxes();
    
}



const checkwinner=()=>{
    for (let pattern of winpatterns){
        // console.log(pattern[0],pattern[1],pattern[2])
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if (pos1val!=""&&pos2val!=""&&pos3val!=""){
            if (pos1val===pos2val&&pos3val===pos2val){
                // console.log("winner",pos1val,pos2val,pos3val)
                showwinner(pos1val);
            }
            
        }

    }
}

newbtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);

