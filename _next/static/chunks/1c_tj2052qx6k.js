(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,88492,e=>{e.v({background:"_5MABha_background",border:"_5MABha_border",cell:"_5MABha_cell"})},30774,e=>{e.v({content:"JWHiOq_content",countBadge:"JWHiOq_countBadge",eyebrow:"JWHiOq_eyebrow",footer:"JWHiOq_footer",freeCost:"JWHiOq_freeCost",gameScreen:"JWHiOq_gameScreen",header:"JWHiOq_header",itemCard:"JWHiOq_itemCard",itemCost:"JWHiOq_itemCost",itemGrid:"JWHiOq_itemGrid",itemImage:"JWHiOq_itemImage",itemName:"JWHiOq_itemName",itemsPanel:"JWHiOq_itemsPanel",levelButton:"JWHiOq_levelButton",levelColumn:"JWHiOq_levelColumn",levelDetails:"JWHiOq_levelDetails",levelGrid:"JWHiOq_levelGrid",levelNumber:"JWHiOq_levelNumber",page:"JWHiOq_page",panel:"JWHiOq_panel",panelEyebrow:"JWHiOq_panelEyebrow",previewBoard:"JWHiOq_previewBoard",previewCaption:"JWHiOq_previewCaption",previewHeading:"JWHiOq_previewHeading",previewImage:"JWHiOq_previewImage",previewPanel:"JWHiOq_previewPanel",progressError:"JWHiOq_progressError",reward:"JWHiOq_reward",sectionHeading:"JWHiOq_sectionHeading",selectedLevel:"JWHiOq_selectedLevel",startButton:"JWHiOq_startButton"})},52023,e=>{"use strict";var t,n,r=e.i(43476),a=e.i(25164),i=e.i(71645);let l="/brain-game/sounds",s={game1:{tikTok:`${l}/clock-ticking.mp3`,buttonPress:`${l}/button-press.mp3`,buttonPress2:`${l}/button-press-2.mp3`,win:`${l}/victory.mp3`,lose:`${l}/lose.mp3`}},o=class{static MAX_SE_PLAYERS=7;static bgMusicPlayer=null;static sePlayers=[];static getSourceUrl(e){let t="string"==typeof e?e:e.src;if(!t)throw Error("SoundManager requires a non-empty sound source.");return t}static ensureBrowserAudio(){if("u"<typeof Audio)throw Error("SoundManager can only play audio in a browser.")}static play(e,t){e.play().catch(e=>{console.error(`SoundManager could not play ${t}.`,e)})}static playBgMusic(e){this.ensureBrowserAudio();let t=this.getSourceUrl(e);this.bgMusicPlayer||(this.bgMusicPlayer=new Audio);let n=this.bgMusicPlayer;n.loop=!0,n.getAttribute("src")!==t&&(n.pause(),n.src=t,n.currentTime=0),this.play(n,"background music")}static pauseBgMusic(){this.bgMusicPlayer?.pause()}static playSE(e){this.ensureBrowserAudio();let t=this.getSourceUrl(e),n=this.sePlayers.find(e=>!e.isPlaying);return!n&&this.sePlayers.length<this.MAX_SE_PLAYERS&&(n={audio:new Audio,isPlaying:!1},this.sePlayers.push(n)),!!n&&(n.isPlaying=!0,n.audio.onended=()=>{n.isPlaying=!1},n.audio.onerror=()=>{n.isPlaying=!1,console.error(`SoundManager could not load sound: ${t}`)},n.audio.src=t,n.audio.currentTime=0,n.audio.play().catch(e=>{n.isPlaying=!1,console.error(`SoundManager could not play sound: ${t}`,e)}),!0)}static playButtonPress(){return this.playSE(s.game1.buttonPress)}},c=e=>Number.isFinite(e)&&e>0?e:0,d=({time:e,onFinish:t,started:n})=>{let a,l=c(e),[d,u]=(0,i.useState)(()=>({time:e,started:n,remainingTime:Math.ceil(l),isFinished:!1}));(d.time!==e||d.started!==n)&&u({time:e,started:n,remainingTime:Math.ceil(l),isFinished:!1});let h=n?d.remainingTime:Math.ceil(l),p=n&&d.isFinished,m=(0,i.useRef)(t),g=(0,i.useRef)(null),f=(0,i.useRef)(!1),x=(0,i.useRef)({time:e,started:n});(0,i.useEffect)(()=>{m.current=t},[t]);let b=(0,i.useCallback)(()=>{f.current||(f.current=!0,null!==g.current&&(window.clearInterval(g.current),g.current=null),u({time:e,started:!0,remainingTime:0,isFinished:!0}),m.current())},[e]);return(0,i.useEffect)(()=>{if((x.current.time!==e||!x.current.started&&n)&&(f.current=!1),x.current={time:e,started:n},!n||f.current)return;let t=c(e);if(0===t){let e=window.setTimeout(b,0);return()=>window.clearTimeout(e)}let r=Date.now()+1e3*t;return g.current=window.setInterval(()=>{let t=Math.max(0,Math.ceil((r-Date.now())/1e3));0===t?b():(u({time:e,started:!0,remainingTime:t,isFinished:!1}),o.playSE(s.game1.tikTok))},1e3),()=>{null!==g.current&&(window.clearInterval(g.current),g.current=null)}},[e,n,b]),(0,r.jsxs)("div",{className:"flex items-center gap-3",children:[(0,r.jsx)("time",{className:"font-mono text-2xl font-bold tabular-nums","aria-label":`${h} gi\xe2y c\xf2n lại`,children:(a=Math.floor(h/60),`${String(a).padStart(2,"0")}:${String(h%60).padStart(2,"0")}`)}),(0,r.jsx)("button",{type:"button",className:"rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50",onClick:()=>{o.playButtonPress(),b()},disabled:!n||p,children:"Kết thúc ngay"})]})};var u=e.i(88492),h=e.i(18834);let p=e=>{let{numberOfEdges:t,position:n,src:a,size:i,backgroundColor:l="lightgray",backgroundHoverColor:s="#f5da92",isFocused:o,borderColor:c="gray",borderHoverColor:d="orange",onClick:p,isError:m=!1}=e,g=Array.from({length:t},(e,n)=>{let r=2*Math.PI*n/t-Math.PI/2-Math.PI/t;return{x:50+50*Math.cos(r),y:50+50*Math.sin(r)}}),f=`polygon(${g.map(({x:e,y:t})=>`${e}% ${t}%`).join(", ")})`,x=g.map(({x:e,y:t})=>`${50+(e-50)*.96},${50+(t-50)*.96}`).join(" "),b={position:n?"absolute":"relative",left:n?.x??"unset",top:n?.y??"unset",width:i,height:i,"--cell-background-color":m?"#f90303":l??"white","--cell-background-hover-color":s??l??"white","--cell-border-color":c,"--cell-border-hover-color":d},v=a?`url("${a}")`:`url("${h.f.game1.unknown.src}")`;return(0,r.jsxs)("div",{className:u.default.cell,"data-focused":o,style:b,onClick:p,children:[(0,r.jsx)("div",{className:u.default.background,style:{position:"absolute",inset:0,backgroundImage:v,backgroundSize:.65*i,backgroundPosition:"center",backgroundRepeat:"no-repeat",clipPath:f,cursor:"pointer"}}),(0,r.jsx)("svg",{"aria-hidden":"true",className:u.default.border,viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},children:(0,r.jsx)("polygon",{points:x,fill:"none",strokeWidth:"2",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})})]})};var m=e.i(97053);let g=m.U.div.withConfig({displayName:"boardStyle__Wrapper",componentId:"sc-604e4d7c-0"})`
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex: 1;
`,f=m.U.div.withConfig({displayName:"boardStyle__RootPosition",componentId:"sc-604e4d7c-1"})`
  width: 0;
  height: 0;
  overflow: visible;
  position: relative;
`,x=m.U.div.withConfig({displayName:"boardStyle__LevelText",componentId:"sc-604e4d7c-2"})`
  position: fixed;
  top: 8px;
  left: 8px;
  font-size: 16px;
  font-weight: bold;
`,b=m.U.div.withConfig({displayName:"boardStyle__XuBalance",componentId:"sc-604e4d7c-3"})`
  position: absolute;
  top: max(12px, env(safe-area-inset-top));
  right: 12px;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  /* border: 1px solid rgba(255, 255, 255, 0.2); */
  /* border-radius: 9999px;
  background: rgba(15, 23, 42, 0.88);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.24); */
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
`,v=m.U.div.withConfig({displayName:"boardStyle__WrapperCountTime",componentId:"sc-604e4d7c-4"})`
  position: fixed;
  top: 12px;
  right: auto;
  left: auto;
`,w=m.U.button.withConfig({displayName:"boardStyle__ButtonConfirm",componentId:"sc-604e4d7c-5"})`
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
`,y=m.U.div.withConfig({displayName:"boardStyle__WrapperFooter",componentId:"sc-604e4d7c-6"})`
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
`,_=m.U.span.withConfig({displayName:"boardStyle__ButtonHome",componentId:"sc-604e4d7c-7"})`
  cursor: pointer;
  font-size: 18px;
`,C="game1",j=[{level:1,cells:3,options:6,polygonEdgeCount:6,src:h.f.game1.preview.game1Level1.src,reward:10,time:15,isUnlock:!0,cost:0},{level:2,cells:4,options:8,polygonEdgeCount:4,src:h.f.game1.preview.game1Level2.src,reward:20,time:15,isUnlock:!1,cost:50},{level:3,cells:5,options:10,polygonEdgeCount:5,src:h.f.game1.preview.game1Level3.src,reward:30,time:20,isUnlock:!1,cost:80},{level:4,cells:6,options:12,polygonEdgeCount:6,src:h.f.game1.preview.game1Level4.src,reward:40,time:25,isUnlock:!1,cost:120},{level:5,cells:7,options:14,polygonEdgeCount:6,src:h.f.game1.preview.game1Level5.src,reward:50,time:25,isUnlock:!1,cost:160},{level:6,cells:9,options:18,polygonEdgeCount:4,src:h.f.game1.preview.game1Level6.src,reward:70,time:30,isUnlock:!1,cost:250},{level:7,cells:12,options:22,polygonEdgeCount:4,src:h.f.game1.preview.game1Level7.src,reward:100,time:35,isUnlock:!1,cost:350},{level:8,cells:16,options:22,polygonEdgeCount:4,src:h.f.game1.preview.game1Level8.src,reward:200,time:40,isUnlock:!1,cost:700}],k=[{id:1,name:"Gấu",src:h.f.game1.animal.bear.src,cost:0},{id:2,name:"Mèo",src:h.f.game1.animal.cat.src,cost:0},{id:3,name:"Gà",src:h.f.game1.animal.chicken.src,cost:0},{id:4,name:"Chó",src:h.f.game1.animal.dog.src,cost:0},{id:5,name:"Ếch",src:h.f.game1.animal.frog.src,cost:0},{id:6,name:"Hamster",src:h.f.game1.animal.hamster.src,cost:0},{id:7,name:"Khỉ",src:h.f.game1.animal.monkey.src,cost:0},{id:8,name:"Gấu trúc",src:h.f.game1.animal.panda.src,cost:0},{id:9,name:"Heo",src:h.f.game1.animal.pig.src,cost:0},{id:10,name:"Thỏ",src:h.f.game1.animal.rabbit.src,cost:0},{id:11,name:"Hổ",src:h.f.game1.animal.tiger.src,cost:0},{id:12,name:"Chim cánh cụt",src:h.f.game1.animal.penguin.src,cost:100},{id:13,name:"Cua",src:h.f.game1.animal.crab.src,cost:100},{id:14,name:"Tôm hùm",src:h.f.game1.animal.lobster.src,cost:100},{id:15,name:"Mực",src:h.f.game1.animal.squid.src,cost:150},{id:16,name:"Cáo",src:h.f.game1.animal.fox.src,cost:150},{id:17,name:"Công",src:h.f.game1.animal.peacock.src,cost:150},{id:18,name:"Bướm",src:h.f.game1.animal.butterfly.src,cost:200},{id:19,name:"Hoa anh đào",src:h.f.game1.plant.cherryBlossom.src,cost:200},{id:20,name:"Lá phong",src:h.f.game1.plant.mapleLeaf.src,cost:200},{id:21,name:"Hoa tulip",src:h.f.game1.plant.tulip.src,cost:200},{id:22,name:"Cỏ bốn lá",src:h.f.game1.plant.fourLeafClover.src,cost:300}];var S=((t={}).WAIT_START="WAIT_START",t.PREVIEW="PREVIEW",t.PLAYING="PLAYING",t.FINISHED="FINISHED",t),N=e.i(38360),I=e.i(89751);let E=100*Math.sqrt(3)/2,P=(e,t)=>Array.from({length:e*t},(n,r)=>({x:(r%t-(t-1)/2)*72,y:(Math.floor(r/t)-(e-1)/2)*72})),M=()=>Array.from({length:6},(e,t)=>{let n=t*Math.PI/3;return{x:E*Math.sin(n),y:-E*Math.cos(n)}}),H=e=>{let{map:t,gameConfig:n,mainState:i,setMainState:l,setMap:s,handleMapSelect:c,enableSubmit:u,checkAnswer:h,listImagesAnswer:m,backToHome:C,showTrueAnswer:j,setShowTrueAnswer:k}=e,E=(e=>{let t;switch(e.level){case 1:t=[{x:0,y:0},{x:75,y:100*Math.sqrt(3)/4},{x:0,y:100*Math.sqrt(3)/2}];break;case 2:t=P(2,2);break;case 3:t=Array.from({length:5},(e,t)=>{let n=2*t*Math.PI/5-Math.PI/2;return{x:80*Math.cos(n),y:80*Math.sin(n)}});break;case 4:t=M();break;case 5:t=[{x:0,y:0},...M()];break;case 6:t=P(3,3);break;case 7:t=P(3,4);break;case 8:t=P(4,4);break;default:throw Error(`Unsupported game level: ${e.level}`)}if(t.length!==e.cells)throw Error(`Level ${e.level} has ${e.cells} configured cells, but its layout has ${t.length}.`);let n=Math.min(...t.map(({x:e})=>e)),r=Math.max(...t.map(({x:e})=>e)),a=Math.min(...t.map(({y:e})=>e)),i=Math.max(...t.map(({y:e})=>e)),l=(n+r)/2,s=(a+i)/2;return t.map(({x:e,y:t})=>({x:e-l-50,y:t-s-50}))})(n),H=(0,N.f)(e=>e.listCurrency.find(e=>e.id===I.O.XU));return(0,r.jsxs)(g,{children:[H&&(0,r.jsxs)(b,{"aria-label":`Số xu hiện c\xf3: ${new Intl.NumberFormat("vi-VN").format(H.balance)}`,title:"Số xu hiện có",children:[(0,r.jsx)(a.default,{src:H.src,alt:"",width:24,height:24}),(0,r.jsx)("span",{children:new Intl.NumberFormat("vi-VN").format(H.balance)})]}),(0,r.jsxs)(x,{children:[(0,r.jsx)(_,{onClick:()=>{o.playButtonPress(),k(!1),C()},children:"🏠"}),"Level: ",n.level]}),(0,r.jsx)(v,{children:(0,r.jsx)(d,{time:n.time,started:i===S.PREVIEW,onFinish:()=>{l(S.PLAYING),s(t.map(()=>({id:-1,name:"",src:null,cost:0})))}})}),(0,r.jsx)(f,{children:Array.from({length:n.cells},(e,a)=>(0,r.jsx)(p,{numberOfEdges:n.polygonEdgeCount,position:E[a],src:j?m[a].src:t[a]?.src??null,size:100,backgroundColor:"lightgray",backgroundHoverColor:"#f5da92",borderColor:"darkgray",borderHoverColor:"orange",isFocused:t[a]?.isFocused??!1,isError:t[a]?.isError??!1,onClick:()=>{c(a)}},a))}),(0,r.jsxs)(y,{children:[i===S.FINISHED&&(0,r.jsx)(w,{onClick:()=>{o.playButtonPress(),k(!j)},children:j?"Xem trả lời của bạn":"Xem Đáp án"}),(0,r.jsx)(w,{disabled:!u||i===S.PREVIEW,onClick:()=>{u&&(o.playButtonPress(),h())},children:i===S.FINISHED?"Ván mới":"Chấm điểm"})]})]})};var A=((n={}).PORTRAIT="portrait",n.LANDSCAPE="landscape",n);let B=m.U.div.withConfig({displayName:"ListOption__Wrapper",componentId:"sc-1e013eeb-0"})`
  display: flex;
  flex-direction: row;
  flex-wrap: ${e=>e.$orientation===A.LANDSCAPE?"wrap":"nowrap"};
  justify-content: flex-start;
  align-items: flex-start;
  align-content: flex-start;
  border-left: ${e=>e.$orientation===A.LANDSCAPE?"1px solid #ccc":"none"};
  border-top: ${e=>e.$orientation===A.LANDSCAPE?"none":"1px solid #ccc"};
  width: ${e=>e.$orientation===A.LANDSCAPE?"222px":"fit-content"};
  height: ${e=>e.$orientation===A.LANDSCAPE?"100vh":"102px"};
  overflow: auto;
  max-width: 90vw;
  margin: ${e=>e.$orientation===A.LANDSCAPE?0:"0 auto 8px auto"};
`,O=e=>{let{listImages:t,orientation:n,selectedOption:a,onOptionSelect:i}=e;return(0,r.jsx)(B,{$orientation:n,children:t.map((e,t)=>(0,r.jsx)(p,{numberOfEdges:4,position:null,src:e.src,size:100,backgroundColor:"lightgray",backgroundHoverColor:"#f5da92",borderColor:"darkgray",borderHoverColor:"orange",isFocused:e.id===a?.id,onClick:()=>i(e)},e.id))})};var $=e.i(30774);let U=m.U.div.withConfig({displayName:"popupManagerStyle__PopupManagerContainer",componentId:"sc-7db777d8-0"})`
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
`,W=m.U.div.withConfig({displayName:"popupManagerStyle__PopupContent",componentId:"sc-7db777d8-1"})`
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  margin-bottom: 50px;
`,L=m.U.button.withConfig({displayName:"popupManagerStyle__PopupCloseButton",componentId:"sc-7db777d8-2"})`
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
`,T=m.U.div.withConfig({displayName:"popupManagerStyle__PopupFooter",componentId:"sc-7db777d8-3"})`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-top: 20px;
  gap: 10px;
`,q=m.U.button.withConfig({displayName:"popupManagerStyle__ButtonOK",componentId:"sc-7db777d8-4"})`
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
`,R=m.U.button.withConfig({displayName:"popupManagerStyle__ButtonCancel",componentId:"sc-7db777d8-5"})`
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
`;class J{static instanceUIRef=null;static showPopup(e,t=null,n=null,r=null){J.instanceUIRef?.show&&J.instanceUIRef?.show(e,t,n,r)}static close(){J.instanceUIRef?.close&&J.instanceUIRef?.close()}}let F=()=>{let[e,t]=(0,i.useState)(!1),[n,a]=(0,i.useState)(null);return((0,i.useEffect)(()=>{let e={show:(e,n=null,r=null,i=null)=>{a({renderUI:e,onOK:n,onCancel:r,onClose:i}),t(!0)},close:()=>{a(null),t(!1)}};return J.instanceUIRef=e,()=>{J.instanceUIRef===e&&(J.instanceUIRef=null)}},[]),e)?(0,r.jsx)(U,{id:"PopupManager",children:(0,r.jsxs)(W,{children:[(0,r.jsx)(L,{onClick:()=>{n?.onClose&&n?.onClose(),a(null),t(!1)},children:"✖"}),n?.renderUI?.(),(()=>{if(!n?.onOK&&!n?.onCancel)return null;let e=+!!n?.onOK+ +!!n?.onCancel;return(0,r.jsxs)(T,{style:{justifyContent:1===e?"center":"space-between"},children:[n?.onCancel&&(0,r.jsx)(R,{onClick:n?.onCancel,children:"Cancel"}),n?.onOK&&(0,r.jsx)(q,{onClick:n?.onOK,children:"OK"})]})})()]})}):null},D=m.U.div.withConfig({displayName:"game1Style__PopupContent",componentId:"sc-96a326da-0"})`
  display: flex;
  flex-direction: column;
  width: 400px;
  max-width: 90vw;
`,K=m.U.p.withConfig({displayName:"game1Style__TextContent",componentId:"sc-96a326da-1"})`
  padding: 8px;
  font-weight: 600;
`,V=m.U.span.withConfig({displayName:"game1Style__RewardAmount",componentId:"sc-96a326da-2"})`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  vertical-align: middle;
`,G=m.U.div.withConfig({displayName:"game1Style__Row",componentId:"sc-96a326da-3"})`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
`,X=m.U.div.withConfig({displayName:"game1Style__ButtonRound",componentId:"sc-96a326da-4"})`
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
`;var z=e.i(71134),Y=e.i(6853),Q=e.i(2847);let Z=e=>Number.isFinite(e)?Math.min(Math.max(Math.floor(e),1),j.length):1;e.s(["default",0,()=>{let{level:e,setLevel:t,started:n,setStarted:l,orientation:c,minDimension:d,listImages:u,listImagesAnswer:p,selectedLevel:m,mainState:g,setMainState:f,map:x,setMap:b,selectedOption:v,handleOptionSelect:w,handleMapSelect:y,enableSubmit:_,checkAnswer:E,resetToNewGame:P,showTrueAnswer:M,setShowTrueAnswer:B}=(()=>{let[e,t]=(0,i.useState)(1),[n,l]=(0,i.useState)(!1),{orientation:c,minDimension:d}=(()=>{let[e,t]=i.default.useState("portrait"),n=(0,i.useRef)(0);return i.default.useEffect(()=>{let e=()=>{window.innerWidth>window.innerHeight?(n.current=window.innerHeight,t("landscape")):(n.current=window.innerWidth,t("portrait"))};return window.addEventListener("resize",e),e(),()=>{window.removeEventListener("resize",e)}},[]),{orientation:e,minDimension:n}})(),[u,p]=(0,i.useState)(S.WAIT_START),m=(0,i.useRef)([]),g=(0,i.useRef)([]),[f,x]=(0,i.useState)([]),b=j.find(t=>t.level===e),[v,w]=(0,i.useState)(1),y=(0,N.f)(e=>e.addXuToDatabase),_=(0,i.useRef)(!1);(0,i.useEffect)(()=>{var e,t;let n=(e=b.options,[...k].sort(()=>.5-Math.random()).slice(0,e));m.current=n,t=b.cells,g.current=[...n].sort(()=>.5-Math.random()).slice(0,t),x([...g.current])},[e,b,v]);let[C,I]=(0,i.useState)(!1),E=e=>{let t=!(e.findIndex(e=>-1===e.id)>=0);t!==C&&I(t)},[P,M]=(0,i.useState)(null),H=async e=>!_.current&&(_.current=!0,await y(e),!0),[A,B]=(0,i.useState)(!1),O=()=>{_.current=!1,l(!0),w(v+1),p(S.PREVIEW),B(!1)};return{level:e,setLevel:t,started:n,setStarted:l,orientation:c,minDimension:d,listImages:m,listImagesAnswer:g,selectedLevel:b,mainState:u,setMainState:p,map:f,setMap:x,selectedOption:P,handleOptionSelect:e=>{if(o.playButtonPress(),u!==S.PLAYING)return;let t=f.findIndex(e=>!0===e.isFocused);if(t>=0){let n=[...f];n[t]={...e},n[t].isFocused=!1,x(n),M(null),E(n)}else M({...e})},handleMapSelect:e=>{if(o.playButtonPress(),u===S.PLAYING)if(P){let t=[...f];t[e]={...P},t[e].isFocused=!1,x(t),M(null),E(t)}else{let t=f.map((t,n)=>({...t,isFocused:n===e&&!f[e].isFocused}));x(t),E(t)}},enableSubmit:C,checkAnswer:()=>{if(u===S.FINISHED)return void O();if(u!==S.PLAYING)return;let e=g.current,t=f.length===e.length&&f.every((t,n)=>t.id===e[n].id),n=[...f];for(let t=0;t<e.length;t++)n[t].isError=f[t].id!==e[t].id;if(x(n),p(S.FINISHED),t){o.playSE(s.game1.win),H(b.reward).then(e=>{e&&J.showPopup(()=>(0,r.jsxs)("div",{role:"status",children:[(0,r.jsx)("h2",{children:"Chính xác!"}),(0,r.jsxs)(K,{children:["Bạn đã hoàn thành thử thách và nhận được"," ",(0,r.jsxs)(V,{children:[b.reward," xu",(0,r.jsx)(a.default,{src:h.f.currency.xu,alt:"",width:24,height:24})]})]})]}),()=>J.close())}).catch(e=>{console.error("Không thể lưu phần thưởng xu:",e),J.showPopup(()=>(0,r.jsxs)(D,{role:"alert",children:[(0,r.jsx)("h2",{children:"Chưa lưu được phần thưởng"}),(0,r.jsx)(K,{children:"Bạn đã hoàn thành thử thách nhưng hệ thống chưa thể cộng xu. Vui lòng thử lại sau."})]}),()=>J.close())});return}o.playSE(s.game1.lose),J.showPopup(()=>(0,r.jsxs)(D,{role:"alert",children:[(0,r.jsx)("h2",{children:"Chưa chính xác"}),(0,r.jsx)(K,{children:"Hãy kiểm tra lại các ô và thử lại nhé."}),(0,r.jsx)("br",{}),(0,r.jsxs)(G,{children:[(0,r.jsx)(X,{onClick:()=>{o.playButtonPress(),J.close()},children:"Xem lại"}),(0,r.jsx)(X,{onClick:()=>{o.playButtonPress(),O(),J.close()},children:"Ván mới"})]})]}))},resetToNewGame:O,showTrueAnswer:A,setShowTrueAnswer:B}})(),U=(0,z.x)(e=>e.user),W=(0,N.f)(e=>e.fetchCurrencies),L=(0,N.f)(e=>e.listCurrency),{unlockedLevel:T,isLoading:q,error:R,unlockLevel:ee,isUnlocking:et}=((e,t)=>{let[n,a]=(0,i.useState)(null),[l,s]=(0,i.useState)(1),[o,c]=(0,i.useState)(null),[d,u]=(0,i.useState)(null),[h,p]=(0,i.useState)(null),m=e=>{p(e),e&&J.showPopup(()=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{children:"Thông báo"}),(0,r.jsx)("br",{}),(0,r.jsx)("p",{children:e})]}),()=>{J.close()})},[g,f]=(0,i.useState)(!1),x=(0,i.useRef)(!1),b=(0,N.f)(e=>e.addXuToDatabase),v=(0,N.f)(e=>e.subtractXuFromDatabase);(0,i.useEffect)(()=>{let t=!0;return e?((async()=>{try{let{data:n,error:r}=await Q.f.from("user_game_progress").select("id, user_id, game_code, unlocked_level, unlocked_items, unlocked_badges").eq("user_id",e).eq("game_code",C).maybeSingle();if(r)throw r;if(!t)return;a(n),s(n?Z(n.unlocked_level):1),u(null),c(e)}catch(n){if(console.error("Không thể tải tiến trình game1:",n),!t)return;a(null),s(1),u(n instanceof Error?n.message:"Không thể tải tiến trình game1. Vui lòng thử lại sau."),c(e)}})(),()=>{t=!1}):()=>{t=!1}},[e]);let w=!!e&&o===e,y=async r=>{if(x.current)return!1;if(!e||!w)return m("Vui lòng đăng nhập để mở khóa level."),!1;if(d)return m("Không thể xác minh tiến trình hiện tại. Vui lòng tải lại trang."),!1;if(r<=l||r!==l+1)return!1;let i=j.find(e=>e.level===r);if(!i||!Number.isFinite(i.cost)||i.cost<=0)return m("Không thể xác định chi phí mở khóa level này."),!1;let o=i.cost;if(o>(t.find(e=>e.id===I.O.XU)?.balance??0))return m("Bạn không đủ số xu để mở khóa."),!1;x.current=!0,f(!0),m(null);let c=!1;try{await v(o),c=!0;let t=n?Q.f.from("user_game_progress").update({unlocked_level:r}).eq("id",n.id).eq("user_id",e).eq("game_code",C).eq("unlocked_level",l).select("id, user_id, game_code, unlocked_level, unlocked_items, unlocked_badges").single():Q.f.from("user_game_progress").insert({user_id:e,game_code:C,unlocked_level:r,unlocked_items:[],unlocked_badges:[]}).select("id, user_id, game_code, unlocked_level, unlocked_items, unlocked_badges").single(),{data:i,error:d}=await t;if(d)throw d;if(!i)throw Error("Supabase không trả về tiến trình game đã cập nhật.");return a(i),s(Z(i.unlocked_level)),!0}catch(t){if(console.error("Không thể mở khóa level game1:",t),c)try{await b(o)}catch(e){return console.error("Không thể hoàn xu sau khi mở khóa thất bại:",e),m("Không thể lưu tiến trình và hoàn xu tự động cũng thất bại. Vui lòng liên hệ hỗ trợ."),!1}let e="object"==typeof t&&null!==t&&"message"in t&&"string"==typeof t.message?t.message:"";return m(e.toLowerCase().includes("insufficient")?"Bạn không đủ số xu để mở khóa.":"Không thể mở khóa level lúc này. Vui lòng thử lại."),!1}finally{x.current=!1,f(!1)}};return{progress:w?n:null,unlockedLevel:w?l:1,isLoading:!!e&&!w,error:w?d:null,unlockLevel:y,unlockError:h,isUnlocking:g}})(U?.id,L);return((0,i.useEffect)(()=>{U?.id&&W().catch(e=>{console.error("Không thể tải dữ liệu tiền của user:",e)})},[W,U?.id]),n)?(0,r.jsxs)("main",{className:$.default.gameScreen,style:{flexDirection:c===A.LANDSCAPE?"row":"column"},children:[(0,r.jsx)(H,{map:x,listImagesAnswer:p?.current??[],gameConfig:m,mainState:g,setMainState:f,setMap:b,handleMapSelect:y,enableSubmit:_,checkAnswer:E,backToHome:()=>{l(!1),f(S.WAIT_START)},showTrueAnswer:M,setShowTrueAnswer:B}),(0,r.jsx)(O,{listImages:u.current,orientation:c,selectedOption:v,onOptionSelect:w}),(0,r.jsx)(F,{})]}):(0,r.jsxs)("main",{className:$.default.page,children:[(0,r.jsxs)("header",{className:$.default.header,children:[(0,r.jsxs)("span",{className:$.default.eyebrow,children:[C.toUpperCase()," · TRÍ NHỚ HÌNH ẢNH"]}),(0,r.jsx)("h1",{children:"Sẵn sàng thử thách?"}),(0,r.jsx)("p",{children:"Chọn level và khám phá những vật phẩm có thể xuất hiện trên bàn chơi."}),(0,r.jsx)(Y.f,{user:U,fixed:!0,listCurrency:L.filter(e=>e.id===I.O.XU)})]}),(0,r.jsxs)("div",{className:$.default.content,children:[(0,r.jsxs)("div",{className:$.default.levelColumn,children:[(0,r.jsxs)("section",{className:$.default.panel,"aria-labelledby":"level-heading",children:[(0,r.jsxs)("div",{className:$.default.sectionHeading,children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{id:"level-heading",children:"Chọn level"}),(0,r.jsx)("p",{children:q?"Đang tải tiến trình...":`Đ\xe3 mở kh\xf3a tới level ${T}`})]}),(0,r.jsxs)("span",{className:$.default.countBadge,children:[j.length," LEVEL"]})]}),R&&(0,r.jsxs)("p",{className:$.default.progressError,role:"alert",children:["Không thể tải tiến trình game: ",R]}),(0,r.jsx)("div",{className:$.default.levelGrid,children:j.map(n=>(0,r.jsxs)("button",{type:"button",disabled:q||et||!!R&&n.level>T||n.level>T&&(!U?.id||n.level>T+1),className:`${$.default.levelButton} ${e===n.level?$.default.selectedLevel:""}`,"aria-pressed":e===n.level,onClick:()=>{n.level<=T?t(n.level):ee(n.level).then(e=>{e&&t(n.level)})},style:{background:n.level>T+1?"#e1e1e1":""},children:[n.level<=T&&(0,r.jsx)("span",{className:$.default.levelNumber,children:String(n.level).padStart(2,"0")}),(0,r.jsxs)("span",{className:$.default.levelDetails,children:[(0,r.jsxs)("strong",{children:["Level ",n.level]}),(0,r.jsx)("small",{children:n.level<=T?`${n.cells} \xf4`:n.level===T+1?`Mở kh\xf3a \xb7 ${n.cost} xu`:"Chưa mở khóa"})]})]},n.level))})]}),(0,r.jsxs)("section",{className:`${$.default.panel} ${$.default.previewPanel}`,"aria-labelledby":"preview-heading",children:[(0,r.jsxs)("div",{className:$.default.previewHeading,children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("span",{className:$.default.panelEyebrow,children:"BẢN XEM TRƯỚC"}),(0,r.jsx)("h2",{id:"preview-heading",children:"Bố trí bàn chơi"})]}),(0,r.jsxs)("div",{className:$.default.reward,children:[(0,r.jsx)("span",{children:"THƯỞNG"}),(0,r.jsxs)("strong",{children:["+",m.reward," ",(0,r.jsx)("small",{children:"xu"})]})]})]}),(0,r.jsx)("div",{className:$.default.previewBoard,role:"img","aria-label":`B\xe0n chơi level ${m.level} gồm ${m.cells} \xf4`,children:(0,r.jsx)(a.default,{className:$.default.previewImage,src:m.src,alt:"",width:340,height:190})}),(0,r.jsxs)("p",{className:$.default.previewCaption,children:["Level ",m.level," ",(0,r.jsx)("span",{children:"·"})," ",m.cells," ô trên bàn"]})]})]}),(0,r.jsxs)("section",{className:`${$.default.panel} ${$.default.itemsPanel}`,"aria-labelledby":"items-heading",children:[(0,r.jsxs)("div",{className:$.default.sectionHeading,children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{id:"items-heading",children:"Vật phẩm trong game"}),(0,r.jsx)("p",{children:"Các hình ảnh có thể xuất hiện"})]}),(0,r.jsxs)("span",{className:$.default.countBadge,children:[k.length," ITEM"]})]}),(0,r.jsx)("ul",{className:$.default.itemGrid,children:k.map(e=>(0,r.jsxs)("li",{className:$.default.itemCard,children:[(0,r.jsx)("div",{className:$.default.itemImage,children:(0,r.jsx)(a.default,{src:e.src??h.f.game1.unknown,alt:e.name,width:64,height:64})}),(0,r.jsx)("span",{className:$.default.itemName,children:e.name}),(0,r.jsx)("span",{className:0===e.cost?$.default.freeCost:$.default.itemCost,children:0===e.cost?"Miễn phí":`${e.cost} xu`})]},e.id))})]})]}),(0,r.jsxs)("footer",{className:$.default.footer,children:[(0,r.jsxs)("span",{children:["Đã chọn: ",(0,r.jsxs)("strong",{children:["Level ",m.level]})]}),(0,r.jsx)("button",{className:$.default.startButton,type:"button",disabled:q||et,onClick:P,children:"Bắt đầu chơi"})]}),(0,r.jsx)(F,{})]})}],52023)}]);