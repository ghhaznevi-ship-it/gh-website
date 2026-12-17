/* Search the existing issue index; do not alter the editorial content. */
(function(){
'use strict';
var box=document.querySelector('[data-issue-search]'),toc=document.querySelector('.toc');
if(!box||!toc)return;
var input=box.querySelector('input'),count=box.querySelector('[data-issue-count]'),clear=box.querySelector('[data-clear-issue]');
var normalize=function(t){return String(t||'').normalize('NFKD').replace(/\p{M}/gu,'').replace(/ـ/g,'').replace(/ى/g,'ي').toLowerCase().trim()};
var items=Array.from(toc.querySelectorAll('a.it')).map(function(el){return {el:el,text:normalize(el.textContent)}});
function update(){
 var term=normalize(input.value),words=term?term.split(/\s+/):[],shown=0;
 items.forEach(function(item){var visible=words.every(function(word){return item.text.indexOf(word)!==-1});item.el.hidden=!visible;if(visible)shown++});
 count.textContent=shown?'عرض '+shown+' من '+items.length+' مقالًا':'لا توجد مقالات مطابقة. جرّب كلمة أخرى.';
 clear.disabled=!input.value;
}
input.addEventListener('input',update);
clear.addEventListener('click',function(){input.value='';update();input.focus()});
box.hidden=false;update();
})();
