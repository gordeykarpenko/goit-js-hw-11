import{a as f,S as m,i as n}from"./assets/vendor-GgwdjDaY.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&l(i)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function l(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const p="56090395-9f69eccaa178ff7c2ada00c96",y="https://pixabay.com/api/";function g(t){return f.get(y,{params:{key:p,q:t,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(o=>o.data)}const u=document.querySelector(".gallery"),d=document.querySelector(".loader"),h=new m(".gallery a",{captionsData:"alt",captionDelay:250});function b(t){return`
    <li class="gallery-item">
      <a class="gallery-link" href="${t.largeImageURL}">
        <img
          class="gallery-image"
          src="${t.webformatURL}"
          alt="${t.tags}"
          loading="lazy"
        />
        <div class="image-info">
          <p><b>Likes</b>${t.likes}</p>
          <p><b>Views</b>${t.views}</p>
          <p><b>Comments</b>${t.comments}</p>
          <p><b>Downloads</b>${t.downloads}</p>
        </div>
      </a>
    </li>
  `}function L(t){const o=t.map(b).join("");u.insertAdjacentHTML("beforeend",o),h.refresh()}function v(){u.innerHTML=""}function w(){d.classList.add("is-visible")}function S(){d.classList.remove("is-visible")}const a=document.querySelector(".form"),c=a.querySelector("button");a.addEventListener("submit",t=>{t.preventDefault();const o=a.elements["search-text"].value.trim();if(!o){n.warning({title:"Warning",message:"Please enter a search query.",position:"topRight"});return}v(),w(),c.disabled=!0,g(o).then(({hits:s})=>{if(s.length===0){n.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(s)}).catch(()=>{n.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"})}).finally(()=>{S(),c.disabled=!1,a.reset()})});
//# sourceMappingURL=index.js.map
