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

const maskButton=document.getElementById("mask-toggle");
const copyButton=document.getElementById("copy-report");
const downloadButton=document.getElementById("download-report");
let reportRawIdentifier="";
let reportMasked=true;
function maskIdentifier(value){
  if(!value)return "";
  if(value.length<=8)return value.slice(0,2)+"•".repeat(Math.max(2,value.length-4))+value.slice(-2);
  return value.slice(0,4)+"•".repeat(Math.min(8,value.length-8))+value.slice(-4);
}
function setReportData(data){
  reportRawIdentifier=String(data.identifier||"");
  reportMasked=true;
  const idValue=document.getElementById("identifier-value");
  const state=document.getElementById("fmi-state");
  const detail=document.getElementById("icloud-detail-state");
  document.getElementById("device-name").textContent=data.deviceName||"غير معروف";
  document.getElementById("identifier-label").textContent=data.identifierType||"IMEI / Serial";
  idValue.textContent=maskIdentifier(reportRawIdentifier);
  state.textContent=data.fmiLock||"غير متاح";
  state.className="status-pill"+(data.fmiLock==="OFF"?" status-off":"");
  detail.textContent=data.icloudStatus||"غير متاح مؤقتاً";
  detail.className="status-pill status-neutral";
  document.getElementById("icloud-detail-message").textContent=data.message||"لم يتم توفير تفاصيل إضافية عن حالة iCloud.";
  document.getElementById("check-provider").textContent=data.provider||"iCloud Iraq";
  document.getElementById("check-date").textContent=new Date().toLocaleString("ar-IQ");
  maskButton.textContent="◉ إظهار IMEI / SN";
  maskButton.setAttribute("aria-pressed","true");
}
if(maskButton)maskButton.addEventListener("click",()=>{
  reportMasked=!reportMasked;
  document.getElementById("identifier-value").textContent=reportMasked?maskIdentifier(reportRawIdentifier):reportRawIdentifier;
  maskButton.textContent=reportMasked?"◉ إظهار IMEI / SN":"◉ إخفاء IMEI / SN";
  maskButton.setAttribute("aria-pressed",String(reportMasked));
});
function reportText(){
  return [
    "iCloud Iraq - تقرير فحص",
    "الجهاز: "+document.getElementById("device-name").textContent,
    "IMEI / Serial: "+(reportMasked?maskIdentifier(reportRawIdentifier):reportRawIdentifier),
    "iCloud Lock: "+document.getElementById("fmi-state").textContent,
    "iCloud Status: "+document.getElementById("icloud-detail-state").textContent,
    "مصدر الفحص: "+document.getElementById("check-provider").textContent,
    "تاريخ الفحص: "+document.getElementById("check-date").textContent
  ].join("\n");
}
if(copyButton)copyButton.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(reportText());copyButton.textContent="✓ تم نسخ التقرير";}
  catch(e){copyButton.textContent="تعذر النسخ؛ حدد النص يدوياً";}
});
if(downloadButton)downloadButton.addEventListener("click",()=>{
  const lines=reportText().split("\n");
  const svgText=lines.map((line,i)=>'<text x="560" y="'+(180+i*62)+'" text-anchor="end" font-family="Arial" font-size="25" fill="#17263b">'+line.replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]))+'</text>').join("");
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760"><rect width="100%" height="100%" rx="28" fill="#f5f2ff"/><rect x="24" y="24" width="552" height="712" rx="24" fill="white"/><text x="560" y="95" text-anchor="end" font-family="Arial" font-size="34" font-weight="bold" fill="#17263b">iCloud Iraq</text>'+svgText+'</svg>';
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));a.download="icloud-iraq-report.svg";a.click();URL.revokeObjectURL(a.href);
});
