(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,96230,e=>{e.q("/brain-game/_next/static/media/avatar.2294qju1jlc7o.jpg")},94562,e=>{e.q("/brain-game/_next/static/media/gem-mini.3pb9937yrlvou.png")},86496,e=>{e.q("/brain-game/_next/static/media/gold-mini.1bj28x346dszr.png")},87574,e=>{e.q("/brain-game/_next/static/media/xu-mini.17y0fg2izoyki.png")},175,e=>{e.q("/brain-game/_next/static/media/demo1.0g_-ycdgtxpzp.png")},3687,e=>{e.q("/brain-game/_next/static/media/bear.27f7c3_ewd59m.png")},15734,e=>{e.q("/brain-game/_next/static/media/butterfly.0txmcyu3qvauh.png")},54862,e=>{e.q("/brain-game/_next/static/media/cat.11g9atl52vw4b.png")},10782,e=>{e.q("/brain-game/_next/static/media/chicken.1rt2daosv25kg.png")},47756,e=>{e.q("/brain-game/_next/static/media/crab.3u078ea924zu6.png")},66971,e=>{e.q("/brain-game/_next/static/media/dog.1z2ryfiarsh6d.png")},37708,e=>{e.q("/brain-game/_next/static/media/fox.3-3hp-leaw_rj.png")},63408,e=>{e.q("/brain-game/_next/static/media/frog.2acz-g2rjc_xf.png")},82456,e=>{e.q("/brain-game/_next/static/media/hamster.16prp905grh5c.png")},33247,e=>{e.q("/brain-game/_next/static/media/lobster.16hzo0eozujf-.png")},84898,e=>{e.q("/brain-game/_next/static/media/monkey.3_okp8sq3-wm8.png")},28538,e=>{e.q("/brain-game/_next/static/media/panda.3j1cfef1x83my.png")},48934,e=>{e.q("/brain-game/_next/static/media/peacock.33hdi-c1-orlc.png")},18107,e=>{e.q("/brain-game/_next/static/media/penguin.2u4ilzx0xu_pg.png")},50538,e=>{e.q("/brain-game/_next/static/media/pig.3nlzufm9yobi8.png")},13608,e=>{e.q("/brain-game/_next/static/media/rabbit.1i74u094styh3.png")},71090,e=>{e.q("/brain-game/_next/static/media/squid.0oqnuzjorthxq.png")},41357,e=>{e.q("/brain-game/_next/static/media/tiger.2xr-1doe58kmz.png")},35066,e=>{e.q("/brain-game/_next/static/media/unknown.2y4l6iq9dxagy.png")},33322,e=>{e.q("/brain-game/_next/static/media/cherry-blossom.2_184olbwy9zn.png")},59423,e=>{e.q("/brain-game/_next/static/media/four-leaf-clover.343i6_4g56dec.png")},12088,e=>{e.q("/brain-game/_next/static/media/maple-leaf.1siiz9pymgr4v.png")},76981,e=>{e.q("/brain-game/_next/static/media/tulip.0r6q69ywqy_uo.png")},73354,e=>{e.q("/brain-game/_next/static/media/level1.06d0x1cpeao48.png")},38236,e=>{e.q("/brain-game/_next/static/media/level2.2iq61468t64or.png")},20969,e=>{e.q("/brain-game/_next/static/media/level3.0rwl94mlhe12l.png")},35935,e=>{e.q("/brain-game/_next/static/media/level4.05xbz5ukp_x48.png")},21582,e=>{e.q("/brain-game/_next/static/media/level5.1odoyfr38jukb.png")},84280,e=>{e.q("/brain-game/_next/static/media/level6.2v9m6r-vhcbz8.png")},52082,e=>{e.q("/brain-game/_next/static/media/level7.20w4xfjz6_2-q.png")},76400,e=>{e.q("/brain-game/_next/static/media/level8.1rtykucfnqt27.png")},6853,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(2847),i=e.i(18566),a=e.i(73125),o=e.i(71134),s=e.i(18834),l=e.i(25164),c=e.i(77403),u=e.i(38360),d=e.i(89751);e.s(["f",0,e=>{let{user:g,fixed:p,listCurrency:m}=e,f=(0,u.f)(e=>e.listCurrency),b=(0,u.f)(e=>e.fetchCurrencies),h=m??f,[x,y]=r.default.useState(!1),_=(0,i.useRouter)(),[v,w]=r.default.useState(!1),C=(0,r.useRef)(null),q=(0,r.useRef)(null);q.current={user:g},(0,r.useEffect)(()=>{g?.id&&b().catch(e=>{console.error("Không thể tải dữ liệu tiền của user:",e)})},[b,g?.id]),(0,r.useEffect)(()=>{o.V&&setTimeout(()=>{let e=!!n.f.auth.getSession();q.current?.user&&e||(console.log("User is not logged in. Redirecting to login page..."),y(!0))},1e3)},[o.V]),(0,r.useEffect)(()=>{let e=e=>{C.current&&!C.current.contains(e.target)&&w(!1)};return document.addEventListener("mousedown",e),()=>{document.removeEventListener("mousedown",e)}},[]);let I=async()=>{w(!1);try{await n.f.auth.signOut()}catch(e){console.error("Logout error:",e)}finally{o.x.getState().clearUser(),_.push("/login")}},j=()=>{let e=window.location.href;e.includes("login")||e.includes("register")||localStorage.setItem("redirectAfterLogin",e)};if(c.k)return null;if(x)return(0,t.jsx)(a.y,{children:(0,t.jsxs)(a.S,{role:"alert",children:[(0,t.jsx)(a.g,{children:"Bạn cần đăng nhập để sử dụng trang?"}),(0,t.jsxs)(a.k,{children:[(0,t.jsx)(a.I,{type:"button",$secondary:!0,onClick:()=>{j(),_.push("/register")},children:"Đăng ký"}),(0,t.jsx)(a.I,{type:"button",onClick:()=>{j(),_.push("/login")},children:"Đăng nhập"})]})]})});let S=(0,t.jsxs)("div",{ref:C,style:{position:"relative"},children:[(0,t.jsxs)(a.U,{children:[h.length>0&&(0,t.jsx)(a.f,{"aria-label":"Số dư tiền trong game",children:h.map(e=>{let r=d.B.find(t=>t.id===e.id),n=r?.currency_name??`Loại tiền ${e.id}`;return(0,t.jsxs)(a.n,{"aria-label":`${n}: ${e.balance}`,title:`${n}: ${e.balance}`,children:[(0,t.jsx)(l.default,{src:e.src,alt:"",width:26,height:26}),(0,t.jsx)("span",{children:new Intl.NumberFormat("vi-VN").format(e.balance)})]},e.id)})}),(0,t.jsx)(a.P,{role:"button",tabIndex:0,onClick:()=>w(e=>!e),onKeyDown:e=>{("Enter"===e.key||" "===e.key)&&(e.preventDefault(),w(e=>!e))},children:(0,t.jsx)(l.default,{src:g?.avatarUrl?g.avatarUrl+"?timestamp="+Date.now():s.f.avatarDefault,alt:"User Avatar",width:42,height:42,style:{borderRadius:"50%"}})})]}),v&&(0,t.jsxs)(a._,{children:[(0,t.jsx)(a.C,{type:"button",onClick:()=>{w(!1),_.push("/")},children:"Home"}),(0,t.jsx)(a.C,{type:"button",onClick:()=>{w(!1),_.push("/profile")},children:"Profile"}),(0,t.jsx)(a.C,{type:"button",onClick:I,children:"Logout"})]})]});return p?(0,t.jsx)(a.T,{children:S}):S}])},73125,e=>{"use strict";var t=e.i(97053);let r=t.U.div.withConfig({displayName:"userInfoStyle__UserInfoContent",componentId:"sc-d698a91b-0"})`
  display: flex;
  align-items: center;
  gap: 8px;
`,n=t.U.div.withConfig({displayName:"userInfoStyle__UserInfoContainer",componentId:"sc-d698a91b-1"})`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.35);
  cursor: pointer;
`,i=t.U.div.withConfig({displayName:"userInfoStyle__CurrencyList",componentId:"sc-d698a91b-2"})`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  /* border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.82);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.2); */
  color: #000;
`,a=t.U.div.withConfig({displayName:"userInfoStyle__CurrencyItem",componentId:"sc-d698a91b-3"})`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
`,o=t.U.div.withConfig({displayName:"userInfoStyle__FixedContainer",componentId:"sc-d698a91b-4"})`
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`,s=t.U.div.withConfig({displayName:"userInfoStyle__DarkBackground",componentId:"sc-d698a91b-5"})`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
`,l=t.U.div.withConfig({displayName:"userInfoStyle__AuthPrompt",componentId:"sc-d698a91b-6"})`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 280px;
  max-width: 360px;
  padding: 18px 20px;
  border: 1px solid rgba(148, 163, 184, 0.4);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.14);
`,c=t.U.p.withConfig({displayName:"userInfoStyle__AuthPromptTitle",componentId:"sc-d698a91b-7"})`
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  font-weight: 600;
  color: #0f172a;
`,u=t.U.div.withConfig({displayName:"userInfoStyle__AuthPromptActions",componentId:"sc-d698a91b-8"})`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
`,d=t.U.button.withConfig({displayName:"userInfoStyle__AuthPromptButton",componentId:"sc-d698a91b-9"})`
  border: none;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
  background: ${({$secondary:e})=>e?"#e2e8f0":"linear-gradient(135deg, #2563eb, #1d4ed8)"};
  color: ${({$secondary:e})=>e?"#0f172a":"#fff"};

  &:hover {
    transform: translateY(-1px);
    opacity: 0.96;
  }
`,g=t.U.div.withConfig({displayName:"userInfoStyle__UserMenu",componentId:"sc-d698a91b-10"})`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 180px;
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-radius: 14px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16);
  overflow: hidden;
  z-index: 10;
`,p=t.U.button.withConfig({displayName:"userInfoStyle__UserMenuItem",componentId:"sc-d698a91b-11"})`
  width: 100%;
  border: none;
  background: transparent;
  color: #0f172a;
  text-align: left;
  padding: 12px 14px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #f1f5f9;
  }

  &:not(:last-child) {
    border-bottom: 1px solid rgba(148, 163, 184, 0.25);
  }
`;e.s(["S",0,l,"k",0,u,"I",0,d,"g",0,c,"n",0,a,"f",0,i,"y",0,s,"T",0,o,"P",0,n,"U",0,r,"_",0,g,"C",0,p])},77403,e=>{"use strict";let t="brain-game",r=`https://thanhnguyenha.github.io/${t}`;e.s(["k",0,!1,"s",0,t,"A",0,r])},18581,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return i}});let n=e.r(71645);function i(e,t){let r=(0,n.useRef)(null),i=(0,n.useRef)(null);return(0,n.useCallback)(n=>{if(null===n){let e=r.current;e&&(r.current=null,e());let t=i.current;t&&(i.current=null,t())}else e&&(r.current=a(e,n)),t&&(i.current=a(t,n))},[e,t])}function a(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},38360,89751,e=>{"use strict";var t,r=e.i(68834),n=e.i(79473),i=e.i(18834);let a=[{id:1,currency_code:"Xu",currency_name:"Xu",src:i.f.currency.xu.src},{id:2,currency_code:"Gold",currency_name:"Vàng",src:i.f.currency.gold.src},{id:3,currency_code:"Gem",currency_name:"Ngọc",src:i.f.currency.gem.src}];var o=((t={})[t.XU=1]="XU",t[t.GOLD=2]="GOLD",t[t.GEM=3]="GEM",t);e.s(["O",()=>o,"B",0,a],89751);var s=e.i(2847);let l=(0,r.f)()((0,n.f)((e,t)=>({listCurrency:a.map(({id:e,src:t})=>({id:e,balance:0,src:t})),setListCurrency:t=>e({listCurrency:t}),fetchCurrencies:async()=>{let{data:t,error:r}=await s.f.auth.getUser();if(r)throw r;if(!t.user)throw Error("Người dùng chưa đăng nhập Supabase.");let{data:n,error:i}=await s.f.from("user_game_currencies").select("currency_id, balance").eq("user_id",t.user.id);if(i)throw i;e({listCurrency:a.map(({id:e,src:t})=>({id:e,balance:n?.find(t=>t.currency_id===e)?.balance??0,src:t}))})},addXuToDatabase:async t=>{if(!Number.isFinite(t)||t<=0)throw Error("Số xu cần cộng phải là số dương hợp lệ.");let{data:r,error:n}=await s.f.rpc("change_user_currency",{p_currency_code:"Xu",p_amount:t});if(n)throw n;if("number"!=typeof r||!Number.isFinite(r))throw Error("Supabase không trả về số dư xu hợp lệ.");e(e=>({listCurrency:e.listCurrency.map(e=>e.id===o.XU?{...e,balance:r}:e)}))},subtractXuFromDatabase:async t=>{if(!Number.isFinite(t)||t<=0)throw Error("Số xu cần trừ phải là số dương hợp lệ.");let{data:r,error:n}=await s.f.rpc("change_user_currency",{p_currency_code:"Xu",p_amount:-t});if(n)throw n;if("number"!=typeof r||!Number.isFinite(r)||r<0)throw Error("Supabase không trả về số dư xu hợp lệ.");return e(e=>({listCurrency:e.listCurrency.map(e=>e.id===o.XU?{...e,balance:r}:e)})),r},setCurrency:(r,n)=>!!Number.isFinite(n)&&!(n<0)&&!!t().listCurrency.find(e=>e.id===r)&&(e(e=>({listCurrency:e.listCurrency.map(e=>e.id===r?{...e,balance:n}:e)})),!0),addCurrency:(r,n)=>!!Number.isFinite(n)&&!(n<0)&&!!t().listCurrency.find(e=>e.id===r)&&(e(e=>({listCurrency:e.listCurrency.map(e=>e.id===r?{...e,balance:e.balance+n}:e)})),!0),subCurrency:(r,n)=>{if(!Number.isFinite(n)||n<0)return!1;let i=t().listCurrency.find(e=>e.id===r);return!!i&&!(i.balance<n)&&(e(e=>({listCurrency:e.listCurrency.map(e=>e.id===r?{...e,balance:e.balance-n}:e)})),!0)}}),{name:"currency-storage",onRehydrateStorage:()=>()=>{}}));e.s(["f",0,l],38360)},71134,68834,79473,e=>{"use strict";var t=e.i(71645);let r=e=>{let t,r=new Set,n=(e,n)=>{let i="function"==typeof e?e(t):e;if(!Object.is(i,t)){let e=t;t=(null!=n?n:"object"!=typeof i||null===i)?i:Object.assign({},t,i),r.forEach(r=>r(t,e))}},i=()=>t,a={setState:n,getState:i,getInitialState:()=>o,subscribe:e=>(r.add(e),()=>r.delete(e))},o=t=e(n,i,a);return a},n=e=>{let n=e?r(e):r,i=e=>(function(e,r=e=>e){let n=t.default.useSyncExternalStore(e.subscribe,t.default.useCallback(()=>r(e.getState()),[e,r]),()=>r(e.getInitialState()));return t.default.useDebugValue(n),n})(n,e);return Object.assign(i,n),i},i=e=>e?n(e):n;e.s(["f",0,i],68834);let a=e=>"function"==typeof(null==e?void 0:e.then),o=e=>t=>{try{let r=e(t);return a(r)?r:{then(e){return e?o(e)(r):this}}}catch(e){return{then(t,r){return r?o(r)(e):this}}}},s=(e,t)=>(r,n,i)=>{let s,l={storage:function(e){let t;try{t=e()}catch(e){return}return{getItem:e=>{var r;let n=e=>null===e?null:JSON.parse(e,void 0),i=null!=(r=t.getItem(e))?r:null;return a(i)?i.then(n):n(i)},setItem:(e,r)=>t.setItem(e,JSON.stringify(r,void 0)),removeItem:e=>t.removeItem(e)}}(()=>window.localStorage),partialize:e=>e,version:0,merge:(e,t)=>({...t,...e}),...t},c=!1,u=0,d=new Set,g=new Set,p=l.storage;if(!p)return e((...e)=>{console.warn(`[zustand persist middleware] Unable to update item '${l.name}', the given storage is currently unavailable.`),r(...e)},n,i);let m=()=>{let e=l.partialize({...n()});return p.setItem(l.name,{state:e,version:l.version})},f=i.setState;i.setState=(...e)=>(f(...e),m());let b=e((...e)=>(r(...e),m()),n,i);i.getInitialState=()=>b;let h=()=>{var e,t;if(!p)return;let i=++u;c=!1,d.forEach(e=>{var t;return e(null!=(t=n())?t:b)});let f=(null==(t=l.onRehydrateStorage)?void 0:t.call(l,null!=(e=n())?e:b))||void 0;return o(p.getItem.bind(p))(l.name).then(e=>{if(e)if("number"!=typeof e.version||e.version===l.version)return[!1,e.state];else{if(l.migrate){let t=l.migrate(e.state,e.version);return a(t)?t.then(e=>[!0,e]):[!0,t]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}return[!1,void 0]}).then(e=>{var t;if(i!==u)return;let[a,o]=e;if(r(s=l.merge(o,null!=(t=n())?t:b),!0),a)return m()}).then(()=>{i===u&&(null==f||f(n(),void 0),s=n(),c=!0,g.forEach(e=>e(s)))}).then(()=>void 0,e=>{i===u&&(null==f||f(void 0,e))})};return i.persist={setOptions:e=>{l={...l,...e},e.storage&&(p=e.storage)},clearStorage:()=>{++u,null==p||p.removeItem(l.name)},getOptions:()=>l,rehydrate:()=>{try{return Promise.resolve(h())}catch(e){return Promise.reject(e)}},hasHydrated:()=>c,onHydrate:e=>(d.add(e),()=>{d.delete(e)}),onFinishHydration:e=>(g.add(e),()=>{g.delete(e)})},l.skipHydration||h(),s||b};e.s(["f",0,s],79473);let l=!1,c=i()(s((e,t)=>({user:null,isHydrated:!1,setUser:t=>e({user:t}),clearUser:()=>e({user:null}),isLoggedIn:()=>!!t().user}),{name:"user-storage",onRehydrateStorage:()=>(e,t)=>{l=!0}}));e.s(["V",()=>l,"x",0,c],71134)}]);