
const inputbar=document.getElementById("input")
const descbar= document.getElementById("desc")
const submit =document.getElementById("submit")
const right=document.getElementById("right")


submit.addEventListener("click", ()=>{

    if(!inputbar.value || !descbar.value)
    {
        alert("print first both the values ")
        return
    }

const card=document.createElement("article")

const inputdoc=document.createElement("h2")
inputdoc.innerText=inputbar.value

const descdoc=document.createElement("p")
descdoc.innerText=descbar.value

card.append(inputdoc, descdoc)

card.style.backgroundColor="black"
card.style.color="white"
right.append(card)




inputbar=""
descbar=""


})