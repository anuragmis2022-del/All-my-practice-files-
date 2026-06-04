    const box = document.getElementById("box")
    const ele=document.getElementById("element")
const first=document.getElementById("firstbox")

    ele.addEventListener("dragstart", (e)=>{
        e.dataTransfer.setData("kuchbhi", e.target.id)
    })

    box.addEventListener("dragover", (e)=>{
        e.preventDefault()
    })

    box.addEventListener("drop", (e)=>{
e.preventDefault()
const data=e.dataTransfer.getData("kuchbhi")
e.target.append(document.getElementById(data))

    })

    

 first.addEventListener("dragover", (e)=>{
        e.preventDefault()
    })

    first.addEventListener("drop", (e)=>{
e.preventDefault()
const data=e.dataTransfer.getData("kuchbhi")
e.target.append(document.getElementById(data))

    })