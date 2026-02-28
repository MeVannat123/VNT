var CALCULATEbtn =document.getElementById("CALCULATE_btn");
var salaryinput =document.getElementById("salary");
var commissioninput =document.getElementById("Commission");
var spantotal=document.getElementById("total");
var toggle = document.getElementById("toggle");
var toggle1 = document.getElementById("toggle1");
var toggleper = document.getElementById("toggleper")


//create funtion calculatesalary
function calculatesalary(){
    var salary =salaryinput.value;
    var commission = commissioninput.value;
    var totalsalary =salary *(1+commission/100);
    spantotal.innerText=USDdollar.format(totalsalary);
}
CALCULATEbtn.addEventListener("click", calculatesalary);


var USDdollar = new Intl.NumberFormat("en-US",
    {
        style: "currency",
        currency: "USD"}
)



function changeIcon() {
    if ( salaryinput.type == "number") {
         salaryinput.type = "password";
        toggle.classList.remove("fa-dollar-sign");
        toggle.classList.add("fa-money-bill");
        toggle.style.color = "blue";
        spantotal.style.display="none";

        commissioninput.type = "password";
        toggle1.classList.remove("fa-percent");
        toggle1.classList.add("fa-check");
        toggle1.style.color = "blue";
        spantotal.style.display="none";
    } 
    else {
        salaryinput.type = "number";
        toggle.classList.remove("fa-money-bill");
        toggle.classList.add("fa-dollar-sign");
        toggle.style.color = "green";
        spantotal.style.display="inline";

        commissioninput.type = "number";
        toggle1.classList.remove("fa-check");
        toggle1.classList.add("fa-percent");
    
        toggle1.style.color = "green";
                spantotal.style.display="inline";

    }


}

CALCULATEbtn.addEventListener("click",calculatesalary)

toggle.addEventListener("click",changeIcon)