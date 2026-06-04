    //  <div id="mainbox">
    //         <div id="secondbox">
    //             <input type="text" id="input" >
    //             <button id="btn">click</button>
    //         </div>
    //     </div>

    //     <div id="rightbox">
            // <ul id="ul">


    // //     </div>

    // const button = document.getElementById("btn")

    // const input= document.getElementById("input")

    // const ul=document.getElementById("ul")

    // const rightbox=document.getElementById("rightbox")


    // button.addEventListener("click", ()=>{

    //     const card=document.createElement("li")
    //     card.innerText=input.value
    // ul.append(card)

    // rightbox.append(ul)


    // })


    const button = document.getElementBycla("btn")

    const input = document.getElementById("input")

    const ul = document.getElementById("ul")

    const rightbox = document.getElementById("rightbox")

    button.addEventListener("click", ()=>{

        const card = document.createElement("li")

        card.innerText = input.value

        // console.log(card.innerText)

        ul.append(card)

     
       


        

    })

       ul.addEventListener("click", (e)=>{

        

        e.target.remove()
       })

