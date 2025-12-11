let b = ["","","","","","","","",""]
let turn = "X"
let win = null

let sx = 0
let so = 0

let board = document.getElementById("board")
let info = document.getElementById("info")
let again = document.getElementById("again")
let xs = document.getElementById("sx")
let os = document.getElementById("so")

function show(){
  let c = board.querySelectorAll(".cell")
  c.forEach((x,i)=>{
    x.textContent = b[i]
    x.style.pointerEvents = win || b[i] ? "none" : "auto"
  })
  if(win){
    if(win === "X") sx++
    if(win === "O") so++
    if(win !== "draw"){
      xs.textContent = "X : " + sx
      os.textContent = "O : " + so
    }
    info.textContent = win==="draw" ? "Draw" : win+" wins"
  }else{
    info.textContent = "Turn: "+turn
  }
}

function check(){
  let l = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ]
  for(let a of l){
    let [x,y,z] = a
    if(b[x] && b[x]===b[y] && b[x]===b[z]) return b[x]
  }
  if(b.every(v=>v)) return "draw"
  return null
}

board.addEventListener("click",e=>{
  let c = e.target.closest(".cell")
  if(!c) return
  let i = Number(c.dataset.i)

  if(!b[i] && !win){
    b[i] = turn
    win = check()
    if(!win) turn = turn==="X" ? "O" : "X"
    show()
  }
})

again.addEventListener("click",()=>{
  b = ["","","","","","","","",""]
  turn = "X"
  win = null
  show()
})

show()
