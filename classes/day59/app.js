const titlebar= document.getElementById("titlebar")
const descbar=document.getElementById("descbar")
const addbtn=document.getElementById("btn")
const second= document.getElementById("second")

addbtn.addEventListener("click", ()=>{

    if(!titlebar.value ||!descbar.value)
    {
        alert("Please enter both the value ")
        return
    }
    
    const card=document.createElement("article")

    card.addEventListener("click",()=> {
        card.remove()
    })

    const titlecontainer= document.createElement("h2")
    titlebar.innerText=titlecontainer.value

    const descbar1=document.createElement("p")
    descbar.innertext=descbar1.value

    card.append(titlecontainer, descbar1)


    
})

