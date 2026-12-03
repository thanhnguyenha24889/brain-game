(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,88492,e=>{e.v({background:"_5MABha_background",border:"_5MABha_border",cell:"_5MABha_cell"})},30774,e=>{e.v({content:"JWHiOq_content",countBadge:"JWHiOq_countBadge",eyebrow:"JWHiOq_eyebrow",footer:"JWHiOq_footer",freeCost:"JWHiOq_freeCost",gameScreen:"JWHiOq_gameScreen",header:"JWHiOq_header",itemCard:"JWHiOq_itemCard",itemCost:"JWHiOq_itemCost",itemGrid:"JWHiOq_itemGrid",itemImage:"JWHiOq_itemImage",itemName:"JWHiOq_itemName",itemsPanel:"JWHiOq_itemsPanel",levelButton:"JWHiOq_levelButton",levelColumn:"JWHiOq_levelColumn",levelDetails:"JWHiOq_levelDetails",levelGrid:"JWHiOq_levelGrid",levelNumber:"JWHiOq_levelNumber",page:"JWHiOq_page",panel:"JWHiOq_panel",panelEyebrow:"JWHiOq_panelEyebrow",previewBoard:"JWHiOq_previewBoard",previewCaption:"JWHiOq_previewCaption",previewHeading:"JWHiOq_previewHeading",previewImage:"JWHiOq_previewImage",previewPanel:"JWHiOq_previewPanel",reward:"JWHiOq_reward",sectionHeading:"JWHiOq_sectionHeading",selectedLevel:"JWHiOq_selectedLevel",startButton:"JWHiOq_startButton"})},52023,e=>{"use strict";var t,a,n=e.i(43476),i=e.i(25164),r=e.i(71645);let l="/brain-game/sounds",s={game1:{tikTok:`${l}/clock-ticking.mp3`,buttonPress:`${l}/button-press.mp3`,buttonPress2:`${l}/button-press-2.mp3`,win:`${l}/victory.mp3`,lose:`${l}/lose.mp3`}},o=class{static MAX_SE_PLAYERS=7;static bgMusicPlayer=null;static sePlayers=[];static getSourceUrl(e){let t="string"==typeof e?e:e.src;if(!t)throw Error("SoundManager requires a non-empty sound source.");return t}static ensureBrowserAudio(){if("u"<typeof Audio)throw Error("SoundManager can only play audio in a browser.")}static play(e,t){e.play().catch(e=>{console.error(`SoundManager could not play ${t}.`,e)})}static playBgMusic(e){this.ensureBrowserAudio();let t=this.getSourceUrl(e);this.bgMusicPlayer||(this.bgMusicPlayer=new Audio);let a=this.bgMusicPlayer;a.loop=!0,a.getAttribute("src")!==t&&(a.pause(),a.src=t,a.currentTime=0),this.play(a,"background music")}static pauseBgMusic(){this.bgMusicPlayer?.pause()}static playSE(e){this.ensureBrowserAudio();let t=this.getSourceUrl(e),a=this.sePlayers.find(e=>!e.isPlaying);return!a&&this.sePlayers.length<this.MAX_SE_PLAYERS&&(a={audio:new Audio,isPlaying:!1},this.sePlayers.push(a)),!!a&&(a.isPlaying=!0,a.audio.onended=()=>{a.isPlaying=!1},a.audio.onerror=()=>{a.isPlaying=!1,console.error(`SoundManager could not load sound: ${t}`)},a.audio.src=t,a.audio.currentTime=0,a.audio.play().catch(e=>{a.isPlaying=!1,console.error(`SoundManager could not play sound: ${t}`,e)}),!0)}static playButtonPress(){return this.playSE(s.game1.buttonPress)}},c=e=>Number.isFinite(e)&&e>0?e:0,d=({time:e,onFinish:t,started:a})=>{let i,l=c(e),[d,u]=(0,r.useState)(()=>({time:e,started:a,remainingTime:Math.ceil(l),isFinished:!1}));(d.time!==e||d.started!==a)&&u({time:e,started:a,remainingTime:Math.ceil(l),isFinished:!1});let m=a?d.remainingTime:Math.ceil(l),p=a&&d.isFinished,g=(0,r.useRef)(t),h=(0,r.useRef)(null),f=(0,r.useRef)(!1),x=(0,r.useRef)({time:e,started:a});(0,r.useEffect)(()=>{g.current=t},[t]);let b=(0,r.useCallback)(()=>{f.current||(f.current=!0,null!==h.current&&(window.clearInterval(h.current),h.current=null),u({time:e,started:!0,remainingTime:0,isFinished:!0}),g.current())},[e]);return(0,r.useEffect)(()=>{if((x.current.time!==e||!x.current.started&&a)&&(f.current=!1),x.current={time:e,started:a},!a||f.current)return;let t=c(e);if(0===t){let e=window.setTimeout(b,0);return()=>window.clearTimeout(e)}let n=Date.now()+1e3*t;return h.current=window.setInterval(()=>{let t=Math.max(0,Math.ceil((n-Date.now())/1e3));0===t?b():(u({time:e,started:!0,remainingTime:t,isFinished:!1}),o.playSE(s.game1.tikTok))},1e3),()=>{null!==h.current&&(window.clearInterval(h.current),h.current=null)}},[e,a,b]),(0,n.jsxs)("div",{className:"flex items-center gap-3",children:[(0,n.jsx)("time",{className:"font-mono text-2xl font-bold tabular-nums","aria-label":`${m} gi\xe2y c\xf2n lại`,children:(i=Math.floor(m/60),`${String(i).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`)}),(0,n.jsx)("button",{type:"button",className:"rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50",onClick:()=>{o.playButtonPress(),b()},disabled:!a||p,children:"Kết thúc ngay"})]})};var u=e.i(88492),m=e.i(18834);let p=e=>{let{numberOfEdges:t,position:a,src:i,size:r,backgroundColor:l="lightgray",backgroundHoverColor:s="#f5da92",isFocused:o,borderColor:c="gray",borderHoverColor:d="orange",onClick:p,isError:g=!1}=e,h=Array.from({length:t},(e,a)=>{let n=2*Math.PI*a/t-Math.PI/2-Math.PI/t;return{x:50+50*Math.cos(n),y:50+50*Math.sin(n)}}),f=`polygon(${h.map(({x:e,y:t})=>`${e}% ${t}%`).join(", ")})`,x=h.map(({x:e,y:t})=>`${50+(e-50)*.96},${50+(t-50)*.96}`).join(" "),b={position:a?"absolute":"relative",left:a?.x??"unset",top:a?.y??"unset",width:r,height:r,"--cell-background-color":g?"#f90303":l??"white","--cell-background-hover-color":s??l??"white","--cell-border-color":c,"--cell-border-hover-color":d},v=i?`url("${i}")`:`url("${m.f.game1.unknown.src}")`;return(0,n.jsxs)("div",{className:u.default.cell,"data-focused":o,style:b,onClick:p,children:[(0,n.jsx)("div",{className:u.default.background,style:{position:"absolute",inset:0,backgroundImage:v,backgroundSize:.65*r,backgroundPosition:"center",backgroundRepeat:"no-repeat",clipPath:f,cursor:"pointer"}}),(0,n.jsx)("svg",{"aria-hidden":"true",className:u.default.border,viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},children:(0,n.jsx)("polygon",{points:x,fill:"none",strokeWidth:"2",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})})]})};var g=e.i(97053);let h=g.U.div.withConfig({displayName:"boardStyle__Wrapper",componentId:"sc-604e4d7c-0"})`
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex: 1;
`,f=g.U.div.withConfig({displayName:"boardStyle__RootPosition",componentId:"sc-604e4d7c-1"})`
  width: 0;
  height: 0;
  overflow: visible;
  position: relative;
`,x=g.U.div.withConfig({displayName:"boardStyle__LevelText",componentId:"sc-604e4d7c-2"})`
  position: fixed;
  top: 8px;
  left: 8px;
  font-size: 16px;
  font-weight: bold;
`,b=g.U.div.withConfig({displayName:"boardStyle__WrapperCountTime",componentId:"sc-604e4d7c-3"})`
  position: fixed;
  top: 12px;
  right: auto;
  left: auto;
`,v=g.U.button.withConfig({displayName:"boardStyle__ButtonConfirm",componentId:"sc-604e4d7c-4"})`
  min-height: 48px;
  padding: 0 24px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(110deg, #7569ea, #5749cf);
  box-shadow: 0 8px 18px rgb(98 83 216 / 25%);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 750;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;

  &:hover:not(:disabled) {
    /* transform: translate(-50%, -2px); */
    box-shadow: 0 11px 22px rgb(98 83 216 / 32%);
  }

  &:focus-visible {
    outline: 3px solid #bcb7f7;
    outline-offset: 3px;
  }

  &:disabled {
    background: #d7d9e3;
    box-shadow: none;
    color: #777e91;
    cursor: not-allowed;
    opacity: 0.8;
  }
`,y=g.U.div.withConfig({displayName:"boardStyle__WrapperFooter",componentId:"sc-604e4d7c-5"})`
  position: absolute;
  z-index: 10;
  bottom: max(12px, env(safe-area-inset-bottom));
  /* left: 50%;
  transform: translateX(-50%); */
  left: auto;
  right: auto;
  width: fit-content;
  display: flex;
  flex-direction: row;
  gap: 12px;
`,w=g.U.span.withConfig({displayName:"boardStyle__ButtonHome",componentId:"sc-604e4d7c-6"})`
  cursor: pointer;
  font-size: 18px;
`,_=[{level:1,cells:3,options:6,polygonEdgeCount:6,src:m.f.game1.preview.game1Level1.src,reward:10,time:15},{level:2,cells:4,options:8,polygonEdgeCount:4,src:m.f.game1.preview.game1Level2.src,reward:20,time:15},{level:3,cells:5,options:10,polygonEdgeCount:5,src:m.f.game1.preview.game1Level3.src,reward:30,time:20},{level:4,cells:6,options:12,polygonEdgeCount:6,src:m.f.game1.preview.game1Level4.src,reward:40,time:25},{level:5,cells:7,options:14,polygonEdgeCount:6,src:m.f.game1.preview.game1Level5.src,reward:50,time:25},{level:6,cells:9,options:18,polygonEdgeCount:4,src:m.f.game1.preview.game1Level6.src,reward:70,time:30},{level:7,cells:12,options:22,polygonEdgeCount:4,src:m.f.game1.preview.game1Level7.src,reward:100,time:35},{level:8,cells:16,options:22,polygonEdgeCount:4,src:m.f.game1.preview.game1Level8.src,reward:200,time:40}],j=[{id:1,name:"Gấu",src:m.f.game1.animal.bear.src,cost:0},{id:2,name:"Mèo",src:m.f.game1.animal.cat.src,cost:0},{id:3,name:"Gà",src:m.f.game1.animal.chicken.src,cost:0},{id:4,name:"Chó",src:m.f.game1.animal.dog.src,cost:0},{id:5,name:"Ếch",src:m.f.game1.animal.frog.src,cost:0},{id:6,name:"Hamster",src:m.f.game1.animal.hamster.src,cost:0},{id:7,name:"Khỉ",src:m.f.game1.animal.monkey.src,cost:0},{id:8,name:"Gấu trúc",src:m.f.game1.animal.panda.src,cost:0},{id:9,name:"Heo",src:m.f.game1.animal.pig.src,cost:0},{id:10,name:"Thỏ",src:m.f.game1.animal.rabbit.src,cost:0},{id:11,name:"Hổ",src:m.f.game1.animal.tiger.src,cost:0},{id:12,name:"Chim cánh cụt",src:m.f.game1.animal.penguin.src,cost:100},{id:13,name:"Cua",src:m.f.game1.animal.crab.src,cost:100},{id:14,name:"Tôm hùm",src:m.f.game1.animal.lobster.src,cost:100},{id:15,name:"Mực",src:m.f.game1.animal.squid.src,cost:150},{id:16,name:"Cáo",src:m.f.game1.animal.fox.src,cost:150},{id:17,name:"Công",src:m.f.game1.animal.peacock.src,cost:150},{id:18,name:"Bướm",src:m.f.game1.animal.butterfly.src,cost:200},{id:19,name:"Hoa anh đào",src:m.f.game1.plant.cherryBlossom.src,cost:200},{id:20,name:"Lá phong",src:m.f.game1.plant.mapleLeaf.src,cost:200},{id:21,name:"Hoa tulip",src:m.f.game1.plant.tulip.src,cost:200},{id:22,name:"Cỏ bốn lá",src:m.f.game1.plant.fourLeafClover.src,cost:300}];var C=((t={}).WAIT_START="WAIT_START",t.PREVIEW="PREVIEW",t.PLAYING="PLAYING",t.FINISHED="FINISHED",t);let N=100*Math.sqrt(3)/2,S=(e,t)=>Array.from({length:e*t},(a,n)=>({x:(n%t-(t-1)/2)*72,y:(Math.floor(n/t)-(e-1)/2)*72})),k=()=>Array.from({length:6},(e,t)=>{let a=t*Math.PI/3;return{x:N*Math.sin(a),y:-N*Math.cos(a)}}),q=e=>{let{map:t,gameConfig:a,mainState:i,setMainState:r,setMap:l,handleMapSelect:s,enableSubmit:c,checkAnswer:u,listImagesAnswer:m,backToHome:g,showTrueAnswer:_,setShowTrueAnswer:j}=e,N=(e=>{let t;switch(e.level){case 1:t=[{x:0,y:0},{x:75,y:100*Math.sqrt(3)/4},{x:0,y:100*Math.sqrt(3)/2}];break;case 2:t=S(2,2);break;case 3:t=Array.from({length:5},(e,t)=>{let a=2*t*Math.PI/5-Math.PI/2;return{x:80*Math.cos(a),y:80*Math.sin(a)}});break;case 4:t=k();break;case 5:t=[{x:0,y:0},...k()];break;case 6:t=S(3,3);break;case 7:t=S(3,4);break;case 8:t=S(4,4);break;default:throw Error(`Unsupported game level: ${e.level}`)}if(t.length!==e.cells)throw Error(`Level ${e.level} has ${e.cells} configured cells, but its layout has ${t.length}.`);let a=Math.min(...t.map(({x:e})=>e)),n=Math.max(...t.map(({x:e})=>e)),i=Math.min(...t.map(({y:e})=>e)),r=Math.max(...t.map(({y:e})=>e)),l=(a+n)/2,s=(i+r)/2;return t.map(({x:e,y:t})=>({x:e-l-50,y:t-s-50}))})(a);return(0,n.jsxs)(h,{children:[(0,n.jsxs)(x,{children:[(0,n.jsx)(w,{onClick:()=>{o.playButtonPress(),j(!1),g()},children:"🏠"}),"Level: ",a.level]}),(0,n.jsx)(b,{children:(0,n.jsx)(d,{time:a.time,started:i===C.PREVIEW,onFinish:()=>{r(C.PLAYING),l(t.map(()=>({id:-1,name:"",src:null,cost:0})))}})}),(0,n.jsx)(f,{children:Array.from({length:a.cells},(e,i)=>(0,n.jsx)(p,{numberOfEdges:a.polygonEdgeCount,position:N[i],src:_?m[i].src:t[i]?.src??null,size:100,backgroundColor:"lightgray",backgroundHoverColor:"#f5da92",borderColor:"darkgray",borderHoverColor:"orange",isFocused:t[i]?.isFocused??!1,isError:t[i]?.isError??!1,onClick:()=>{s(i)}},i))}),(0,n.jsxs)(y,{children:[i===C.FINISHED&&(0,n.jsx)(v,{onClick:()=>{o.playButtonPress(),j(!_)},children:_?"Xem trả lời của bạn":"Xem Đáp án"}),(0,n.jsx)(v,{disabled:!c||i===C.PREVIEW,onClick:()=>{c&&(o.playButtonPress(),u())},children:i===C.FINISHED?"Ván mới":"Chấm điểm"})]})]})};var P=((a={}).PORTRAIT="portrait",a.LANDSCAPE="landscape",a);let I=g.U.div.withConfig({displayName:"ListOption__Wrapper",componentId:"sc-1e013eeb-0"})`
  display: flex;
  flex-direction: row;
  flex-wrap: ${e=>e.$orientation===P.LANDSCAPE?"wrap":"nowrap"};
  justify-content: flex-start;
  align-items: flex-start;
  align-content: flex-start;
  border-left: ${e=>e.$orientation===P.LANDSCAPE?"1px solid #ccc":"none"};
  border-top: ${e=>e.$orientation===P.LANDSCAPE?"none":"1px solid #ccc"};
  width: ${e=>e.$orientation===P.LANDSCAPE?"222px":"fit-content"};
  height: ${e=>e.$orientation===P.LANDSCAPE?"100vh":"102px"};
  overflow: auto;
  max-width: 90vw;
  margin: ${e=>e.$orientation===P.LANDSCAPE?0:"0 auto 8px auto"};
`,E=e=>{let{listImages:t,orientation:a,selectedOption:i,onOptionSelect:r}=e;return(0,n.jsx)(I,{$orientation:a,children:t.map((e,t)=>(0,n.jsx)(p,{numberOfEdges:4,position:null,src:e.src,size:100,backgroundColor:"lightgray",backgroundHoverColor:"#f5da92",borderColor:"darkgray",borderHoverColor:"orange",isFocused:e.id===i?.id,onClick:()=>r(e)},e.id))})};var M=e.i(30774);let H=g.U.div.withConfig({displayName:"popupManagerStyle__PopupManagerContainer",componentId:"sc-7db777d8-0"})`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  /* margin-bottom: 30px; */
`,A=g.U.div.withConfig({displayName:"popupManagerStyle__PopupContent",componentId:"sc-7db777d8-1"})`
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  margin-bottom: 50px;
`,O=g.U.button.withConfig({displayName:"popupManagerStyle__PopupCloseButton",componentId:"sc-7db777d8-2"})`
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
`,B=g.U.div.withConfig({displayName:"popupManagerStyle__PopupFooter",componentId:"sc-7db777d8-3"})`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-top: 20px;
  gap: 10px;
`,W=g.U.button.withConfig({displayName:"popupManagerStyle__ButtonOK",componentId:"sc-7db777d8-4"})`
  background-color: #007bff;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  min-width: 100px;

  &:hover {
    background-color: #2280e4;
  }
`,$=g.U.button.withConfig({displayName:"popupManagerStyle__ButtonCancel",componentId:"sc-7db777d8-5"})`
  background-color: #6c757d;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  min-width: 100px;

  &:hover {
    background-color: #424548;
  }
`;class L{static instanceUIRef=null;static showPopup(e,t=null,a=null,n=null){L.instanceUIRef?.show&&L.instanceUIRef?.show(e,t,a,n)}static close(){L.instanceUIRef?.close&&L.instanceUIRef?.close()}}let T=()=>{let[e,t]=(0,r.useState)(!1),[a,i]=(0,r.useState)(null);return((0,r.useEffect)(()=>{let e={show:(e,a=null,n=null,r=null)=>{i({renderUI:e,onOK:a,onCancel:n,onClose:r}),t(!0)},close:()=>{i(null),t(!1)}};return L.instanceUIRef=e,()=>{L.instanceUIRef===e&&(L.instanceUIRef=null)}},[]),e)?(0,n.jsx)(H,{id:"PopupManager",children:(0,n.jsxs)(A,{children:[(0,n.jsx)(O,{onClick:()=>{a?.onClose&&a?.onClose(),i(null),t(!1)},children:"✖"}),a?.renderUI?.(),(()=>{if(!a?.onOK&&!a?.onCancel)return null;let e=+!!a?.onOK+ +!!a?.onCancel;return(0,n.jsxs)(B,{style:{justifyContent:1===e?"center":"space-between"},children:[a?.onCancel&&(0,n.jsx)($,{onClick:a?.onCancel,children:"Cancel"}),a?.onOK&&(0,n.jsx)(W,{onClick:a?.onOK,children:"OK"})]})})()]})}):null},R=g.U.div.withConfig({displayName:"game1Style__PopupContent",componentId:"sc-96a326da-0"})`
  display: flex;
  flex-direction: column;
  width: 400px;
  max-width: 90vw;
`,U=g.U.p.withConfig({displayName:"game1Style__TextContent",componentId:"sc-96a326da-1"})`
  padding: 8px;
  font-weight: 600;
`,J=g.U.div.withConfig({displayName:"game1Style__Row",componentId:"sc-96a326da-2"})`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
`,z=g.U.div.withConfig({displayName:"game1Style__ButtonRound",componentId:"sc-96a326da-3"})`
  cursor: pointer;
  padding: 8px 12px;
  font-weight: 900;
  /* border: 1px solid gray; */
  width: 110px;
  text-align: center;
  border-radius: 20px;
  color: white;
  background: #a068f9;
  transition: background 0.3s;

  &:hover {
    background: #bd95fd;
  }
`;e.s(["default",0,()=>{let{level:e,setLevel:t,started:a,setStarted:l,orientation:c,minDimension:d,listImages:u,listImagesAnswer:p,selectedLevel:g,mainState:h,setMainState:f,map:x,setMap:b,selectedOption:v,handleOptionSelect:y,handleMapSelect:w,enableSubmit:N,checkAnswer:S,resetToNewGame:k,showTrueAnswer:I,setShowTrueAnswer:H}=(()=>{let[e,t]=(0,r.useState)(1),[a,i]=(0,r.useState)(!1),{orientation:l,minDimension:c}=(()=>{let[e,t]=r.default.useState("portrait"),a=(0,r.useRef)(0);return r.default.useEffect(()=>{let e=()=>{window.innerWidth>window.innerHeight?(a.current=window.innerHeight,t("landscape")):(a.current=window.innerWidth,t("portrait"))};return window.addEventListener("resize",e),e(),()=>{window.removeEventListener("resize",e)}},[]),{orientation:e,minDimension:a}})(),[d,u]=(0,r.useState)(C.WAIT_START),m=(0,r.useRef)([]),p=(0,r.useRef)([]),[g,h]=(0,r.useState)([]),f=_.find(t=>t.level===e),[x,b]=(0,r.useState)(1);(0,r.useEffect)(()=>{var e,t;let a=(e=f.options,[...j].sort(()=>.5-Math.random()).slice(0,e));m.current=a,t=f.cells,p.current=[...a].sort(()=>.5-Math.random()).slice(0,t),h([...p.current])},[e,f,x]);let[v,y]=(0,r.useState)(!1),w=e=>{let t=!(e.findIndex(e=>-1===e.id)>=0);t!==v&&y(t)},[N,S]=(0,r.useState)(null),[k,q]=(0,r.useState)(!1),P=()=>{i(!0),b(x+1),u(C.PREVIEW),q(!1)};return{level:e,setLevel:t,started:a,setStarted:i,orientation:l,minDimension:c,listImages:m,listImagesAnswer:p,selectedLevel:f,mainState:d,setMainState:u,map:g,setMap:h,selectedOption:N,handleOptionSelect:e=>{if(o.playButtonPress(),d!==C.PLAYING)return;let t=g.findIndex(e=>!0===e.isFocused);if(t>=0){let a=[...g];a[t]={...e},a[t].isFocused=!1,h(a),S(null),w(a)}else S({...e})},handleMapSelect:e=>{if(o.playButtonPress(),d===C.PLAYING)if(N){let t=[...g];t[e]={...N},t[e].isFocused=!1,h(t),S(null),w(t)}else{let t=g.map((t,a)=>({...t,isFocused:a===e&&!g[e].isFocused}));h(t),w(t)}},enableSubmit:v,checkAnswer:()=>{if(d===C.FINISHED)return void P();if(d!==C.PLAYING)return;let e=p.current,t=g.length===e.length&&g.every((t,a)=>t.id===e[a].id),a=[...g];for(let t=0;t<e.length;t++)a[t].isError=g[t].id!==e[t].id;if(h(a),u(C.FINISHED),t){o.playSE(s.game1.win),L.showPopup(()=>(0,n.jsxs)("div",{role:"status",children:[(0,n.jsx)("h2",{children:"Chính xác!"}),(0,n.jsx)(U,{children:"Bạn đã hoàn thành thử thách."})]}),()=>L.close());return}o.playSE(s.game1.lose),L.showPopup(()=>(0,n.jsxs)(R,{role:"alert",children:[(0,n.jsx)("h2",{children:"Chưa chính xác"}),(0,n.jsx)(U,{children:"Hãy kiểm tra lại các ô và thử lại nhé."}),(0,n.jsx)("br",{}),(0,n.jsxs)(J,{children:[(0,n.jsx)(z,{onClick:()=>{o.playButtonPress(),L.close()},children:"Xem lại"}),(0,n.jsx)(z,{onClick:()=>{o.playButtonPress(),P(),L.close()},children:"Ván mới"})]})]}))},resetToNewGame:P,showTrueAnswer:k,setShowTrueAnswer:q}})();return a?(0,n.jsxs)("main",{className:M.default.gameScreen,style:{flexDirection:c===P.LANDSCAPE?"row":"column"},children:[(0,n.jsx)(q,{map:x,listImagesAnswer:p?.current??[],gameConfig:g,mainState:h,setMainState:f,setMap:b,handleMapSelect:w,enableSubmit:N,checkAnswer:S,backToHome:()=>{l(!1),f(C.WAIT_START)},showTrueAnswer:I,setShowTrueAnswer:H}),(0,n.jsx)(E,{listImages:u.current,orientation:c,selectedOption:v,onOptionSelect:y}),(0,n.jsx)(T,{})]}):(0,n.jsxs)("main",{className:M.default.page,children:[(0,n.jsxs)("header",{className:M.default.header,children:[(0,n.jsxs)("span",{className:M.default.eyebrow,children:["GAME1"," · TRÍ NHỚ HÌNH ẢNH"]}),(0,n.jsx)("h1",{children:"Sẵn sàng thử thách?"}),(0,n.jsx)("p",{children:"Chọn level và khám phá những vật phẩm có thể xuất hiện trên bàn chơi."})]}),(0,n.jsxs)("div",{className:M.default.content,children:[(0,n.jsxs)("div",{className:M.default.levelColumn,children:[(0,n.jsxs)("section",{className:M.default.panel,"aria-labelledby":"level-heading",children:[(0,n.jsxs)("div",{className:M.default.sectionHeading,children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("h2",{id:"level-heading",children:"Chọn level"}),(0,n.jsx)("p",{children:"Chọn một trong 8 cấp độ"})]}),(0,n.jsxs)("span",{className:M.default.countBadge,children:[_.length," LEVEL"]})]}),(0,n.jsx)("div",{className:M.default.levelGrid,children:_.map(a=>(0,n.jsxs)("button",{type:"button",className:`${M.default.levelButton} ${e===a.level?M.default.selectedLevel:""}`,"aria-pressed":e===a.level,onClick:()=>t(a.level),children:[(0,n.jsx)("span",{className:M.default.levelNumber,children:String(a.level).padStart(2,"0")}),(0,n.jsxs)("span",{className:M.default.levelDetails,children:[(0,n.jsxs)("strong",{children:["Level ",a.level]}),(0,n.jsxs)("small",{children:[a.cells," ô"]})]})]},a.level))})]}),(0,n.jsxs)("section",{className:`${M.default.panel} ${M.default.previewPanel}`,"aria-labelledby":"preview-heading",children:[(0,n.jsxs)("div",{className:M.default.previewHeading,children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{className:M.default.panelEyebrow,children:"BẢN XEM TRƯỚC"}),(0,n.jsx)("h2",{id:"preview-heading",children:"Bố trí bàn chơi"})]}),(0,n.jsxs)("div",{className:M.default.reward,children:[(0,n.jsx)("span",{children:"THƯỞNG"}),(0,n.jsxs)("strong",{children:["+",g.reward," ",(0,n.jsx)("small",{children:"xu"})]})]})]}),(0,n.jsx)("div",{className:M.default.previewBoard,role:"img","aria-label":`B\xe0n chơi level ${g.level} gồm ${g.cells} \xf4`,children:(0,n.jsx)(i.default,{className:M.default.previewImage,src:g.src,alt:"",width:340,height:190})}),(0,n.jsxs)("p",{className:M.default.previewCaption,children:["Level ",g.level," ",(0,n.jsx)("span",{children:"·"})," ",g.cells," ô trên bàn"]})]})]}),(0,n.jsxs)("section",{className:`${M.default.panel} ${M.default.itemsPanel}`,"aria-labelledby":"items-heading",children:[(0,n.jsxs)("div",{className:M.default.sectionHeading,children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("h2",{id:"items-heading",children:"Vật phẩm trong game"}),(0,n.jsx)("p",{children:"Các hình ảnh có thể xuất hiện"})]}),(0,n.jsxs)("span",{className:M.default.countBadge,children:[j.length," ITEM"]})]}),(0,n.jsx)("ul",{className:M.default.itemGrid,children:j.map(e=>(0,n.jsxs)("li",{className:M.default.itemCard,children:[(0,n.jsx)("div",{className:M.default.itemImage,children:(0,n.jsx)(i.default,{src:e.src??m.f.game1.unknown,alt:e.name,width:64,height:64})}),(0,n.jsx)("span",{className:M.default.itemName,children:e.name}),(0,n.jsx)("span",{className:0===e.cost?M.default.freeCost:M.default.itemCost,children:0===e.cost?"Miễn phí":`${e.cost} xu`})]},e.id))})]})]}),(0,n.jsxs)("footer",{className:M.default.footer,children:[(0,n.jsxs)("span",{children:["Đã chọn: ",(0,n.jsxs)("strong",{children:["Level ",g.level]})]}),(0,n.jsx)("button",{className:M.default.startButton,type:"button",onClick:k,children:"Bắt đầu chơi"})]})]})}],52023)},96230,e=>{e.q("/brain-game/_next/static/media/avatar.2294qju1jlc7o.jpg")},175,e=>{e.q("/brain-game/_next/static/media/demo1.0g_-ycdgtxpzp.png")},3687,e=>{e.q("/brain-game/_next/static/media/bear.27f7c3_ewd59m.png")},15734,e=>{e.q("/brain-game/_next/static/media/butterfly.0txmcyu3qvauh.png")},54862,e=>{e.q("/brain-game/_next/static/media/cat.11g9atl52vw4b.png")},10782,e=>{e.q("/brain-game/_next/static/media/chicken.1rt2daosv25kg.png")},47756,e=>{e.q("/brain-game/_next/static/media/crab.3u078ea924zu6.png")},66971,e=>{e.q("/brain-game/_next/static/media/dog.1z2ryfiarsh6d.png")},37708,e=>{e.q("/brain-game/_next/static/media/fox.3-3hp-leaw_rj.png")},63408,e=>{e.q("/brain-game/_next/static/media/frog.2acz-g2rjc_xf.png")},82456,e=>{e.q("/brain-game/_next/static/media/hamster.16prp905grh5c.png")},33247,e=>{e.q("/brain-game/_next/static/media/lobster.16hzo0eozujf-.png")},84898,e=>{e.q("/brain-game/_next/static/media/monkey.3_okp8sq3-wm8.png")},28538,e=>{e.q("/brain-game/_next/static/media/panda.3j1cfef1x83my.png")},48934,e=>{e.q("/brain-game/_next/static/media/peacock.33hdi-c1-orlc.png")},18107,e=>{e.q("/brain-game/_next/static/media/penguin.2u4ilzx0xu_pg.png")},50538,e=>{e.q("/brain-game/_next/static/media/pig.3nlzufm9yobi8.png")},13608,e=>{e.q("/brain-game/_next/static/media/rabbit.1i74u094styh3.png")},71090,e=>{e.q("/brain-game/_next/static/media/squid.0oqnuzjorthxq.png")},41357,e=>{e.q("/brain-game/_next/static/media/tiger.2xr-1doe58kmz.png")},35066,e=>{e.q("/brain-game/_next/static/media/unknown.2y4l6iq9dxagy.png")},33322,e=>{e.q("/brain-game/_next/static/media/cherry-blossom.2_184olbwy9zn.png")},59423,e=>{e.q("/brain-game/_next/static/media/four-leaf-clover.343i6_4g56dec.png")},12088,e=>{e.q("/brain-game/_next/static/media/maple-leaf.1siiz9pymgr4v.png")},76981,e=>{e.q("/brain-game/_next/static/media/tulip.0r6q69ywqy_uo.png")},73354,e=>{e.q("/brain-game/_next/static/media/level1.06d0x1cpeao48.png")},38236,e=>{e.q("/brain-game/_next/static/media/level2.2iq61468t64or.png")},20969,e=>{e.q("/brain-game/_next/static/media/level3.0rwl94mlhe12l.png")},35935,e=>{e.q("/brain-game/_next/static/media/level4.05xbz5ukp_x48.png")},21582,e=>{e.q("/brain-game/_next/static/media/level5.1odoyfr38jukb.png")},84280,e=>{e.q("/brain-game/_next/static/media/level6.2v9m6r-vhcbz8.png")},52082,e=>{e.q("/brain-game/_next/static/media/level7.20w4xfjz6_2-q.png")},76400,e=>{e.q("/brain-game/_next/static/media/level8.1rtykucfnqt27.png")},18581,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),Object.defineProperty(a,"useMergedRef",{enumerable:!0,get:function(){return i}});let n=e.r(71645);function i(e,t){let a=(0,n.useRef)(null),i=(0,n.useRef)(null);return(0,n.useCallback)(n=>{if(null===n){let e=a.current;e&&(a.current=null,e());let t=i.current;t&&(i.current=null,t())}else e&&(a.current=r(e,n)),t&&(i.current=r(t,n))},[e,t])}function r(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let a=e(t);return"function"==typeof a?a:()=>e(null)}}("function"==typeof a.default||"object"==typeof a.default&&null!==a.default)&&void 0===a.default.__esModule&&(Object.defineProperty(a.default,"__esModule",{value:!0}),Object.assign(a.default,a),t.exports=a.default)}]);