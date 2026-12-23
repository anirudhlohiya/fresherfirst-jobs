"use strict";
const $=(id)=>document.getElementById(id);
const date=(s)=>new Date(s+"T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
function activeJobs(jobs, now=new Date()){
 const today=now.toISOString().slice(0,10);
 return jobs.filter(j=>j && typeof j.title==="string" && typeof j.company==="string" && typeof j.location==="string" && typeof j.verifiedAt==="string" && /^\d{4}-\d{2}-\d{2}$/.test(j.verifiedAt) && j.verifiedAt<=today && (now-new Date(j.verifiedAt+"T00:00:00Z"))<5*86400000 && j.status==="open" && (!j.expiresAt||j.expiresAt>=today) && safeUrl(j.applyUrl)).sort((a,b)=>b.verifiedAt.localeCompare(a.verifiedAt));
}
function safeUrl(value){try{return new URL(value).protocol==="https:";}catch{return false;}}
function filterJobs(jobs,search,type,location){
 const terms=search.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return jobs.filter(j=>(!type||j.type===type)&&(!location||j.location===location)&&terms.every(t=>[j.company,j.title,j.location,j.qualification,j.jobId].join(" ").toLowerCase().includes(t)));
}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function card(j){
 const article=el("article","job"), mark=el("div","company-mark",j.company.slice(0,1).toUpperCase()), body=el("div","job-body"), tags=el("div","tags"), action=el("div","action"), link=el("a","apply","Apply on official site ↗");
 mark.setAttribute("aria-hidden","true"); body.append(el("p","company",j.company),el("h3","",j.title));[j.location,j.type].filter(Boolean).forEach(t=>tags.append(el("span","",t)));body.append(tags,el("p","qualification",j.qualification||"See the official listing for requirements."),el("p","verified","Source checked "+date(j.verifiedAt)));
 link.href=j.applyUrl;link.target="_blank";link.rel="noopener noreferrer";action.append(link);if(j.jobId)action.append(el("span","id","Job ID: "+j.jobId));article.append(mark,body,action);return article;
}
async function start(){
 let jobs;
 try{const response=await fetch("jobs.json",{cache:"no-cache"});if(!response.ok)throw Error("Feed unavailable");const data=await response.json();if(!Array.isArray(data))throw Error("Invalid feed");jobs=activeJobs(data);}catch(err){$("list").replaceChildren(el("p","empty","Job listings are temporarily unavailable. Please check back shortly."));return;}
 const locations=[...new Set(jobs.map(j=>j.location))].sort();for(const loc of locations){const opt=el("option","",loc);opt.value=loc;$("location").append(opt);}
 function render(){const result=filterJobs(jobs,$("search").value,$("type").value,$("location").value);$("counter").textContent=result.length+" "+(result.length===1?"role":"roles");$("list").replaceChildren(...(result.length?result.map(card):[el("p","empty",jobs.length?"No matches. Try a different search.":"No currently verified openings. Check back soon.")]));}
 ["search","type","location"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",render));render();
}
if(typeof document!=="undefined"){start();}else if(typeof module!=="undefined"){module.exports={activeJobs,filterJobs,safeUrl};}
