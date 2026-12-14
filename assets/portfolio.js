async function loadExperience(){
 const host=document.querySelector("#experience-list");
 try{
  const response=await fetch("experiences/experiences.json");
  if(!response.ok)throw new Error("Could not load experience data");
  const entries=await response.json();
  host.replaceChildren();
  entries.forEach(entry=>{
   const article=document.createElement("article");article.className="experience-item";
   const date=document.createElement("div");date.className="experience-date";date.textContent=entry.dates||"";
   const main=document.createElement("div");main.className="experience-main";
   const title=document.createElement("h3");title.textContent=entry.role||"Experience";
   const company=document.createElement("p");company.className="experience-company";company.textContent=entry.organization||"";
   const list=document.createElement("ul");list.className="experience-points";
   (entry.highlights||[]).forEach(text=>{const li=document.createElement("li");li.textContent=text;list.append(li)});
   main.append(title,company,list);
   const meta=document.createElement("div");meta.className="experience-meta";
   if(entry.image){
    const img=document.createElement("img");img.className="experience-photo";img.src="experiences/images/"+entry.image;img.alt=entry.imageAlt||"Experience photo";img.loading="lazy";img.onerror=()=>img.replaceWith(placeholder());meta.append(img);
   }else meta.append(placeholder());
   article.append(date,main,meta);host.append(article);
  });
  if(!entries.length){const p=document.createElement("p");p.textContent="Add your first entry in experiences/experiences.json.";host.append(p)}
 }catch(error){const p=document.createElement("p");p.className="loading-note";p.textContent="Experience entries unavailable. Check experiences/experiences.json.";host.replaceChildren(p)}
}
function placeholder(){const box=document.createElement("div");box.className="photo-placeholder";box.textContent="ADD PHOTO";return box}
document.querySelector("#year").textContent=new Date().getFullYear();
loadExperience();
