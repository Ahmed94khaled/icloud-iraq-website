const menu=document.getElementById("menu");const nav=document.getElementById("nav");if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const checkForm=document.getElementById("fmi-check-form");
const checkInput=document.getElementById("device-identifier");
const checkStatus=document.getElementById("checker-status");
if(checkForm&&checkInput&&checkStatus){
  checkForm.addEventListener("submit",event=>{
    event.preventDefault();
    const value=checkInput.value.trim();
    if(!value){checkStatus.textContent="يرجى إدخال IMEI أو الرقم التسلسلي أولاً.";checkInput.focus();return;}
    checkStatus.textContent="واجهة الفحص جاهزة، لكن خدمة النتائج المباشرة لم تُربط بعد. لن نعرض حالة ON/OFF أو اسم جهاز بالتخمين.";
  });
}
