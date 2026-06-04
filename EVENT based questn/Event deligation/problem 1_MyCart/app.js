

const box= document.getElementById("box")
const card = document.getElementsByClassName("card")
const cart =document.getElementById("cart")

box.addEventListener("click", (e)=>{
   if(e.target.tagName=="MAIN")
    {
        return

   }
   let curr = e.target.innerText
cart.innerText= curr+","+cart.innerText
       
})