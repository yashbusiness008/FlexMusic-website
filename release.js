"use strict";
const title=document.getElementById("release-title"), detail=document.getElementById("release-detail"), button=document.getElementById("download"), integrity=document.getElementById("integrity");
const pending=document.getElementById("pending-download"), status=document.getElementById("release-status");
function unavailable(){title.textContent="Coming soon";detail.textContent="The first public Android build is not available yet.";status.textContent="In development";button.hidden=true;pending.hidden=false;integrity.hidden=true;}
async function load(){
  try{
    const response=await fetch("./release.json",{cache:"no-store",redirect:"error"});
    if(!response.ok)throw Error("Unavailable");
    const data=await response.json();
    if(data.available===false){unavailable();return;}
    const apk=new URL(data.apkUrl);
    if(location.protocol!=="https:" || apk.protocol!=="https:" || apk.origin!==location.origin || apk.username || apk.password || apk.hash || apk.search || !apk.pathname.endsWith(".apk") || data.packageName!=="com.flexmusic.app" || !Number.isSafeInteger(data.versionCode) || data.versionCode<=0 || typeof data.versionName!=="string" || !/^[0-9][0-9A-Za-z.+-]{0,39}$/.test(data.versionName) || !Number.isSafeInteger(data.sizeBytes) || data.sizeBytes<=0 || !/^[a-f0-9]{64}$/.test(data.sha256))throw Error("Invalid manifest");
    title.textContent="FlexMusic "+data.versionName;
    detail.textContent=(data.sizeBytes/1048576).toFixed(1)+" MB · Android APK";
    document.getElementById("digest").textContent=data.sha256;
    button.href=apk.href;button.setAttribute("download","");button.hidden=false;pending.hidden=true;status.textContent="Available";integrity.hidden=false;
    document.getElementById("history-title").textContent="Version "+data.versionName;
    document.getElementById("history-detail").textContent=typeof data.notes==="string" && data.notes.trim() ? data.notes.slice(0,2000) : "Public Android release.";
  }catch{unavailable();}
}
load();
