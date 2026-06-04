
const add= document.getElementById("add")
const reset= document.getElementById("reset")
const minus= document.getElementById("minus")
const display= document.getElementById("display")


let count=1

add.addEventListener("click", ()=>{

display.innerText = count++


}) 


reset.addEventListener("click", ()=>{
    count=0
    display.innerText=count
    
})

minus.addEventListener("click", ()=>{

    if(count>0)
{
    
    display.innerText=--count;
}
else 
{
    alert("you are going to negative number line ")
}
    
})

