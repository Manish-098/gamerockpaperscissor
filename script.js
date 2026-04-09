//Computer Choice randomly
let compC;
function computerChoice() {
  let num = Math.random() * 3;
  num = Math.floor(num);
  if (num == 0) {
    compC = "rock";
  } else if (num == 1) {
    compC = "paper";
  } else {
    compC = "scissor";
  }
  console.log(compC);
}

//User Choice
let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissor = document.querySelector(".scissor");

let userC;
rock.addEventListener("click", () => {
  userC = rock.getAttribute("class");
  console.log(userC);
  computerChoice();
  showResult();
});
paper.addEventListener("click", () => {
  userC = paper.getAttribute("class");
  computerChoice();
  showResult();
});
scissor.addEventListener("click", () => {
  userC = scissor.getAttribute("class");
  computerChoice();
  showResult();
});


//Result Calculate
function result() {
  if (compC == userC) {
    return "Draw";
  } else if (compC == "rock") {
    return userC == "paper" ? true : false;
  } else if (compC == "paper") {
    return userC == "scissor" ? true : false;
  } else {
    return userC == "rock" ? true : false;
  }
}

//Display Score
let Uscore = 0;
let Cscore = 0;
function showResult() {
  let user = document.querySelector(".Uscore");
  let comp = document.querySelector(".Cscore");
  let re = document.querySelector(".message");
 let div=document.querySelector(".show");

  if (result() == "Draw") {
    re.innerHTML = "Game is Draw";
    div.classList.add("draw");
    div.classList.remove("win");
    div.classList.remove("loss");
    return;
  } else if (result()) {
    Uscore++;
    re.innerHTML = "You are Win";
    user.innerHTML = Uscore;
    div.classList.add("win");
    div.classList.remove("loss");
    div.classList.remove("draw");
  } else {
    Cscore++;
    re.innerHTML = "You are lose";
    comp.innerHTML = Cscore;
    div.classList.add("loss");
    div.classList.remove("win");
    div.classList.remove("draw");
  }
}
 


