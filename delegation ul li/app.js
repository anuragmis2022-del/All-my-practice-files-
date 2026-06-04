
const inputbar=document.getElementById("input")

const submit =document.getElementById("submit")
const right=document.getElementById("right")


submit.addEventListener("click", ()=>{

    if(!inputbar.value )
    {
        alert("print first both the values ")
        return
    }

const card=document.createElement("ul")

const inputdoc=document.createElement("li")
inputdoc.innerText=inputbar.value

const dele=document.createElement("p")
dele.innerText=`X`

dele.addEventListener("click", ()=>{
    card.remove()
})




card.append(inputdoc, dele)

card.style.backgroundColor="black"
card.style.color="white "
right.append(card)




inputbar=""



})