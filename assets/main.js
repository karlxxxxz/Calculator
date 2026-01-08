const input = document.getElementById('inp');
const calculationDisplay = document.getElementById('calculation');

const btns = document.querySelectorAll('button');

let string = ""

btns.forEach(btn =>{
    btn.addEventListener("click" , ()=>{
        if (btn.innerHTML == "AC") {
            string = ""
            input.value = string
            calculationDisplay.innerHTML = ""
        }else if(btn.innerHTML == "DEL"){
            string = string.substring(0,string.length -1);
            input.value = string
        }else if(btn.innerHTML == "="){
            if (string == "") {
                return
            }else{
                let calculation = string;
                if (string[string.length-1] == "%") {
                    string = +string.substring(0,string.length-1) / 100
                    calculationDisplay.innerHTML = calculation
                    input.value = string
                }else{
                    let result = eval(input.value);
                    calculationDisplay.innerHTML = calculation
                    input.value = result
                    string = result
                }
            }
        }else{
            string = string + btn.innerHTML
            input.value = string
        }
    })
})