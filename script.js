let boxs=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let msg=document.querySelector(".msg");
let newbtn=document.querySelector(".newgame");
let msgcontainer=document.querySelector(".msgcontainer");
let turno=true;
boxs.forEach((i)=>
{
    i.addEventListener("click",()=>
    {
        if(turno==true)
        {
            turno=false;
            i.innerText="O";
        }
        else
        {
            i.innerText="X";
            turno=true;
        }
        i.disabled=true;
        checkwinner();
    });
});
let winner=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
const checkwinner=()=>
{
    for(let win of winner)
    {
        let posval1=boxs[win[0]].innerText;
        let posval2=boxs[win[1]].innerText;
        let posval3=boxs[win[2]].innerText;
        if(posval1!=""&&posval2!="" && posval3!="")
        {
            if(posval1==posval2 && posval2==posval3)
            {
                gotwinner(posval1);
            }
        }
    }
}
const gotwinner=(winn)=>
{
   disablebox();
   msgcontainer.classList.remove("hide");
   msg.innerText=`Congrulations, Winner is ${winn}`
}
const disablebox=()=>
{
    for(box of boxs)
    {
        box.disabled=true;
    }
}
const enablebox=()=>
{
    for(box of boxs)
    {
        box.disabled=false;
        box.innerText="";
    }
}
newbtn.addEventListener("click",()=>
{
    msgcontainer.classList.add("hide");
    enablebox();
    turno=true;

})
reset.addEventListener("click",()=>
{
    msgcontainer.classList.add("hide");
    enablebox();

});