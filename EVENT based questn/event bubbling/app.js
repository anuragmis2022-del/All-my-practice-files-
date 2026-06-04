const outer=document.getElementById("outer")
const middle =document.getElementById("middle")
const inner =document.getElementById("inner")


outer.addEventListener("click", ()=>{
    console.log("outer")
})


middle.addEventListener("click", ()=>{
      console.log("middle")
})

inner.addEventListener("click", ()=>{
    console.log("inner")
})