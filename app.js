console.log("smart counter started")

// core vars
const counterValue = document.getElementById("countVal")
const clearBtn = document.querySelector("#btn-clear")
const text = document.querySelector("#countVal")
const plusBtn = document.querySelector("#btn1")
const minBtn = document.querySelector("#btn2")

counterValue.innerText = counterValue.getAttribute("defult")
// counterValue.value = counterValue.getAttribute("defult")

function clrBtn(){
    if(parseInt(counterValue.innerText)>1){
    clearBtn.classList.add("active")
}
else{
    //console.log("Value choto re "+parseInt(counterValue.innerText))
    clearBtn.classList.remove("active")
}
}


plusBtn.addEventListener("click",function plusTxt(){
    if(parseInt(counterValue.innerText) >= 1){
        const count = parseInt(counterValue.innerText);
        
        counterValue.innerText = count+1;
        counterValue.setAttribute("defult",count+1);
        clrBtn()
        //console.log("kaj korche");
    }

})
minBtn.addEventListener("click",function minTxt(){
    if(parseInt(counterValue.innerText) > 1){
        const count = parseInt(counterValue.innerText);
        
        counterValue.innerText = count-1;
        counterValue.setAttribute("defult",count-1);
        clrBtn()
        //console.log("kaj korche");
    }
    else{
        console.log("man 1 er cheye choto re .. tai hbe na")
    }

})
clearBtn.addEventListener("click",function clearBtnTask(){
    if(parseInt(counterValue.innerText) > 1){
        const count = 0;
        
        counterValue.innerText = count+1;
        counterValue.setAttribute("defult",count+1);
        clrBtn()
        //console.log("kaj korche");
    }
    else{
        console.log("man 1 er cheye choto re .. tai hbe na")
    }

})