const emailInput = document.getElementById("emailInput");
const btn= document.getElementById("btn")
const errormsg=document.getElementById("errormsg")

function validation1(){
    const emailValue =emailInput.value;
    if(emailValue.length===0){
        errormsg.innerHTML = "Whoops! It looks like you forgot to add your email"
        errormsg.style.display="none"
         emailInput.style.borderColor="hsl(354, 100%, 66%)"
        return false
    }
    return true;
}
function validation2(){
     const emailValue =emailInput.value;
      if( !emailValue.includes("@")){
         errormsg.innerHTML = "Please provide a valid email address"
         errormsg.style.display = "none"
         emailInput.style.borderColor="hsl(354, 100%, 66%)"
         return false
    }
    return true;
}

function submitBtn(){
    event.preventDefault()

    if(validation1()==false && validation2()==false){
       return errormsg.style.display="block";
    }
    errormsg.style.display="block"
    errormsg.style.borderColor = "hsl(223, 87%, 63%)"
    errormsg.style.color = "green";
    errormsg.innerHTML="Successfully added to waitlist"
}