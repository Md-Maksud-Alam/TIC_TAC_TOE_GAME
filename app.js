let boxes=document.querySelectorAll(".box"); //return nodelist
let resetBtn=document.querySelector("#resetbtn");
let newGamebtn=document.querySelector("#newbtn");
let msgContainer = document.querySelector(".msg_container");
let msg=document.querySelector("#msg");

//need a var that store turn of players
let turnO=true;//playerO/playerX
let count = 0; //To Track Draw

//store winning pattern in arr
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

// for_each func on nodelist of boxes to treverse each box
// and add event listener to all btn 

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        // console.log("box was clicke");
        if(turnO){
            
            box.innerText="O";
            box.style.color="rgb(134, 26, 216)";
            turnO=false;
           
        }else{
          
            box.innerText="X";
            box.style.color="#b0413e"
            
            turnO=true;
           
        }
        //after clicked, box disabled
        box.disabled=true;  
        count++;
        //check winner
        //checkwinner();
        let isWinner =  checkwinner() ;

        if (count === 9 && !isWinner) {
          gameDraw();
        }  
    });
    
});
const gameDraw = () => {
    msg.innerText = `Game Draw.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
  };

//        checkwinner() ;  func definition
const checkwinner=()=>{
    //trav on the patternt array to check win condition
    for(let pattern of winpatterns){
      
       let p1val=boxes[pattern[0]].innerText;
       let p2val=boxes[pattern[1]].innerText;
       let p3val=boxes[pattern[2]].innerText;

       //check these 3 val not be empty and must be same
       if(p1val !="" && p2val !="" && p3val !=""){
        if(p1val===p2val && p2val===p3val){
            // console.log("winner",p1val);
            showWinner(p1val);//func to display winner
            return true;
        }
       }
    }
    //here
    return false;

};

//showWinner() func definition
const showWinner=(winner)=>{
    msg.innerText=` congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");//remove the hide class of msg <p> tag
    // once winner is declared make all button disabled
    disableBoxes(); // this func do it

}

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

// func to reset game ,this will call(work) when "newGamebtn" clicked
//so make an event(eventListener) on "newGamebtn"
const resetGame=()=>{
    turnO=true; //initial condi
    count=0;
    enableBoxes(); //this func enable all boxes
    //hide the msg container that print the winner
    msgContainer.classList.add("hide");//hide class added to <p>


}
const enableBoxes =()=>{
    for(let box of boxes){
        box.disabled=false;
        //remove taxt of all boxes
        box.innerText="";//empty
    }
}
//when "newGamebtn" clicked "resetGame()" func called
//so make an event(eventListener) on "newGamebtn"

newGamebtn.addEventListener("click",resetGame);
//same when "resetBtn" button clicked
resetBtn.addEventListener("click",resetGame);


