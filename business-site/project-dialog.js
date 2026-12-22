
import { sceneMarkup } from "./project-scenes.js";
const projects = {
 dance: { type:"dansvilla", title:"The Dansvilla Studio", status:"Live website", href:"https://www.thedansvillastudio.com/", description:"A dance studio website that brings classes, schedules, pricing, events, and guided enquiries into one clear experience.", points:["Class, rental, and event information","Guided enquiries with WhatsApp handoff","Responsive layout for students and families"] },
 telo: { type:"business", title:"Telodynamic Solutions", status:"Live website", href:"https://telodynamic.com/", description:"A specialized business website presenting nuclear medicine engineering services, products, and contact routes.", points:["Clear service and product pages","Remote handling, shielding, and hot cell support information","Visible phone, email, and enquiry routes"] },
 drive: { type:"driving", title:"AI Driving School", status:"Live website", href:"https://www.ai-driving-school.com/", description:"A responsive website for driving lessons in Hamilton and Burlington, designed to make lesson options and contact information easier to find.", points:["Local service-area information","Clear lesson and package presentation","Public website with ongoing search visibility refinement"] },
 g1g2: { type:"driving", title:"G1 G2 Driving School", status:"Live website · maintenance", href:"https://g1-g2.com/", description:"Ongoing maintenance and migration preparation for an existing driving school website.", points:["Course and registration information updates","Existing website maintenance","Hosting and database migration preparation; live cutover not claimed"] },
 cinema: { type:"cinema", title:"The Cinema Costumes", status:"Deployed · ongoing refinement", href:"https://thecinema.pages.dev/", description:"A responsive costume catalogue inspired by cinema, with group and individual browsing and a WhatsApp enquiry route.", points:["Costume category and individual catalogue navigation","Theatrical visual design","Deployed website with continued design refinement"] }
};
const dialog = document.createElement("dialog");
dialog.className = "business-project-dialog";
dialog.setAttribute("aria-labelledby","business-project-title");
document.body.append(dialog);
let previousBodyOverflow = "";
dialog.addEventListener("close",()=>{document.body.style.overflow=previousBodyOverflow;});
document.querySelectorAll("article.project").forEach(card => {
  const key = Object.keys(projects).find(key => card.querySelector(".project-art."+key));
  const project = projects[key];
  if (!project) return;
  const trigger=card.querySelector(".project-details");
  if(!trigger) return;
  trigger.addEventListener("click",event => {
    if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0 || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    dialog.innerHTML = '<div class="business-dialog-inner"><div class="business-dialog-head"><small>BEHIND THE PROJECT</small><button class="business-dialog-close" aria-label="Close project details" type="button">×</button></div><div class="business-dialog-grid"><div class="project-scene"><div class="scene-viewport">'+sceneMarkup(project.type)+'</div><div class="scene-toolbar"><p>Concept illustration · not a live simulation</p><button class="scene-replay" type="button">↻ Replay animation</button></div></div><div class="business-dialog-copy"><span class="pill '+(project.status.toLowerCase().includes("preview")?"preview":"")+'">'+project.status+'</span><h2 id="business-project-title">'+project.title+'</h2><p>'+project.description+'</p><ul>'+project.points.map(point=>'<li>'+point+'</li>').join('')+'</ul><a class="btn" href="'+project.href+'" target="_blank" rel="noopener noreferrer">'+(project.status.toLowerCase().includes("deployed")?"Visit deployed website":"Visit live website")+' ↗</a></div></div></div>';
    dialog.querySelector(".business-dialog-close").addEventListener("click",()=>dialog.close());
    dialog.querySelector(".scene-replay").addEventListener("click",()=>{dialog.querySelector(".scene-viewport").innerHTML=sceneMarkup(project.type);});
    previousBodyOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    dialog.showModal();
  });
});
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});

