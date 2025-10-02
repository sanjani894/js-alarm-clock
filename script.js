
function updateclock(){
    let date=new Date();
    let second=date.getSeconds();
    if(second<10){
        second="0"+second;
    }
    document.getElementById("clock").innerHTML=second;
}
setInterval(updateclock, 1000);
updateclock();
