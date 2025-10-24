// ==UserScript==
// @name         Block ChuyenChucNang (mini)
// @version      1.2
// @match        https://iu.cmcu.edu.vn/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    const n=()=>{},m=10;let a=0;
    function o(){
        a++;
        try{
            const e=window.edu?.system,t=e?.ChuyenChucNang;
            if(!e)return 0;
            if(typeof t==="function"){
                try{e.ChuyenChucNang=n;return 1}catch{}
                const d=Object.getOwnPropertyDescriptor(e,"ChuyenChucNang");
                if(d?.configurable){
                    try{Object.defineProperty(e,"ChuyenChucNang",{value:n,writable:0,configurable:1});return 1}catch{}
                }
            }else if(t===undefined){
                try{Object.defineProperty(e,"ChuyenChucNang",{value:n,writable:1,configurable:1});return 1}catch{}
            }else{
                try{e.ChuyenChucNang=n;return 1}catch{}
            }
        }catch{}
        return 0;
    }

    const s=`(()=>{const n=()=>{},e=window.edu?.system;
    if(e){try{e.ChuyenChucNang=n}catch{}try{Object.defineProperty(e,'ChuyenChucNang',{value:n,writable:0,configurable:1})}catch{}}
    Object.defineProperty(window,'edu',{configurable:1,get(){return window.__e},set(v){window.__e=v;
    if(v?.system){try{v.system.ChuyenChucNang=n}catch{}try{Object.defineProperty(v.system,'ChuyenChucNang',{value:n,writable:0,configurable:1})}catch{}}}})})();`;

    function i(t){
        const c=document.createElement("script");
        c.textContent=t;
        (document.documentElement||document.head||document.body).appendChild(c);
        c.parentNode.removeChild(c);
    }

    function l(){
        if(o())return;
        if(a>=m)return i(s);
        setTimeout(l,Math.min(25*(2**a),2e3));
    }

    l();
})();
