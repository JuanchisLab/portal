(function(){
"use strict";
if(window.__JUANCHISLAB_DESIGN_SYSTEM__)return;window.__JUANCHISLAB_DESIGN_SYSTEM__=true;
var KEY="juanchislab:appearance:v1",root=document.documentElement;
var themes={
 ocean:{name:"Ocean Blue",c:["#0b1424","#174b82","#49c6f0","#111f33","#0d192b","#29415d","#eef6ff","#9bb0c8"]},
 dark:{name:"Dark Mode",c:["#090b10","#2456a6","#4b91ff","#171b24","#10141c","#343b49","#f2f5fa","#a5afbf"]},
 light:{name:"Light Mode",c:["#f2f6fb","#2463a8","#159bd0","#ffffff","#edf3f9","#d6e0eb","#17283b","#61758a"]},
 forest:{name:"Forest",c:["#0d1915","#28664a","#70c99a","#172820","#102019","#315444","#effaf2","#a8c6b4"]},
 rose:{name:"Rose",c:["#1d1018","#8f315d","#f08ab5","#2a1822","#21121b","#593248","#fff0f6","#d4aebe"]},
 purple:{name:"Purple",c:["#151020","#593b91","#b69aff","#211832","#191226","#493b62","#f5efff","#bcb0d0"]},
 midnight:{name:"Midnight",c:["#050d1d","#123e79","#4bceff","#0b1930","#071326","#203b5c","#eaf7ff","#92b5d0"]},
 minimal:{name:"Minimal",c:["#f4f5f6","#343b45","#697786","#ffffff","#eceff2","#cdd3da","#1b2027","#69717b"]},
 graphite:{name:"Graphite",c:["#17191c","#555f6b","#b1c0ce","#24282d","#1b1e22","#454c55","#f1f3f5","#aab1b9"]},
 sunset:{name:"Sunset",c:["#211714","#a94f37","#ffad78","#34221e","#281a17","#624238","#fff4ec","#d7b8a8"]}
};
var defaults={theme:"ocean",colors:{},font:"Inter",scale:"normal",radius:14,buttonRadius:10,shadow:55,density:"normal",surface:"solid",motion:"normal",contrast:"normal",mode:"dark",custom:[],navigation:"auto",sidebar:"expanded"};
function load(){try{return Object.assign({},defaults,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){return Object.assign({},defaults)}}
var state=load(),preview=null;
function current(){return preview||state}
function hex(v){return /^#[0-9a-f]{6}$/i.test(v||"")}
var keys=["Fondo general","Color principal","Color de acento","Tarjetas","Campos","Bordes","Texto principal","Texto secundario","Éxito","Advertencia","Error","Información"];
var vars=["--jl-bg","--jl-primary","--jl-accent","--jl-surface","--jl-field","--jl-border","--jl-text","--jl-muted","--jl-success","--jl-warning","--jl-danger","--jl-info"];
function palette(s){var t=themes[s.theme]||themes.ocean,base=t.c.concat(["#31b987","#e6aa48","#ed6475","#55bde8"]);return base.map(function(v,i){return s.colors&&hex(s.colors[i])?s.colors[i]:v})}
function apply(s){var c=palette(s);vars.forEach(function(v,i){root.style.setProperty(v,c[i])});
root.style.setProperty("--jl-font",s.font+",Roboto,system-ui,sans-serif");root.style.setProperty("--jl-radius",(s.radius||14)+"px");root.style.setProperty("--jl-button-radius",(s.buttonRadius||10)+"px");root.style.setProperty("--jl-shadow","0 10px "+Math.round(10+(s.shadow||55)*.3)+"px rgba(0,0,0,"+((s.shadow||55)/350)+")");
var light=s.mode==="light"||(s.mode==="system"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches);root.dataset.jlTheme=light?"light":"dark";root.dataset.jlDensity=s.density;root.dataset.jlSurface=s.surface;root.dataset.jlMotion=s.motion==="off"?"off":"on";root.dataset.jlContrast=s.contrast;root.dataset.jlFontscale=s.scale;
root.style.colorScheme=light?"light":"dark";
root.style.setProperty("--bg",c[0]);root.style.setProperty("--panel",c[3]);root.style.setProperty("--card",c[3]);root.style.setProperty("--pn",c[3]);root.style.setProperty("--field",c[4]);root.style.setProperty("--ink",c[6]);root.style.setProperty("--tx",c[6]);root.style.setProperty("--text",c[6]);root.style.setProperty("--mut",c[7]);root.style.setProperty("--mu",c[7]);root.style.setProperty("--mute",c[7]);root.style.setProperty("--line",c[5]);root.style.setProperty("--ln",c[5]);root.style.setProperty("--border",c[5]);root.style.setProperty("--focus",c[2]);root.style.setProperty("--acc",c[1]);root.style.setProperty("--accent",c[2]);root.style.setProperty("--primary",c[1]);
}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));status("Preferencias guardadas en este dispositivo.")}catch(e){status("No se pudo guardar la configuración.")}}
function el(tag,attrs,html){var n=document.createElement(tag);Object.keys(attrs||{}).forEach(function(k){if(k==="class")n.className=attrs[k];else n.setAttribute(k,attrs[k])});if(html!==undefined)n.innerHTML=html;return n}
var dock=el("div",{id:"jl-dock"}),dockToggle=el("button",{id:"jl-dock-toggle","aria-expanded":"false","aria-label":"Mostrar accesos"},"☰"),launcher=el("button",{id:"jl-launcher",type:"button"},"⚙ Personalizar"),back=el("a",{id:"jl-back",href:"../"},"↩ Volver al portal"),panel=el("aside",{id:"jl-panel","aria-label":"Apariencia y personalización"}),backdrop=el("div",{id:"jl-backdrop","aria-hidden":"true"});
var path=location.pathname.replace(/\/$/,""),parts=path.split("/").filter(Boolean),knownApps=["focuslab","gridlab","typelab","planelab","nexolab"],isApp=knownApps.indexOf((parts[parts.length-1]||"").toLowerCase())>=0;
if(isApp)dock.appendChild(back);dock.appendChild(launcher);dock.appendChild(dockToggle);document.body.appendChild(dock);document.body.appendChild(backdrop);document.body.appendChild(panel);
function status(t){var n=document.getElementById("jl-status");if(n)n.textContent=t}
function field(label,control){var w=el("label",{},label);w.appendChild(control);return w}
function select(id,opts,val){var s=el("select",{id:id});opts.forEach(function(o){var op=el("option",{value:o[0]},o[1]);s.appendChild(op)});s.value=val;return s}
function render(){
panel.innerHTML='<div class="jl-top"><div><h2>Apariencia y personalización</h2><p>Preferencias visuales compartidas por las aplicaciones de JuanchisLab.</p></div><button id="jl-close" aria-label="Cerrar">✕</button></div><h3>Temas predeterminados</h3><div class="jl-themes" id="jl-themes"></div><h3>Colores</h3><div class="jl-colors" id="jl-colors"></div><h3>Tipografía y escala</h3><div class="jl-grid" id="jl-type"></div><h3>Componentes y distribución</h3><div class="jl-grid" id="jl-layout"></div><h3>Accesibilidad e interacciones</h3><div class="jl-grid" id="jl-access"></div><h3>Vista previa</h3><div class="jl-preview"><strong>Tarjeta de ejemplo</strong><p>Texto secundario · Interfaz global</p><input placeholder="Campo de texto de ejemplo"><div><button class="primary">Principal</button><button>Secundario</button></div></div><div class="jl-actions"><button class="primary" id="jl-apply">Aplicar cambios</button><button id="jl-cancel">Cancelar</button><button id="jl-reset">Restaurar</button></div><div class="jl-actions"><button id="jl-export">Exportar tema</button><button id="jl-import">Importar tema</button><input id="jl-file" type="file" accept="application/json" hidden></div><h3>Mis temas</h3><div id="jl-custom"></div><div class="jl-actions"><input id="jl-name" placeholder="Nombre del tema"><button id="jl-save-theme">Guardar tema actual</button></div><div class="jl-status" id="jl-status" aria-live="polite"></div><p class="jl-note">Las preferencias se guardan en este navegador y se comparten entre las páginas del mismo portal. La sincronización entre dispositivos/cuentas requiere una capa de perfil autenticado.</p>';
var s=current(),t=panel.querySelector("#jl-themes");
Object.keys(themes).forEach(function(k){var b=el("button",{class:"jl-theme","data-theme":k});b.innerHTML='<span class="jl-swatch" style="background:linear-gradient(120deg,'+themes[k].c[0]+','+themes[k].c[1]+','+themes[k].c[2]+')"></span><span>'+themes[k].name+'</span>';b.onclick=function(){preview=Object.assign({},current(),{theme:k,colors:{}});render();apply(preview)};t.appendChild(b)});
var cc=palette(s),cl=panel.querySelector("#jl-colors");keys.forEach(function(k,i){var w=el("div",{class:"jl-color"});w.appendChild(el("span",{},k));var inp=el("input",{type:"color",value:cc[i],"aria-label":k});inp.oninput=function(){var p=current();p.colors=Object.assign({},p.colors);p.colors[i]=inp.value;apply(p)};w.appendChild(inp);cl.appendChild(w)});
var type=panel.querySelector("#jl-type");type.appendChild(field("Familia tipográfica",select("jl-font",[["Inter","Inter"],["Roboto","Roboto"],["Nunito","Nunito"],["system-ui","Sistema"]],s.font)));type.appendChild(field("Tamaño general",select("jl-scale",[["small","Pequeño"],["normal","Normal"],["large","Grande"],["xlarge","Muy grande"]],s.scale)));
var layout=panel.querySelector("#jl-layout");layout.appendChild(field("Densidad",select("jl-density",[["compact","Compacta"],["normal","Normal"],["spacious","Espaciosa"]],s.density)));layout.appendChild(field("Superficies",select("jl-surface",[["solid","Sólido"],["outline","Outline"],["glass","Glass"],["elevated","Elevado"]],s.surface)));layout.appendChild(field("Redondeo de tarjetas",el("input",{id:"jl-radius",type:"range",min:"0",max:"28",value:s.radius})));layout.appendChild(field("Redondeo de botones",el("input",{id:"jl-bradius",type:"range",min:"0",max:"24",value:s.buttonRadius})));layout.appendChild(field("Intensidad de sombras",el("input",{id:"jl-shadow",type:"range",min:"0",max:"100",value:s.shadow})));
var access=panel.querySelector("#jl-access");access.appendChild(field("Modo",select("jl-mode",[["dark","Oscuro"],["light","Claro"],["system","Automático"]],s.mode)));access.appendChild(field("Contraste",select("jl-contrast",[["normal","Normal"],["high","Alto"]],s.contrast)));access.appendChild(field("Animaciones",select("jl-motion",[["normal","Activadas"],["off","Reducidas / desactivadas"]],s.motion)));access.appendChild(field("Navegación",select("jl-navigation",[["auto","Automática (según cada app)"],["sidebar","Lateral (si está disponible)"],["top","Superior (si está disponible)"]],s.navigation)));
["jl-font","jl-scale","jl-density","jl-surface","jl-radius","jl-bradius","jl-shadow","jl-mode","jl-contrast","jl-motion","jl-navigation"].forEach(function(id){var n=panel.querySelector("#"+id);n.oninput=n.onchange=function(){var p=current(),map={"jl-font":"font","jl-scale":"scale","jl-density":"density","jl-surface":"surface","jl-radius":"radius","jl-bradius":"buttonRadius","jl-shadow":"shadow","jl-mode":"mode","jl-contrast":"contrast","jl-motion":"motion","jl-navigation":"navigation"};p[map[id]]=id.indexOf("radius")>=0||id==="jl-shadow"?+n.value:n.value;apply(p)}});
var custom=panel.querySelector("#jl-custom");(s.custom||[]).forEach(function(x,i){var b=el("button",{},x.name+" · Aplicar");b.onclick=function(){preview=Object.assign({},x.data);render();apply(preview)};custom.appendChild(b);var d=el("button",{},"Eliminar");d.onclick=function(){state.custom.splice(i,1);persist();render()};custom.appendChild(d)});
panel.querySelector("#jl-close").onclick=close;
panel.querySelector("#jl-cancel").onclick=function(){preview=null;apply(state);render()};
panel.querySelector("#jl-apply").onclick=function(){if(preview)state=preview;preview=null;apply(state);persist();render()};
panel.querySelector("#jl-reset").onclick=function(){preview=null;state=Object.assign({},defaults,{colors:{},custom:[]});apply(state);persist();render()};
panel.querySelector("#jl-save-theme").onclick=function(){var name=panel.querySelector("#jl-name").value.trim();if(!name){status("Escribí un nombre para el tema.");return}state.custom.push({name:name,data:JSON.parse(JSON.stringify(current()))});preview=null;persist();render()};
panel.querySelector("#jl-export").onclick=function(){var blob=new Blob([JSON.stringify(current(),null,2)],{type:"application/json"}),a=el("a",{download:"juanchislab-tema.json",href:URL.createObjectURL(blob)});a.click();URL.revokeObjectURL(a.href)};
panel.querySelector("#jl-import").onclick=function(){panel.querySelector("#jl-file").click()};
panel.querySelector("#jl-file").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{preview=Object.assign({},defaults,JSON.parse(r.result));apply(preview);render();status("Tema importado. Aplicá los cambios para guardarlo.")}catch(x){status("El archivo no contiene un tema válido.")}};r.readAsText(f)};
}
function open(){preview=JSON.parse(JSON.stringify(state));render();apply(preview);panel.classList.add("open");backdrop.classList.add("open");dock.classList.remove("expanded");dockToggle.setAttribute("aria-expanded","false");dockToggle.textContent="☰"}
function close(){panel.classList.remove("open");backdrop.classList.remove("open");preview=null;apply(state);}
function toggleDock(){var expanded=dock.classList.toggle("expanded");dockToggle.setAttribute("aria-expanded",String(expanded));dockToggle.textContent=expanded?"×":"☰"}
launcher.onclick=open;
dockToggle.onclick=toggleDock;backdrop.onclick=close;panel.addEventListener("click",function(e){if(e.target===panel)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panel.classList.contains("open"))close()});
window.addEventListener("storage",function(e){if(e.key===KEY){state=load();apply(state)}});
apply(state);
})();