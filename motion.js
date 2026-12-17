(function(){var d=document;d.documentElement.classList.add("js");
var sel=".grid .card,section h2,section .note,.prayer,.cta,#signup .wrap>*,#author p";
var els=[].slice.call(d.querySelectorAll(sel));
els.forEach(function(el,i){el.classList.add("reveal");el.style.setProperty("--d",((i%6)*0.07)+"s")});
if(!("IntersectionObserver" in window)){els.forEach(function(el){el.classList.add("in")});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});els.forEach(function(el){io.observe(el)});}
var h=d.querySelector(".hero");
if(h&&!matchMedia("(prefers-reduced-motion:reduce)").matches){for(var i=0;i<16;i++){var s=d.createElement("i");s.className="spark";s.style.left=(5+Math.random()*90)+"%";s.style.animationDuration=(6+Math.random()*7)+"s";s.style.animationDelay=(Math.random()*8)+"s";s.style.width=s.style.height=(3+Math.random()*4)+"px";h.appendChild(s)}}
})();
