//  <div id="outer" style="border: 4px solid red;height: 60vh;width:60vw;margin-top: 200px;">

//         <div id="navbar" style="border: 1px solid red;height:10%;width:100%;" >

//             <input type="text" id="input" style="width: 60%;height: 50%;margin: 10px;"  >
//             <button id="btn">Click to Add</button>

//        </div>
//        <!-- //navbar -->

// <div id="main">
// <div class="box"  id="firstbox">1</div>
// <div class="box"  id="secbox">2</div>
// <div class="box"  id="third">3</div>
// </div>box


const input=document.getElementById("input")
const btn=document.getElementById("btn")
 const firstbox=document.getElementById("firstbox")
const cardtobeappend=document.getElementById("daalo")
 const secondmedaalo=document.getElementById("secondmedaalo")
const thirdmedaalo=document.getElementById("thirdmedaalo")

btn.addEventListener("click", ()=>{
    const card=document.createElement("article")
    card.innerText=input.value
    card.style.color="black"

    cardtobeappend.append(card)

    input.value=""
    
})


cardtobeappend.addEventListener("dragstart", (e)=>{
//  e.dataTransfer.setData("kuchbhi", e.target.id)
// cardtobeappend.addEventListener("dragstart",(e)=>{
    console.log(e.target)
})


secondmedaalo.addEventListener("dragover", (e)=>{
    e.preventDefault()

})

secondmedaalo.addEventListener("drop", (e)=>{
    e.preventDefault()

    const mydata=e.dataTransfer.getData("kuchbhi")
    e.target.append(document.getElementById(mydata))

})


