var ToraNative=(()=>{var Ah=Object.defineProperty;var T0=Object.getOwnPropertyDescriptor;var E0=Object.getOwnPropertyNames;var A0=Object.prototype.hasOwnProperty;var I0=(n,e)=>{for(var t in e)Ah(n,t,{get:e[t],enumerable:!0})},C0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of E0(e))!A0.call(n,r)&&r!==t&&Ah(n,r,{get:()=>e[r],enumerable:!(i=T0(e,r))||i.enumerable});return n};var R0=n=>C0(Ah({},"__esModule",{value:!0}),n);var HM={};I0(HM,{computeSafeArea:()=>xf,createNetworkBridge:()=>a0,layoutStandardText:()=>o0,mountNative:()=>GM});var Uf=function(n,e){if(!n)throw Error(e)},ds=function(){return[1,0,0,1,0,0]};function Ih(n){return Uf(Array.isArray(n)&&n.length===6&&n.every(Number.isFinite),"E_SCENE_MATRIX"),n}function wa(n,e){return Ih(n),Ih(e),[n[0]*e[0]+n[2]*e[1],n[1]*e[0]+n[3]*e[1],n[0]*e[2]+n[2]*e[3],n[1]*e[2]+n[3]*e[3],n[0]*e[4]+n[2]*e[5]+n[4],n[1]*e[4]+n[3]*e[5]+n[5]]}function Ls(n){Ih(n);var e=n[0]*n[3]-n[1]*n[2];return Uf(Math.abs(e)>1e-12,"E_SCENE_SINGULAR_TRANSFORM"),[n[3]/e,-n[1]/e,-n[2]/e,n[0]/e,(n[2]*n[5]-n[3]*n[4])/e,(n[1]*n[4]-n[0]*n[5])/e]}var Rh=function(){return Rh=Object.assign||function(n){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])}return n},Rh.apply(this,arguments)},Gr=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},ra=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))},Ch=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")};function Ff(n){var e=n.rows,t=n.columns,i=n.seed,r=n.slots,s=n.paint,a=n.onEvent,o=r.map(function(ae){return ae.group}),c=ra([],Gr(new Set(o)),!1),l=ra([],Gr(o),!1),u=i,p="idle",h=0,m,x,b=[],g=[],v=0,I=0,w=0,d,S,A=function(ae,_e){return ae*t+_e},P=function(ae){return Math.floor(ae/t)},M=function(ae){return ae%t},R=function(){return u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296};function U(ae){for(var _e=new Set,ze=0;ze<e;ze++)for(var q=0;q<t;q++){var ie=A(ze,q),Ae=ae[ie];if(q+2<t&&Ae===ae[ie+1]&&Ae===ae[ie+2])for(var Le=0;Le<3;Le++)_e.add(ie+Le);if(ze+2<e&&Ae===ae[ie+t]&&Ae===ae[ie+t*2])for(var Le=0;Le<3;Le++)_e.add(ie+t*Le)}return ra([],Gr(_e),!1)}function E(ae,_e){var ze;if(l[ae]===l[_e])return!1;var q=ra([],Gr(l),!1);return ze=Gr([q[_e],q[ae]],2),q[ae]=ze[0],q[_e]=ze[1],U(q).some(function(ie){return ie===ae||ie===_e})}function V(){for(var ae=[],_e=0;_e<l.length;_e++)M(_e)+1<t&&E(_e,_e+1)&&ae.push({from:r[_e].id,to:r[_e+1].id}),P(_e)+1<e&&E(_e,_e+t)&&ae.push({from:r[_e].id,to:r[_e+t].id});return ae}function L(){for(var ae=0;ae<64;ae++){l=[];for(var _e=function(q){var ie=c.filter(function(Ae){return!(M(q)>=2&&l[q-1]===Ae&&l[q-2]===Ae)&&!(P(q)>=2&&l[q-t]===Ae&&l[q-t*2]===Ae)});l.push(ie[Math.floor(R()*ie.length)])},ze=0;ze<r.length;ze++)_e(ze);if(V().length)return}l=r.map(function(q,ie){return c[(P(ie)*2+M(ie))%3]}),l[0]=c[0],l[1]=c[1],l[2]=c[0],l[t+1]=c[0]}function y(){for(var ae=0;ae<r.length;ae++)s(ae,l[ae],{})}function D(){u=i,l=ra([],Gr(o),!1),p="idle",h=0,m=void 0,x=void 0,b=[],g=[],v=0,I=0,w=0,d=void 0,S=void 0,(U(l).length||!V().length)&&L(),y()}function k(ae,_e){if(p!=="idle")return!1;var ze=r.findIndex(function(ie){return ie.id===ae}),q=r.findIndex(function(ie){return ie.id===_e});return ze<0||q<0||Math.abs(P(ze)-P(q))+Math.abs(M(ze)-M(q))!==1?!1:(m=void 0,d=void 0,y(),x=[ze,q],p="swap",h=0,!0)}function Z(ae){if(p==="idle"){if(m===ae){m=void 0;return}if(!(m&&k(m,ae)))return m=ae,m}}function X(){b=U(l),w+=b.length,S={group:l[b[0]],from:r[b[0]].id,count:b.length},a("matchClear"),p="clear",h=0}function G(){var ae=new Set(b),_e=ra([],Gr(l),!1);g=[];for(var ze=0;ze<t;ze++){for(var q=[],ie=e-1;ie>=0;ie--)ae.has(A(ie,ze))||q.push(A(ie,ze));for(var Ae=0,ie=e-1;ie>=0;ie--){var Le=A(ie,ze),Ce=q[e-1-ie];Ce!==void 0?(_e[Le]=l[Ce],g.push({cell:Le,from:Ce,offsetRows:0})):(_e[Le]=c[Math.floor(R()*c.length)],g.push({cell:Le,from:Le,offsetRows:-(ie+1+Ae++)}))}}l=_e,p="fall",h=0}function H(){if(U(l).length&&v<3){v++,X();return}(U(l).length||!V().length)&&L(),y(),p="idle",h=0,x=void 0,b=[],g=[],I++,a("validMatch")}function W(ae){var _e,ze,q,ie,Ae,Le,Ce;if(p==="idle"){if(d){d.elapsed+=ae;var nt=1+.065*Math.sin(Math.min(1,d.elapsed/.8)*Math.PI*4),Ft=function(Be){s(r.findIndex(function(Ve){return Ve.id===Be}),l[r.findIndex(function(Ve){return Ve.id===Be})],{scale:nt})};try{for(var lt=Ch(d.ids),_t=lt.next();!_t.done;_t=lt.next()){var Xt=_t.value;Ft(Xt)}}catch(Be){_e={error:Be}}finally{try{_t&&!_t.done&&(ze=lt.return)&&ze.call(lt)}finally{if(_e)throw _e.error}}d.elapsed>=.8&&(d=void 0,y())}return}if(h+=ae,p==="swap"||p==="reverse"){var ke=Math.min(1,h/.14),mt=ke*ke*(3-2*ke),It=Gr(x,2),pn=It[0],Pt=It[1];if(s(pn,l[pn],{from:Pt,progress:p==="swap"?mt:1-mt}),s(Pt,l[Pt],{from:pn,progress:p==="swap"?mt:1-mt}),ke<1)return;if(p==="reverse"){y(),p="idle",x=void 0,a("invalidMatch");return}if(!E(pn,Pt)){p="reverse",h=0;return}q=Gr([l[Pt],l[pn]],2),l[pn]=q[0],l[Pt]=q[1],y(),X();return}if(p==="clear"){var Kt=Math.min(1,h/.18),nt=Kt<.22?1+Kt*.45:Math.max(.05,1.1*(1-Kt)/.78);try{for(var J=Ch(b),jt=J.next();!jt.done;jt=J.next()){var zt=jt.value;s(zt,l[zt],{scale:nt,opacity:1-Kt})}}catch(Ve){ie={error:Ve}}finally{try{jt&&!jt.done&&(Ae=J.return)&&Ae.call(J)}finally{if(ie)throw ie.error}}Kt===1&&G();return}var O=Math.min(1,h/.25),_=1-Math.pow(1-O,3);try{for(var ne=Ch(g),oe=ne.next();!oe.done;oe=ne.next()){var fe=oe.value;s(fe.cell,l[fe.cell],{from:fe.from,offsetRows:fe.offsetRows,progress:1-_})}}catch(Be){Le={error:Be}}finally{try{oe&&!oe.done&&(Ce=ne.return)&&Ce.call(ne)}finally{if(Le)throw Le.error}}O===1&&H()}function pe(){if(p==="idle"){m=void 0;var ae=V()[0];ae&&(d={ids:[ae.from,ae.to],elapsed:0})}}function ve(){var ae;return{phase:p,busy:p!=="idle",selected:m??null,moves:I,cleared:w,groups:ra([],Gr(l),!1),legalMoves:p==="idle"?V():[],hint:(ae=d?.ids)!==null&&ae!==void 0?ae:[],lastMatch:S?Rh({},S):null}}return{reset:D,select:Z,swap:k,tick:W,showHint:pe,snapshot:ve,cancelSelection:function(){m=void 0,d&&(d=void 0,y())}}}var Lo=function(){return Lo=Object.assign||function(n){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])}return n},Lo.apply(this,arguments)},Vf=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},aa=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},P0=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))},Ns=function(n,e){return Math.hypot(n,e)},Of=function(n,e,t){return Math.max(e,Math.min(t,n))},sa=function(n){return Math.max(1,Math.min(n.width,n.height)/2)};function Bf(n){var e,t,i=Math.cos((e=n.angle)!==null&&e!==void 0?e:0),r=Math.sin((t=n.angle)!==null&&t!==void 0?t:0),s=n.width/2,a=n.height/2;return[[-s,-a],[s,-a],[s,a],[-s,a]].map(function(o){var c=Vf(o,2),l=c[0],u=c[1];return{x:n.x+l*i-u*r,y:n.y+l*r+u*i}})}function L0(n,e){var t,i,r,s,a,o,c,l,u,p,h=Bf(n),m=Bf(e),x=[(c=n.angle)!==null&&c!==void 0?c:0,((l=n.angle)!==null&&l!==void 0?l:0)+Math.PI/2,(u=e.angle)!==null&&u!==void 0?u:0,((p=e.angle)!==null&&p!==void 0?p:0)+Math.PI/2],b=1/0,g=1,v=0;try{for(var I=aa(x),w=I.next();!w.done;w=I.next()){var d=w.value,S=Math.cos(d),A=Math.sin(d),P=1/0,M=-1/0,R=1/0,U=-1/0;try{for(var E=(r=void 0,aa(h)),V=E.next();!V.done;V=E.next()){var L=V.value,y=L.x*S+L.y*A;y<P&&(P=y),y>M&&(M=y)}}catch(X){r={error:X}}finally{try{V&&!V.done&&(s=E.return)&&s.call(E)}finally{if(r)throw r.error}}try{for(var D=(a=void 0,aa(m)),k=D.next();!k.done;k=D.next()){var L=k.value,y=L.x*S+L.y*A;y<R&&(R=y),y>U&&(U=y)}}catch(X){a={error:X}}finally{try{k&&!k.done&&(o=D.return)&&o.call(D)}finally{if(a)throw a.error}}var Z=Math.min(M,U)-Math.max(P,R);if(Z<=0)return null;Z<b&&(b=Z,g=S,v=A)}}catch(X){t={error:X}}finally{try{w&&!w.done&&(i=I.return)&&i.call(I)}finally{if(t)throw t.error}}return(n.x-e.x)*g+(n.y-e.y)*v<0&&(g=-g,v=-v),{nx:g,ny:v,penetration:b}}function zf(n,e){var t,i,r,s=sa(n),a=-((t=e.angle)!==null&&t!==void 0?t:0),o=Math.cos(a),c=Math.sin(a),l=n.x-e.x,u=n.y-e.y,p=l*o-u*c,h=l*c+u*o,m=e.width/2,x=e.height/2,b=Of(p,-m,m),g=Of(h,-x,x),v=p-b,I=h-g,w=Ns(v,I),d;if(w>=s)return null;if(w<1e-4){var S=[{d:m-Math.abs(p),x:p>=0?1:-1,y:0},{d:x-Math.abs(h),x:0,y:h>=0?1:-1}].sort(function(M,R){return M.d-R.d});v=S[0].x,I=S[0].y,d=s+S[0].d}else v/=w,I/=w,d=s-w;var A=Math.cos((i=e.angle)!==null&&i!==void 0?i:0),P=Math.sin((r=e.angle)!==null&&r!==void 0?r:0);return{nx:v*A-I*P,ny:v*P+I*A,penetration:d}}function kf(n,e,t){var i,r,s,a;if(!(n.captured||e.captured)){var o=n.x-e.x,c=n.y-e.y,l;if(n.shape==="circle"&&e.shape==="circle"){var u=Ns(o,c),p=sa(n)+sa(e)-u;if(p<=0)return;l=p,u>1e-4?(o/=u,c/=u):(o=1,c=0)}else if(n.shape==="circle"&&e.shape==="box"){var h=zf(n,e);if(!h)return;o=h.nx,c=h.ny,l=h.penetration}else if(n.shape==="box"&&e.shape==="circle"){var h=zf(e,n);if(!h)return;o=-h.nx,c=-h.ny,l=h.penetration}else if(n.shape==="box"&&e.shape==="box"){var h=L0(n,e);if(!h)return;o=h.nx,c=h.ny,l=h.penetration}else return;var m=n.mode==="dynamic"?1:0,x=e.mode==="dynamic"?1:0,b=m+x;if(b){n.x+=o*l*m/b,n.y+=c*l*m/b,e.mode==="dynamic"&&(e.x-=o*l*x/b,e.y-=c*l*x/b);var g=n.vx-((i=e.vx)!==null&&i!==void 0?i:0),v=n.vy-((r=e.vy)!==null&&r!==void 0?r:0),I=g*o+v*c;if(!(I>=0)){var w=Math.max((s=n.restitution)!==null&&s!==void 0?s:0,(a=e.restitution)!==null&&a!==void 0?a:0),d=-(1+w)*I/b;n.vx+=o*d*m,n.vy+=c*d*m,e.mode==="dynamic"&&(e.vx-=o*d*x,e.vy-=c*d*x),n.atRest=!1,n.restElapsed=0,e.mode==="dynamic"&&(e.atRest=!1,e.restElapsed=0),Math.abs(I)>4&&(t("bodyBounce",n,e,{speed:Math.abs(I)}),e.mode==="dynamic"&&t("bodyBounce",e,n,{speed:Math.abs(I)}))}}}}function N0(n,e,t,i){var r,s;if(!(n.mode!=="dynamic"||n.captured))try{for(var a=aa(e),o=a.next();!o.done;o=a.next()){var c=o.value,l=c.x-n.x,u=c.y-n.y,p=Ns(l,u);if(!(p>=c.radius*2.5)){if(p>c.radius&&p>.001&&c.pullStrength>0){var h=c.pullStrength*(1-p/(c.radius*2.5));n.vx+=l/p*h*t,n.vy+=u/p*h*t}if(p<c.radius&&Ns(n.vx,n.vy)<=c.maxCaptureSpeed){n.captured=!0,n.atRest=!0,n.vx=c.stopBody?0:n.vx,n.vy=c.stopBody?0:n.vy,c.stopBody&&(n.x=c.x,n.y=c.y),i("zoneCapture",n,c,{});return}}}}catch(m){r={error:m}}finally{try{o&&!o.done&&(s=a.return)&&s.call(a)}finally{if(r)throw r.error}}}function Ph(n){for(var e,t,i,r,s,a,o,c,l,u,p,h=n.bodies,m=n.zones,x=m===void 0?[]:m,b=n.bounds,g=n.dt,v=n.onEvent,I=v===void 0?function(){}:v,w=h.filter(function(_e){return _e.mode==="dynamic"&&!_e.captured}),d=w.reduce(function(_e,ze){return Math.max(_e,Ns(ze.vx,ze.vy))},0),S=w.reduce(function(_e,ze){return Math.min(_e,sa(ze))},24),A=Math.min(16,Math.max(1,Math.ceil(d*g/(S*.45)))),P=g/A,M=0;M<A;M++){try{for(var R=(e=void 0,aa(w)),U=R.next();!U.done;U=R.next()){var E=U.value;E.vy+=((o=E.gravity)!==null&&o!==void 0?o:0)*P;var V=Ns(E.vx,E.vy);if(V>E.maxSpeed){var L=E.maxSpeed/V;E.vx*=L,E.vy*=L,V=E.maxSpeed}E.x+=E.vx*P,E.y+=E.vy*P;var y=Math.max(0,V-((c=E.friction)!==null&&c!==void 0?c:0)*P),D=Math.exp(-((l=E.linearDamping)!==null&&l!==void 0?l:0)*P);if(V>1e-4){var k=y/V*D;E.vx*=k,E.vy*=k}E.spinToRotation&&(E.angle=((u=E.angle)!==null&&u!==void 0?u:0)+Ns(E.vx,E.vy)*P/sa(E)*(E.vx<0?-1:1))}}catch(_e){e={error:_e}}finally{try{U&&!U.done&&(t=R.return)&&t.call(R)}finally{if(e)throw e.error}}for(var Z=0;Z<w.length;Z++){var E=w[Z];try{for(var X=(i=void 0,aa(h)),G=X.next();!G.done;G=X.next()){var H=G.value;H.id!==E.id&&H.mode!=="dynamic"&&kf(E,H,I)}}catch(ze){i={error:ze}}finally{try{G&&!G.done&&(r=X.return)&&r.call(X)}finally{if(i)throw i.error}}for(var H=Z+1;H<w.length;H++)kf(w[H],E,I);var W=E.shape==="box"?E.width/2:sa(E),pe=E.shape==="box"?E.height/2:sa(E);E.wallBounce?(E.x-W<b.left&&(E.x=b.left+W,E.vx<0&&(I("bodyBounce",E,null,{speed:Math.abs(E.vx)}),E.vx=-E.vx*E.restitution)),E.x+W>b.right&&(E.x=b.right-W,E.vx>0&&(I("bodyBounce",E,null,{speed:Math.abs(E.vx)}),E.vx=-E.vx*E.restitution)),E.y-pe<b.top&&(E.y=b.top+pe,E.vy<0&&(I("bodyBounce",E,null,{speed:Math.abs(E.vy)}),E.vy=-E.vy*E.restitution)),E.y+pe>b.bottom&&(E.y=b.bottom-pe,E.vy>0&&(I("bodyBounce",E,null,{speed:Math.abs(E.vy)}),E.vy=-E.vy*E.restitution))):!E.exited&&(E.x+W<b.left||E.x-W>b.right||E.y+pe<b.top||E.y-pe>b.bottom)&&(E.exited=!0,I("boundaryExit",E,null,{})),N0(E,x,P,I)}}try{for(var ve=aa(w),ae=ve.next();!ae.done;ae=ve.next()){var E=ae.value,V=Ns(E.vx,E.vy);V<E.restSpeed&&!E.captured?(E.restElapsed=((p=E.restElapsed)!==null&&p!==void 0?p:0)+g,E.restElapsed>=E.restDelaySeconds&&!E.atRest&&(E.atRest=!0,E.vx=0,E.vy=0,I("bodyRest",E,null,{}))):V>=E.restSpeed&&(E.restElapsed=0,E.atRest=!1)}}catch(_e){s={error:_e}}finally{try{ae&&!ae.done&&(a=ve.return)&&a.call(ve)}finally{if(s)throw s.error}}}function Gf(n){for(var e=n.body,t=n.bodies,i=n.zones,r=i===void 0?[]:i,s=n.bounds,a=n.dots,o=a===void 0?8:a,c=n.bounces,l=c===void 0?1:c,u=function(w){return Lo({},w)},p=u(e),h=t.filter(function(w){return w.id!==e.id}).map(u),m=P0([p],Vf(h),!1),x=[],b=0,g=!1,v=function(w,d,S,A){w==="bodyBounce"&&A.sourceId===e.id&&b++,w==="zoneCapture"&&A.sourceId===e.id&&(g=!0)},I=0;I<90&&x.length<o&&!g&&b<=l;I++)Ph({bodies:m,zones:r,bounds:s,dt:1/60,onEvent:function(w,d,S,A){return v(w,d,S,Lo(Lo({},A),{sourceId:d.id}))}}),I%Math.max(1,Math.floor(90/o))===0&&x.push({x:p.x,y:p.y});return x}var Ta=function(){return Ta=Object.assign||function(n){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])}return n},Ta.apply(this,arguments)},ec=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},Wf=.008333333333333333;function No(n,e,t){var i,r,s,a=(i=n.boundsX)!==null&&i!==void 0?i:3,o=(r=n.boundsZ)!==null&&r!==void 0?r:7;if(Math.abs(e)>a||Math.abs(t)>o)return null;if(!n.ramp)return 0;var c=(s=n.rampHeight)!==null&&s!==void 0?s:1.1;return t>=1?0:t<=-1?c:(1-t)*(c*.5)}function Hf(n,e,t,i){var r,s,a,o=n.radius,c=Math.cos(e.angle),l=Math.sin(e.angle),u=n.x-e.x,p=n.z-e.z,h=c*u+l*p,m=-l*u+c*p,x=Math.max(-e.hx,Math.min(e.hx,h)),b=Math.max(-e.hz,Math.min(e.hz,m)),g=h-x,v=m-b,I=Math.hypot(g,v),w=No(n,n.x,n.z);if(!(I>=o||w!==null&&n.y>w+.55)){I<1e-8?e.hx-Math.abs(h)<e.hz-Math.abs(m)?(g=h<0?-1:1,v=0,I=0):(g=0,v=m<0?-1:1,I=0):(g/=I,v/=I);var d=c*g-l*v,S=l*g+c*v;n.x+=d*(o-I+1e-5),n.z+=S*(o-I+1e-5);var A=(r=e.vx)!==null&&r!==void 0?r:0,P=(s=e.vz)!==null&&s!==void 0?s:0,M=(n.vx-A)*d+(n.vz-P)*S;if(M<0){var R=1+((a=n.restitution)!==null&&a!==void 0?a:.72);n.vx-=R*M*d,n.vz-=R*M*S,Math.abs(M)>.3&&t>0&&i&&i("bodyBounce",n,e.sourceId?e:void 0)}}}function Xf(n,e){n.vx=0,n.vy=0,n.vz=0,n.airborne=!1,n.atRest=!0,n.restElapsed=0,n.movingTime=0,e&&e("bodyRest",n)}function Lh(n,e){n.x=n.lastSafe.x,n.y=n.lastSafe.y,n.z=n.lastSafe.z,Xf(n,e)}function Nh(n){var e,t,i,r,s,a,o,c,l,u,p,h,m,x,b,g,v,I,w=n.bodies,d=n.walls,S=n.zones,A=n.dt,P=n.onEvent;if(!(!Number.isFinite(A)||A<=0))for(var M=Math.max(1,Math.round(A/Wf)),R=A/M,U=0;U<M;U++)try{for(var E=(e=void 0,ec(w)),V=E.next();!V.done;V=E.next()){var L=V.value;if(!(L.mode!=="dynamic"||L.captured)&&!L.atRest){var y=(l=L.boundsX)!==null&&l!==void 0?l:3,D=(u=L.boundsZ)!==null&&u!==void 0?u:7;if(L.y<-3||Math.abs(L.x)>y+2||Math.abs(L.z)>D+2){Lh(L,P);continue}L.movingTime=((p=L.movingTime)!==null&&p!==void 0?p:0)+R;var k=L.radius,Z=Math.hypot(L.vx,L.vy,L.vz),X=Math.max(1,Math.min(16,Math.ceil(Z*R/(k*.45)))),G=R/X;(!L._perimeter||L._pbx!==y||L._pbz!==D)&&(L._pbx=y,L._pbz=D,L._perimeter=[{x:-(y+.1),z:0,hx:.1,hz:D+.1,angle:0,vx:0,vz:0},{x:y+.1,z:0,hx:.1,hz:D+.1,angle:0,vx:0,vz:0},{x:0,z:-(D+.1),hx:y+.1,hz:.1,angle:0,vx:0,vz:0},{x:0,z:D+.1,hx:y+.1,hz:.1,angle:0,vx:0,vz:0}]);for(var H=L._perimeter,W=!1,pe=0;pe<X;pe++){var ve=No(L,L.x,L.z),ae=ve!==null&&L.y<=ve+k+.012&&L.vy<=.1,_e=ve;if(ae){L.y=ve+k,L.vy=0;var ze=Math.hypot(L.vx,L.vz),q=Math.max(0,ze-((h=L.friction)!==null&&h!==void 0?h:1.05)*G);if(ze>0&&(L.vx*=q/ze,L.vz*=q/ze),L.ramp&&L.z<1&&L.z>-1){var ie=((m=L.rampHeight)!==null&&m!==void 0?m:1.1)*.5;L.vz+=9.81*ie/(1+ie*ie)*G}}else L.vy-=9.81*G,L.airborne||(L.airborne=!0,P&&P("bodyJump",L));L.x+=L.vx*G,L.z+=L.vz*G,L.y+=L.vy*G;var Ae=No(L,L.x,L.z);if(Ae!==null){if(ae&&_e!==null){var ie=((x=L.rampHeight)!==null&&x!==void 0?x:1.1)*.5;L.ramp&&L.z<=-1&&L.z-L.vz*G>-1.5&&L.vz<-.8?(L.vy=-L.vz*ie,L.airborne=!0,P&&P("bodyJump",L)):L.y=Ae+k}L.y<Ae+k&&(L.y=Ae+k,L.vy=0,L.airborne=!1)}if(L.y<2){try{for(var Le=(i=void 0,ec(d)),Ce=Le.next();!Ce.done;Ce=Le.next()){var nt=Ce.value;Hf(L,nt,G,P)}}catch(Pt){i={error:Pt}}finally{try{Ce&&!Ce.done&&(r=Le.return)&&r.call(Le)}finally{if(i)throw i.error}}try{for(var Ft=(s=void 0,ec(H)),lt=Ft.next();!lt.done;lt=Ft.next()){var nt=lt.value;Hf(L,nt,G,P)}}catch(Pt){s={error:Pt}}finally{try{lt&&!lt.done&&(a=Ft.return)&&a.call(Ft)}finally{if(s)throw s.error}}}L.spin=((b=L.spin)!==null&&b!==void 0?b:0)+Math.hypot(L.vx,L.vz)*G/k;var _t=Math.hypot(L.vx,L.vz);try{for(var Xt=(o=void 0,ec(S)),ke=Xt.next();!ke.done;ke=Xt.next()){var mt=ke.value,It=Math.hypot(L.x-mt.x,L.z-mt.z);if(It<mt.radius&&Math.abs(L.y-(mt.y+k))<mt.heightTolerance&&_t<mt.maxCaptureSpeed){L.captured=!0,L.captureElapsed=0,L.captureTarget={x:mt.x,y:mt.y,z:mt.z},L.vx=0,L.vy=0,L.vz=0,L.atRest=!0,P&&P("zoneCapture",L,mt),W=!0;break}}}catch(Pt){o={error:Pt}}finally{try{ke&&!ke.done&&(c=Xt.return)&&c.call(Xt)}finally{if(o)throw o.error}}if(W)break;if(L.y<-3||Math.abs(L.x)>y+2||Math.abs(L.z)>D+2){Lh(L,P),W=!0;break}}if(!W){var pn=Math.hypot(L.vx,L.vy,L.vz);pn<((g=L.restSpeed)!==null&&g!==void 0?g:.07)?(L.restElapsed=((v=L.restElapsed)!==null&&v!==void 0?v:0)+R,L.restElapsed>((I=L.restDelaySeconds)!==null&&I!==void 0?I:.25)&&Xf(L,P)):L.restElapsed=0,L.movingTime>18&&Lh(L,P)}}}}catch(Pt){e={error:Pt}}finally{try{V&&!V.done&&(t=E.return)&&t.call(E)}finally{if(e)throw e.error}}}function qf(n){var e,t=n.body,i=n.walls,r=n.zones,s=n.vx,a=n.vz,o=n.dots,c=o===void 0?15:o,l=Math.hypot(s,a);if(!Number.isFinite(l)||l<.35)return[];for(var u=Math.min(1,((e=t.maxSpeed)!==null&&e!==void 0?e:9)/l),p=Ta(Ta({},t),{vx:s*u,vy:0,vz:a*u,atRest:!1,captured:!1,airborne:!1,restElapsed:0,movingTime:0,lastSafe:{x:t.x,y:t.y,z:t.z}}),h=i.map(function(I){return Ta(Ta({},I),{vx:0,vz:0})}),m=[p],x={bodies:m,walls:h,zones:r,dt:Wf},b=[],g=Math.max(18,c*6),v=0;v<g&&(Nh(x),v%6===0&&b.push({x:p.x,y:p.y,z:p.z}),!(p.atRest||p.captured));v++);return b}var Tp=0,gd=1,Ep=2;var xl=1,cu=2,to=3,Ys=0,Ki=1,ar=2,Kr=0,no=1,xd=2,yd=3,_d=4,Ap=5;var ma=100,Ip=101,Cp=102,Rp=103,Pp=104,Lp=200,Np=201,Dp=202,Up=203,Md=204,Sd=205,Fp=206,Op=207,Bp=208,zp=209,kp=210,Vp=211,Gp=212,Hp=213,Wp=214,Tc=0,Ec=1,Ac=2,Ga=3,Ic=4,Cc=5,Rc=6,Pc=7,uu=0,Xp=1,qp=2,Pr=0,bd=1,wd=2,Td=3,Ed=4,Ad=5,Id=6,Cd=7;var Rd=300,Zs=301,va=302,hu=303,du=304,yl=306,Lc=1e3,Wr=1001,Nc=1002,bi=1003,Yp=1004;var _l=1005;var Ci=1006,fu=1007;var Js=1008;var or=1009,Pd=1010,Ld=1011,io=1012,pu=1013,Lr=1014,Mr=1015,Nr=1016,mu=1017,vu=1018,ro=1020,Nd=35902,Dd=35899,Ud=1021,Fd=1022,Sr=1023,Xr=1026,$s=1027,gu=1028,xu=1029,Ks=1030,yu=1031;var _u=1033,Ml=33776,Sl=33777,bl=33778,wl=33779,Mu=35840,Su=35841,bu=35842,wu=35843,Tu=36196,Eu=37492,Au=37496,Iu=37488,Cu=37489,Tl=37490,Ru=37491,Pu=37808,Lu=37809,Nu=37810,Du=37811,Uu=37812,Fu=37813,Ou=37814,Bu=37815,zu=37816,ku=37817,Vu=37818,Gu=37819,Hu=37820,Wu=37821,Xu=36492,qu=36494,Yu=36495,Zu=36283,Ju=36284,El=36285,$u=36286;var Wo=2300,Dc=2301,bc=2302,ad=2303,od=2400,ld=2401,cd=2402;var Zp=3200;var Ku=0,Jp=1,_s="",$i="srgb",Xo="srgb-linear",qo="linear",Nn="srgb";var wc=7680;var $p=519,Kp=512,Qp=513,jp=514,Qu=515,em=516,tm=517,ju=518,nm=519,im=35044;var Od="300 es",Rr=2e3,Ha=2001;function D0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function U0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rm(){let n=Yo("canvas");return n.style.display="block",n}var Yf={},Wa=null;function Bd(...n){let e="THREE."+n.shift();Wa?Wa("log",e,...n):console.log(e,...n)}function sm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=sm(n);let e="THREE."+n.shift();if(Wa)Wa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $t(...n){n=sm(n);let e="THREE."+n.shift();if(Wa)Wa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ha(...n){let e=n.join(" ");e in Yf||(Yf[e]=!0,Zt(...n))}function am(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var om={[Tc]:Ec,[Ac]:Rc,[Ic]:Pc,[Ga]:Cc,[Ec]:Tc,[Rc]:Ac,[Pc]:Ic,[Cc]:Ga},qr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dh=Math.PI/180,Uc=180/Math.PI;function so(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ki[n&255]+ki[n>>8&255]+ki[n>>16&255]+ki[n>>24&255]+"-"+ki[e&255]+ki[e>>8&255]+"-"+ki[e>>16&15|64]+ki[e>>24&255]+"-"+ki[t&63|128]+ki[t>>8&255]+"-"+ki[t>>16&255]+ki[t>>24&255]+ki[i&255]+ki[i>>8&255]+ki[i>>16&255]+ki[i>>24&255]).toLowerCase()}function xn(n,e,t){return Math.max(e,Math.min(t,n))}function F0(n,e){return(n%e+e)%e}function Uh(n,e,t){return(1-t)*n+t*e}function Do(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ir(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Wd=class Wd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wd.prototype.isVector2=!0;var Et=Wd,Yr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[a+0],m=s[a+1],x=s[a+2],b=s[a+3];if(p!==b||c!==h||l!==m||u!==x){let g=c*h+l*m+u*x+p*b;g<0&&(h=-h,m=-m,x=-x,b=-b,g=-g);let v=1-o;if(g<.9995){let I=Math.acos(g),w=Math.sin(I);v=Math.sin(v*I)/w,o=Math.sin(o*I)/w,c=c*v+h*o,l=l*v+m*o,u=u*v+x*o,p=p*v+b*o}else{c=c*v+h*o,l=l*v+m*o,u=u*v+x*o,p=p*v+b*o;let I=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=I,l*=I,u*=I,p*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[a],h=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+u*p+c*m-l*h,e[t+1]=c*x+u*h+l*p-o*m,e[t+2]=l*x+u*m+o*h-c*p,e[t+3]=u*x-o*p-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),p=o(s/2),h=c(i/2),m=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=h*u*p+l*m*x,this._y=l*m*p-h*u*x,this._z=l*u*x+h*m*p,this._w=l*u*p-h*m*x;break;case"YXZ":this._x=h*u*p+l*m*x,this._y=l*m*p-h*u*x,this._z=l*u*x-h*m*p,this._w=l*u*p+h*m*x;break;case"ZXY":this._x=h*u*p-l*m*x,this._y=l*m*p+h*u*x,this._z=l*u*x+h*m*p,this._w=l*u*p-h*m*x;break;case"ZYX":this._x=h*u*p-l*m*x,this._y=l*m*p+h*u*x,this._z=l*u*x-h*m*p,this._w=l*u*p+h*m*x;break;case"YZX":this._x=h*u*p+l*m*x,this._y=l*m*p+h*u*x,this._z=l*u*x-h*m*p,this._w=l*u*p-h*m*x;break;case"XZY":this._x=h*u*p-l*m*x,this._y=l*m*p-h*u*x,this._z=l*u*x+h*m*p,this._w=l*u*p+h*m*x;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+o+p;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xd=class Xd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),p=2*(s*i-a*t);return this.x=t+c*l+a*p-o*u,this.y=i+c*u+o*l-s*p,this.z=r+c*p+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xd.prototype.isVector3=!0;var se=Xd,Fh=new se,Zf=new Yr,qd=class qd{constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],m=i[5],x=i[8],b=r[0],g=r[3],v=r[6],I=r[1],w=r[4],d=r[7],S=r[2],A=r[5],P=r[8];return s[0]=a*b+o*I+c*S,s[3]=a*g+o*w+c*A,s[6]=a*v+o*d+c*P,s[1]=l*b+u*I+p*S,s[4]=l*g+u*w+p*A,s[7]=l*v+u*d+p*P,s[2]=h*b+m*I+x*S,s[5]=h*g+m*w+x*A,s[8]=h*v+m*d+x*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],p=u*a-o*l,h=o*c-u*s,m=l*s-a*c,x=t*p+i*h+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=p*b,e[1]=(r*l-u*i)*b,e[2]=(o*i-r*a)*b,e[3]=h*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=m*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(e,t)),this}rotate(e){return ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-e)),this}translate(e,t){return ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qd.prototype.isMatrix3=!0;var nn=qd,Oh=new nn,Jf=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let n={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Nn&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nn&&(r.r=ka(r.r),r.g=ka(r.g),r.b=ka(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_s?qo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ha("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ha("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xo]:{primaries:e,whitePoint:i,transfer:qo,toXYZ:Jf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$i},outputColorSpaceConfig:{drawingBufferColorSpace:$i}},[$i]:{primaries:e,whitePoint:i,transfer:Nn,toXYZ:Jf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$i}}}),n}var Mn=O0();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ka(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ea,Fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ea===void 0&&(Ea=Yo("canvas")),Ea.width=e.width,Ea.height=e.height;let r=Ea.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ea}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=xs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B0=0,Xa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bh(r[a].image)):s.push(Bh(r[a]))}else s=Bh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var z0=0,zh=new se,Hi=class n extends qr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wr,r=Wr,s=Ci,a=Js,o=Sr,c=or,l=n.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=so(),this.name="",this.source=new Xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Zt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Zt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lc:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lc:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=Rd;Hi.DEFAULT_ANISOTROPY=1;var Yd=class Yd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],m=c[5],x=c[9],b=c[2],g=c[6],v=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,d=(m+1)/2,S=(v+1)/2,A=(u+h)/4,P=(p+b)/4,M=(x+g)/4;return w>d&&w>S?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=A/i,s=P/i):d>S?d<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(d),i=A/r,s=M/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=P/s,r=M/s),this.set(i,r,s,t),this}let I=Math.sqrt((g-x)*(g-x)+(p-b)*(p-b)+(h-u)*(h-u));return Math.abs(I)<.001&&(I=1),this.x=(g-x)/I,this.y=(p-b)/I,this.z=(h-u)/I,this.w=Math.acos((l+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this.w=xn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this.w=xn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yd.prototype.isVector4=!0;var $n=Yd,Oc=class extends qr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $n(0,0,e,t),this.scissorTest=!1,this.viewport=new $n(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new Hi(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sr=class extends Oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends Hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends Hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lu=class lu{constructor(e,t,i,r,s,a,o,c,l,u,p,h,m,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,p,h,m,x,b,g)}set(e,t,i,r,s,a,o,c,l,u,p,h,m,x,b,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=u,v[10]=p,v[14]=h,v[3]=m,v[7]=x,v[11]=b,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Aa.setFromMatrixColumn(e,0).length(),s=1/Aa.setFromMatrixColumn(e,1).length(),a=1/Aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=a*u,m=a*p,x=o*u,b=o*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=m+x*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=x+m*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,m=c*p,x=l*u,b=l*p;t[0]=h+b*o,t[4]=x*o-m,t[8]=a*l,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,m=c*p,x=l*u,b=l*p;t[0]=h-b*o,t[4]=-a*p,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,m=a*p,x=o*u,b=o*p;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+b,t[1]=c*p,t[5]=b*l+h,t[9]=m*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*l,x=o*c,b=o*l;t[0]=c*u,t[4]=b-h*p,t[8]=x*p+m,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*p+x,t[10]=h-b*p}else if(e.order==="XZY"){let h=a*c,m=a*l,x=o*c,b=o*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+b,t[5]=a*u,t[9]=m*p-x,t[2]=x*p-m,t[6]=o*u,t[10]=b*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k0,e,V0)}lookAt(e,t,i){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),Ds.crossVectors(i,hr),Ds.lengthSq()===0&&(Math.abs(i.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),Ds.crossVectors(i,hr)),Ds.normalize(),tc.crossVectors(hr,Ds),r[0]=Ds.x,r[4]=tc.x,r[8]=hr.x,r[1]=Ds.y,r[5]=tc.y,r[9]=hr.y,r[2]=Ds.z,r[6]=tc.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],m=i[13],x=i[2],b=i[6],g=i[10],v=i[14],I=i[3],w=i[7],d=i[11],S=i[15],A=r[0],P=r[4],M=r[8],R=r[12],U=r[1],E=r[5],V=r[9],L=r[13],y=r[2],D=r[6],k=r[10],Z=r[14],X=r[3],G=r[7],H=r[11],W=r[15];return s[0]=a*A+o*U+c*y+l*X,s[4]=a*P+o*E+c*D+l*G,s[8]=a*M+o*V+c*k+l*H,s[12]=a*R+o*L+c*Z+l*W,s[1]=u*A+p*U+h*y+m*X,s[5]=u*P+p*E+h*D+m*G,s[9]=u*M+p*V+h*k+m*H,s[13]=u*R+p*L+h*Z+m*W,s[2]=x*A+b*U+g*y+v*X,s[6]=x*P+b*E+g*D+v*G,s[10]=x*M+b*V+g*k+v*H,s[14]=x*R+b*L+g*Z+v*W,s[3]=I*A+w*U+d*y+S*X,s[7]=I*P+w*E+d*D+S*G,s[11]=I*M+w*V+d*k+S*H,s[15]=I*R+w*L+d*Z+S*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],m=e[14],x=e[3],b=e[7],g=e[11],v=e[15],I=c*m-l*h,w=o*m-l*p,d=o*h-c*p,S=a*m-l*u,A=a*h-c*u,P=a*p-o*u;return t*(b*I-g*w+v*d)-i*(x*I-g*S+v*A)+r*(x*w-b*S+v*P)-s*(x*d-b*A+g*P)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],m=e[11],x=e[12],b=e[13],g=e[14],v=e[15],I=t*o-i*a,w=t*c-r*a,d=t*l-s*a,S=i*c-r*o,A=i*l-s*o,P=r*l-s*c,M=u*b-p*x,R=u*g-h*x,U=u*v-m*x,E=p*g-h*b,V=p*v-m*b,L=h*v-m*g,y=I*L-w*V+d*E+S*U-A*R+P*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/y;return e[0]=(o*L-c*V+l*E)*D,e[1]=(r*V-i*L-s*E)*D,e[2]=(b*P-g*A+v*S)*D,e[3]=(h*A-p*P-m*S)*D,e[4]=(c*U-a*L-l*R)*D,e[5]=(t*L-r*U+s*R)*D,e[6]=(g*d-x*P-v*w)*D,e[7]=(u*P-h*d+m*w)*D,e[8]=(a*V-o*U+l*M)*D,e[9]=(i*U-t*V-s*M)*D,e[10]=(x*A-b*d+v*I)*D,e[11]=(p*d-u*A-m*I)*D,e[12]=(o*R-a*E-c*M)*D,e[13]=(t*E-i*R+r*M)*D,e[14]=(b*w-x*S-g*I)*D,e[15]=(u*S-p*w+h*I)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,p=o+o,h=s*l,m=s*u,x=s*p,b=a*u,g=a*p,v=o*p,I=c*l,w=c*u,d=c*p,S=i.x,A=i.y,P=i.z;return r[0]=(1-(b+v))*S,r[1]=(m+d)*S,r[2]=(x-w)*S,r[3]=0,r[4]=(m-d)*A,r[5]=(1-(h+v))*A,r[6]=(g+I)*A,r[7]=0,r[8]=(x+w)*P,r[9]=(g-I)*P,r[10]=(1-(h+b))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Aa.set(r[0],r[1],r[2]).length(),o=Aa.set(r[4],r[5],r[6]).length(),c=Aa.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ar.copy(this);let l=1/a,u=1/o,p=1/c;return Ar.elements[0]*=l,Ar.elements[1]*=l,Ar.elements[2]*=l,Ar.elements[4]*=u,Ar.elements[5]*=u,Ar.elements[6]*=u,Ar.elements[8]*=p,Ar.elements[9]*=p,Ar.elements[10]*=p,t.setFromRotationMatrix(Ar),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=Rr,c=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),m=(i+r)/(i-r),x,b;if(c)x=s/(a-s),b=a*s/(a-s);else if(o===Rr)x=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Ha)x=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Rr,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),m=-(i+r)/(i-r),x,b;if(c)x=1/(a-s),b=a/(a-s);else if(o===Rr)x=-2/(a-s),b=-(a+s)/(a-s);else if(o===Ha)x=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};lu.prototype.isMatrix4=!0;var Dn=lu,Aa=new se,Ar=new Dn,k0=new se(0,0,0),V0=new se(1,1,1),Ds=new se,tc=new se,hr=new se,Kf=new Dn,Qf=new Yr,ys=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-xn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},G0=0,jf=new se,Ia=new Yr,fs=new Dn,nc=new se,Uo=new se,H0=new se,W0=new Yr,ep=new se(1,0,0),tp=new se(0,1,0),np=new se(0,0,1),ip={type:"added"},X0={type:"removed"},Ca={type:"childadded",child:null},kh={type:"childremoved",child:null},Wi=class n extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new se,t=new ys,i=new Yr,r=new se(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dn},normalMatrix:{value:new nn}}),this.matrix=new Dn,this.matrixWorld=new Dn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.premultiply(Ia),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Uo,nc,this.up):fs.lookAt(nc,Uo,this.up),this.quaternion.setFromRotationMatrix(fs),r&&(fs.extractRotation(r.matrixWorld),Ia.setFromRotationMatrix(fs),this.quaternion.premultiply(Ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),kh.child=e,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wi.DEFAULT_UP=new se(0,1,0);Wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rr=class extends Wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),v=this._getHandJoint(l,b);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Vh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var un=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Mn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mn.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Mn.workingColorSpace){if(e=F0(e,1),t=xn(t,0,1),i=xn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Vh(a,s,e+1/3),this.g=Vh(a,s,e),this.b=Vh(a,s,e-1/3)}return Mn.colorSpaceToWorking(this,r),this}setStyle(e,t=$i){function i(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Zt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Zt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$i){let i=lm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Zt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$i){return Mn.workingToColorSpace(Vi.copy(this),e),Math.round(xn(Vi.r*255,0,255))*65536+Math.round(xn(Vi.g*255,0,255))*256+Math.round(xn(Vi.b*255,0,255))}getHexString(e=$i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mn.workingColorSpace){Mn.workingToColorSpace(Vi.copy(this),t);let i=Vi.r,r=Vi.g,s=Vi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=u<=.5?p/(a+o):p/(2-a-o),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mn.workingColorSpace){return Mn.workingToColorSpace(Vi.copy(this),t),e.r=Vi.r,e.g=Vi.g,e.b=Vi.b,e}getStyle(e=$i){Mn.workingToColorSpace(Vi.copy(this),e);let t=Vi.r,i=Vi.g,r=Vi.b;return e!==$i?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(ic);let i=Uh(Us.h,ic.h,t),r=Uh(Us.s,ic.s,t),s=Uh(Us.l,ic.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vi=new un;un.NAMES=lm;var Jo=class extends Wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ir=new se,ps=new se,Gh=new se,ms=new se,Ra=new se,Pa=new se,rp=new se,Hh=new se,Wh=new se,Xh=new se,qh=new $n,Yh=new $n,Zh=new $n,zs=class n{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ir.subVectors(e,t),r.cross(Ir);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ir.subVectors(r,t),ps.subVectors(i,t),Gh.subVectors(e,t);let a=Ir.dot(Ir),o=Ir.dot(ps),c=Ir.dot(Gh),l=ps.dot(ps),u=ps.dot(Gh),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;let h=1/p,m=(l*c-o*u)*h,x=(a*u-o*c)*h;return s.set(1-m-x,x,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ms.x),c.addScaledVector(a,ms.y),c.addScaledVector(o,ms.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return qh.setScalar(0),Yh.setScalar(0),Zh.setScalar(0),qh.fromBufferAttribute(e,t),Yh.fromBufferAttribute(e,i),Zh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qh,s.x),a.addScaledVector(Yh,s.y),a.addScaledVector(Zh,s.z),a}static isFrontFacing(e,t,i,r){return Ir.subVectors(i,t),ps.subVectors(e,t),Ir.cross(ps).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ir.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ir.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ra.subVectors(r,i),Pa.subVectors(s,i),Hh.subVectors(e,i);let c=Ra.dot(Hh),l=Pa.dot(Hh);if(c<=0&&l<=0)return t.copy(i);Wh.subVectors(e,r);let u=Ra.dot(Wh),p=Pa.dot(Wh);if(u>=0&&p<=u)return t.copy(r);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Ra,a);Xh.subVectors(e,s);let m=Ra.dot(Xh),x=Pa.dot(Xh);if(x>=0&&m<=x)return t.copy(s);let b=m*l-c*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Pa,o);let g=u*x-m*p;if(g<=0&&p-u>=0&&m-x>=0)return rp.subVectors(s,r),o=(p-u)/(p-u+(m-x)),t.copy(r).addScaledVector(rp,o);let v=1/(g+b+h);return a=b*v,o=h*v,t.copy(i).addScaledVector(Ra,a).addScaledVector(Pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zr=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cr):Cr.fromBufferAttribute(s,a),Cr.applyMatrix4(e.matrixWorld),this.expandByPoint(Cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cr),Cr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),sc.subVectors(this.max,Fo),La.subVectors(e.a,Fo),Na.subVectors(e.b,Fo),Da.subVectors(e.c,Fo),Fs.subVectors(Na,La),Os.subVectors(Da,Na),oa.subVectors(La,Da);let t=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-oa.z,oa.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,oa.z,0,-oa.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-oa.y,oa.x,0];return!Jh(t,La,Na,Da,sc)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,La,Na,Da,sc))?!1:(ac.crossVectors(Fs,Os),t=[ac.x,ac.y,ac.z],Jh(t,La,Na,Da,sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new se,new se,new se,new se,new se,new se,new se,new se],Cr=new se,rc=new Zr,La=new se,Na=new se,Da=new se,Fs=new se,Os=new se,oa=new se,Fo=new se,sc=new se,ac=new se,la=new se;function Jh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){la.fromArray(n,s);let o=r.x*Math.abs(la.x)+r.y*Math.abs(la.y)+r.z*Math.abs(la.z),c=e.dot(la),l=t.dot(la),u=i.dot(la);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var di=new se,oc=new Et,Y0=0,pr=class extends qr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=im,this.updateRanges=[],this.gpuType=Mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Do(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ir(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Do(t,this.array)),t}setX(e,t){return this.normalized&&(t=ir(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Do(t,this.array)),t}setY(e,t){return this.normalized&&(t=ir(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Do(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ir(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Do(t,this.array)),t}setW(e,t){return this.normalized&&(t=ir(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ir(t,this.array),i=ir(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ir(t,this.array),i=ir(i,this.array),r=ir(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ir(t,this.array),i=ir(i,this.array),r=ir(r,this.array),s=ir(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=class extends pr{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ko=class extends pr{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rn=class extends pr{constructor(e,t,i){super(new Float32Array(e),t,i)}},Z0=new Zr,Oo=new se,$h=new se,ks=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Z0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Oo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add($h)),this.expandByPoint(Oo.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},J0=0,_r=new Dn,Kh=new Wi,Ua=new se,dr=new Zr,Bo=new Zr,Si=new se,Ri=class n extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D0(e)?Ko:$o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nn().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _r.makeRotationFromQuaternion(e),this.applyMatrix4(_r),this}rotateX(e){return _r.makeRotationX(e),this.applyMatrix4(_r),this}rotateY(e){return _r.makeRotationY(e),this.applyMatrix4(_r),this}rotateZ(e){return _r.makeRotationZ(e),this.applyMatrix4(_r),this}translate(e,t,i){return _r.makeTranslation(e,t,i),this.applyMatrix4(_r),this}scale(e,t,i){return _r.makeScale(e,t,i),this.applyMatrix4(_r),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];dr.setFromBufferAttribute(s),this.morphTargetsRelative?(Si.addVectors(this.boundingBox.min,dr.min),this.boundingBox.expandByPoint(Si),Si.addVectors(this.boundingBox.max,dr.max),this.boundingBox.expandByPoint(Si)):(this.boundingBox.expandByPoint(dr.min),this.boundingBox.expandByPoint(dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let i=this.boundingSphere.center;if(dr.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Bo.setFromBufferAttribute(o),this.morphTargetsRelative?(Si.addVectors(dr.min,Bo.min),dr.expandByPoint(Si),Si.addVectors(dr.max,Bo.max),dr.expandByPoint(Si)):(dr.expandByPoint(Bo.min),dr.expandByPoint(Bo.max))}dr.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Si.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Si));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Si.fromBufferAttribute(o,l),c&&(Ua.fromBufferAttribute(e,l),Si.add(Ua)),r=Math.max(r,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pr(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let M=0;M<i.count;M++)o[M]=new se,c[M]=new se;let l=new se,u=new se,p=new se,h=new Et,m=new Et,x=new Et,b=new se,g=new se;function v(M,R,U){l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,R),p.fromBufferAttribute(i,U),h.fromBufferAttribute(s,M),m.fromBufferAttribute(s,R),x.fromBufferAttribute(s,U),u.sub(l),p.sub(l),m.sub(h),x.sub(h);let E=1/(m.x*x.y-x.x*m.y);isFinite(E)&&(b.copy(u).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(E),g.copy(p).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(E),o[M].add(b),o[R].add(b),o[U].add(b),c[M].add(g),c[R].add(g),c[U].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let M=0,R=I.length;M<R;++M){let U=I[M],E=U.start,V=U.count;for(let L=E,y=E+V;L<y;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new se,d=new se,S=new se,A=new se;function P(M){S.fromBufferAttribute(r,M),A.copy(S);let R=o[M];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),d.crossVectors(A,R);let E=d.dot(c[M])<0?-1:1;a.setXYZW(M,w.x,w.y,w.z,E)}for(let M=0,R=I.length;M<R;++M){let U=I[M],E=U.start,V=U.count;for(let L=E,y=E+V;L<y;L+=3)P(e.getX(L+0)),P(e.getX(L+1)),P(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let r=new se,s=new se,a=new se,o=new se,c=new se,l=new se,u=new se,p=new se;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,p=o.normalized,h=new l.constructor(c.length*u),m=0,x=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?m=c[b]*o.data.stride+o.offset:m=c[b]*u;for(let v=0;v<u;v++)h[x++]=l[m++]}return new pr(h,u,p)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,p=l.length;u<p;u++){let h=l[u],m=e(h,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let m=l[p];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let h=0,m=p.length;h<m;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qh=new se,$0=new se,K0=new nn,fr=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Qh.subVectors(i,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Qh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||K0.getNormalMatrix(e),r=this.coplanarPoint(Qh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Q0=0,Vs=class extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=so(),this.name="",this.type="Material",this.blending=no,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Sd,this.blendEquation=ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Zt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Zt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new un().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new se,jh=new se,lc=new se,cc=new se,Qo=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jh.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(jh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=cc.dot(this.direction),c=-cc.dot(lc),l=cc.lengthSq(),u=Math.abs(1-a*a),p,h,m,x;if(u>0)if(p=a*c-o,h=a*o-c,x=s*u,p>=0)if(h>=-x)if(h<=x){let b=1/u;p*=b,h*=b,m=p*(p+a*h+2*o)+h*(a*p+h+2*c)+l}else h=s,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*c)+l;else h<=-x?(p=Math.max(0,-(-a*s+o)),h=p>0?-s:Math.min(Math.max(-s,-c),s),m=-p*p+h*(h+2*c)+l):h<=x?(p=0,h=Math.min(Math.max(-s,-c),s),m=h*(h+2*c)+l):(p=Math.max(0,-(a*s+o)),h=p>0?s:Math.min(Math.max(-s,-c),s),m=-p*p+h*(h+2*c)+l);else h=a>0?-s:s,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(jh).addScaledVector(lc,h),m}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let i=gs.dot(this.direction),r=gs.dot(gs)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,m=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,v=i.x-a.x,I=i.y-a.y,w=i.z-a.z,d=Math.abs(c),S=Math.abs(l),A=Math.abs(u),P,M,R,U,E,V,L,y,D,k,Z,X;if(d>=S&&d>=A?(R=c,V=p,D=x,X=v,c>=0?(P=l,M=u,U=h,E=m,L=b,y=g,k=I,Z=w):(P=u,M=l,U=m,E=h,L=g,y=b,k=w,Z=I)):S>=A?(R=l,V=h,D=b,X=I,l>=0?(P=u,M=c,U=m,E=p,L=g,y=x,k=w,Z=v):(P=c,M=u,U=p,E=m,L=x,y=g,k=v,Z=w)):(R=u,V=m,D=g,X=w,u>=0?(P=c,M=l,U=p,E=h,L=x,y=b,k=v,Z=I):(P=l,M=c,U=h,E=p,L=b,y=x,k=I,Z=v)),R===0)return null;let G=P/R,H=M/R,W=1/R,pe=U-G*V,ve=E-H*V,ae=L-G*D,_e=y-H*D,ze=k-G*X,q=Z-H*X,ie=ze*_e-q*ae,Ae=pe*q-ve*ze,Le=ae*ve-_e*pe;if(r){if(ie<0||Ae<0||Le<0)return null}else if((ie<0||Ae<0||Le<0)&&(ie>0||Ae>0||Le>0))return null;let Ce=ie+Ae+Le;if(Ce===0)return null;let nt=W*(ie*V+Ae*D+Le*X);return(Ce>0?nt<0:nt>0)?null:this.at(nt/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sp=new Dn,ca=new Qo,uc=new ks,ap=new se,hc=new se,dc=new se,fc=new se,ed=new se,pc=new se,op=new se,mc=new se,Fn=class extends Wi{constructor(e=new Ri,t=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){pc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],p=s[c];u!==0&&(ed.fromBufferAttribute(p,e),a?pc.addScaledVector(ed,u):pc.addScaledVector(ed.sub(t),u))}t.add(pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(s),ca.copy(e.ray).recast(e.near),!(uc.containsPoint(ca.origin)===!1&&(ca.intersectSphere(uc,ap)===null||ca.origin.distanceToSquared(ap)>(e.far-e.near)**2))&&(sp.copy(s).invert(),ca.copy(e.ray).applyMatrix4(sp),!(i.boundingBox!==null&&ca.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ca)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],v=a[g.materialIndex],I=Math.max(g.start,m.start),w=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let d=I,S=w;d<S;d+=3){let A=o.getX(d),P=o.getX(d+1),M=o.getX(d+2);r=vc(this,v,e,i,l,u,p,A,P,M),r&&(r.faceIndex=Math.floor(d/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=x,v=b;g<v;g+=3){let I=o.getX(g),w=o.getX(g+1),d=o.getX(g+2);r=vc(this,a,e,i,l,u,p,I,w,d),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],v=a[g.materialIndex],I=Math.max(g.start,m.start),w=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let d=I,S=w;d<S;d+=3){let A=d,P=d+1,M=d+2;r=vc(this,v,e,i,l,u,p,A,P,M),r&&(r.faceIndex=Math.floor(d/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let g=x,v=b;g<v;g+=3){let I=g,w=g+1,d=g+2;r=vc(this,a,e,i,l,u,p,I,w,d),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function j0(n,e,t,i,r,s,a,o){let c;if(e.side===Ki?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Ys,o),c===null)return null;mc.copy(o),mc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(mc);return l<t.near||l>t.far?null:{distance:l,point:mc.clone(),object:n}}function vc(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,hc),n.getVertexPosition(c,dc),n.getVertexPosition(l,fc);let u=j0(n,e,t,i,hc,dc,fc,op);if(u){let p=new se;zs.getBarycoord(op,hc,dc,fc,p),r&&(u.uv=zs.getInterpolatedAttribute(r,o,c,l,p,new Et)),s&&(u.uv1=zs.getInterpolatedAttribute(s,o,c,l,p,new Et)),a&&(u.normal=zs.getInterpolatedAttribute(a,o,c,l,p,new se),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new se,materialIndex:0};zs.getNormal(hc,dc,fc,h.normal),u.face=h,u.barycoord=p}return u}var jo=class extends Hi{constructor(e=null,t=1,i=1,r,s,a,o,c,l=bi,u=bi,p,h){super(null,a,o,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=class extends pr{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fa=new Dn,lp=new Dn,gc=[],cp=new Zr,ev=new Dn,zo=new Fn,ko=new ks,$r=class extends Fn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ev)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),cp.copy(e.boundingBox).applyMatrix4(Fa),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),ko.copy(e.boundingSphere).applyMatrix4(Fa),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),e.ray.intersectsSphere(ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fa),lp.multiplyMatrices(i,Fa),zo.matrixWorld=lp,zo.raycast(e,gc);for(let a=0,o=gc.length;a<o;a++){let c=gc[a];c.instanceId=s,c.object=this,t.push(c)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(r*this.count),r,this.count,gu,Mr));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ua=new ks,tv=new Et(.5,.5),xc=new se,Za=class{constructor(e=new fr,t=new fr,i=new fr,r=new fr,s=new fr,a=new fr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rr,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],m=s[7],x=s[8],b=s[9],g=s[10],v=s[11],I=s[12],w=s[13],d=s[14],S=s[15];if(r[0].setComponents(l-a,m-u,v-x,S-I).normalize(),r[1].setComponents(l+a,m+u,v+x,S+I).normalize(),r[2].setComponents(l+o,m+p,v+b,S+w).normalize(),r[3].setComponents(l-o,m-p,v-b,S-w).normalize(),i)r[4].setComponents(c,h,g,d).normalize(),r[5].setComponents(l-c,m-h,v-g,S-d).normalize();else if(r[4].setComponents(l-c,m-h,v-g,S-d).normalize(),t===Rr)r[5].setComponents(l+c,m+h,v+g,S+d).normalize();else if(t===Ha)r[5].setComponents(c,h,g,d).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ua.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ua.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ua)}intersectsSprite(e){ua.center.set(0,0,0);let t=tv.distanceTo(e.center);return ua.radius=.7071067811865476+t,ua.applyMatrix4(e.matrixWorld),this.intersectsSphere(ua)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(xc.x=r.normal.x>0?e.max.x:e.min.x,xc.y=r.normal.y>0?e.max.y:e.min.y,xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tl=class extends Hi{constructor(e=[],t=Zs,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gs=class extends Hi{constructor(e,t,i=Lr,r,s,a,o=bi,c=bi,l,u=Xr,p=1){if(u!==Xr&&u!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zc=class extends Gs{constructor(e,t=Lr,i=Zs,r,s,a=bi,o=bi,c,l=Xr){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mr=class n extends Ri{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],p=[],h=0,m=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Rn(l,3)),this.setAttribute("normal",new Rn(u,3)),this.setAttribute("uv",new Rn(p,2));function x(b,g,v,I,w,d,S,A,P,M,R){let U=d/P,E=S/M,V=d/2,L=S/2,y=A/2,D=P+1,k=M+1,Z=0,X=0,G=new se;for(let H=0;H<k;H++){let W=H*E-L;for(let pe=0;pe<D;pe++){let ve=pe*U-V;G[b]=ve*I,G[g]=W*w,G[v]=y,l.push(G.x,G.y,G.z),G[b]=0,G[g]=0,G[v]=A>0?1:-1,u.push(G.x,G.y,G.z),p.push(pe/P),p.push(1-H/M),Z+=1}}for(let H=0;H<M;H++)for(let W=0;W<P;W++){let pe=h+W+D*H,ve=h+W+D*(H+1),ae=h+(W+1)+D*(H+1),_e=h+(W+1)+D*H;c.push(pe,ve,_e),c.push(ve,ae,_e),X+=6}o.addGroup(m,X,R),m+=X,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ja=class n extends Ri{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new se,u=new Et;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){let m=i+p/t*r;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Rn(a,3)),this.setAttribute("normal",new Rn(o,3)),this.setAttribute("uv",new Rn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},da=class n extends Ri{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],m=[],x=0,b=[],g=i/2,v=0;I(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Rn(p,3)),this.setAttribute("normal",new Rn(h,3)),this.setAttribute("uv",new Rn(m,2));function I(){let d=new se,S=new se,A=0,P=(t-e)/i;for(let M=0;M<=s;M++){let R=[],U=M/s,E=U*(t-e)+e;for(let V=0;V<=r;V++){let L=V/r,y=L*c+o,D=Math.sin(y),k=Math.cos(y);S.x=E*D,S.y=-U*i+g,S.z=E*k,p.push(S.x,S.y,S.z),d.set(D,P,k).normalize(),h.push(d.x,d.y,d.z),m.push(L,1-U),R.push(x++)}b.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){let U=b[R][M],E=b[R+1][M],V=b[R+1][M+1],L=b[R][M+1];(e>0||R!==0)&&(u.push(U,E,L),A+=3),(t>0||R!==s-1)&&(u.push(E,V,L),A+=3)}l.addGroup(v,A,0),v+=A}function w(d){let S=x,A=new Et,P=new se,M=0,R=d===!0?e:t,U=d===!0?1:-1;for(let V=1;V<=r;V++)p.push(0,g*U,0),h.push(0,U,0),m.push(.5,.5),x++;let E=x;for(let V=0;V<=r;V++){let y=V/r*c+o,D=Math.cos(y),k=Math.sin(y);P.x=R*k,P.y=g*U,P.z=R*D,p.push(P.x,P.y,P.z),h.push(0,U,0),A.x=D*.5+.5,A.y=k*.5*U+.5,m.push(A.x,A.y),x++}for(let V=0;V<r;V++){let L=S+V,y=E+V;d===!0?u.push(y,y+1,L):u.push(y+1,y,L),M+=3}l.addGroup(v,M,d===!0?1:2),v+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let u=i[r],h=i[r+1]-u,m=(a-u)/h;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Et:new se);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new se,r=[],s=[],a=[],o=new se,c=new Dn;for(let m=0;m<=e;m++){let x=m/e;r[m]=this.getTangentAt(x,new se)}s[0]=new se,a[0]=new se;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(xn(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(xn(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$a=class extends vr{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Et){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*p+this.aX,l=h*p+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kc=class extends $a{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zd(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,p){let h=(a-s)/l-(o-s)/(l+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+p)+(c-o)/p;h*=u,m*=u,r(a,o,h,m)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var up=new se,hp=new se,td=new zd,nd=new zd,id=new zd,Vc=class extends vr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new se){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(hp.subVectors(r[0],r[1]).add(r[0]),l=hp);let p=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(up.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=up),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),m),b=Math.pow(p.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(u),m);b<1e-4&&(b=1),x<1e-4&&(x=b),g<1e-4&&(g=b),td.initNonuniformCatmullRom(l.x,p.x,h.x,u.x,x,b,g),nd.initNonuniformCatmullRom(l.y,p.y,h.y,u.y,x,b,g),id.initNonuniformCatmullRom(l.z,p.z,h.z,u.z,x,b,g)}else this.curveType==="catmullrom"&&(td.initCatmullRom(l.x,p.x,h.x,u.x,this.tension),nd.initCatmullRom(l.y,p.y,h.y,u.y,this.tension),id.initCatmullRom(l.z,p.z,h.z,u.z,this.tension));return i.set(td.calc(c),nd.calc(c),id.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new se().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dp(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*o+s*n+t}function nv(n,e){let t=1-n;return t*t*e}function iv(n,e){return 2*(1-n)*n*e}function rv(n,e){return n*n*e}function Go(n,e,t,i){return nv(n,e)+iv(n,t)+rv(n,i)}function sv(n,e){let t=1-n;return t*t*t*e}function av(n,e){let t=1-n;return 3*t*t*n*e}function ov(n,e){return 3*(1-n)*n*n*e}function lv(n,e){return n*n*n*e}function Ho(n,e,t,i,r){return sv(n,e)+av(n,t)+ov(n,i)+lv(n,r)}var il=class extends vr{constructor(e=new Et,t=new Et,i=new Et,r=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Et){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ho(e,r.x,s.x,a.x,o.x),Ho(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gc=class extends vr{constructor(e=new se,t=new se,i=new se,r=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new se){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ho(e,r.x,s.x,a.x,o.x),Ho(e,r.y,s.y,a.y,o.y),Ho(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends vr{constructor(e=new Et,t=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Et){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Et){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends vr{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends vr{constructor(e=new Et,t=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Et){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Go(e,r.x,s.x,a.x),Go(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends vr{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Go(e,r.x,s.x,a.x),Go(e,r.y,s.y,a.y),Go(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends vr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Et){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return i.set(dp(o,c.x,l.x,u.x,p.x),dp(o,c.y,l.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Et().fromArray(r))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:Vc,CubicBezierCurve:il,CubicBezierCurve3:Gc,EllipseCurve:$a,LineCurve:rl,LineCurve3:Hc,QuadraticBezierCurve:sl,QuadraticBezierCurve3:Wc,SplineCurve:al}),Xc=class extends vr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new fp[r.type]().fromJSON(r))}return this}},fa=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Et,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new rl(this.currentPoint.clone(),new Et(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new sl(this.currentPoint.clone(),new Et(e,t),new Et(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new il(this.currentPoint.clone(),new Et(e,t),new Et(i,r),new Et(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new al(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,a,o,c),this}absellipse(e,t,i,r,s,a,o,c){let l=new $a(e,t,i,r,s,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ka=class extends fa{constructor(e){super(e),this.uuid=so(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new fa().fromJSON(r))}return this}};function cv(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=cm(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=pv(n,e,s,t)),n.length>80*t){o=n[0],c=n[1];let u=o,p=c;for(let h=t;h<r;h+=t){let m=n[h],x=n[h+1];m<o&&(o=m),x<c&&(c=x),m>u&&(u=m),x>p&&(p=x)}l=Math.max(u-o,p-c),l=l!==0?32767/l:0}return ol(s,a,t,o,c,l,0),a}function cm(n,e,t,i,r){let s;if(r===Tv(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=pp(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=pp(a/i|0,n[a],n[a+1],s);return s&&Qa(s,s.next)&&(cl(s),s=s.next),s}function pa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qa(t,t.next)||ni(t.prev,t,t.next)===0)){if(cl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,r,s,a){if(!n)return;!a&&s&&yv(n,i,r,s);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?hv(n,i,r,s):uv(n)){e.push(c.i,n.i,l.i),cl(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=dv(pa(n),e),ol(n,e,t,i,r,s,2)):a===2&&fv(n,e,t,i,r,s):ol(pa(n),e,t,i,r,s,1);break}}}function uv(n){let e=n.prev,t=n,i=n.next;if(ni(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(r,s,a),p=Math.min(o,c,l),h=Math.max(r,s,a),m=Math.max(o,c,l),x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=p&&x.y<=m&&Vo(r,o,s,c,a,l,x.x,x.y)&&ni(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function hv(n,e,t,i){let r=n.prev,s=n,a=n.next;if(ni(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,u=r.y,p=s.y,h=a.y,m=Math.min(o,c,l),x=Math.min(u,p,h),b=Math.max(o,c,l),g=Math.max(u,p,h),v=ud(m,x,e,t,i),I=ud(b,g,e,t,i),w=n.prevZ,d=n.nextZ;for(;w&&w.z>=v&&d&&d.z<=I;){if(w.x>=m&&w.x<=b&&w.y>=x&&w.y<=g&&w!==r&&w!==a&&Vo(o,u,c,p,l,h,w.x,w.y)&&ni(w.prev,w,w.next)>=0||(w=w.prevZ,d.x>=m&&d.x<=b&&d.y>=x&&d.y<=g&&d!==r&&d!==a&&Vo(o,u,c,p,l,h,d.x,d.y)&&ni(d.prev,d,d.next)>=0))return!1;d=d.nextZ}for(;w&&w.z>=v;){if(w.x>=m&&w.x<=b&&w.y>=x&&w.y<=g&&w!==r&&w!==a&&Vo(o,u,c,p,l,h,w.x,w.y)&&ni(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;d&&d.z<=I;){if(d.x>=m&&d.x<=b&&d.y>=x&&d.y<=g&&d!==r&&d!==a&&Vo(o,u,c,p,l,h,d.x,d.y)&&ni(d.prev,d,d.next)>=0)return!1;d=d.nextZ}return!0}function dv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Qa(i,r)&&hm(i,t,t.next,r)&&ll(i,r)&&ll(r,i)&&(e.push(i.i,t.i,r.i),cl(t),cl(t.next),t=n=r),t=t.next}while(t!==n);return pa(t)}function fv(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sv(a,o)){let c=dm(a,o);a=pa(a,a.next),c=pa(c,c.next),ol(a,e,t,i,r,s,0),ol(c,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function pv(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,c=s<a-1?e[s+1]*i:n.length,l=cm(n,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Mv(l))}r.sort(mv);for(let s=0;s<r.length;s++)t=vv(r[s],t);return t}function mv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function vv(n,e){let t=gv(n,e);if(!t)return e;let i=dm(t,n);return pa(i,i.next),pa(t,t.next)}function gv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(Qa(n,t))return t;do{if(Qa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&um(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);ll(t,n)&&(p<u||p===u&&(t.x>a.x||t.x===a.x&&xv(a,t)))&&(a=t,u=p)}t=t.next}while(t!==o);return a}function xv(n,e){return ni(n.prev,n,e.prev)<0&&ni(e.next,n,n.next)<0}function yv(n,e,t,i){let r=n;do r.z===0&&(r.z=ud(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,_v(r)}function _v(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function ud(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Mv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function um(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Vo(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&um(n,e,t,i,r,s,a,o)}function Sv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bv(n,e)&&(ll(n,e)&&ll(e,n)&&wv(n,e)&&(ni(n.prev,n,e.prev)||ni(n,e.prev,e))||Qa(n,e)&&ni(n.prev,n,n.next)>0&&ni(e.prev,e,e.next)>0)}function ni(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qa(n,e){return n.x===e.x&&n.y===e.y}function hm(n,e,t,i){let r=_c(ni(n,e,t)),s=_c(ni(n,e,i)),a=_c(ni(t,i,n)),o=_c(ni(t,i,e));return!!(r!==s&&a!==o||r===0&&yc(n,t,e)||s===0&&yc(n,i,e)||a===0&&yc(t,n,i)||o===0&&yc(t,e,i))}function yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _c(n){return n>0?1:n<0?-1:0}function bv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ll(n,e){return ni(n.prev,n,n.next)<0?ni(n,e,n.next)>=0&&ni(n,n.prev,e)>=0:ni(n,e,n.prev)<0||ni(n,n.next,e)<0}function wv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dm(n,e){let t=hd(n.i,n.x,n.y),i=hd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function pp(n,e,t,i){let r=hd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function cl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tv(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var dd=class{static triangulate(e,t,i=2){return cv(e,t,i)}},Va=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];mp(e),vp(i,e);let a=e.length;t.forEach(mp);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,vp(i,t[c]);let o=dd.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function mp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function vp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ul=class n extends Ri{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,p=e/o,h=t/c,m=[],x=[],b=[],g=[];for(let v=0;v<u;v++){let I=v*h-a;for(let w=0;w<l;w++){let d=w*p-s;x.push(d,-I,0),b.push(0,0,1),g.push(w/o),g.push(1-v/c)}}for(let v=0;v<c;v++)for(let I=0;I<o;I++){let w=I+l*v,d=I+l*(v+1),S=I+1+l*(v+1),A=I+1+l*v;m.push(w,d,A),m.push(d,S,A)}this.setIndex(m),this.setAttribute("position",new Rn(x,3)),this.setAttribute("normal",new Rn(b,3)),this.setAttribute("uv",new Rn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ja=class n extends Ri{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],u=[],p=e,h=(t-e)/r,m=new se,x=new Et;for(let b=0;b<=r;b++){for(let g=0;g<=i;g++){let v=s+g/i*a;m.x=p*Math.cos(v),m.y=p*Math.sin(v),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}p+=h}for(let b=0;b<r;b++){let g=b*(i+1);for(let v=0;v<i;v++){let I=v+g,w=I,d=I+i+1,S=I+i+2,A=I+1;o.push(w,d,A),o.push(d,S,A)}}this.setIndex(o),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(l,3)),this.setAttribute("uv",new Rn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hl=class n extends Ri{constructor(e=new Ka([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Rn(r,3)),this.setAttribute("normal",new Rn(s,3)),this.setAttribute("uv",new Rn(a,2));function l(u){let p=r.length/3,h=u.extractPoints(t),m=h.shape,x=h.holes;Va.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,v=x.length;g<v;g++){let I=x[g];Va.isClockWise(I)===!0&&(x[g]=I.reverse())}let b=Va.triangulateShape(m,x);for(let g=0,v=x.length;g<v;g++){let I=x[g];m=m.concat(I)}for(let g=0,v=m.length;g<v;g++){let I=m[g];r.push(I.x,I.y,0),s.push(0,0,1),a.push(I.x,I.y)}for(let g=0,v=b.length;g<v;g++){let I=b[g],w=I[0]+p,d=I[1]+p,S=I[2]+p;i.push(w,d,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ev(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}};function Ev(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Hs=class n extends Ri{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],p=new se,h=new se,m=[],x=[],b=[],g=[];for(let v=0;v<=i;v++){let I=[],w=v/i,d=a+w*o,S=e*Math.cos(d),A=Math.sqrt(e*e-S*S),P=0;v===0&&a===0?P=.5/t:v===i&&c===Math.PI&&(P=-.5/t);for(let M=0;M<=t;M++){let R=M/t,U=r+R*s;p.x=-A*Math.cos(U),p.y=S,p.z=A*Math.sin(U),x.push(p.x,p.y,p.z),h.copy(p).normalize(),b.push(h.x,h.y,h.z),g.push(R+P,1-w),I.push(l++)}u.push(I)}for(let v=0;v<i;v++)for(let I=0;I<t;I++){let w=u[v][I+1],d=u[v][I],S=u[v+1][I],A=u[v+1][I+1];(v!==0||a>0)&&m.push(w,d,A),(v!==i-1||c<Math.PI)&&m.push(d,S,A)}this.setIndex(m),this.setAttribute("position",new Rn(x,3)),this.setAttribute("normal",new Rn(b,3)),this.setAttribute("uv",new Rn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ga(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(gp(r))r.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(gp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Xi(n){let e={};for(let t=0;t<n.length;t++){let i=ga(n[t]);for(let r in i)e[r]=i[r]}return e}function gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Av(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mn.workingColorSpace}var fm={clone:ga,merge:Xi},Iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gr=class extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iv,this.fragmentShader=Cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=Av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new un().setHex(r.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new se().fromArray(r.value);break;case"v4":this.uniforms[i].value=new $n().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nn().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Dn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pi=class extends Vs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ku,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=uu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ws=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends Ws{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ld:s=e,o=2*t-i;break;case cd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ld:a=e,c=2*i-t;break;case cd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(i-t)/(r-t),b=x*x,g=b*x,v=-h*g+2*h*b-h*x,I=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*x+1,w=(-1-m)*g+(1.5+m)*b+.5*x,d=m*g-m*b;for(let S=0;S!==o;++S)s[S]=v*a[u+S]+I*a[l+S]+w*a[c+S]+d*a[p+S];return s}},$c=class extends Ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),p=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*p+a[c+h]*u;return s}},Kc=class extends Ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends Ws{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let x=(i-t)/(r-t),b=1-x;for(let g=0;g!==o;++g)s[g]=a[l+g]*b+a[c+g]*x;return s}let h=o*2,m=e-1;for(let x=0;x!==o;++x){let b=a[l+x],g=a[c+x],v=m*h+x*2,I=p[v],w=p[v+1],d=e*h+x*2,S=u[d],A=u[d+1],P=Pv(i,t,I,S,r);s[x]=pm(P,b,w,A,g)}return s}};function pm(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Rv(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Pv(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=pm(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=Rv(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var xr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),rd(e.settings)&&(i.settings={inTangents:Oa(e.settings.inTangents,Array),outTangents:Oa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case Dc:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break;case ad:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;rd(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$t("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&U0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let p=o*i,h=p-i,m=p+i;for(let x=0;x!==i;++x){let b=t[p+x];if(b!==t[h+x]||b!==t[m+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[p+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,rd(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function xp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xr.prototype.ValueTypeName="";xr.prototype.TimeBufferType=Float32Array;xr.prototype.ValueBufferType=Float32Array;xr.prototype.DefaultInterpolation=Dc;var Xs=class extends xr{constructor(e,t,i){super(e,t,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Wo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}};jc.prototype.ValueTypeName="color";var eu=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}};eu.prototype.ValueTypeName="number";var tu=class extends Ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Yr.slerpFlat(s,0,a,l-o,a,l,c);return s}},dl=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends xr{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Wo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}};nu.prototype.ValueTypeName="vector";var iu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let m=l[p],x=l[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new iu,ru=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var fl=class extends Wi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new un(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pl=class extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new un(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sd=new Dn,yp=new se,_p=new se,su=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=or,this.map=null,this.mapPass=null,this.matrix=new Dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new $n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Ha||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mc=new se,Sc=new Yr,Hr=new se,ml=class extends Wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dn,this.projectionMatrix=new Dn,this.projectionMatrixInverse=new Dn,this.coordinateSystem=Rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mc,Sc,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Sc,Hr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Mc,Sc,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Sc,Hr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new se,Mp=new Et,Sp=new Et,Gi=class extends ml{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(Dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,Sp),t.subVectors(Sp,Mp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var eo=class extends ml{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fd=class extends su{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vl=class extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.target=new Wi,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ba=-90,za=1,au=class extends Wi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gi(Ba,za,e,t);r.layers=this.layers,this.add(r);let s=new Gi(Ba,za,e,t);s.layers=this.layers,this.add(s);let a=new Gi(Ba,za,e,t);a.layers=this.layers,this.add(a);let o=new Gi(Ba,za,e,t);o.layers=this.layers,this.add(o);let c=new Gi(Ba,za,e,t);c.layers=this.layers,this.add(c);let l=new Gi(Ba,za,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Rr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ou=class extends Gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vd="\\[\\]\\.:\\/",Lv=new RegExp("["+Vd+"]","g"),Gd="[^"+Vd+"]",Nv="[^"+Vd.replace("\\.","")+"]",Dv=/((?:WC+[\/:])*)/.source.replace("WC",Gd),Uv=/(WCOD+)?/.source.replace("WCOD",Nv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),Ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),Bv=new RegExp("^"+Dv+Uv+Fv+Ov+"$"),zv=["material","materials","bones","map"],pd=class{constructor(e,t,i){let r=i||Yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lv,"")}static parseTrackName(e){let t=Bv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);zv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yn.Composite=pd;Yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yn.prototype.GetterByBindingType=[Yn.prototype._getValue_direct,Yn.prototype._getValue_array,Yn.prototype._getValue_arrayElement,Yn.prototype._getValue_toArray];Yn.prototype.SetterByBindingTypeAndVersioning=[[Yn.prototype._setValue_direct,Yn.prototype._setValue_direct_setNeedsUpdate,Yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yn.prototype._setValue_array,Yn.prototype._setValue_array_setNeedsUpdate,Yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yn.prototype._setValue_arrayElement,Yn.prototype._setValue_arrayElement_setNeedsUpdate,Yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yn.prototype._setValue_fromArray,Yn.prototype._setValue_fromArray_setNeedsUpdate,Yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var bp=new Dn,gl=class{constructor(e,t,i=0,r=1/0){this.ray=new Qo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,i=[]){return md(e,this,i,t),i.sort(wp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)md(e[r],this,i,t);return i.sort(wp),i}};function wp(n,e){return n.distance-e.distance}function md(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)md(s[a],e,t,!0)}}var Zd=class Zd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Zd.prototype.isMatrix2=!0;var vd=Zd;function Hd(n,e,t,i){let r=kv(i);switch(t){case Ud:return n*e;case gu:return n*e/r.components*r.byteLength;case xu:return n*e/r.components*r.byteLength;case Ks:return n*e*2/r.components*r.byteLength;case yu:return n*e*2/r.components*r.byteLength;case Fd:return n*e*3/r.components*r.byteLength;case Sr:return n*e*4/r.components*r.byteLength;case _u:return n*e*4/r.components*r.byteLength;case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:case wu:return Math.max(n,16)*Math.max(e,8)/4;case Mu:case bu:return Math.max(n,8)*Math.max(e,8)/2;case Tu:case Eu:case Iu:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Au:case Tl:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xu:case qu:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zu:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kv(n){switch(n){case or:case Pd:return{byteLength:1,components:1};case io:case Ld:case Nr:return{byteLength:2,components:1};case mu:case vu:return{byteLength:2,components:4};case Lr:case pu:case Mr:return{byteLength:4,components:1};case Nd:case Dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Om(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Gv(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,p=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,l){let u=c.array,p=c.updateRanges;if(n.bindBuffer(l,o),p.length===0)n.bufferSubData(l,0,u);else{p.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<p.length;m++){let x=p[h],b=p[m];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++h,p[h]=b)}p.length=h+1;for(let m=0,x=p.length;m<x;m++){let b=p[m];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ng=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ug=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ix=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$x=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ny=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ry=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ay=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ly=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,py=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,My=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,hn={alphahash_fragment:Hv,alphahash_pars_fragment:Wv,alphamap_fragment:Xv,alphamap_pars_fragment:qv,alphatest_fragment:Yv,alphatest_pars_fragment:Zv,aomap_fragment:Jv,aomap_pars_fragment:$v,batching_pars_vertex:Kv,batching_vertex:Qv,begin_vertex:jv,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:rg,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:ag,clipping_planes_vertex:og,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:ug,color_vertex:hg,common:dg,cube_uv_reflection_fragment:fg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:vg,emissivemap_fragment:gg,emissivemap_pars_fragment:xg,colorspace_fragment:yg,colorspace_pars_fragment:_g,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:bg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ug,envmap_vertex:Tg,fog_vertex:Eg,fog_pars_vertex:Ag,fog_fragment:Ig,fog_pars_fragment:Cg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Dg,lights_toon_fragment:Fg,lights_toon_pars_fragment:Og,lights_phong_fragment:Bg,lights_phong_pars_fragment:zg,lights_physical_fragment:kg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Gg,lights_fragment_maps:Hg,lights_fragment_end:Wg,lightprobes_pars_fragment:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Jg,map_fragment:$g,map_pars_fragment:Kg,map_particle_fragment:Qg,map_particle_pars_fragment:jg,metalnessmap_fragment:ex,metalnessmap_pars_fragment:tx,morphinstance_vertex:nx,morphcolor_vertex:ix,morphnormal_vertex:rx,morphtarget_pars_vertex:sx,morphtarget_vertex:ax,normal_fragment_begin:ox,normal_fragment_maps:lx,normal_pars_fragment:cx,normal_pars_vertex:ux,normal_vertex:hx,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:vx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:yx,project_vertex:_x,dithering_fragment:Mx,dithering_pars_fragment:Sx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Ax,shadowmask_pars_fragment:Ix,skinbase_vertex:Cx,skinning_pars_vertex:Rx,skinning_vertex:Px,skinnormal_vertex:Lx,specularmap_fragment:Nx,specularmap_pars_fragment:Dx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Fx,transmission_fragment:Ox,transmission_pars_fragment:Bx,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Hx,background_frag:Wx,backgroundCube_vert:Xx,backgroundCube_frag:qx,cube_vert:Yx,cube_frag:Zx,depth_vert:Jx,depth_frag:$x,distance_vert:Kx,distance_frag:Qx,equirect_vert:jx,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:ry,meshlambert_vert:sy,meshlambert_frag:ay,meshmatcap_vert:oy,meshmatcap_frag:ly,meshnormal_vert:cy,meshnormal_frag:uy,meshphong_vert:hy,meshphong_frag:dy,meshphysical_vert:fy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:vy,points_vert:gy,points_frag:xy,shadow_vert:yy,shadow_frag:_y,sprite_vert:My,sprite_frag:Sy},pt={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},jr={basic:{uniforms:Xi([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:hn.meshbasic_vert,fragmentShader:hn.meshbasic_frag},lambert:{uniforms:Xi([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new un(0)},envMapIntensity:{value:1}}]),vertexShader:hn.meshlambert_vert,fragmentShader:hn.meshlambert_frag},phong:{uniforms:Xi([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hn.meshphong_vert,fragmentShader:hn.meshphong_frag},standard:{uniforms:Xi([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag},toon:{uniforms:Xi([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new un(0)}}]),vertexShader:hn.meshtoon_vert,fragmentShader:hn.meshtoon_frag},matcap:{uniforms:Xi([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:hn.meshmatcap_vert,fragmentShader:hn.meshmatcap_frag},points:{uniforms:Xi([pt.points,pt.fog]),vertexShader:hn.points_vert,fragmentShader:hn.points_frag},dashed:{uniforms:Xi([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hn.linedashed_vert,fragmentShader:hn.linedashed_frag},depth:{uniforms:Xi([pt.common,pt.displacementmap]),vertexShader:hn.depth_vert,fragmentShader:hn.depth_frag},normal:{uniforms:Xi([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:hn.meshnormal_vert,fragmentShader:hn.meshnormal_frag},sprite:{uniforms:Xi([pt.sprite,pt.fog]),vertexShader:hn.sprite_vert,fragmentShader:hn.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hn.background_vert,fragmentShader:hn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:hn.backgroundCube_vert,fragmentShader:hn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hn.cube_vert,fragmentShader:hn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hn.equirect_vert,fragmentShader:hn.equirect_frag},distance:{uniforms:Xi([pt.common,pt.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hn.distance_vert,fragmentShader:hn.distance_frag},shadow:{uniforms:Xi([pt.lights,pt.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:hn.shadow_vert,fragmentShader:hn.shadow_frag}};jr.physical={uniforms:Xi([jr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag};var eh={r:0,b:0,g:0},by=new Dn,Bm=new nn;Bm.set(-1,0,0,0,1,0,0,0,1);function wy(n,e,t,i,r,s){let a=new un(0),o=r===!0?0:1,c,l,u=null,p=0,h=null;function m(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let d=I.backgroundBlurriness>0;w=e.get(w,d)}return w}function x(I){let w=!1,d=m(I);d===null?g(a,o):d&&d.isColor&&(g(d,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(I,w){let d=m(w);d&&(d.isCubeTexture||d.mapping===yl)?(l===void 0&&(l=new Fn(new mr(1,1,1),new gr({name:"BackgroundCubeMaterial",uniforms:ga(jr.backgroundCube.uniforms),vertexShader:jr.backgroundCube.vertexShader,fragmentShader:jr.backgroundCube.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isCubeTexture&&d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bm),l.material.toneMapped=Mn.getTransfer(d.colorSpace)!==Nn,(u!==d||p!==d.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=d,p=d.version,h=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Fn(new ul(2,2),new gr({name:"BackgroundMaterial",uniforms:ga(jr.background.uniforms),vertexShader:jr.background.vertexShader,fragmentShader:jr.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Mn.getTransfer(d.colorSpace)!==Nn,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||p!==d.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=d,p=d.version,h=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function g(I,w){I.getRGB(eh,kd(n)),t.buffers.color.setClear(eh.r,eh.g,eh.b,w,s)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(I,w=1){a.set(I),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,g(a,o)},render:x,addToRenderList:b,dispose:v}}function Ty(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(E,V,L,y,D){let k=!1,Z=p(E,y,L,V);s!==Z&&(s=Z,l(s.object)),k=m(E,y,L,D),k&&x(E,y,L,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,d(E,V,L,y),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function p(E,V,L,y){let D=y.wireframe===!0,k=i[V.id];k===void 0&&(k={},i[V.id]=k);let Z=E.isInstancedMesh===!0?E.id:0,X=k[Z];X===void 0&&(X={},k[Z]=X);let G=X[L.id];G===void 0&&(G={},X[L.id]=G);let H=G[D];return H===void 0&&(H=h(c()),G[D]=H),H}function h(E){let V=[],L=[],y=[];for(let D=0;D<t;D++)V[D]=0,L[D]=0,y[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:L,attributeDivisors:y,object:E,attributes:{},index:null}}function m(E,V,L,y){let D=s.attributes,k=V.attributes,Z=0,X=L.getAttributes();for(let G in X)if(X[G].location>=0){let W=D[G],pe=k[G];if(pe===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),W===void 0||W.attribute!==pe||pe&&W.data!==pe.data)return!0;Z++}return s.attributesNum!==Z||s.index!==y}function x(E,V,L,y){let D={},k=V.attributes,Z=0,X=L.getAttributes();for(let G in X)if(X[G].location>=0){let W=k[G];W===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));let pe={};pe.attribute=W,W&&W.data&&(pe.data=W.data),D[G]=pe,Z++}s.attributes=D,s.attributesNum=Z,s.index=y}function b(){let E=s.newAttributes;for(let V=0,L=E.length;V<L;V++)E[V]=0}function g(E){v(E,0)}function v(E,V){let L=s.newAttributes,y=s.enabledAttributes,D=s.attributeDivisors;L[E]=1,y[E]===0&&(n.enableVertexAttribArray(E),y[E]=1),D[E]!==V&&(n.vertexAttribDivisor(E,V),D[E]=V)}function I(){let E=s.newAttributes,V=s.enabledAttributes;for(let L=0,y=V.length;L<y;L++)V[L]!==E[L]&&(n.disableVertexAttribArray(L),V[L]=0)}function w(E,V,L,y,D,k,Z){Z===!0?n.vertexAttribIPointer(E,V,L,D,k):n.vertexAttribPointer(E,V,L,y,D,k)}function d(E,V,L,y){b();let D=y.attributes,k=L.getAttributes(),Z=V.defaultAttributeValues;for(let X in k){let G=k[X];if(G.location>=0){let H=D[X];if(H===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),H!==void 0){let W=H.normalized,pe=H.itemSize,ve=e.get(H);if(ve===void 0)continue;let ae=ve.buffer,_e=ve.type,ze=ve.bytesPerElement,q=_e===n.INT||_e===n.UNSIGNED_INT||H.gpuType===pu;if(H.isInterleavedBufferAttribute){let ie=H.data,Ae=ie.stride,Le=H.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<G.locationSize;Ce++)v(G.location+Ce,ie.meshPerAttribute);E.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ce=0;Ce<G.locationSize;Ce++)w(G.location+Ce,pe/G.locationSize,_e,W,Ae*ze,(Le+pe/G.locationSize*Ce)*ze,q)}else{if(H.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)v(G.location+ie,H.meshPerAttribute);E.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ie=0;ie<G.locationSize;ie++)g(G.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let ie=0;ie<G.locationSize;ie++)w(G.location+ie,pe/G.locationSize,_e,W,pe*ze,pe/G.locationSize*ie*ze,q)}}else if(Z!==void 0){let W=Z[X];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(G.location,W);break;case 3:n.vertexAttrib3fv(G.location,W);break;case 4:n.vertexAttrib4fv(G.location,W);break;default:n.vertexAttrib1fv(G.location,W)}}}}I()}function S(){R();for(let E in i){let V=i[E];for(let L in V){let y=V[L];for(let D in y){let k=y[D];for(let Z in k)u(k[Z].object),delete k[Z];delete y[D]}}delete i[E]}}function A(E){if(i[E.id]===void 0)return;let V=i[E.id];for(let L in V){let y=V[L];for(let D in y){let k=y[D];for(let Z in k)u(k[Z].object),delete k[Z];delete y[D]}}delete i[E.id]}function P(E){for(let V in i){let L=i[V];for(let y in L){let D=L[y];if(D[E.id]===void 0)continue;let k=D[E.id];for(let Z in k)u(k[Z].object),delete k[Z];delete D[E.id]}}}function M(E){for(let V in i){let L=i[V],y=E.isInstancedMesh===!0?E.id:0,D=L[y];if(D!==void 0){for(let k in D){let Z=D[k];for(let X in Z)u(Z[X].object),delete Z[X];delete D[k]}delete L[y],Object.keys(L).length===0&&delete i[V]}}}function R(){U(),a=!0,s!==r&&(s=r,l(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:U,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:g,disableUnusedAttributes:I}}function Ey(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Ay(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==Sr&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let M=P===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==or&&P!==Mr&&!M&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Zt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),d=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:I,maxVaryings:w,maxFragmentUniforms:d,maxSamples:S,samples:A}}function Iy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new fr,o=new nn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let m=p.length!==0||h||i!==0||r;return r=h,i=p.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,m){let x=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,v=n.get(p);if(!r||x===null||x.length===0||s&&!g)s?u(null):l();else{let I=s?0:i,w=I*4,d=v.clippingState||null;c.value=d,d=u(x,h,w,m);for(let S=0;S!==w;++S)d[S]=t[S];v.clippingState=d,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,m,x){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=c.value,x!==!0||g===null){let v=m+b*4,I=h.matrixWorldInverse;o.getNormalMatrix(I),(g===null||g.length<v)&&(g=new Float32Array(v));for(let w=0,d=m;w!==b;++w,d+=4)a.copy(p[w]).applyMatrix4(I,o),a.normal.toArray(g,d),g[d+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var oo=4,Cy=6,Ry=20,Py=256,Al=new eo,vm=new un,Jd=null,$d=0,Kd=0,Qd=!1,Ly=new se,xa=new se,nh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Ly}=s;Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Jd,$d,Kd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===va?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:Nr,format:Sr,colorSpace:Xo,depthBuffer:!1},r=gm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gm(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ny(s)),this._blurMaterial=Uy(s,e,t),this._ggxMaterial=Dy(s,e,t)}return r}_compileMaterial(e){let t=new Fn(new Ri,e);this._renderer.compile(t,Al)}_sceneToCubeUV(e,t,i,r,s){let c=new Gi(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,m=p.toneMapping;p.getClearColor(vm),p.toneMapping=Pr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fn(new mr,new Jr({name:"PMREM.Background",side:Ki,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,g=b.material,v=!1,I=e.background;I?I.isColor&&(g.color.copy(I),e.background=null,v=!0):(g.color.copy(vm),v=!0);for(let w=0;w<6;w++){let d=w%3;d===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[w],s.y,s.z)):d===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[w]));let S=this._cubeSize;ao(r,d*S,w>2?S:0,S,S),p.setRenderTarget(r),v&&p.render(b,c),p.render(e,c)}p.toneMapping=m,p.autoClear=h,e.background=I}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Zs||e.mapping===va;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;ao(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Al)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),p=Math.sqrt(l*l-u*u),h=l*1.25,m=p*h,{_lodMax:x}=this,b=this._sizeLods[i],g=3*b*(i>x-oo?i-x+oo:0),v=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=x-t,ao(s,g,v,3*b,2*b),r.setRenderTarget(s),r.render(o,Al),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=x-i,ao(e,g,v,3*b,2*b),r.setRenderTarget(e),r.render(o,Al)}_blur(e,t,i,r){let s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[r];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-i;let u=this._sizeLods[r],p=3*u*(r>this._lodMax-oo?r-this._lodMax+oo:0),h=4*(this._cubeSize-u);ao(t,p,h,3*u,2*u),a.setRenderTarget(t),a.render(c,Al)}};function Ny(n){let e=[],t=[],i=n,r=n-oo+1+Cy;for(let s=0;s<r;s++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],p=6,h=6,m=3,x=new Float32Array(m*h*p),b=new Float32Array(m*h*p);for(let v=0;v<p;v++){let I=v%3*2/3-1,w=v>2?0:-1,d=[I,w,0,I+2/3,w,0,I+2/3,w+1,0,I,w,0,I+2/3,w+1,0,I,w+1,0];x.set(d,m*h*v);for(let S=0;S<h;S++){let A=u[S*2]*2-1,P=u[S*2+1]*2-1;v===0?xa.set(1,P,A):v===1?xa.set(-A,1,-P):v===2?xa.set(-A,P,1):v===3?xa.set(-1,P,-A):v===4?xa.set(-A,-1,P):xa.set(A,P,-1),xa.toArray(b,(v*h+S)*m)}}let g=new Ri;g.setAttribute("position",new pr(x,m)),g.setAttribute("outputDirection",new pr(b,m)),t.push(new Fn(g,null)),i>oo&&i--}return{lodMeshes:t,sizeLods:e}}function gm(n,e,t){let i=new sr(n,e,t);return i.texture.mapping=yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ao(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Dy(n,e,t){return new gr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Py,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function Uy(n,e,t){return new gr({name:"SphericalGaussianBlur",defines:{SAMPLES:Ry,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:sh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function xm(){return new gr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function ym(){return new gr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function sh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ih=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mr(5,5,5),s=new gr({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ki,blending:Kr});s.uniforms.tEquirect.value=t;let a=new Fn(r,s),o=t.minFilter;return t.minFilter===Js&&(t.minFilter=Ci),new au(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}};function Fy(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,m=!1){return h==null?null:m?a(h):s(h)}function s(h){if(h&&h.isTexture){let m=h.mapping;if(m===hu||m===du)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let b=new ih(x.height);return b.fromEquirectangularTexture(n,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let m=h.mapping,x=m===hu||m===du,b=m===Zs||m===va;if(x||b){let g=t.get(h),v=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new nh(n)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let I=h.image;return x&&I&&I.height>0||b&&I&&c(I)?(i===null&&(i=new nh(n)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,m){return m===hu?h.mapping=Zs:m===du&&(h.mapping=va),h}function c(h){let m=0,x=6;for(let b=0;b<x;b++)h[b]!==void 0&&m++;return m===x}function l(h){let m=h.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Oy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ha("WebGLRenderer: "+i+" extension not supported."),r}}}function By(n,e,t,i){let r={},s=new WeakMap;function a(p){let h=p.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];let m=s.get(h);m&&(e.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(p,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(p){let h=p.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER)}function l(p){let h=[],m=p.index,x=p.attributes.position,b=0;if(x===void 0)return;if(m!==null){let I=m.array;b=m.version;for(let w=0,d=I.length;w<d;w+=3){let S=I[w+0],A=I[w+1],P=I[w+2];h.push(S,A,A,P,P,S)}}else{let I=x.array;b=x.version;for(let w=0,d=I.length/3-1;w<d;w+=3){let S=w+0,A=w+1,P=w+2;h.push(S,A,A,P,P,S)}}let g=new(x.count>=65535?Ko:$o)(h,1);g.version=b;let v=s.get(p);v&&e.remove(v),s.set(p,g)}function u(p){let h=s.get(p);if(h){let m=p.index;m!==null&&h.version<m.version&&l(p)}else l(p);return s.get(p)}return{get:o,update:c,getWireframeAttribute:u}}function zy(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*a),t.update(h,i,1)}function l(p,h,m){m!==0&&(n.drawElementsInstanced(i,h,s,p*a,m),t.update(h,i,m))}function u(p,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,m);let b=0;for(let g=0;g<m;g++)b+=h[g];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ky(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Vy(n,e,t){let i=new WeakMap,r=new $n;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let R=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],w=0;m===!0&&(w=1),x===!0&&(w=2),b===!0&&(w=3);let d=o.attributes.position.count*w,S=1;d>e.maxTextureSize&&(S=Math.ceil(d/e.maxTextureSize),d=e.maxTextureSize);let A=new Float32Array(d*S*4*p),P=new Zo(A,d,S,p);P.type=Mr,P.needsUpdate=!0;let M=w*4;for(let U=0;U<p;U++){let E=g[U],V=v[U],L=I[U],y=d*S*4*U;for(let D=0;D<E.count;D++){let k=D*M;m===!0&&(r.fromBufferAttribute(E,D),A[y+k+0]=r.x,A[y+k+1]=r.y,A[y+k+2]=r.z,A[y+k+3]=0),x===!0&&(r.fromBufferAttribute(V,D),A[y+k+4]=r.x,A[y+k+5]=r.y,A[y+k+6]=r.z,A[y+k+7]=0),b===!0&&(r.fromBufferAttribute(L,D),A[y+k+8]=r.x,A[y+k+9]=r.y,A[y+k+10]=r.z,A[y+k+11]=L.itemSize===4?r.w:1)}}h={count:p,texture:P,size:new Et(d,S)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<l.length;b++)m+=l[b];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Gy(n,e,t,i,r){let s=new WeakMap;function a(l){let u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return h}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Hy={[bd]:"LINEAR_TONE_MAPPING",[wd]:"REINHARD_TONE_MAPPING",[Td]:"CINEON_TONE_MAPPING",[Ed]:"ACES_FILMIC_TONE_MAPPING",[Id]:"AGX_TONE_MAPPING",[Cd]:"NEUTRAL_TONE_MAPPING",[Ad]:"CUSTOM_TONE_MAPPING"};function Wy(n,e,t,i,r,s){let a=new sr(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Ri;l.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Rn([0,2,0,0,2,0],2));let u=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Fn(l,u),h=new eo(-1,1,1,-1,0,1),m=null,x=null,b=!1,g,v=null,I=[],w=!1;this.setSize=function(d,S){a.setSize(d,S),o!==null&&o.setSize(d,S),c!==null&&c.setSize(d,S);for(let A=0;A<I.length;A++){let P=I[A];P.setSize&&P.setSize(d,S)}},this.setEffects=function(d){I=d,w=I.length>0&&I[0].isRenderPass===!0;let S=a.width,A=a.height;I.length>0&&o===null&&(o=new sr(S,A,{type:Nr,depthBuffer:!1,stencilBuffer:!1}),c=new sr(S,A,{type:Nr,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<I.length;P++){let M=I[P];M.setSize&&M.setSize(S,A)}},this.begin=function(d,S){if(b||d.toneMapping===Pr&&I.length===0)return!1;if(v=S,S!==null){let A=S.width,P=S.height;(a.width!==A||a.height!==P)&&this.setSize(A,P)}return w===!1&&d.setRenderTarget(a),g=d.toneMapping,d.toneMapping=Pr,!0},this.hasRenderPass=function(){return w},this.end=function(d,S){d.toneMapping=g,b=!0;let A=a,P=o;for(let M=0;M<I.length;M++){let R=I[M];R.enabled!==!1&&(R.render(d,P,A,S),R.needsSwap!==!1&&(A=P,P=P===o?c:o))}if(m!==d.outputColorSpace||x!==d.toneMapping){m=d.outputColorSpace,x=d.toneMapping,u.defines={},Mn.getTransfer(m)===Nn&&(u.defines.SRGB_TRANSFER="");let M=Hy[x];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,d.setRenderTarget(v),d.render(p,h),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var zm=new Hi,tf=new Gs(1,1),km=new Zo,Vm=new Bc,Gm=new tl,_m=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),wm=new Float32Array(4);function co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=_m[r];if(s===void 0&&(s=new Float32Array(r),_m[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function gi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ah(n,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;n.uniform2fv(this.addr,e),xi(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gi(t,e))return;n.uniform3fv(this.addr,e),xi(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;n.uniform4fv(this.addr,e),xi(t,e)}}function Jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,i))return;wm.set(i),n.uniformMatrix2fv(this.addr,!1,wm),xi(t,i)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),xi(t,i)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xi(t,e)}else{if(gi(t,i))return;Sm.set(i),n.uniformMatrix4fv(this.addr,!1,Sm),xi(t,i)}}function Qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;n.uniform2iv(this.addr,e),xi(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gi(t,e))return;n.uniform3iv(this.addr,e),xi(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;n.uniform4iv(this.addr,e),xi(t,e)}}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gi(t,e))return;n.uniform2uiv(this.addr,e),xi(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gi(t,e))return;n.uniform3uiv(this.addr,e),xi(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gi(t,e))return;n.uniform4uiv(this.addr,e),xi(t,e)}}function a_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(tf.compareFunction=t.isReversedDepthBuffer()?ju:Qu,s=tf):s=zm,t.setTexture2D(e||s,r)}function o_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vm,r)}function l_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Gm,r)}function c_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||km,r)}function u_(n){switch(n){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return Jy;case 35675:return $y;case 35676:return Ky;case 5124:case 35670:return Qy;case 35667:case 35671:return jy;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return r_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=co(e,this.size,2);n.uniform2fv(this.addr,t)}function f_(n,e){let t=co(e,this.size,3);n.uniform3fv(this.addr,t)}function p_(n,e){let t=co(e,this.size,4);n.uniform4fv(this.addr,t)}function m_(n,e){let t=co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v_(n,e){let t=co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g_(n,e){let t=co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x_(n,e){n.uniform1iv(this.addr,e)}function y_(n,e){n.uniform2iv(this.addr,e)}function __(n,e){n.uniform3iv(this.addr,e)}function M_(n,e){n.uniform4iv(this.addr,e)}function S_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function w_(n,e){n.uniform3uiv(this.addr,e)}function T_(n,e){n.uniform4uiv(this.addr,e)}function E_(n,e,t){let i=this.cache,r=e.length,s=ah(t,r);gi(i,s)||(n.uniform1iv(this.addr,s),xi(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=tf:a=zm;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function A_(n,e,t){let i=this.cache,r=e.length,s=ah(t,r);gi(i,s)||(n.uniform1iv(this.addr,s),xi(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Vm,s[a])}function I_(n,e,t){let i=this.cache,r=e.length,s=ah(t,r);gi(i,s)||(n.uniform1iv(this.addr,s),xi(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gm,s[a])}function C_(n,e,t){let i=this.cache,r=e.length,s=ah(t,r);gi(i,s)||(n.uniform1iv(this.addr,s),xi(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||km,s[a])}function R_(n){switch(n){case 5126:return h_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return v_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return __;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return C_}}var nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},rf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},jd=/(\w+)(\])?(\[|\.)?/g;function Tm(n,e){n.seq.push(e),n.map[e.id]=e}function P_(n,e,t){let i=n.name,r=i.length;for(jd.lastIndex=0;;){let s=jd.exec(i),a=jd.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Tm(t,l===void 0?new nf(o,n,e):new rf(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new sf(o),Tm(t,p)),t=p}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);P_(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Em(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L_=37297,N_=0;function D_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Am=new nn;function U_(n){Mn._getMatrix(Am,Mn.workingColorSpace,n);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(Mn.getTransfer(n)){case qo:return[e,"LinearTransferOETF"];case Nn:return[e,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Im(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+D_(n.getShaderSource(e),o)}else return s}function F_(n,e){let t=U_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var O_={[bd]:"Linear",[wd]:"Reinhard",[Td]:"Cineon",[Ed]:"ACESFilmic",[Id]:"AgX",[Cd]:"Neutral",[Ad]:"Custom"};function B_(n,e){let t=O_[e];return t===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new se;function z_(){Mn.getLuminanceCoefficients(th);let n=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function V_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cl(n){return n!==""}function Cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(n){return n.replace(H_,X_)}var W_=new Map;function X_(n,e){let t=hn[e];if(t===void 0){let i=W_.get(e);if(i!==void 0)t=hn[i],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return af(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(n){return n.replace(q_,Y_)}function Y_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Z_={[xl]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function J_(n){return Z_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Zs]:"ENVMAP_TYPE_CUBE",[va]:"ENVMAP_TYPE_CUBE",[yl]:"ENVMAP_TYPE_CUBE_UV"};function K_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":$_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q_={[va]:"ENVMAP_MODE_REFRACTION"};function j_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eM={[uu]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function tM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eM[n.combine]||"ENVMAP_BLENDING_NONE"}function nM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function iM(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=J_(t),l=K_(t),u=j_(t),p=tM(t),h=nM(t),m=k_(t),x=V_(s),b=r.createProgram(),g,v,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cl).join(`
`),g.length>0&&(g+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cl).join(`
`),v.length>0&&(v+=`
`)):(g=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),v=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?hn.tonemapping_pars_fragment:"",t.toneMapping!==Pr?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",hn.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),a=af(a),a=Cm(a,t),a=Rm(a,t),o=af(o),o=Cm(o,t),o=Rm(o,t),a=Pm(a),o=Pm(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=I+g+a,d=I+v+o,S=Em(r,r.VERTEX_SHADER,w),A=Em(r,r.FRAGMENT_SHADER,d);r.attachShader(b,S),r.attachShader(b,A),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function P(E){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(b)||"",L=r.getShaderInfoLog(S)||"",y=r.getShaderInfoLog(A)||"",D=V.trim(),k=L.trim(),Z=y.trim(),X=!0,G=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,S,A);else{let H=Im(r,S,"vertex"),W=Im(r,A,"fragment");$t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+H+`
`+W)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(k===""||Z==="")&&(G=!1);G&&(E.diagnostics={runnable:X,programLog:D,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:v}})}r.deleteShader(S),r.deleteShader(A),M=new lo(r,b),R=G_(r,b)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(b,L_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=A,this}var rM=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lf(e),t.set(e,i)),i}},lf=class{constructor(e){this.id=rM++,this.code=e,this.usedTimes=0}};function sM(n){return n===Ks||n===Tl||n===El}function aM(n,e,t,i,r,s){let a=new qa,o=new of,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function b(M,R,U,E,V,L){let y=E.fog,D=V.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?E.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=e.get(M.envMap||k,Z),G=X&&X.mapping===yl?X.image.height:null,H=m[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pe=W!==void 0?W.length:0,ve=0;D.morphAttributes.position!==void 0&&(ve=1),D.morphAttributes.normal!==void 0&&(ve=2),D.morphAttributes.color!==void 0&&(ve=3);let ae,_e,ze,q;if(H){let He=jr[H];ae=He.vertexShader,_e=He.fragmentShader}else{ae=M.vertexShader,_e=M.fragmentShader;let He=o.getVertexShaderStage(M),Nt=o.getFragmentShaderStage(M);o.update(M,He,Nt),ze=He.id,q=Nt.id}let ie=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Le=V.isInstancedMesh===!0,Ce=V.isBatchedMesh===!0,nt=!!M.map,Ft=!!M.matcap,lt=!!X,_t=!!M.aoMap,Xt=!!M.lightMap,ke=!!M.bumpMap&&M.wireframe===!1,mt=!!M.normalMap,It=!!M.displacementMap,pn=!!M.emissiveMap,Pt=!!M.metalnessMap,Kt=!!M.roughnessMap,J=M.anisotropy>0,jt=M.clearcoat>0,zt=M.dispersion>0,O=M.retroreflectivity>0,_=M.iridescence>0,ne=M.sheen>0,oe=M.transmission>0,fe=J&&!!M.anisotropyMap,Be=jt&&!!M.clearcoatMap,Ve=jt&&!!M.clearcoatNormalMap,Me=jt&&!!M.clearcoatRoughnessMap,xe=_&&!!M.iridescenceMap,We=_&&!!M.iridescenceThicknessMap,vt=ne&&!!M.sheenColorMap,Ye=ne&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Ue=!!M.specularColorMap,gt=!!M.specularIntensityMap,ht=oe&&!!M.transmissionMap,ee=oe&&!!M.thicknessMap,Xe=!!M.gradientMap,Te=!!M.alphaMap,Je=M.alphaTest>0,st=!!M.alphaHash,Pe=!!M.extensions,ct=Pr;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Ge={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:_e,defines:M.defines,customVertexShaderID:ze,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ce,batchingColor:Ce&&V._colorsTexture!==null,instancing:Le,instancingColor:Le&&V.instanceColor!==null,instancingMorph:Le&&V.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Mn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:Ft,envMap:lt,envMapMode:lt&&X.mapping,envMapCubeUVHeight:G,aoMap:_t,lightMap:Xt,bumpMap:ke,normalMap:mt,displacementMap:It,emissiveMap:pn,normalMapObjectSpace:mt&&M.normalMapType===Jp,normalMapTangentSpace:mt&&M.normalMapType===Ku,packedNormalMap:mt&&M.normalMapType===Ku&&sM(M.normalMap.format),metalnessMap:Pt,roughnessMap:Kt,anisotropy:J,anisotropyMap:fe,clearcoat:jt,clearcoatMap:Be,clearcoatNormalMap:Ve,clearcoatRoughnessMap:Me,dispersion:zt,retroreflection:O,iridescence:_,iridescenceMap:xe,iridescenceThicknessMap:We,sheen:ne,sheenColorMap:vt,sheenRoughnessMap:Ye,specularMap:Ze,specularColorMap:Ue,specularIntensityMap:gt,transmission:oe,transmissionMap:ht,thicknessMap:ee,gradientMap:Xe,opaque:M.transparent===!1&&M.blending===no&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:Je,alphaHash:st,combine:M.combine,mapUv:nt&&x(M.map.channel),aoMapUv:_t&&x(M.aoMap.channel),lightMapUv:Xt&&x(M.lightMap.channel),bumpMapUv:ke&&x(M.bumpMap.channel),normalMapUv:mt&&x(M.normalMap.channel),displacementMapUv:It&&x(M.displacementMap.channel),emissiveMapUv:pn&&x(M.emissiveMap.channel),metalnessMapUv:Pt&&x(M.metalnessMap.channel),roughnessMapUv:Kt&&x(M.roughnessMap.channel),anisotropyMapUv:fe&&x(M.anisotropyMap.channel),clearcoatMapUv:Be&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(M.sheenRoughnessMap.channel),specularMapUv:Ze&&x(M.specularMap.channel),specularColorMapUv:Ue&&x(M.specularColorMap.channel),specularIntensityMapUv:gt&&x(M.specularIntensityMap.channel),transmissionMapUv:ht&&x(M.transmissionMap.channel),thicknessMapUv:ee&&x(M.thicknessMap.channel),alphaMapUv:Te&&x(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||J),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(nt||Te),fog:!!y,useFog:M.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&mt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ae,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ve,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&Mn.getTransfer(M.map.colorSpace)===Nn,decodeVideoTextureEmissive:pn&&M.emissiveMap.isVideoTexture===!0&&Mn.getTransfer(M.emissiveMap.colorSpace)===Nn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ar,flipSided:M.side===Ki,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function g(M){let R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)R.push(U),R.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(R,M),I(R,M),R.push(n.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function v(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapCubeUVHeight),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.morphAttributeCount),M.push(R.numSunLights),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numSunLightShadows),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function I(M,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function w(M){let R=m[M.type],U;if(R){let E=jr[R];U=fm.clone(E.uniforms)}else U=M.uniforms;return U}function d(M,R){let U=u.get(R);return U!==void 0?++U.usedTimes:(U=new iM(n,R,M,r),l.push(U),u.set(R,U)),U}function S(M){if(--M.usedTimes===0){let R=l.indexOf(M);l[R]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function A(M){o.remove(M)}function P(){o.dispose()}return{getParameters:b,getProgramCacheKey:g,getUniforms:w,acquireProgram:d,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:P}}function oM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,b,g,v){let I=n[e];return I===void 0?(I={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:v},n[e]=I):(I.id=h.id,I.object=h,I.geometry=m,I.material=x,I.materialVariant=a(h),I.groupOrder=b,I.renderOrder=h.renderOrder,I.z=g,I.group=v),e++,I}function c(h,m,x,b,g,v,I){I.reversedDepth===!0&&(g=-g);let w=o(h,m,x,b,g,v);x.transmission>0?i.push(w):x.transparent===!0?r.push(w):t.push(w)}function l(h,m,x,b,g,v){let I=o(h,m,x,b,g,v);x.transmission>0?i.unshift(I):x.transparent===!0?r.unshift(I):t.unshift(I)}function u(h,m){t.length>1&&t.sort(h||lM),i.length>1&&i.sort(m||Nm),r.length>1&&r.sort(m||Nm)}function p(){for(let h=e,m=n.length;h<m;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function cM(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Dm,n.set(i,[a])):r>=s.length?(a=new Dm,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function uM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new un};break;case"SpotLight":t={position:new se,direction:new se,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new un,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new un,groundColor:new un};break;case"RectAreaLight":t={color:new un,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function hM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dM=0;function fM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pM(n){let e=new uM,t=hM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new se);let r=new se,s=new Dn,a=new Dn;function o(l){let u=0,p=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let m=0,x=0,b=0,g=0,v=0,I=0,w=0,d=0,S=0,A=0,P=0,M=0,R=0,U=0;l.sort(fM);for(let V=0,L=l.length;V<L;V++){let y=l[V],D=y.color,k=y.intensity,Z=y.distance,X=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Ks?X=y.shadow.map.texture:X=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)u+=D.r*k,p+=D.g*k,h+=D.b*k;else if(y.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(y.sh.coefficients[G],k);U++}else if(y.isSunLight){let G=e.get(y);if(G.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let H=y.shadow,W=t.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[x]=W,i.sunShadowMap[x]=X;let pe=H.getViewportCount();for(let ve=0;ve<pe;ve++)i.sunShadowMatrix[b+ve]=H.getMatrix(ve),i.sunShadowCascade[b+ve]=H._cascadeData[ve];b+=pe,x++}i.sun[m]=G,m++}else if(y.isDirectionalLight){let G=e.get(y);if(G.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let H=y.shadow,W=t.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=y.shadow.matrix,S++}i.directional[g]=G,g++}else if(y.isSpotLight){let G=e.get(y);G.position.setFromMatrixPosition(y.matrixWorld),G.color.copy(D).multiplyScalar(k),G.distance=Z,G.coneCos=Math.cos(y.angle),G.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),G.decay=y.decay,i.spot[I]=G;let H=y.shadow;if(y.map&&(i.spotLightMap[M]=y.map,M++,H.updateMatrices(y),y.castShadow&&R++),i.spotLightMatrix[I]=H.matrix,y.castShadow){let W=t.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.spotShadow[I]=W,i.spotShadowMap[I]=X,P++}I++}else if(y.isRectAreaLight){let G=e.get(y);G.color.copy(D).multiplyScalar(k),G.halfWidth.set(y.width*.5,0,0),G.halfHeight.set(0,y.height*.5,0),i.rectArea[w]=G,w++}else if(y.isPointLight){let G=e.get(y);if(G.color.copy(y.color).multiplyScalar(y.intensity),G.distance=y.distance,G.decay=y.decay,y.castShadow){let H=y.shadow,W=t.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,i.pointShadow[v]=W,i.pointShadowMap[v]=X,i.pointShadowMatrix[v]=y.shadow.matrix,A++}i.point[v]=G,v++}else if(y.isHemisphereLight){let G=e.get(y);G.skyColor.copy(y.color).multiplyScalar(k),G.groundColor.copy(y.groundColor).multiplyScalar(k),i.hemi[d]=G,d++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let E=i.hash;(E.sunLength!==m||E.directionalLength!==g||E.pointLength!==v||E.spotLength!==I||E.rectAreaLength!==w||E.hemiLength!==d||E.numSunShadows!==x||E.numDirectionalShadows!==S||E.numPointShadows!==A||E.numSpotShadows!==P||E.numSpotMaps!==M||E.numLightProbes!==U)&&(i.sun.length=m,i.directional.length=g,i.spot.length=I,i.rectArea.length=w,i.point.length=v,i.hemi.length=d,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=P,i.spotShadowMap.length=P,i.spotLightMatrix.length=P+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=U,E.sunLength=m,E.directionalLength=g,E.pointLength=v,E.spotLength=I,E.rectAreaLength=w,E.hemiLength=d,E.numSunShadows=x,E.numDirectionalShadows=S,E.numPointShadows=A,E.numSpotShadows=P,E.numSpotMaps=M,E.numLightProbes=U,i.version=dM++)}function c(l,u){let p=0,h=0,m=0,x=0,b=0,g=0,v=u.matrixWorldInverse;for(let I=0,w=l.length;I<w;I++){let d=l[I];if(d.isSunLight){let S=i.sun[p];S.direction.setFromMatrixPosition(d.matrixWorld),S.direction.transformDirection(v),p++}else if(d.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(d.matrixWorld),r.setFromMatrixPosition(d.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),h++}else if(d.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(d.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(d.matrixWorld),r.setFromMatrixPosition(d.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),x++}else if(d.isRectAreaLight){let S=i.rectArea[b];S.position.setFromMatrixPosition(d.matrixWorld),S.position.applyMatrix4(v),a.identity(),s.copy(d.matrixWorld),s.premultiply(v),a.extractRotation(s),S.halfWidth.set(d.width*.5,0,0),S.halfHeight.set(0,d.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(d.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(d.matrixWorld),S.position.applyMatrix4(v),m++}else if(d.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(d.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:o,setupView:c,state:i}}function Um(n){let e=new pM(n),t=[],i=[],r=[];function s(h){p.camera=h,t.length=0,i.length=0,r.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function c(h){r.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function mM(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Um(n),e.set(r,[o])):s>=a.length?(o=new Um(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xM=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],yM=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Fm=new Dn,Il=new se,ef=new se;function _M(n,e,t){let i=new Za,r=new Et,s=new Et,a=new $n,o=new Yc,c=new Zc,l={},u=t.maxTextureSize,p={[Ys]:Ki,[Ki]:Ys,[ar]:ar},h=new gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:vM,fragmentShader:gM}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ri;x.setAttribute("position",new pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fn(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let v=this.type;this.render=function(A,P,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===cu&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xl);let R=n.getRenderTarget(),U=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Kr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let L=v!==this.type;L&&P.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(D=>D.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,D=A.length;y<D;y++){let k=A[y],Z=k.shadow;if(Z===void 0){Zt("WebGLShadowMap:",k,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let X=Z.getFrameExtents();r.multiply(X),s.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,Z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,Z.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=G,Z.map===null||L===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===to){if(k.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new sr(r.x,r.y,{format:Ks,type:Nr,minFilter:Ci,magFilter:Ci,generateMipmaps:!1}),Z.map.texture.name=k.name+".shadowMap",Z.map.depthTexture=new Gs(r.x,r.y,Mr),Z.map.depthTexture.name=k.name+".shadowMapDepth",Z.map.depthTexture.format=Xr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=bi,Z.map.depthTexture.magFilter=bi}else k.isPointLight?(Z.map=new ih(r.x),Z.map.depthTexture=new zc(r.x,Lr)):(Z.map=new sr(r.x,r.y),Z.map.depthTexture=new Gs(r.x,r.y,Lr)),Z.map.depthTexture.name=k.name+".shadowMap",Z.map.depthTexture.format=Xr,this.type===xl?(Z.map.depthTexture.compareFunction=G?ju:Qu,Z.map.depthTexture.minFilter=Ci,Z.map.depthTexture.magFilter=Ci):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=bi,Z.map.depthTexture.magFilter=bi);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let H=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();k.isPointLight!==!0&&Z.updateMatrices(k,M);for(let W=0;W<H;W++){let pe=Z.getCamera(W);if(k.isPointLight){let ve=Z.camera,ae=Z.matrix,_e=k.distance||ve.far;_e!==ve.far&&(ve.far=_e,ve.updateProjectionMatrix()),Il.setFromMatrixPosition(k.matrixWorld),ve.position.copy(Il),ef.copy(ve.position),ef.add(xM[W]),ve.up.copy(yM[W]),ve.lookAt(ef),ve.updateMatrixWorld(),ae.makeTranslation(-Il.x,-Il.y,-Il.z),Fm.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Fm,ve.coordinateSystem,ve.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,W),n.clear();else{W===0&&(n.setRenderTarget(Z.map),n.clear());let ve=Z.getViewport(W);a.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),V.viewport(a)}i=Z.getFrustum(W),d(P,M,pe,k,this.type)}Z.isPointLightShadow!==!0&&this.type===to&&I(Z,M),Z.needsUpdate=!1}v=this.type,g.needsUpdate=!1,n.setRenderTarget(R,U,E)};function I(A,P){let M=e.update(b);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new sr(r.x,r.y,{format:Ks,type:Nr}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,M,h,b,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,M,m,b,null)}function w(A,P,M,R){let U=null,E=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)U=E;else if(U=M.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=U.uuid,L=P.uuid,y=l[V];y===void 0&&(y={},l[V]=y);let D=y[L];D===void 0&&(D=U.clone(),y[L]=D,P.addEventListener("dispose",S)),U=D}if(U.visible=P.visible,U.wireframe=P.wireframe,R===to?U.side=P.shadowSide!==null?P.shadowSide:P.side:U.side=P.shadowSide!==null?P.shadowSide:p[P.side],U.alphaMap=P.alphaMap,U.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,U.map=P.map,U.clipShadows=P.clipShadows,U.clippingPlanes=P.clippingPlanes,U.clipIntersection=P.clipIntersection,U.displacementMap=P.displacementMap,U.displacementScale=P.displacementScale,U.displacementBias=P.displacementBias,U.wireframeLinewidth=P.wireframeLinewidth,U.linewidth=P.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=n.properties.get(U);V.light=M}return U}function d(A,P,M,R,U){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===to)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let L=e.update(A),y=A.material;if(Array.isArray(y)){let D=L.groups;for(let k=0,Z=D.length;k<Z;k++){let X=D[k],G=y[X.materialIndex];if(G&&G.visible){let H=w(A,G,R,U);A.onBeforeShadow(n,A,P,M,L,H,X),n.renderBufferDirect(M,null,L,H,A,X),A.onAfterShadow(n,A,P,M,L,H,X)}}}else if(y.visible){let D=w(A,y,R,U);A.onBeforeShadow(n,A,P,M,L,D,null),n.renderBufferDirect(M,null,L,D,A,null),A.onAfterShadow(n,A,P,M,L,D,null)}}let V=A.children;for(let L=0,y=V.length;L<y;L++)d(V[L],P,M,R,U)}function S(A){A.target.removeEventListener("dispose",S);for(let M in l){let R=l[M],U=A.target.uuid;U in R&&(R[U].dispose(),delete R[U])}}}function MM(n,e){function t(){let ee=!1,Xe=new $n,Te=null,Je=new $n(0,0,0,0);return{setMask:function(st){Te!==st&&!ee&&(n.colorMask(st,st,st,st),Te=st)},setLocked:function(st){ee=st},setClear:function(st,Pe,ct,Ge,He){He===!0&&(st*=Ge,Pe*=Ge,ct*=Ge),Xe.set(st,Pe,ct,Ge),Je.equals(Xe)===!1&&(n.clearColor(st,Pe,ct,Ge),Je.copy(Xe))},reset:function(){ee=!1,Te=null,Je.set(-1,0,0,0)}}}function i(){let ee=!1,Xe=!1,Te=null,Je=null,st=null;return{setReversed:function(Pe){if(Xe!==Pe){let ct=e.get("EXT_clip_control");Pe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),Xe=Pe;let Ge=st;st=null,this.setClear(Ge)}},getReversed:function(){return Xe},setTest:function(Pe){Pe?ie(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Pe){Te!==Pe&&!ee&&(n.depthMask(Pe),Te=Pe)},setFunc:function(Pe){if(Xe&&(Pe=om[Pe]),Je!==Pe){switch(Pe){case Tc:n.depthFunc(n.NEVER);break;case Ec:n.depthFunc(n.ALWAYS);break;case Ac:n.depthFunc(n.LESS);break;case Ga:n.depthFunc(n.LEQUAL);break;case Ic:n.depthFunc(n.EQUAL);break;case Cc:n.depthFunc(n.GEQUAL);break;case Rc:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Je=Pe}},setLocked:function(Pe){ee=Pe},setClear:function(Pe){st!==Pe&&(st=Pe,Xe&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){ee=!1,Te=null,Je=null,st=null,Xe=!1}}}function r(){let ee=!1,Xe=null,Te=null,Je=null,st=null,Pe=null,ct=null,Ge=null,He=null;return{setTest:function(Nt){ee||(Nt?ie(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Nt){Xe!==Nt&&!ee&&(n.stencilMask(Nt),Xe=Nt)},setFunc:function(Nt,Vt,dn){(Te!==Nt||Je!==Vt||st!==dn)&&(n.stencilFunc(Nt,Vt,dn),Te=Nt,Je=Vt,st=dn)},setOp:function(Nt,Vt,dn){(Pe!==Nt||ct!==Vt||Ge!==dn)&&(n.stencilOp(Nt,Vt,dn),Pe=Nt,ct=Vt,Ge=dn)},setLocked:function(Nt){ee=Nt},setClear:function(Nt){He!==Nt&&(n.clearStencil(Nt),He=Nt)},reset:function(){ee=!1,Xe=null,Te=null,Je=null,st=null,Pe=null,ct=null,Ge=null,He=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,u={},p={},h={},m=new WeakMap,x=[],b=null,g=!1,v=null,I=null,w=null,d=null,S=null,A=null,P=null,M=new un(0,0,0),R=0,U=!1,E=null,V=null,L=null,y=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,X=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=X>=2);let H=null,W={},pe=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),ae=new $n().fromArray(pe),_e=new $n().fromArray(ve);function ze(ee,Xe,Te,Je){let st=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(ee,Pe),n.texParameteri(ee,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ee,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<Te;ct++)ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,Je,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(Xe+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return Pe}let q={};q[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(Ga),ke(!1),mt(gd),ie(n.CULL_FACE),_t(Kr);function ie(ee){u[ee]!==!0&&(n.enable(ee),u[ee]=!0)}function Ae(ee){u[ee]!==!1&&(n.disable(ee),u[ee]=!1)}function Le(ee,Xe){return h[ee]!==Xe?(n.bindFramebuffer(ee,Xe),h[ee]=Xe,ee===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Xe),ee===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function Ce(ee,Xe){let Te=x,Je=!1;if(ee){Te=m.get(Xe),Te===void 0&&(Te=[],m.set(Xe,Te));let st=ee.textures;if(Te.length!==st.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,ct=st.length;Pe<ct;Pe++)Te[Pe]=n.COLOR_ATTACHMENT0+Pe;Te.length=st.length,Je=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,Je=!0);Je&&n.drawBuffers(Te)}function nt(ee){return b!==ee?(n.useProgram(ee),b=ee,!0):!1}let Ft={[ma]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};Ft[Rp]=n.MIN,Ft[Pp]=n.MAX;let lt={[Lp]:n.ZERO,[Np]:n.ONE,[Dp]:n.SRC_COLOR,[Md]:n.SRC_ALPHA,[kp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Fp]:n.DST_ALPHA,[Up]:n.ONE_MINUS_SRC_COLOR,[Sd]:n.ONE_MINUS_SRC_ALPHA,[zp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Hp]:n.CONSTANT_ALPHA,[Wp]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(ee,Xe,Te,Je,st,Pe,ct,Ge,He,Nt){if(ee===Kr){g===!0&&(Ae(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),ee!==Ap){if(ee!==v||Nt!==U){if((I!==ma||S!==ma)&&(n.blendEquation(n.FUNC_ADD),I=ma,S=ma),Nt)switch(ee){case no:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xd:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _d:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",ee);break}else switch(ee){case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yd:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",ee);break}w=null,d=null,A=null,P=null,M.set(0,0,0),R=0,v=ee,U=Nt}return}st=st||Xe,Pe=Pe||Te,ct=ct||Je,(Xe!==I||st!==S)&&(n.blendEquationSeparate(Ft[Xe],Ft[st]),I=Xe,S=st),(Te!==w||Je!==d||Pe!==A||ct!==P)&&(n.blendFuncSeparate(lt[Te],lt[Je],lt[Pe],lt[ct]),w=Te,d=Je,A=Pe,P=ct),(Ge.equals(M)===!1||He!==R)&&(n.blendColor(Ge.r,Ge.g,Ge.b,He),M.copy(Ge),R=He),v=ee,U=!1}function Xt(ee,Xe){ee.side===ar?Ae(n.CULL_FACE):ie(n.CULL_FACE);let Te=ee.side===Ki;Xe&&(Te=!Te),ke(Te),ee.blending===no&&ee.transparent===!1?_t(Kr):_t(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),a.setFunc(ee.depthFunc),a.setTest(ee.depthTest),a.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let Je=ee.stencilWrite;o.setTest(Je),Je&&(o.setMask(ee.stencilWriteMask),o.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),o.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),pn(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(ee){E!==ee&&(ee?n.frontFace(n.CW):n.frontFace(n.CCW),E=ee)}function mt(ee){ee!==Tp?(ie(n.CULL_FACE),ee!==V&&(ee===gd?n.cullFace(n.BACK):ee===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),V=ee}function It(ee){ee!==L&&(Z&&n.lineWidth(ee),L=ee)}function pn(ee,Xe,Te){ee?(ie(n.POLYGON_OFFSET_FILL),(y!==Xe||D!==Te)&&(y=Xe,D=Te,a.getReversed()&&(Xe=-Xe),n.polygonOffset(Xe,Te))):Ae(n.POLYGON_OFFSET_FILL)}function Pt(ee){ee?ie(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function Kt(ee){ee===void 0&&(ee=n.TEXTURE0+k-1),H!==ee&&(n.activeTexture(ee),H=ee)}function J(ee,Xe,Te){Te===void 0&&(H===null?Te=n.TEXTURE0+k-1:Te=H);let Je=W[Te];Je===void 0&&(Je={type:void 0,texture:void 0},W[Te]=Je),(Je.type!==ee||Je.texture!==Xe)&&(H!==Te&&(n.activeTexture(Te),H=Te),n.bindTexture(ee,Xe||q[ee]),Je.type=ee,Je.texture=Xe)}function jt(){let ee=W[H];ee!==void 0&&ee.type!==void 0&&(n.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function _(){try{n.texSubImage2D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function ne(){try{n.texSubImage3D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function Be(){try{n.texStorage2D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function Ve(){try{n.texStorage3D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function Me(){try{n.texImage2D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function xe(){try{n.texImage3D(...arguments)}catch(ee){$t("WebGLState:",ee)}}function We(ee){return p[ee]!==void 0?p[ee]:n.getParameter(ee)}function vt(ee,Xe){p[ee]!==Xe&&(n.pixelStorei(ee,Xe),p[ee]=Xe)}function Ye(ee){ae.equals(ee)===!1&&(n.scissor(ee.x,ee.y,ee.z,ee.w),ae.copy(ee))}function Ze(ee){_e.equals(ee)===!1&&(n.viewport(ee.x,ee.y,ee.z,ee.w),_e.copy(ee))}function Ue(ee,Xe){let Te=l.get(Xe);Te===void 0&&(Te=new WeakMap,l.set(Xe,Te));let Je=Te.get(ee);Je===void 0&&(Je=n.getUniformBlockIndex(Xe,ee.name),Te.set(ee,Je))}function gt(ee,Xe){let Je=l.get(Xe).get(ee);c.get(Xe)!==Je&&(n.uniformBlockBinding(Xe,Je,ee.__bindingPointIndex),c.set(Xe,Je))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},H=null,W={},h={},m=new WeakMap,x=[],b=null,g=!1,v=null,I=null,w=null,d=null,S=null,A=null,P=null,M=new un(0,0,0),R=0,U=!1,E=null,V=null,L=null,y=null,D=null,ae.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:Ae,bindFramebuffer:Le,drawBuffers:Ce,useProgram:nt,setBlending:_t,setMaterial:Xt,setFlipSided:ke,setCullFace:mt,setLineWidth:It,setPolygonOffset:pn,setScissorTest:Pt,activeTexture:Kt,bindTexture:J,unbindTexture:jt,compressedTexImage2D:zt,compressedTexImage3D:O,texImage2D:Me,texImage3D:xe,pixelStorei:vt,getParameter:We,updateUBOMapping:Ue,uniformBlockBinding:gt,texStorage2D:Be,texStorage3D:Ve,texSubImage2D:_,texSubImage3D:ne,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Ye,viewport:Ze,reset:ht}}function SM(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,u=new WeakMap,p=new Set,h,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,_){return x?new OffscreenCanvas(O,_):Yo("canvas")}function g(O,_,ne){let oe=1,fe=zt(O);if((fe.width>ne||fe.height>ne)&&(oe=ne/Math.max(fe.width,fe.height)),oe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Be=Math.floor(oe*fe.width),Ve=Math.floor(oe*fe.height);h===void 0&&(h=b(Be,Ve));let Me=_?b(Be,Ve):h;return Me.width=Be,Me.height=Ve,Me.getContext("2d").drawImage(O,0,0,Be,Ve),Zt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Be+"x"+Ve+")."),Me}else return"data"in O&&Zt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),O;return O}function v(O){return O.generateMipmaps}function I(O){n.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function d(O,_,ne,oe,fe,Be=!1){if(O!==null){if(n[O]!==void 0)return n[O];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ve;oe&&(Ve=e.get("EXT_texture_norm16"),Ve||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Me=_;if(_===n.RED&&(ne===n.FLOAT&&(Me=n.R32F),ne===n.HALF_FLOAT&&(Me=n.R16F),ne===n.UNSIGNED_BYTE&&(Me=n.R8),ne===n.UNSIGNED_SHORT&&Ve&&(Me=Ve.R16_EXT),ne===n.SHORT&&Ve&&(Me=Ve.R16_SNORM_EXT)),_===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Me=n.R8UI),ne===n.UNSIGNED_SHORT&&(Me=n.R16UI),ne===n.UNSIGNED_INT&&(Me=n.R32UI),ne===n.BYTE&&(Me=n.R8I),ne===n.SHORT&&(Me=n.R16I),ne===n.INT&&(Me=n.R32I)),_===n.RG&&(ne===n.FLOAT&&(Me=n.RG32F),ne===n.HALF_FLOAT&&(Me=n.RG16F),ne===n.UNSIGNED_BYTE&&(Me=n.RG8),ne===n.UNSIGNED_SHORT&&Ve&&(Me=Ve.RG16_EXT),ne===n.SHORT&&Ve&&(Me=Ve.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Me=n.RG8UI),ne===n.UNSIGNED_SHORT&&(Me=n.RG16UI),ne===n.UNSIGNED_INT&&(Me=n.RG32UI),ne===n.BYTE&&(Me=n.RG8I),ne===n.SHORT&&(Me=n.RG16I),ne===n.INT&&(Me=n.RG32I)),_===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Me=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(Me=n.RGB16UI),ne===n.UNSIGNED_INT&&(Me=n.RGB32UI),ne===n.BYTE&&(Me=n.RGB8I),ne===n.SHORT&&(Me=n.RGB16I),ne===n.INT&&(Me=n.RGB32I)),_===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Me=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(Me=n.RGBA16UI),ne===n.UNSIGNED_INT&&(Me=n.RGBA32UI),ne===n.BYTE&&(Me=n.RGBA8I),ne===n.SHORT&&(Me=n.RGBA16I),ne===n.INT&&(Me=n.RGBA32I)),_===n.RGB&&(ne===n.UNSIGNED_SHORT&&Ve&&(Me=Ve.RGB16_EXT),ne===n.SHORT&&Ve&&(Me=Ve.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(Me=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(Me=n.R11F_G11F_B10F)),_===n.RGBA){let xe=Be?qo:Mn.getTransfer(fe);ne===n.FLOAT&&(Me=n.RGBA32F),ne===n.HALF_FLOAT&&(Me=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(Me=xe===Nn?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Ve&&(Me=Ve.RGBA16_EXT),ne===n.SHORT&&Ve&&(Me=Ve.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(Me=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(Me=n.RGB5_A1)}return(Me===n.R16F||Me===n.R32F||Me===n.RG16F||Me===n.RG32F||Me===n.RGBA16F||Me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function S(O,_){let ne;return O?_===null||_===Lr||_===ro?ne=n.DEPTH24_STENCIL8:_===Mr?ne=n.DEPTH32F_STENCIL8:_===io&&(ne=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Lr||_===ro?ne=n.DEPTH_COMPONENT24:_===Mr?ne=n.DEPTH_COMPONENT32F:_===io&&(ne=n.DEPTH_COMPONENT16),ne}function A(O,_){return v(O)===!0||O.isFramebufferTexture&&O.minFilter!==bi&&O.minFilter!==Ci?Math.log2(Math.max(_.width,_.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?_.mipmaps.length:1}function P(O){let _=O.target;_.removeEventListener("dispose",P),R(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&p.delete(_)}function M(O){let _=O.target;_.removeEventListener("dispose",M),E(_)}function R(O){let _=i.get(O);if(_.__webglInit===void 0)return;let ne=O.source,oe=m.get(ne);if(oe){let fe=oe[_.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&U(O),Object.keys(oe).length===0&&m.delete(ne)}i.remove(O)}function U(O){let _=i.get(O);n.deleteTexture(_.__webglTexture);let ne=O.source,oe=m.get(ne);delete oe[_.__cacheKey],a.memory.textures--}function E(O){let _=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(_.__webglFramebuffer[oe]))for(let fe=0;fe<_.__webglFramebuffer[oe].length;fe++)n.deleteFramebuffer(_.__webglFramebuffer[oe][fe]);else n.deleteFramebuffer(_.__webglFramebuffer[oe]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[oe])}else{if(Array.isArray(_.__webglFramebuffer))for(let oe=0;oe<_.__webglFramebuffer.length;oe++)n.deleteFramebuffer(_.__webglFramebuffer[oe]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let oe=0;oe<_.__webglColorRenderbuffer.length;oe++)_.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[oe]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ne=O.textures;for(let oe=0,fe=ne.length;oe<fe;oe++){let Be=i.get(ne[oe]);Be.__webglTexture&&(n.deleteTexture(Be.__webglTexture),a.memory.textures--),i.remove(ne[oe])}i.remove(O)}let V=0;function L(){V=0}function y(){return V}function D(O){V=O}function k(){let O=V;return O>=r.maxTextures&&Zt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,O}function Z(O){let _=[];return _.push(O.wrapS),_.push(O.wrapT),_.push(O.wrapR||0),_.push(O.magFilter),_.push(O.minFilter),_.push(O.anisotropy),_.push(O.internalFormat),_.push(O.format),_.push(O.type),_.push(O.generateMipmaps),_.push(O.premultiplyAlpha),_.push(O.flipY),_.push(O.unpackAlignment),_.push(O.colorSpace),_.join()}function X(O,_){let ne=i.get(O);if(O.isVideoTexture&&J(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ne.__version!==O.version){let oe=O.image;if(oe===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ne,O,_);return}}else O.isExternalTexture&&(ne.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+_)}function G(O,_){let ne=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){Ae(ne,O,_);return}else O.isExternalTexture&&(ne.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+_)}function H(O,_){let ne=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){Ae(ne,O,_);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+_)}function W(O,_){let ne=i.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&ne.__version!==O.version){Le(ne,O,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+_)}let pe={[Lc]:n.REPEAT,[Wr]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},ve={[bi]:n.NEAREST,[Yp]:n.NEAREST_MIPMAP_NEAREST,[_l]:n.NEAREST_MIPMAP_LINEAR,[Ci]:n.LINEAR,[fu]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},ae={[Kp]:n.NEVER,[nm]:n.ALWAYS,[Qp]:n.LESS,[Qu]:n.LEQUAL,[jp]:n.EQUAL,[ju]:n.GEQUAL,[em]:n.GREATER,[tm]:n.NOTEQUAL};function _e(O,_){if(_.type===Mr&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ci||_.magFilter===fu||_.magFilter===_l||_.magFilter===Js||_.minFilter===Ci||_.minFilter===fu||_.minFilter===_l||_.minFilter===Js)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,pe[_.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,pe[_.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,pe[_.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,ve[_.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,ve[_.minFilter]),_.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===bi||_.minFilter!==_l&&_.minFilter!==Js||_.type===Mr&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ze(O,_){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,_.addEventListener("dispose",P));let oe=_.source,fe=m.get(oe);fe===void 0&&(fe={},m.set(oe,fe));let Be=Z(_);if(Be!==O.__cacheKey){fe[Be]===void 0&&(fe[Be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),fe[Be].usedTimes++;let Ve=fe[O.__cacheKey];Ve!==void 0&&(fe[O.__cacheKey].usedTimes--,Ve.usedTimes===0&&U(_)),O.__cacheKey=Be,O.__webglTexture=fe[Be].texture}return ne}function q(O,_,ne){return Math.floor(Math.floor(O/ne)/_)}function ie(O,_,ne,oe){let Be=O.updateRanges;if(Be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,ne,oe,_.data);else{Be.sort((vt,Ye)=>vt.start-Ye.start);let Ve=0;for(let vt=1;vt<Be.length;vt++){let Ye=Be[Ve],Ze=Be[vt],Ue=Ye.start+Ye.count,gt=q(Ze.start,_.width,4),ht=q(Ye.start,_.width,4);Ze.start<=Ue+1&&gt===ht&&q(Ze.start+Ze.count-1,_.width,4)===gt?Ye.count=Math.max(Ye.count,Ze.start+Ze.count-Ye.start):(++Ve,Be[Ve]=Ze)}Be.length=Ve+1;let Me=t.getParameter(n.UNPACK_ROW_LENGTH),xe=t.getParameter(n.UNPACK_SKIP_PIXELS),We=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let vt=0,Ye=Be.length;vt<Ye;vt++){let Ze=Be[vt],Ue=Math.floor(Ze.start/4),gt=Math.ceil(Ze.count/4),ht=Ue%_.width,ee=Math.floor(Ue/_.width),Xe=gt,Te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,ht,ee,Xe,Te,ne,oe,_.data)}O.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Me),t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,We)}}function Ae(O,_,ne){let oe=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=n.TEXTURE_3D);let fe=ze(O,_),Be=_.source;t.bindTexture(oe,O.__webglTexture,n.TEXTURE0+ne);let Ve=i.get(Be);if(Be.version!==Ve.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Te=Mn.getPrimaries(Mn.workingColorSpace),Je=_.colorSpace===_s?null:Mn.getPrimaries(_.colorSpace),st=_.colorSpace===_s||Te===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let xe=g(_.image,!1,r.maxTextureSize);xe=jt(_,xe);let We=s.convert(_.format,_.colorSpace),vt=s.convert(_.type),Ye=d(_.internalFormat,We,vt,_.normalized,_.colorSpace,_.isVideoTexture);_e(oe,_);let Ze,Ue=_.mipmaps,gt=_.isVideoTexture!==!0,ht=Ve.__version===void 0||fe===!0,ee=Be.dataReady,Xe=A(_,xe);if(_.isDepthTexture)Ye=S(_.format===$s,_.type),ht&&(gt?t.texStorage2D(n.TEXTURE_2D,1,Ye,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Ye,xe.width,xe.height,0,We,vt,null));else if(_.isDataTexture)if(Ue.length>0){gt&&ht&&t.texStorage2D(n.TEXTURE_2D,Xe,Ye,Ue[0].width,Ue[0].height);for(let Te=0,Je=Ue.length;Te<Je;Te++)Ze=Ue[Te],gt?ee&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ze.width,Ze.height,We,vt,Ze.data):t.texImage2D(n.TEXTURE_2D,Te,Ye,Ze.width,Ze.height,0,We,vt,Ze.data);_.generateMipmaps=!1}else gt?(ht&&t.texStorage2D(n.TEXTURE_2D,Xe,Ye,xe.width,xe.height),ee&&ie(_,xe,We,vt)):t.texImage2D(n.TEXTURE_2D,0,Ye,xe.width,xe.height,0,We,vt,xe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){gt&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Ye,Ue[0].width,Ue[0].height,xe.depth);for(let Te=0,Je=Ue.length;Te<Je;Te++)if(Ze=Ue[Te],_.format!==Sr)if(We!==null)if(gt){if(ee)if(_.layerUpdates.size>0){let st=Hd(Ze.width,Ze.height,_.format,_.type);for(let Pe of _.layerUpdates){let ct=Ze.data.subarray(Pe*st/Ze.data.BYTES_PER_ELEMENT,(Pe+1)*st/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Pe,Ze.width,Ze.height,1,We,ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ze.width,Ze.height,xe.depth,We,Ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Ye,Ze.width,Ze.height,xe.depth,0,Ze.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ze.width,Ze.height,xe.depth,We,vt,Ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Ye,Ze.width,Ze.height,xe.depth,0,We,vt,Ze.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{gt&&ht&&t.texStorage2D(n.TEXTURE_2D,Xe,Ye,Ue[0].width,Ue[0].height);for(let Te=0,Je=Ue.length;Te<Je;Te++)Ze=Ue[Te],_.format!==Sr?We!==null?gt?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ze.width,Ze.height,We,Ze.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Ye,Ze.width,Ze.height,0,Ze.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?ee&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ze.width,Ze.height,We,vt,Ze.data):t.texImage2D(n.TEXTURE_2D,Te,Ye,Ze.width,Ze.height,0,We,vt,Ze.data)}else if(_.isDataArrayTexture)if(gt){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Ye,xe.width,xe.height,xe.depth),ee)if(_.layerUpdates.size>0){let Te=Hd(xe.width,xe.height,_.format,_.type);for(let Je of _.layerUpdates){let st=xe.data.subarray(Je*Te/xe.data.BYTES_PER_ELEMENT,(Je+1)*Te/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,xe.width,xe.height,1,We,vt,st)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,We,vt,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ye,xe.width,xe.height,xe.depth,0,We,vt,xe.data);else if(_.isData3DTexture)gt?(ht&&t.texStorage3D(n.TEXTURE_3D,Xe,Ye,xe.width,xe.height,xe.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,We,vt,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Ye,xe.width,xe.height,xe.depth,0,We,vt,xe.data);else if(_.isFramebufferTexture){if(ht)if(gt)t.texStorage2D(n.TEXTURE_2D,Xe,Ye,xe.width,xe.height);else{let Te=xe.width,Je=xe.height;for(let st=0;st<Xe;st++)t.texImage2D(n.TEXTURE_2D,st,Ye,Te,Je,0,We,vt,null),Te>>=1,Je>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let Te=n.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),xe.parentNode!==Te){Te.appendChild(xe),p.add(_),Te.onpaint=Je=>{let st=Je.changedElements;for(let Pe of p)st.includes(Pe.image)&&(Pe.needsUpdate=!0)},Te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xe);else{let st=n.RGBA,Pe=n.RGBA,ct=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,st,Pe,ct,xe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(gt&&ht){let Te=zt(Ue[0]);t.texStorage2D(n.TEXTURE_2D,Xe,Ye,Te.width,Te.height)}for(let Te=0,Je=Ue.length;Te<Je;Te++)Ze=Ue[Te],gt?ee&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,We,vt,Ze):t.texImage2D(n.TEXTURE_2D,Te,Ye,We,vt,Ze);_.generateMipmaps=!1}else if(gt){if(ht){let Te=zt(xe);t.texStorage2D(n.TEXTURE_2D,Xe,Ye,Te.width,Te.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,vt,xe)}else t.texImage2D(n.TEXTURE_2D,0,Ye,We,vt,xe);v(_)&&I(oe),Ve.__version=Be.version,_.onUpdate&&_.onUpdate(_)}O.__version=_.version}function Le(O,_,ne){if(_.image.length!==6)return;let oe=ze(O,_),fe=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+ne);let Be=i.get(fe);if(fe.version!==Be.__version||oe===!0){t.activeTexture(n.TEXTURE0+ne);let Ve=Mn.getPrimaries(Mn.workingColorSpace),Me=_.colorSpace===_s?null:Mn.getPrimaries(_.colorSpace),xe=_.colorSpace===_s||Ve===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let We=_.isCompressedTexture||_.image[0].isCompressedTexture,vt=_.image[0]&&_.image[0].isDataTexture,Ye=[];for(let Pe=0;Pe<6;Pe++)!We&&!vt?Ye[Pe]=g(_.image[Pe],!0,r.maxCubemapSize):Ye[Pe]=vt?_.image[Pe].image:_.image[Pe],Ye[Pe]=jt(_,Ye[Pe]);let Ze=Ye[0],Ue=s.convert(_.format,_.colorSpace),gt=s.convert(_.type),ht=d(_.internalFormat,Ue,gt,_.normalized,_.colorSpace),ee=_.isVideoTexture!==!0,Xe=Be.__version===void 0||oe===!0,Te=fe.dataReady,Je=A(_,Ze);_e(n.TEXTURE_CUBE_MAP,_);let st;if(We){ee&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ht,Ze.width,Ze.height);for(let Pe=0;Pe<6;Pe++){st=Ye[Pe].mipmaps;for(let ct=0;ct<st.length;ct++){let Ge=st[ct];_.format!==Sr?Ue!==null?ee?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,0,0,Ge.width,Ge.height,Ue,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,ht,Ge.width,Ge.height,0,Ge.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,0,0,Ge.width,Ge.height,Ue,gt,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,ht,Ge.width,Ge.height,0,Ue,gt,Ge.data)}}}else{if(st=_.mipmaps,ee&&Xe){st.length>0&&Je++;let Pe=zt(Ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ht,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(vt){ee?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ye[Pe].width,Ye[Pe].height,Ue,gt,Ye[Pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ht,Ye[Pe].width,Ye[Pe].height,0,Ue,gt,Ye[Pe].data);for(let ct=0;ct<st.length;ct++){let He=st[ct].image[Pe].image;ee?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,0,0,He.width,He.height,Ue,gt,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,ht,He.width,He.height,0,Ue,gt,He.data)}}else{ee?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ue,gt,Ye[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ht,Ue,gt,Ye[Pe]);for(let ct=0;ct<st.length;ct++){let Ge=st[ct];ee?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,0,0,Ue,gt,Ge.image[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,ht,Ue,gt,Ge.image[Pe])}}}v(_)&&I(n.TEXTURE_CUBE_MAP),Be.__version=fe.version,_.onUpdate&&_.onUpdate(_)}O.__version=_.version}function Ce(O,_,ne,oe,fe,Be){let Ve=s.convert(ne.format,ne.colorSpace),Me=s.convert(ne.type),xe=d(ne.internalFormat,Ve,Me,ne.normalized,ne.colorSpace),We=i.get(_),vt=i.get(ne);if(vt.__renderTarget=_,!We.__hasExternalTextures){let Ye=Math.max(1,_.width>>Be),Ze=Math.max(1,_.height>>Be);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Be,xe,Ye,Ze,_.depth,0,Ve,Me,null):t.texImage2D(fe,Be,xe,Ye,Ze,0,Ve,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),Kt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,fe,vt.__webglTexture,0,Pt(_)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,fe,vt.__webglTexture,Be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(O,_,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,O),_.depthBuffer){let oe=_.depthTexture,fe=oe&&oe.isDepthTexture?oe.type:null,Be=S(_.stencilBuffer,fe),Ve=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Kt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(_),Be,_.width,_.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(_),Be,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Be,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,O)}else{let oe=_.textures;for(let fe=0;fe<oe.length;fe++){let Be=oe[fe],Ve=s.convert(Be.format,Be.colorSpace),Me=s.convert(Be.type),xe=d(Be.internalFormat,Ve,Me,Be.normalized,Be.colorSpace);Kt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(_),xe,_.width,_.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(_),xe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,xe,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(O,_,ne){let oe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=i.get(_.depthTexture);if(fe.__renderTarget=_,(!fe.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),oe){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,_.depthTexture.addEventListener("dispose",P)),fe.__webglTexture===void 0){fe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),_e(n.TEXTURE_CUBE_MAP,_.depthTexture);let We=s.convert(_.depthTexture.format),vt=s.convert(_.depthTexture.type),Ye;_.depthTexture.format===Xr?Ye=n.DEPTH_COMPONENT24:_.depthTexture.format===$s&&(Ye=n.DEPTH24_STENCIL8);for(let Ze=0;Ze<6;Ze++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Ye,_.width,_.height,0,We,vt,null)}}else X(_.depthTexture,0);let Be=fe.__webglTexture,Ve=Pt(_),Me=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,xe=_.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Xr)Kt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,Me,Be,0,Ve):n.framebufferTexture2D(n.FRAMEBUFFER,xe,Me,Be,0);else if(_.depthTexture.format===$s)Kt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,Me,Be,0,Ve):n.framebufferTexture2D(n.FRAMEBUFFER,xe,Me,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(O){let _=i.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==O.depthTexture){let oe=O.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let fe=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",fe)};oe.addEventListener("dispose",fe),_.__depthDisposeCallback=fe}_.__boundDepthTexture=oe}if(O.depthTexture&&!_.__autoAllocateDepthBuffer)if(ne)for(let oe=0;oe<6;oe++)Ft(_.__webglFramebuffer[oe],O,oe);else{let oe=O.texture.mipmaps;oe&&oe.length>0?Ft(_.__webglFramebuffer[0],O,0):Ft(_.__webglFramebuffer,O,0)}else if(ne){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=n.createRenderbuffer(),nt(_.__webglDepthbuffer[oe],O,!1);else{let fe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=_.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,Be),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Be)}}else{let oe=O.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),nt(_.__webglDepthbuffer,O,!1);else{let fe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Be),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Be)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(O,_,ne){let oe=i.get(O);_!==void 0&&Ce(oe.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&lt(O)}function Xt(O){let _=O.texture,ne=i.get(O),oe=i.get(_);O.addEventListener("dispose",M);let fe=O.textures,Be=O.isWebGLCubeRenderTarget===!0,Ve=fe.length>1;if(Ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=_.version,a.memory.textures++),Be){ne.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(_.mipmaps&&_.mipmaps.length>0){ne.__webglFramebuffer[Me]=[];for(let xe=0;xe<_.mipmaps.length;xe++)ne.__webglFramebuffer[Me][xe]=n.createFramebuffer()}else ne.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Me=0;Me<_.mipmaps.length;Me++)ne.__webglFramebuffer[Me]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let Me=0,xe=fe.length;Me<xe;Me++){let We=i.get(fe[Me]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&Kt(O)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Me=0;Me<fe.length;Me++){let xe=fe[Me];ne.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[Me]);let We=s.convert(xe.format,xe.colorSpace),vt=s.convert(xe.type),Ye=d(xe.internalFormat,We,vt,xe.normalized,xe.colorSpace,O.isXRRenderTarget===!0),Ze=Pt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Ye,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,ne.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(ne.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Be){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),_e(n.TEXTURE_CUBE_MAP,_);for(let Me=0;Me<6;Me++)if(_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)Ce(ne.__webglFramebuffer[Me][xe],O,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xe);else Ce(ne.__webglFramebuffer[Me],O,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);v(_)&&I(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Me=0,xe=fe.length;Me<xe;Me++){let We=fe[Me],vt=i.get(We),Ye=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ye=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ye,vt.__webglTexture),_e(Ye,We),Ce(ne.__webglFramebuffer,O,We,n.COLOR_ATTACHMENT0+Me,Ye,0),v(We)&&I(Ye)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Me=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),_e(Me,_),_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)Ce(ne.__webglFramebuffer[xe],O,_,n.COLOR_ATTACHMENT0,Me,xe);else Ce(ne.__webglFramebuffer,O,_,n.COLOR_ATTACHMENT0,Me,0);v(_)&&I(Me),t.unbindTexture()}O.depthBuffer&&lt(O)}function ke(O){let _=O.textures;for(let ne=0,oe=_.length;ne<oe;ne++){let fe=_[ne];if(v(fe)){let Be=w(O),Ve=i.get(fe).__webglTexture;t.bindTexture(Be,Ve),I(Be),t.unbindTexture()}}}let mt=[],It=[];function pn(O){if(O.samples>0){if(Kt(O)===!1){let _=O.textures,ne=O.width,oe=O.height,fe=n.COLOR_BUFFER_BIT,Be=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(O),Me=_.length>1;if(Me)for(let We=0;We<_.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let xe=O.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let We=0;We<_.length;We++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[We]);let vt=i.get(_[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,ne,oe,0,0,ne,oe,fe,n.NEAREST),c===!0&&(mt.length=0,It.length=0,mt.push(n.COLOR_ATTACHMENT0+We),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(mt.push(Be),It.push(Be),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,It)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let We=0;We<_.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[We]);let vt=i.get(_[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,vt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let _=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Pt(O){return Math.min(r.maxSamples,O.samples)}function Kt(O){let _=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function J(O){let _=a.render.frame;u.get(O)!==_&&(u.set(O,_),O.update())}function jt(O,_){let ne=O.colorSpace,oe=O.format,fe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==Xo&&ne!==_s&&(Mn.getTransfer(ne)===Nn?(oe!==Sr||fe!==or)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",ne)),_}function zt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.getTextureUnits=y,this.setTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=_t,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Kt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function bM(n,e){function t(i,r=_s){let s,a=Mn.getTransfer(r);if(i===or)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pd)return n.BYTE;if(i===Ld)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===Lr)return n.UNSIGNED_INT;if(i===Mr)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===Ud)return n.ALPHA;if(i===Fd)return n.RGB;if(i===Sr)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===gu)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===Ml||i===Sl||i===bl||i===wl)if(a===Nn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ml)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ml)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mu||i===Su||i===bu||i===wu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Su)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tu||i===Eu||i===Au||i===Iu||i===Cu||i===Tl||i===Ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tu||i===Eu)return a===Nn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Au)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Iu)return s.COMPRESSED_R11_EAC;if(i===Cu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Tl)return s.COMPRESSED_RG11_EAC;if(i===Ru)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pu||i===Lu||i===Nu||i===Du||i===Uu||i===Fu||i===Ou||i===Bu||i===zu||i===ku||i===Vu||i===Gu||i===Hu||i===Wu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Du)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ou)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ku)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return a===Nn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xu||i===qu||i===Yu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xu)return a===Nn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zu||i===Ju||i===El||i===$u)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ju)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var wM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gr({vertexShader:wM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fn(new ul(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends qr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,p=null,h=null,m=null,x=null,b=typeof XRWebGLBinding<"u",g=new cf,v={},I=t.getContextAttributes(),w=null,d=null,S=[],A=[],P=new Et,M=null,R=null,U=new Gi;U.viewport=new $n;let E=new Gi;E.viewport=new $n;let V=[U,E],L=new ou,y=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=S[q];return ie===void 0&&(ie=new Ya,S[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=S[q];return ie===void 0&&(ie=new Ya,S[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=S[q];return ie===void 0&&(ie=new Ya,S[q]=ie),ie.getHandSpace()};function k(q){let ie=A.indexOf(q.inputSource);if(ie===-1)return;let Ae=S[ie];Ae!==void 0&&(Ae.update(q.inputSource,q.frame,l||a),Ae.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",X);for(let q=0;q<S.length;q++){let ie=A[q];ie!==null&&(A[q]=null,S[q].disconnect(ie))}y=null,D=null,g.reset();for(let q in v)delete v[q];if(e.setRenderTarget(w),m=null,h=null,p=null,r=null,d=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(P.width,P.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",X),I.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Le=null,Ce=null;I.depth&&(Ce=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=I.stencil?$s:Xr,Le=I.stencil?ro:Lr);let nt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(nt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),d=new sr(h.textureWidth,h.textureHeight,{format:Sr,type:or,depthTexture:new Gs(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new sr(m.framebufferWidth,m.framebufferHeight,{format:Sr,type:or,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let ie=0;ie<q.removed.length;ie++){let Ae=q.removed[ie],Le=A.indexOf(Ae);Le>=0&&(A[Le]=null,S[Le].disconnect(Ae))}for(let ie=0;ie<q.added.length;ie++){let Ae=q.added[ie],Le=A.indexOf(Ae);if(Le===-1){for(let nt=0;nt<S.length;nt++)if(nt>=A.length){A.push(Ae),Le=nt;break}else if(A[nt]===null){A[nt]=Ae,Le=nt;break}if(Le===-1)break}let Ce=S[Le];Ce&&Ce.connect(Ae)}}let G=new se,H=new se;function W(q,ie,Ae){G.setFromMatrixPosition(ie.matrixWorld),H.setFromMatrixPosition(Ae.matrixWorld);let Le=G.distanceTo(H),Ce=ie.projectionMatrix.elements,nt=Ae.projectionMatrix.elements,Ft=Ce[14]/(Ce[10]-1),lt=Ce[14]/(Ce[10]+1),_t=(Ce[9]+1)/Ce[5],Xt=(Ce[9]-1)/Ce[5],ke=(Ce[8]-1)/Ce[0],mt=(nt[8]+1)/nt[0],It=Ft*ke,pn=Ft*mt,Pt=Le/(-ke+mt),Kt=Pt*-ke;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Kt),q.translateZ(Pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let J=Ft+Pt,jt=lt+Pt,zt=It-Kt,O=pn+(Le-Kt),_=_t*lt/jt*J,ne=Xt*lt/jt*J;q.projectionMatrix.makePerspective(zt,O,_,ne,J,jt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function pe(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,Ae=q.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),L.near=E.near=U.near=ie,L.far=E.far=U.far=Ae,(y!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),y=L.near,D=L.far),L.layers.mask=q.layers.mask|6,U.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let Le=q.parent,Ce=L.cameras;pe(L,Le);for(let nt=0;nt<Ce.length;nt++)pe(Ce[nt],Le);Ce.length===2?W(L,U,E):L.projectionMatrix.copy(U.projectionMatrix),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),ve(q,L,Le)};function ve(q,ie,Ae){Ae===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(Ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Uc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(q){return v[q]};let ae=null;function _e(q,ie){if(u=ie.getViewerPose(l||a),x=ie,u!==null){let Ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(d,m.framebuffer),e.setRenderTarget(d));let Le=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let lt=0;lt<Ae.length;lt++){let _t=Ae[lt],Xt=null;if(m!==null)Xt=m.getViewport(_t);else{let mt=p.getViewSubImage(h,_t);Xt=mt.viewport,lt===0&&(e.setRenderTargetTextures(d,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(d))}let ke=V[lt];ke===void 0&&(ke=new Gi,ke.layers.enable(lt),ke.viewport=new $n,V[lt]=ke),ke.matrix.fromArray(_t.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(_t.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),lt===0&&(L.matrix.copy(ke.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(ke)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let lt=p.getDepthInformation(Ae[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,r.renderState)}if(Ce&&Ce.includes("camera-access")&&b){e.state.unbindTexture(),p=i.getBinding();for(let lt=0;lt<Ae.length;lt++){let _t=Ae[lt].camera;if(_t){let Xt=v[_t];Xt||(Xt=new nl,v[_t]=Xt);let ke=p.getCameraImage(_t);Xt.sourceTexture=ke}}}}for(let Ae=0;Ae<S.length;Ae++){let Le=A[Ae],Ce=S[Ae];Le!==null&&Ce!==void 0&&Ce.update(Le,ie,l||a)}ae&&ae(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),x=null}let ze=new Om;ze.setAnimationLoop(_e),this.setAnimationLoop=function(q){ae=q},this.dispose=function(){}}},EM=new Dn,Hm=new nn;Hm.set(-1,0,0,0,1,0,0,0,1);function AM(n,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function i(g,v){v.color.getRGB(g.fogColor.value,kd(n)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function r(g,v,I,w,d){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(g,v):v.isMeshLambertMaterial?(s(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(g,v),p(g,v)):v.isMeshPhongMaterial?(s(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(g,v),h(g,v),v.isMeshPhysicalMaterial&&m(g,v,d)):v.isMeshMatcapMaterial?(s(g,v),x(g,v)):v.isMeshDepthMaterial?s(g,v):v.isMeshDistanceMaterial?(s(g,v),b(g,v)):v.isMeshNormalMaterial?s(g,v):v.isLineBasicMaterial?(a(g,v),v.isLineDashedMaterial&&o(g,v)):v.isPointsMaterial?c(g,v,I,w):v.isSpriteMaterial?l(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Ki&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Ki&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let I=e.get(v),w=I.envMap,d=I.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(d)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hm),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function a(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function o(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function c(g,v,I,w){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*I,g.scale.value=w*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function l(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function p(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function h(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function m(g,v,I){g.ior.value=v.ior,v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ki&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,v){v.matcap&&(g.matcap.value=v.matcap)}function b(g,v){let I=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function IM(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,S){let A=S.program;i.uniformBlockBinding(d,A)}function l(d,S){let A=r[d.id];A===void 0&&(g(d),A=u(d),r[d.id]=A,d.addEventListener("dispose",I));let P=S.program;i.updateUBOMapping(d,P);let M=e.render.frame;s[d.id]!==M&&(h(d),s[d.id]=M)}function u(d){let S=p();d.__bindingPointIndex=S;let A=n.createBuffer(),P=d.__size,M=d.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,P,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,A),A}function p(){for(let d=0;d<o;d++)if(a.indexOf(d)===-1)return a.push(d),d;return $t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(d){let S=r[d.id],A=d.uniforms,P=d.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,R=A.length;M<R;M++){let U=A[M];if(Array.isArray(U))for(let E=0,V=U.length;E<V;E++)m(U[E],M,E,P);else m(U,M,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(d,S,A,P){if(b(d,S,A,P)===!0){let M=d.__offset,R=d.value;if(Array.isArray(R)){let U=0;for(let E=0;E<R.length;E++){let V=R[E],L=v(V);x(V,d.__data,U),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(U+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(R,d.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,d.__data)}}function x(d,S,A){typeof d=="number"||typeof d=="boolean"?S[0]=d:d.isMatrix3?(S[0]=d.elements[0],S[1]=d.elements[1],S[2]=d.elements[2],S[3]=0,S[4]=d.elements[3],S[5]=d.elements[4],S[6]=d.elements[5],S[7]=0,S[8]=d.elements[6],S[9]=d.elements[7],S[10]=d.elements[8],S[11]=0):ArrayBuffer.isView(d)?S.set(new d.constructor(d.buffer,d.byteOffset,S.length)):d.toArray(S,A)}function b(d,S,A,P){let M=d.value,R=S+"_"+A;if(P[R]===void 0)return typeof M=="number"||typeof M=="boolean"?P[R]=M:ArrayBuffer.isView(M)?P[R]=M.slice():P[R]=M.clone(),!0;{let U=P[R];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return P[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(U.equals(M)===!1)return U.copy(M),!0}}return!1}function g(d){let S=d.uniforms,A=0,P=16;for(let R=0,U=S.length;R<U;R++){let E=Array.isArray(S[R])?S[R]:[S[R]];for(let V=0,L=E.length;V<L;V++){let y=E[V],D=Array.isArray(y.value)?y.value:[y.value];for(let k=0,Z=D.length;k<Z;k++){let X=D[k],G=v(X),H=A%P,W=H%G.boundary,pe=H+W;A+=W,pe!==0&&P-pe<G.storage&&(A+=P-pe),y.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=A,A+=G.storage}}}let M=A%P;return M>0&&(A+=P-M),d.__size=A,d.__cache={},this}function v(d){let S={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(S.boundary=4,S.storage=4):d.isVector2?(S.boundary=8,S.storage=8):d.isVector3||d.isColor?(S.boundary=16,S.storage=12):d.isVector4?(S.boundary=16,S.storage=16):d.isMatrix3?(S.boundary=48,S.storage=48):d.isMatrix4?(S.boundary=64,S.storage=64):d.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(S.boundary=16,S.storage=d.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",d),S}function I(d){let S=d.target;S.removeEventListener("dispose",I);let A=a.indexOf(S.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function w(){for(let d in r)n.deleteBuffer(r[d]);a=[],r={},s={}}return{bind:c,update:l,dispose:w}}var CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qr=null;function RM(){return Qr===null&&(Qr=new jo(CM,16,16,Ks,Nr),Qr.name="DFG_LUT",Qr.minFilter=Ci,Qr.magFilter=Ci,Qr.wrapS=Wr,Qr.wrapT=Wr,Qr.generateMipmaps=!1,Qr.needsUpdate=!0),Qr}var rh=class{constructor(e={}){let{canvas:t=rm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:m=or}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let b=m,g=new Set([_u,yu,xu]),v=new Set([or,Lr,io,ro,mu,vu]),I=new Uint32Array(4),w=new Int32Array(4),d=new se,S=null,A=null,P=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,E=!1,V=null,L=null,y=null,D=null;this._outputColorSpace=$i;let k=0,Z=0,X=null,G=-1,H=null,W=new $n,pe=new $n,ve=null,ae=new un(0),_e=0,ze=t.width,q=t.height,ie=1,Ae=null,Le=null,Ce=new $n(0,0,ze,q),nt=new $n(0,0,ze,q),Ft=!1,lt=new Za,_t=!1,Xt=!1,ke=new Dn,mt=new se,It=new $n,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Kt(){return X===null?ie:1}let J=i;function jt(T,te){return t.getContext(T,te)}let zt,O,_,ne,oe,fe,Be,Ve,Me,xe,We,vt,Ye,Ze,Ue,gt,ht,ee,Xe,Te,Je,st,Pe;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Nt,!1),t.addEventListener("webglcontextcreationerror",Vt,!1),J===null){let te="webgl2";if(J=jt(te,T),J===null)throw jt(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",Vt,!1),$t("WebGLRenderer: "+T.message),T}function ct(){zt=new Oy(J),zt.init(),Je=new bM(J,zt),O=new Ay(J,zt,e,Je),_=new MM(J,zt),O.reversedDepthBuffer&&h&&_.buffers.depth.setReversed(!0),L=J.createFramebuffer(),y=J.createFramebuffer(),D=J.createFramebuffer(),ne=new ky(J),oe=new oM,fe=new SM(J,zt,_,oe,O,Je,ne),Be=new Fy(U),Ve=new Gv(J),st=new Ty(J,Ve),Me=new By(J,Ve,ne,st),xe=new Gy(J,Me,Ve,st,ne),ee=new Vy(J,O,fe),Ue=new Iy(oe),We=new aM(U,Be,zt,O,st,Ue),vt=new AM(U,oe),Ye=new cM,Ze=new mM(zt),ht=new wy(U,Be,_,xe,x,c),gt=new _M(U,xe,O),Pe=new IM(J,ne,O,_),Xe=new Ey(J,zt,ne),Te=new zy(J,zt,ne),ne.programs=We.programs,U.capabilities=O,U.extensions=zt,U.properties=oe,U.renderLists=Ye,U.shadowMap=gt,U.state=_,U.info=ne}b!==or&&(R=new Wy(b,t.width,t.height,o,r,s));let Ge=new uf(U,J);this.xr=Ge,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let T=zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(T){T!==void 0&&(ie=T,this.setSize(ze,q,!1))},this.getSize=function(T){return T.set(ze,q)},this.setSize=function(T,te,me=!0){if(Ge.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=T,q=te,t.width=Math.floor(T*ie),t.height=Math.floor(te*ie),me===!0&&(t.style.width=T+"px",t.style.height=te+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,te)},this.getDrawingBufferSize=function(T){return T.set(ze*ie,q*ie).floor()},this.setDrawingBufferSize=function(T,te,me){ze=T,q=te,ie=me,t.width=Math.floor(T*me),t.height=Math.floor(te*me),this.setViewport(0,0,T,te)},this.setEffects=function(T){if(b===or){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let te=0;te<T.length;te++)if(T[te].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,te,me,he){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,te,me,he),_.viewport(W.copy(Ce).multiplyScalar(ie).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,te,me,he){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,te,me,he),_.scissor(pe.copy(nt).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){_.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){Ae=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(T=!0,te=!0,me=!0){let he=0;if(T){let de=!1;if(X!==null){let tt=X.texture.format;de=g.has(tt)}if(de){let tt=X.texture.type,it=v.has(tt),qe=ht.getClearColor(),Re=ht.getClearAlpha(),At=qe.r,Ot=qe.g,rn=qe.b;it?(I[0]=At,I[1]=Ot,I[2]=rn,I[3]=Re,J.clearBufferuiv(J.COLOR,0,I)):(w[0]=At,w[1]=Ot,w[2]=rn,w[3]=Re,J.clearBufferiv(J.COLOR,0,w))}else he|=J.COLOR_BUFFER_BIT}te&&(he|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(he|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&J.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",Vt,!1),ht.dispose(),Ye.dispose(),Ze.dispose(),oe.dispose(),Be.dispose(),xe.dispose(),st.dispose(),Pe.dispose(),We.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",ci),Ge.removeEventListener("sessionend",jn),Gn.stop()};function He(T){T.preventDefault(),Bd("WebGLRenderer: Context Lost."),E=!0}function Nt(){Bd("WebGLRenderer: Context Restored."),E=!1;let T=ne.autoReset,te=gt.enabled,me=gt.autoUpdate,he=gt.needsUpdate,de=gt.type;ct(),ne.autoReset=T,gt.enabled=te,gt.autoUpdate=me,gt.needsUpdate=he,gt.type=de}function Vt(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dn(T){let te=T.target;te.removeEventListener("dispose",dn),an(te)}function an(T){Qe(T),oe.remove(T)}function Qe(T){let te=oe.get(T).programs;te!==void 0&&(te.forEach(function(me){We.releaseProgram(me)}),T.isShaderMaterial&&We.releaseShaderCache(T))}this.renderBufferDirect=function(T,te,me,he,de,tt){te===null&&(te=pn);let it=de.isMesh&&de.matrixWorld.determinantAffine()<0,qe=sn(T,te,me,he,de);_.setMaterial(he,it);let Re=me.index,At=1;if(he.wireframe===!0){if(Re=Me.getWireframeAttribute(me),Re===void 0)return;At=2}let Ot=me.drawRange,rn=me.attributes.position,Mt=Ot.start*At,Bt=(Ot.start+Ot.count)*At;tt!==null&&(Mt=Math.max(Mt,tt.start*At),Bt=Math.min(Bt,(tt.start+tt.count)*At)),Re!==null?(Mt=Math.max(Mt,0),Bt=Math.min(Bt,Re.count)):rn!=null&&(Mt=Math.max(Mt,0),Bt=Math.min(Bt,rn.count));let zn=Bt-Mt;if(zn<0||zn===1/0)return;st.setup(de,he,qe,me,Re);let Pn,Tn=Xe;if(Re!==null&&(Pn=Ve.get(Re),Tn=Te,Tn.setIndex(Pn)),de.isMesh)he.wireframe===!0?(_.setLineWidth(he.wireframeLinewidth*Kt()),Tn.setMode(J.LINES)):Tn.setMode(J.TRIANGLES);else if(de.isLine){let ai=he.linewidth;ai===void 0&&(ai=1),_.setLineWidth(ai*Kt()),de.isLineSegments?Tn.setMode(J.LINES):de.isLineLoop?Tn.setMode(J.LINE_LOOP):Tn.setMode(J.LINE_STRIP)}else de.isPoints?Tn.setMode(J.POINTS):de.isSprite&&Tn.setMode(J.TRIANGLES);if(de.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Tn.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let ai=de._multiDrawStarts,at=de._multiDrawCounts,On=de._multiDrawCount,ln=Re?Ve.get(Re).bytesPerElement:1,oi=oe.get(he).currentProgram.getUniforms();for(let Ni=0;Ni<On;Ni++)oi.setValue(J,"_gl_DrawID",Ni),Tn.render(ai[Ni]/ln,at[Ni])}else if(de.isInstancedMesh)Tn.renderInstances(Mt,zn,de.count);else if(me.isInstancedBufferGeometry){let ai=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,at=Math.min(me.instanceCount,ai);Tn.renderInstances(Mt,zn,at)}else Tn.render(Mt,zn)};function yn(T,te,me,he){V!==null&&T.isNodeMaterial&&V.setObject(he,T),_t===!0&&Ue.setState(T,me,!1),T.transparent===!0&&T.side===ar&&T.forceSinglePass===!1?(T.side=Ki,T.needsUpdate=!0,Qi(T,te,he),T.side=Ys,T.needsUpdate=!0,Qi(T,te,he),T.side=ar):Qi(T,te,he)}this.compile=function(T,te,me=null){me===null&&(me=T),V!==null&&V.renderStart(T,te,me),A=Ze.get(me),A.init(te),M.push(A),me.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(A.pushLight(de),de.castShadow&&A.pushShadow(de))}),T!==me&&T.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(A.pushLight(de),de.castShadow&&A.pushShadow(de))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),Xt=this.localClippingEnabled,_t=Ue.init(this.clippingPlanes,Xt),_t===!0&&Ue.setGlobalState(this.clippingPlanes,te),V!==null&&gt.render(A.state.shadowsArray,me,te);let he=new Set;return T.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let tt=de.material;if(tt)if(Array.isArray(tt))for(let it=0;it<tt.length;it++){let qe=tt[it];yn(qe,me,te,de),he.add(qe)}else yn(tt,me,te,de),he.add(tt)}),A=M.pop(),V!==null&&V.renderEnd(),he},this.compileAsync=function(T,te,me=null){let he=this.compile(T,te,me);return new Promise(de=>{function tt(){if(he.forEach(function(it){let Re=oe.get(it).currentProgram;(Re===void 0||Re.isReady())&&he.delete(it)}),he.size===0){de(T);return}setTimeout(tt,10)}zt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Bn=null;function yi(T){Bn&&Bn(T)}function ci(){Gn.stop()}function jn(){Gn.start()}let Gn=new Om;Gn.setAnimationLoop(yi),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(T){Bn=T,Ge.setAnimationLoop(T),T===null?Gn.stop():Gn.start()},Ge.addEventListener("sessionstart",ci),Ge.addEventListener("sessionend",jn),this.render=function(T,te){if(te!==void 0&&te.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;V!==null&&V.renderStart(T,te);let me=Ge.enabled===!0&&Ge.isPresenting===!0,he=R!==null&&(X===null||me)&&R.begin(U,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(te),te=Ge.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,te,X),A=Ze.get(T,M.length),A.init(te),A.state.textureUnits=fe.getTextureUnits(),M.push(A),ke.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),lt.setFromProjectionMatrix(ke,Rr,te.reversedDepth),Xt=this.localClippingEnabled,_t=Ue.init(this.clippingPlanes,Xt),S=Ye.get(T,P.length),S.init(),P.push(S),Ge.enabled===!0&&Ge.isPresenting===!0){let it=U.xr.getDepthSensingMesh();it!==null&&ei(it,te,-1/0,U.sortObjects)}ei(T,te,0,U.sortObjects),S.finish(),V!==null&&V.updateLights(A.state.lightsArray),U.sortObjects===!0&&S.sort(Ae,Le),Pt=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,Pt&&ht.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_t===!0&&Ue.beginShadows();let de=A.state.shadowsArray;if(gt.render(de,T,te),_t===!0&&Ue.endShadows(),(he&&R.hasRenderPass())===!1){let it=S.opaque,qe=S.transmissive;if(A.setupLights(),te.isArrayCamera){let Re=te.cameras;if(qe.length>0)for(let At=0,Ot=Re.length;At<Ot;At++){let rn=Re[At];Tr(it,qe,T,rn)}Pt&&ht.render(T);for(let At=0,Ot=Re.length;At<Ot;At++){let rn=Re[At];yt(S,T,rn,rn.viewport)}}else qe.length>0&&Tr(it,qe,T,te),Pt&&ht.render(T),yt(S,T,te)}X!==null&&Z===0&&(fe.updateMultisampleRenderTarget(X),fe.updateRenderTargetMipmap(X)),he&&R.end(U),T.isScene===!0&&T.onAfterRender(U,T,te),st.resetDefaultState(),G=-1,H=null,M.pop(),M.length>0?(A=M[M.length-1],fe.setTextureUnits(A.state.textureUnits),_t===!0&&Ue.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,P.pop(),P.length>0?S=P[P.length-1]:S=null,V!==null&&V.renderEnd()};function ei(T,te,me,he){if(T.visible===!1)return;if(T.layers.test(te.layers)){if(T.isGroup)me=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(te);else if(T.isLightProbeGrid)A.pushLightProbeGrid(T);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(lt)){he&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ke);let it=xe.update(T),qe=T.material;qe.visible&&S.push(T,it,qe,me,It.z,null,te)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(lt))){let it=xe.update(T),qe=T.material;if(he&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),It.copy(it.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(ke)),Array.isArray(qe)){let Re=it.groups;for(let At=0,Ot=Re.length;At<Ot;At++){let rn=Re[At],Mt=qe[rn.materialIndex];Mt&&Mt.visible&&S.push(T,it,Mt,me,It.z,rn,te)}}else qe.visible&&S.push(T,it,qe,me,It.z,null,te)}}let tt=T.children;for(let it=0,qe=tt.length;it<qe;it++)ei(tt[it],te,me,he)}function yt(T,te,me,he){let{opaque:de,transmissive:tt,transparent:it}=T;A.setupLightsView(me),_t===!0&&Ue.setGlobalState(U.clippingPlanes,me),he&&_.viewport(W.copy(he)),de.length>0&&In(de,te,me),tt.length>0&&In(tt,te,me),it.length>0&&In(it,te,me),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Tr(T,te,me,he){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[he.id]===void 0){let Mt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[he.id]=new sr(1,1,{generateMipmaps:!0,type:Mt?Nr:or,minFilter:Js,samples:Math.max(4,O.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mn.workingColorSpace})}let tt=A.state.transmissionRenderTarget[he.id],it=he.viewport||W;tt.setSize(it.z*U.transmissionResolutionScale,it.w*U.transmissionResolutionScale);let qe=U.getRenderTarget(),Re=U.getActiveCubeFace(),At=U.getActiveMipmapLevel();U.setRenderTarget(tt),U.getClearColor(ae),_e=U.getClearAlpha(),_e<1&&U.setClearColor(16777215,.5),U.clear(),Pt&&ht.render(me);let Ot=U.toneMapping;U.toneMapping=Pr;let rn=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),A.setupLightsView(he),_t===!0&&Ue.setGlobalState(U.clippingPlanes,he),In(T,me,he),fe.updateMultisampleRenderTarget(tt),fe.updateRenderTargetMipmap(tt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Bt=0,zn=te.length;Bt<zn;Bt++){let Pn=te[Bt],{object:Tn,geometry:ai,material:at,group:On}=Pn;if(at.side===ar&&Tn.layers.test(he.layers)){let ln=at.side;at.side=Ki,at.needsUpdate=!0,qt(Tn,me,he,ai,at,On),at.side=ln,at.needsUpdate=!0,Mt=!0}}Mt===!0&&(fe.updateMultisampleRenderTarget(tt),fe.updateRenderTargetMipmap(tt))}U.setRenderTarget(qe,Re,At),U.setClearColor(ae,_e),rn!==void 0&&(he.viewport=rn),U.toneMapping=Ot}function In(T,te,me){let he=te.isScene===!0?te.overrideMaterial:null;for(let de=0,tt=T.length;de<tt;de++){let it=T[de],{object:qe,geometry:Re,group:At}=it,Ot=it.material;Ot.allowOverride===!0&&he!==null&&(Ot=he),qe.layers.test(me.layers)&&qt(qe,te,me,Re,Ot,At)}}function qt(T,te,me,he,de,tt){V!==null&&de.isNodeMaterial&&V.setObject(T,de),T.onBeforeRender(U,te,me,he,de,tt),T.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),de.onBeforeRender(U,te,me,he,T,tt),de.transparent===!0&&de.side===ar&&de.forceSinglePass===!1?(de.side=Ki,de.needsUpdate=!0,U.renderBufferDirect(me,te,he,de,T,tt),de.side=Ys,de.needsUpdate=!0,U.renderBufferDirect(me,te,he,de,T,tt),de.side=ar):U.renderBufferDirect(me,te,he,de,T,tt),T.onAfterRender(U,te,me,he,de,tt)}function Qi(T,te,me){te.isScene!==!0&&(te=pn);let he=oe.get(T),de=A.state.lights,tt=A.state.shadowsArray,it=de.state.version,qe=We.getParameters(T,de.state,tt,te,me,A.state.lightProbeGridArray),Re=We.getProgramCacheKey(qe),At=he.programs;he.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?te.environment:null,he.fog=te.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;he.envMap=Be.get(T.envMap||he.environment,Ot),he.envMapRotation=he.environment!==null&&T.envMap===null?te.environmentRotation:T.envMapRotation,At===void 0&&(T.addEventListener("dispose",dn),At=new Map,he.programs=At);let rn=At.get(Re);if(rn!==void 0){if(he.currentProgram===rn&&he.lightsStateVersion===it)return Jt(T,qe),rn}else qe.uniforms=We.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,me,qe),T.onBeforeCompile(qe,U),rn=We.acquireProgram(qe,Re),At.set(Re,rn),he.uniforms=qe.uniforms;let Mt=he.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Mt.clippingPlanes=Ue.uniform),Jt(T,qe),he.needsLights=Ss(T),he.lightsStateVersion=it,he.needsLights&&(Mt.ambientLightColor.value=de.state.ambient,Mt.lightProbe.value=de.state.probe,Mt.sunLights.value=de.state.sun,Mt.sunLightShadows.value=de.state.sunShadow,Mt.directionalLights.value=de.state.directional,Mt.directionalLightShadows.value=de.state.directionalShadow,Mt.spotLights.value=de.state.spot,Mt.spotLightShadows.value=de.state.spotShadow,Mt.rectAreaLights.value=de.state.rectArea,Mt.ltc_1.value=de.state.rectAreaLTC1,Mt.ltc_2.value=de.state.rectAreaLTC2,Mt.pointLights.value=de.state.point,Mt.pointLightShadows.value=de.state.pointShadow,Mt.hemisphereLights.value=de.state.hemi,Mt.sunShadowMatrix.value=de.state.sunShadowMatrix,Mt.sunShadowCascade.value=de.state.sunShadowCascade,Mt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Mt.spotLightMatrix.value=de.state.spotLightMatrix,Mt.spotLightMap.value=de.state.spotLightMap,Mt.pointShadowMatrix.value=de.state.pointShadowMatrix),he.lightProbeGrid=A.state.lightProbeGridArray.length>0,he.currentProgram=rn,he.uniformsList=null,rn}function ts(T){if(T.uniformsList===null){let te=T.currentProgram.getUniforms();T.uniformsList=lo.seqWithValue(te.seq,T.uniforms)}return T.uniformsList}function Jt(T,te){let me=oe.get(T);me.outputColorSpace=te.outputColorSpace,me.batching=te.batching,me.batchingColor=te.batchingColor,me.instancing=te.instancing,me.instancingColor=te.instancingColor,me.instancingMorph=te.instancingMorph,me.skinning=te.skinning,me.morphTargets=te.morphTargets,me.morphNormals=te.morphNormals,me.morphColors=te.morphColors,me.morphTargetsCount=te.morphTargetsCount,me.numClippingPlanes=te.numClippingPlanes,me.numIntersection=te.numClipIntersection,me.vertexAlphas=te.vertexAlphas,me.vertexTangents=te.vertexTangents,me.toneMapping=te.toneMapping}function Cn(T,te){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;d.setFromMatrixPosition(te.matrixWorld);for(let me=0,he=T.length;me<he;me++){let de=T[me];if(de.texture!==null&&de.boundingBox.containsPoint(d))return de}return null}function sn(T,te,me,he,de){te.isScene!==!0&&(te=pn),fe.resetTextureUnits();let tt=te.fog,it=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?te.environment:null,qe=X===null?U.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Mn.workingColorSpace,Re=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,At=Be.get(he.envMap||it,Re),Ot=he.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,rn=!!me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Mt=!!me.morphAttributes.position,Bt=!!me.morphAttributes.normal,zn=!!me.morphAttributes.color,Pn=Pr;he.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Pn=U.toneMapping);let Tn=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,ai=Tn!==void 0?Tn.length:0,at=oe.get(he),On=A.state.lights;if(_t===!0&&(Xt===!0||T!==H)){let bn=T===H&&he.id===G;Ue.setState(he,T,bn)}let ln=!1;he.version===at.__version?(at.needsLights&&at.lightsStateVersion!==On.state.version||at.outputColorSpace!==qe||de.isBatchedMesh&&at.batching===!1||!de.isBatchedMesh&&at.batching===!0||de.isBatchedMesh&&at.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&at.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&at.instancing===!1||!de.isInstancedMesh&&at.instancing===!0||de.isSkinnedMesh&&at.skinning===!1||!de.isSkinnedMesh&&at.skinning===!0||de.isInstancedMesh&&at.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&at.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&at.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&at.instancingMorph===!1&&de.morphTexture!==null||at.envMap!==At||he.fog===!0&&at.fog!==tt||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ue.numPlanes||at.numIntersection!==Ue.numIntersection)||at.vertexAlphas!==Ot||at.vertexTangents!==rn||at.morphTargets!==Mt||at.morphNormals!==Bt||at.morphColors!==zn||at.toneMapping!==Pn||at.morphTargetsCount!==ai||!!at.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(ln=!0):(ln=!0,at.__version=he.version);let oi=at.currentProgram;ln===!0&&(oi=Qi(he,te,de),V&&he.isNodeMaterial&&V.onUpdateProgram(he,oi,at));let Ni=!1,wi=!1,qi=!1,Sn=oi.getUniforms(),Ln=at.uniforms;if(_.useProgram(oi.program)&&(Ni=!0,wi=!0,qi=!0),he.id!==G&&(G=he.id,wi=!0),at.needsLights){let bn=Cn(A.state.lightProbeGridArray,de);at.lightProbeGrid!==bn&&(at.lightProbeGrid=bn,wi=!0)}if(Ni||H!==T){_.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Sn.setValue(J,"projectionMatrix",T.projectionMatrix),Sn.setValue(J,"viewMatrix",T.matrixWorldInverse);let Di=Sn.map.cameraPosition;Di!==void 0&&Di.setValue(J,mt.setFromMatrixPosition(T.matrixWorld)),O.logarithmicDepthBuffer&&Sn.setValue(J,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Sn.setValue(J,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,wi=!0,qi=!0)}if(at.needsLights&&(On.state.sunShadowMap.length>0&&Sn.setValue(J,"sunShadowMap",On.state.sunShadowMap,fe),On.state.directionalShadowMap.length>0&&Sn.setValue(J,"directionalShadowMap",On.state.directionalShadowMap,fe),On.state.spotShadowMap.length>0&&Sn.setValue(J,"spotShadowMap",On.state.spotShadowMap,fe),On.state.pointShadowMap.length>0&&Sn.setValue(J,"pointShadowMap",On.state.pointShadowMap,fe)),de.isSkinnedMesh){Sn.setOptional(J,de,"bindMatrix"),Sn.setOptional(J,de,"bindMatrixInverse");let bn=de.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Sn.setValue(J,"boneTexture",bn.boneTexture,fe))}de.isBatchedMesh&&(Sn.setOptional(J,de,"batchingTexture"),Sn.setValue(J,"batchingTexture",de._matricesTexture,fe),Sn.setOptional(J,de,"batchingIdTexture"),Sn.setValue(J,"batchingIdTexture",de._indirectTexture,fe),Sn.setOptional(J,de,"batchingColorTexture"),de._colorsTexture!==null&&Sn.setValue(J,"batchingColorTexture",de._colorsTexture,fe));let Ti=me.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ee.update(de,me,oi),(wi||at.receiveShadow!==de.receiveShadow)&&(at.receiveShadow=de.receiveShadow,Sn.setValue(J,"receiveShadow",de.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&te.environment!==null&&(Ln.envMapIntensity.value=te.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=RM()),wi){if(Sn.setValue(J,"toneMappingExposure",U.toneMappingExposure),at.needsLights&&Li(Ln,qi),tt&&he.fog===!0&&vt.refreshFogUniforms(Ln,tt),vt.refreshMaterialUniforms(Ln,he,ie,q,A.state.transmissionRenderTarget[T.id]),at.needsLights&&at.lightProbeGrid){let bn=at.lightProbeGrid;Ln.probesSH.value=bn.texture,Ln.probesMin.value.copy(bn.boundingBox.min),Ln.probesMax.value.copy(bn.boundingBox.max),Ln.probesResolution.value.copy(bn.resolution)}lo.upload(J,ts(at),Ln,fe)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(lo.upload(J,ts(at),Ln,fe),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Sn.setValue(J,"center",de.center),Sn.setValue(J,"modelViewMatrix",de.modelViewMatrix),Sn.setValue(J,"normalMatrix",de.normalMatrix),Sn.setValue(J,"modelMatrix",de.matrixWorld),he.uniformsGroups!==void 0){let bn=he.uniformsGroups;for(let Di=0,Ei=bn.length;Di<Ei;Di++){let ns=bn[Di];Pe.update(ns,oi),Pe.bind(ns,oi)}}return oi}function Li(T,te){T.ambientLightColor.needsUpdate=te,T.lightProbe.needsUpdate=te,T.sunLights.needsUpdate=te,T.sunLightShadows.needsUpdate=te,T.directionalLights.needsUpdate=te,T.directionalLightShadows.needsUpdate=te,T.pointLights.needsUpdate=te,T.pointLightShadows.needsUpdate=te,T.spotLights.needsUpdate=te,T.spotLightShadows.needsUpdate=te,T.rectAreaLights.needsUpdate=te,T.hemisphereLights.needsUpdate=te}function Ss(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,te,me){let he=oe.get(T);he.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),oe.get(T.texture).__webglTexture=te,oe.get(T.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,te){let me=oe.get(T);me.__webglFramebuffer=te,me.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(T,te=0,me=0){X=T,k=te,Z=me;let he=null,de=!1,tt=!1;if(T){let qe=oe.get(T);if(qe.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(J.FRAMEBUFFER,qe.__webglFramebuffer),W.copy(T.viewport),pe.copy(T.scissor),ve=T.scissorTest,_.viewport(W),_.scissor(pe),_.setScissorTest(ve),G=-1;return}else if(qe.__webglFramebuffer===void 0)fe.setupRenderTarget(T);else if(qe.__hasExternalTextures)fe.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(qe.__boundDepthTexture!==Ot){if(Ot!==null&&oe.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(tt=!0);let At=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(At[te])?he=At[te][me]:he=At[te],de=!0):T.samples>0&&fe.useMultisampledRTT(T)===!1?he=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(At)?he=At[me]:he=At,W.copy(T.viewport),pe.copy(T.scissor),ve=T.scissorTest}else W.copy(Ce).multiplyScalar(ie).floor(),pe.copy(nt).multiplyScalar(ie).floor(),ve=Ft;if(me!==0&&(he=L),_.bindFramebuffer(J.FRAMEBUFFER,he)&&_.drawBuffers(T,he),_.viewport(W),_.scissor(pe),_.setScissorTest(ve),de){let qe=oe.get(T.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+te,qe.__webglTexture,me)}else if(tt){let qe=te;for(let Re=0;Re<T.textures.length;Re++){let At=oe.get(T.textures[Re]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Re,At.__webglTexture,me,qe)}}else if(T!==null&&me!==0){let qe=oe.get(T.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,qe.__webglTexture,me)}G=-1};function bs(T){let te=oe.get(T);return(te.__readFormat!==T.format||te.__readType!==T.type)&&(te.__readFormat=T.format,te.__readType=T.type,te.__formatReadable=O.textureFormatReadable(T.format),te.__typeReadable=O.textureTypeReadable(T.type)),te}this.readRenderTargetPixels=function(T,te,me,he,de,tt,it,qe=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&it!==void 0&&(Re=Re[it]),Re){_.bindFramebuffer(J.FRAMEBUFFER,Re);try{let At=T.textures[qe],Ot=At.format,rn=At.type;T.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+qe);let Mt=bs(At);if(Mt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=T.width-he&&me>=0&&me<=T.height-de&&J.readPixels(te,me,he,de,Je.convert(Ot),Je.convert(rn),tt)}finally{let At=X!==null?oe.get(X).__webglFramebuffer:null;_.bindFramebuffer(J.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,te,me,he,de,tt,it,qe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&it!==void 0&&(Re=Re[it]),Re)if(te>=0&&te<=T.width-he&&me>=0&&me<=T.height-de){_.bindFramebuffer(J.FRAMEBUFFER,Re);let At=T.textures[qe],Ot=At.format,rn=At.type;T.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+qe);let Mt=bs(At);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Bt),J.bufferData(J.PIXEL_PACK_BUFFER,tt.byteLength,J.STREAM_READ),J.readPixels(te,me,he,de,Je.convert(Ot),Je.convert(rn),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let zn=X!==null?oe.get(X).__webglFramebuffer:null;_.bindFramebuffer(J.FRAMEBUFFER,zn);let Pn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await am(J,Pn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Bt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,tt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Bt),J.deleteSync(Pn),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,te=null,me=0){let he=Math.pow(2,-me),de=Math.floor(T.image.width*he),tt=Math.floor(T.image.height*he),it=te!==null?te.x:0,qe=te!==null?te.y:0;fe.setTexture2D(T,0),J.copyTexSubImage2D(J.TEXTURE_2D,me,0,0,it,qe,de,tt),_.unbindTexture()},this.copyTextureToTexture=function(T,te,me=null,he=null,de=0,tt=0){let it,qe,Re,At,Ot,rn,Mt,Bt,zn,Pn=T.isCompressedTexture?T.mipmaps[tt]:T.image;if(me!==null)it=me.max.x-me.min.x,qe=me.max.y-me.min.y,Re=me.isBox3?me.max.z-me.min.z:1,At=me.min.x,Ot=me.min.y,rn=me.isBox3?me.min.z:0;else{let Ln=Math.pow(2,-de);it=Math.floor(Pn.width*Ln),qe=Math.floor(Pn.height*Ln),T.isDataArrayTexture?Re=Pn.depth:T.isData3DTexture?Re=Math.floor(Pn.depth*Ln):Re=1,At=0,Ot=0,rn=0}he!==null?(Mt=he.x,Bt=he.y,zn=he.z):(Mt=0,Bt=0,zn=0);let Tn=Je.convert(te.format),ai=Je.convert(te.type),at;te.isData3DTexture?(fe.setTexture3D(te,0),at=J.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(fe.setTexture2DArray(te,0),at=J.TEXTURE_2D_ARRAY):(fe.setTexture2D(te,0),at=J.TEXTURE_2D),_.activeTexture(J.TEXTURE0),_.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,te.flipY),_.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),_.pixelStorei(J.UNPACK_ALIGNMENT,te.unpackAlignment);let On=_.getParameter(J.UNPACK_ROW_LENGTH),ln=_.getParameter(J.UNPACK_IMAGE_HEIGHT),oi=_.getParameter(J.UNPACK_SKIP_PIXELS),Ni=_.getParameter(J.UNPACK_SKIP_ROWS),wi=_.getParameter(J.UNPACK_SKIP_IMAGES);_.pixelStorei(J.UNPACK_ROW_LENGTH,Pn.width),_.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Pn.height),_.pixelStorei(J.UNPACK_SKIP_PIXELS,At),_.pixelStorei(J.UNPACK_SKIP_ROWS,Ot),_.pixelStorei(J.UNPACK_SKIP_IMAGES,rn);let qi=T.isDataArrayTexture||T.isData3DTexture,Sn=te.isDataArrayTexture||te.isData3DTexture;if(T.isDepthTexture){let Ln=oe.get(T),Ti=oe.get(te),bn=oe.get(Ln.__renderTarget),Di=oe.get(Ti.__renderTarget);_.bindFramebuffer(J.READ_FRAMEBUFFER,bn.__webglFramebuffer),_.bindFramebuffer(J.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ei=0;Ei<Re;Ei++)qi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,de,rn+Ei),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,oe.get(te).__webglTexture,tt,zn+Ei)),J.blitFramebuffer(At,Ot,it,qe,Mt,Bt,it,qe,J.DEPTH_BUFFER_BIT,J.NEAREST);_.bindFramebuffer(J.READ_FRAMEBUFFER,null),_.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(de!==0||T.isRenderTargetTexture||oe.has(T)){let Ln=oe.get(T),Ti=oe.get(te);_.bindFramebuffer(J.READ_FRAMEBUFFER,y),_.bindFramebuffer(J.DRAW_FRAMEBUFFER,D);for(let bn=0;bn<Re;bn++)qi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ln.__webglTexture,de,rn+bn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ln.__webglTexture,de),Sn?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ti.__webglTexture,tt,zn+bn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ti.__webglTexture,tt),de!==0?J.blitFramebuffer(At,Ot,it,qe,Mt,Bt,it,qe,J.COLOR_BUFFER_BIT,J.NEAREST):Sn?J.copyTexSubImage3D(at,tt,Mt,Bt,zn+bn,At,Ot,it,qe):J.copyTexSubImage2D(at,tt,Mt,Bt,At,Ot,it,qe);_.bindFramebuffer(J.READ_FRAMEBUFFER,null),_.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Sn?T.isDataTexture||T.isData3DTexture?J.texSubImage3D(at,tt,Mt,Bt,zn,it,qe,Re,Tn,ai,Pn.data):te.isCompressedArrayTexture?J.compressedTexSubImage3D(at,tt,Mt,Bt,zn,it,qe,Re,Tn,Pn.data):J.texSubImage3D(at,tt,Mt,Bt,zn,it,qe,Re,Tn,ai,Pn):T.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,tt,Mt,Bt,it,qe,Tn,ai,Pn.data):T.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,tt,Mt,Bt,Pn.width,Pn.height,Tn,Pn.data):J.texSubImage2D(J.TEXTURE_2D,tt,Mt,Bt,it,qe,Tn,ai,Pn);_.pixelStorei(J.UNPACK_ROW_LENGTH,On),_.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ln),_.pixelStorei(J.UNPACK_SKIP_PIXELS,oi),_.pixelStorei(J.UNPACK_SKIP_ROWS,Ni),_.pixelStorei(J.UNPACK_SKIP_IMAGES,wi),tt===0&&te.generateMipmaps&&J.generateMipmap(at),_.unbindTexture()},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&fe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?fe.setTextureCube(T,0):T.isData3DTexture?fe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?fe.setTexture2DArray(T,0):fe.setTexture2D(T,0),_.unbindTexture()},this.resetState=function(){k=0,Z=0,X=null,_.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mn._getUnpackColorSpace()}};var Kn=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},Xm=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s};function PM(n){for(var e=atob(n),t=new Uint8Array(e.length),i=0;i<e.length;i++)t[i]=e.charCodeAt(i);for(var r=new DataView(t.buffer,t.byteOffset,t.byteLength),s=r.getUint32(8,!0),a=r.getUint32(12,!0),o=new Float32Array(s*3),c=new Float32Array(s*3),l=new Float32Array(s*2),u=16,i=0;i<s;i++)o[i*3]=r.getFloat32(u,!0),o[i*3+1]=r.getFloat32(u+4,!0),o[i*3+2]=r.getFloat32(u+8,!0),c[i*3]=r.getFloat32(u+12,!0),c[i*3+1]=r.getFloat32(u+16,!0),c[i*3+2]=r.getFloat32(u+20,!0),l[i*2]=r.getFloat32(u+24,!0),l[i*2+1]=r.getFloat32(u+28,!0),u+=32;for(var p=new Uint16Array(a),i=0;i<a;i++)p[i]=r.getUint16(u+i*2,!0);var h=new Ri;return h.setAttribute("position",new Rn(o,3)),h.setAttribute("normal",new Rn(c,3)),h.setAttribute("uv",new Rn(l,2)),h.setIndex(Array.from(p)),h}function Wm(n,e,t){return!n||t>=1?0:t<=-1?1.1:(1-t)*.55}function LM(n,e,t){var i,r,s,a,o,c,l,u,p,h,m,x,b,g,v,I,w,d=new rr,S=!!n.fairwayRamp,A=(b=n.cupX)!==null&&b!==void 0?b:0,P=(g=n.cupZ)!==null&&g!==void 0?g:-4.8,M=(v=n.cupRadius)!==null&&v!==void 0?v:.23,R=new mr(1,1,1),U=new Map,E=function(xe,We,vt,Ye,Ze,Ue,gt){var ht=U.get(gt);ht||(ht=new Pi({color:gt}),U.set(gt,ht));var ee=new Fn(R,ht);ee.position.set(xe,We,vt),ee.scale.set(Ye,Ze,Ue),d.add(ee)};try{for(var V=Kn([-3.2,3.2]),L=V.next();!L.done;L=V.next()){var y=L.value;E(y,-.65,0,.2,1.1,14.6,"#a1b8b1"),E(y-Math.sign(y)*.1,-.18,0,.2,.25,14.4,"#e9cea5")}}catch(xe){i={error:xe}}finally{try{L&&!L.done&&(r=V.return)&&r.call(V)}finally{if(i)throw i.error}}try{for(var D=Kn([-7.2,7.2]),k=D.next();!k.done;k=D.next()){var Z=k.value;E(0,-.65,Z,6.4,1.1,.2,"#a1b8b1"),E(0,-.18,Z-Math.sign(Z)*.1,6.2,.25,.2,"#e9cea5")}}catch(xe){s={error:xe}}finally{try{k&&!k.done&&(a=D.return)&&a.call(D)}finally{if(s)throw s.error}}var X=.5,G=.5;if(t){var H=t.getAttribute("uv"),W=t.getAttribute("normal");if(H&&W){for(var pe=0;pe<W.count&&W.getY(pe)<.9;)pe++;pe<H.count&&(X=H.getX(pe),G=H.getY(pe))}}var ve=!!(e&&(!((I=e.image)===null||I===void 0)&&I.complete)&&((w=e.image)===null||w===void 0?void 0:w.naturalWidth)>0),ae=ve?new Pi({map:e}):new Pi({color:"#6ec458"}),_e=ve?new Pi({map:e,color:"#779263"}):new Pi({color:"#5a9949"});e&&!ve&&(ae.userData.pendingTex={tex:e,color:"#ffffff"},_e.userData.pendingTex={tex:e,color:"#779263"});var ze=S?[[-7,-1],[-1,1],[1,7]]:[[-7,7]];try{for(var q=Kn(ze),ie=q.next();!ie.done;ie=q.next()){var Ae=Xm(ie.value,2),Le=Ae[0],Ce=Ae[1],nt=new Ka;if(nt.moveTo(-3,Le),nt.lineTo(3,Le),nt.lineTo(3,Ce),nt.lineTo(-3,Ce),nt.closePath(),P>Le&&P<Ce){var Ft=new fa;Ft.absarc(A,P,M,0,Math.PI*2,!0),nt.holes.push(Ft)}for(var lt=new hl(nt,32),_t=lt.getAttribute("position"),Xt=!1,ke=!1,mt=0;mt<_t.count;mt++){var It=_t.getX(mt),pn=_t.getY(mt),Pt=Wm(S,It,pn);Pt===0&&(Xt=!0),Pt>0&&(ke=!0),_t.setXYZ(mt,It,Pt,pn)}var Kt=lt.getIndex();if(Kt)for(var mt=0;mt<Kt.count;mt+=3){var J=Kt.getX(mt+1);Kt.setX(mt+1,Kt.getX(mt+2)),Kt.setX(mt+2,J)}lt.computeVertexNormals();for(var jt=lt.getAttribute("uv"),mt=0;mt<jt.count;mt++)jt.setXY(mt,X,G);var zt=new Fn(lt,S&&Xt&&ke?_e:ae);zt.name="continuous-fairway",d.add(zt)}}catch(xe){o={error:xe}}finally{try{ie&&!ie.done&&(c=q.return)&&c.call(q)}finally{if(o)throw o.error}}var O="#d69260",_="#f1bd87";try{for(var ne=Kn([-3.1,3.1]),oe=ne.next();!oe.done;oe=ne.next()){var y=oe.value;E(y,.12,0,.2,.3,14.2,O),E(y,.29,0,.22,.04,14.2,_)}}catch(xe){l={error:xe}}finally{try{oe&&!oe.done&&(u=ne.return)&&u.call(ne)}finally{if(l)throw l.error}}try{for(var fe=Kn([-7.1,7.1]),Be=fe.next();!Be.done;Be=fe.next()){var Z=Be.value;E(0,Wm(S,0,Z>0?6:-6)+.12,Z,6.4,.3,.2,O)}}catch(xe){p={error:xe}}finally{try{Be&&!Be.done&&(h=fe.return)&&h.call(fe)}finally{if(p)throw p.error}}if(S)try{for(var Ve=Kn([-3.1,3.1]),Me=Ve.next();!Me.done;Me=Ve.next()){var y=Me.value;E(y,.7,-4.5,.2,1.1,5.2,O)}}catch(xe){m={error:xe}}finally{try{Me&&!Me.done&&(x=Ve.return)&&x.call(Ve)}finally{if(m)throw m.error}}return d}function NM(n){var e,t=new rr,i=(e=n.cupRadius)!==null&&e!==void 0?e:.23,r=new Fn(new da(i,i*.89,.48,24,1,!0),new Pi({color:"#244640",side:ar}));r.position.y=-.24,t.add(r);var s=new Fn(new Ja(i*.91,24),new Jr({color:"#082c2b"}));s.rotation.x=-Math.PI/2,s.position.y=-.475,t.add(s);var a=new Fn(new da(i,i*.978,.09,24,1,!0),new Pi({color:"#eee9cf",side:ar}));a.position.y=-.045,t.add(a);var o=new Fn(new ja(i,i+.06,24),new Pi({color:"#fff7d1"}));return o.rotation.x=-Math.PI/2,o.position.y=.004,t.add(o),t}function DM(){for(var n,e,t=new rr,i=new mr(.18,1,.18),r=new Pi({color:"#b27b59"}),s=new mr(1.5,.2,1.6),a=new Pi({color:"#82b88b"}),o=new Hs(.62,7,5),c=new Hs(.49,7,5),l=new Pi({color:"#77b86b"}),u=new Pi({color:"#3e9d79"}),p=new $r(i,r,14),h=new $r(s,a,14),m=5,x=9,b=new $r(o,l,m),g=new $r(c,l,m),v=new $r(o,u,x),I=new $r(c,u,x),w=new Dn,d=0,S=0,A=0;A<14;A++){var P=A%2?-1:1,M=P*(3.8+A%3*.35),R=-6.5+Math.floor(A/2)*2;w.makeTranslation(M,-.02,R),p.setMatrixAt(A,w),w.makeTranslation(M,-.48,R),h.setMatrixAt(A,w),A%3===0?(w.makeTranslation(M,.5,R),b.setMatrixAt(d,w),w.makeTranslation(M,1,R),g.setMatrixAt(d,w),d++):(w.makeTranslation(M,.5,R),v.setMatrixAt(S,w),w.makeTranslation(M,1,R),I.setMatrixAt(S,w),S++)}try{for(var U=Kn([p,h,b,g,v,I]),E=U.next();!E.done;E=U.next()){var V=E.value;V.instanceMatrix.needsUpdate=!0,t.add(V)}}catch(L){n={error:L}}finally{try{E&&!E.done&&(e=U.return)&&e.call(U)}finally{if(n)throw n.error}}return t}function UM(n,e,t){for(var i=n.getAttribute("position"),r=0;r<i.count;r++){var s=e[r*3],a=e[r*3+1],o=e[r*3+2],c=a>.7?Math.max(0,Math.min(1,(-s-.035)/.32)):0;i.setXYZ(r,s,a+Math.sin(t*3.2+s*10)*.018*c,o+Math.sin(t*3.2+s*10+a*2)*.07*c)}i.needsUpdate=!0,n.computeVertexNormals()}function qm(n,e,t){var i=new Map,r=new Map,s=new Map,a,o,c,l,u;function p(){var w;return o||(a=document.createElement("canvas"),(w=a.addEventListener)===null||w===void 0||w.call(a,"webglcontextrestored",function(){var d,S;u=void 0;try{for(var A=Kn(s.values()),P=A.next();!P.done;P=A.next()){var M=P.value;M.compiled=!1,M.textureDirty=!0,M.lastRenderedTime=-1,M.lastFlagStep=-1}}catch(R){d={error:R}}finally{try{P&&!P.done&&(S=A.return)&&S.call(A)}finally{if(d)throw d.error}}t?.()}),c=document.createElement("canvas"),l=c.getContext("2d"),o=new rh({canvas:a,antialias:!0,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"default"}),o.shadowMap.type=cu,o)}function h(w){if(w){if(i.has(w))return i.get(w);var d=e.get(w);if(!(!d||d.mime!=="model/tora-mesh"||!d.data)){var S=PM(d.data);return i.set(w,S),S}}}function m(w){if(w){if(r.has(w))return r.get(w);var d=e.get(w);if(!(!d||!d.mime.startsWith("image/")||!d.data)){var S=new Image,A=new Hi(S);A.colorSpace=$i;var P=function(M){var R,U;A.needsUpdate=!0;try{for(var E=Kn(s.values()),V=E.next();!V.done;V=E.next()){var L=V.value;L.scene.traverse(function(y){var D,k,Z,X=y.isMesh&&y.material?Array.isArray(y.material)?y.material:[y.material]:[];try{for(var G=(D=void 0,Kn(X)),H=G.next();!H.done;H=G.next()){var W=H.value;!((Z=W.userData)===null||Z===void 0)&&Z.pendingTex&&W.userData.pendingTex.tex===A&&(W.map=A,W.color.set(W.userData.pendingTex.color||"#ffffff"),delete W.userData.pendingTex,W.needsUpdate=!0)}}catch(pe){D={error:pe}}finally{try{H&&!H.done&&(k=G.return)&&k.call(G)}finally{if(D)throw D.error}}}),L.textureDirty=!0}}catch(y){R={error:y}}finally{try{V&&!V.done&&(U=E.return)&&U.call(E)}finally{if(R)throw R.error}}M&&t?.()};return r.set(w,A),S.onload=function(){return P(!0)},S.src="data:"+d.mime+";base64,"+d.data,S.complete&&S.naturalWidth&&P(!1),A}}}function x(w){var d,S,A,P,M,R,U,E,V,L,y,D,k,Z,X,G,H,W,pe,ve,ae,_e,ze,q,ie,Ae,Le,Ce,nt,Ft,lt,_t,Xt,ke,mt,It,pn,Pt,Kt,J=w.parameters,jt=new Jo;jt.background=new un(J.skyColor||"#b8e2ed");var zt=new Gi((A=J.cameraFov)!==null&&A!==void 0?A:39,1,.1,120);zt.position.set((P=J.cameraX)!==null&&P!==void 0?P:10,(M=J.cameraY)!==null&&M!==void 0?M:18,(R=J.cameraZ)!==null&&R!==void 0?R:21),zt.lookAt((U=J.lookAtX)!==null&&U!==void 0?U:0,(E=J.lookAtY)!==null&&E!==void 0?E:.15,(V=J.lookAtZ)!==null&&V!==void 0?V:0),jt.add(new pl(J.hemiSkyColor||"#fff9dd",J.hemiGroundColor||"#527b75",(L=J.hemiIntensity)!==null&&L!==void 0?L:1.8));var O=new vl(J.sunColor||"#fff0cf",(y=J.sunIntensity)!==null&&y!==void 0?y:2.1);O.position.set((D=J.sunX)!==null&&D!==void 0?D:-9,(k=J.sunY)!==null&&k!==void 0?k:18,(Z=J.sunZ)!==null&&Z!==void 0?Z:8),jt.add(O);var _=m((G=(X=w.assetSlots)===null||X===void 0?void 0:X[0])===null||G===void 0?void 0:G.assetId),ne=new Map,oe=[],fe=[],Be=[],Ve=function(Ge){var He,Nt;try{for(var Vt=Kn(n.components),dn=Vt.next();!dn.done;dn=Vt.next()){var an=dn.value;an.parentId===Ge&&an.contract==="native.mesh3d.v1"&&!an.prototype&&(Be.push(an),Ve(an.id))}}catch(Qe){He={error:Qe}}finally{try{dn&&!dn.done&&(Nt=Vt.return)&&Nt.call(Vt)}finally{if(He)throw He.error}}};Ve(w.id);var Me=function(Ge){var He=Ge.parameters,Nt=Ge.parentId===w.id?jt:(H=ne.get(Ge.parentId))!==null&&H!==void 0?H:jt,Vt=void 0,dn=function(){var jn,Gn,ei={},yt=!!(_&&(!((jn=_.image)===null||jn===void 0)&&jn.complete)&&((Gn=_.image)===null||Gn===void 0?void 0:Gn.naturalWidth)>0);He.useTexture&&_&&yt?ei.map=_:ei.color=He.useTexture?He.waveFlag?"#e85d56":"#d89b6a":He.color||"#ffffff",He.doubleSide&&(ei.side=ar),He.opacity<1&&(ei.transparent=!0,ei.opacity=He.opacity,ei.depthWrite=!1);var Tr=He.unlit?new Jr(ei):new Pi(ei);return He.useTexture&&_&&!yt&&(Tr.userData.pendingTex={tex:_,color:"#ffffff"}),Tr};if(He.primitive==="group")Vt=new rr;else if(He.primitive==="fairway")Vt=LM(He,_,h((pe=(W=Ge.assetSlots)===null||W===void 0?void 0:W[0])===null||pe===void 0?void 0:pe.assetId));else if(He.primitive==="cup")Vt=NM(He);else if(He.primitive==="garden")Vt=DM();else if(He.primitive==="mesh"){var an=h((ae=(ve=Ge.assetSlots)===null||ve===void 0?void 0:ve[0])===null||ae===void 0?void 0:ae.assetId),Qe=He.waveFlag&&an?an.clone():an??new mr(1,1,1);Vt=new Fn(Qe,dn()),He.waveFlag&&an&&oe.push({geo:Qe,rest:new Float32Array(Qe.getAttribute("position").array)})}else He.primitive==="sphere"?Vt=new Fn(new Hs((_e=He.radiusTop)!==null&&_e!==void 0?_e:.5,16,12),dn()):He.primitive==="cylinder"?Vt=new Fn(new da((ze=He.radiusTop)!==null&&ze!==void 0?ze:.23,(q=He.radiusBottom)!==null&&q!==void 0?q:.21,1,32,1,!!He.openEnded),dn()):He.primitive==="ring"?Vt=new Fn(new ja((ie=He.innerRadius)!==null&&ie!==void 0?ie:0,(Ae=He.radiusTop)!==null&&Ae!==void 0?Ae:.15,24),dn()):He.primitive==="circle"?Vt=new Fn(new Ja((Le=He.radiusTop)!==null&&Le!==void 0?Le:.21,32),dn()):Vt=new Fn(new mr(1,1,1),dn());if(Vt.position.set((Ce=He.x)!==null&&Ce!==void 0?Ce:0,(nt=He.y)!==null&&nt!==void 0?nt:0,(Ft=He.z)!==null&&Ft!==void 0?Ft:0),Vt.rotation.set((lt=He.rx)!==null&&lt!==void 0?lt:0,(_t=He.ry)!==null&&_t!==void 0?_t:0,(Xt=He.rz)!==null&&Xt!==void 0?Xt:0),Vt.scale.set((ke=He.sx)!==null&&ke!==void 0?ke:1,(mt=He.sy)!==null&&mt!==void 0?mt:1,(It=He.sz)!==null&&It!==void 0?It:1),Vt.visible=He.visible!==!1,Nt.add(Vt),ne.set(Ge.id,Vt),He.confetti){var yn=new rr,Bn=new mr(.08,.025,.12),yi=["#ffda69","#fff6c9","#ef8774","#7cc6bf"].map(function(jn){return new Jr({color:jn})}),ci=Array.from({length:28},function(jn,Gn){var ei=new Fn(Bn,yi[Gn%4]);return ei.visible=!1,yn.add(ei),ei});jt.add(yn),fe.push({id:Ge.id,origin:{x:(pn=He.x)!==null&&pn!==void 0?pn:0,y:(Pt=He.y)!==null&&Pt!==void 0?Pt:0,z:(Kt=He.z)!==null&&Kt!==void 0?Kt:0},pieces:ci})}};try{for(var xe=Kn(Be),We=xe.next();!We.done;We=xe.next()){var vt=We.value;Me(vt)}}catch(Ge){d={error:Ge}}finally{try{We&&!We.done&&(S=xe.return)&&S.call(xe)}finally{if(d)throw d.error}}var Ye=new rr;jt.add(Ye);var Ze=new Hs(1,8,5),Ue=new Jr({color:"#fff1a2",transparent:!0,opacity:.85}),gt=Array.from({length:24},function(){var Ge=new Fn(Ze,Ue);return Ge.visible=!1,Ye.add(Ge),Ge}),ht=new gl,ee=new Et,Xe=new se,Te=new fr(new se(0,1,0),0),Je=new se,st="",Pe=Array.from(ne,function(Ge){var He=Xm(Ge,2),Nt=He[0],Vt=He[1];return{id:Nt,obj:Vt,comp:n.components.find(function(dn){return dn.id===Nt})}}).filter(function(Ge){return Ge.comp}),ct={id:w.id,scene:jt,camera:zt,nodes:ne,nodeEntries:Pe,wavingFlags:oe,confettiSystems:fe,guideGroup:Ye,guidePool:gt,compiled:!1,lastRenderMs:0,textureDirty:!0,skyColor:J.skyColor||"#b8e2ed",lastWaveAt:-1,lastRenderedTime:-1,lastRenderedW:0,lastRenderedH:0,guideDirty:!0,focusZ:0,lastTime:-1,lastWidth:0,lastHeight:0,setGuide:function(Ge){var He=Ge?Math.min(Ge.length,gt.length):0,Nt=He?Ge.slice(0,He).map(function(yn){return"".concat(yn.x.toFixed(2),",").concat(yn.y.toFixed(2),",").concat(yn.z.toFixed(2))}).join("|"):"";if(Nt!==st){st=Nt,ct.guideDirty=!0;for(var Vt=0;Vt<gt.length;Vt++){var dn=gt[Vt];if(Vt<He){var an=Ge[Vt],Qe=.055*(1-Vt/He*.5);dn.visible=!0,dn.scale.setScalar(Qe),dn.position.set(an.x,an.y+.03,an.z)}else dn.visible=!1}}},project:function(Ge,He,Nt){return Xe.set(Ge.x,Ge.y,Ge.z).project(zt),{x:(Xe.x+1)*He/2,y:(1-Xe.y)*Nt/2}},unproject:function(Ge,He,Nt,Vt,dn){return ee.set(Ge/Nt*2-1,1-He/Vt*2),ht.setFromCamera(ee,zt),Te.constant=-dn,ht.ray.intersectPlane(Te,Je)?{x:Je.x,y:Je.y,z:Je.z}:null}};return s.set(w.id,ct),ct}function b(w){var d;return(d=s.get(w.id))!==null&&d!==void 0?d:x(w)}function g(w,d,S,A,P,M,R){var U,E,V,L,y,D,k,Z,X,G,H,W,pe,ve,ae,_e,ze,q,ie,Ae,Le,Ce,nt,Ft,lt,_t,Xt,ke,mt,It,pn,Pt,Kt,J,jt,zt,O,_,ne,oe,fe,Be,Ve,Me,xe,We,vt,Ye,Ze,Ue,gt,ht,ee,Xe,Te,Je=R.time,st=R.ambientTime,Pe=R.propsOf,ct=R.bodies3d,Ge=R.aimLocked,He=R.groundFn,Nt=R.worldWidth,Vt=Nt===void 0?P:Nt,dn=R.worldHeight,an=dn===void 0?M:dn,Qe=b(w),yn=st??Je,Bn=Pe(w),yi=Bn.skyColor||"#b8e2ed";Qe.skyColor!==yi&&(Qe.skyColor=yi,Qe.scene.background=new un(yi));try{for(var ci=Kn(Qe.nodeEntries),jn=ci.next();!jn.done;jn=ci.next()){var Gn=jn.value,ei=Gn.id,yt=Gn.obj,Tr=Gn.comp,In=Pe(Tr);yt.visible=In.visible!==!1;var qt=ct?.get(ei);if(qt&&qt.mode==="dynamic"){var Qi=qt.captured?Math.min(1,((ae=qt.captureElapsed)!==null&&ae!==void 0?ae:0)/.55):0,ts=qt.captured&&qt.captureTarget?qt.x+(qt.captureTarget.x-qt.x)*Qi:qt.x,Jt=qt.y-Qi*.45,Cn=qt.captured&&qt.captureTarget?qt.z+(qt.captureTarget.z-qt.z)*Qi:qt.z;yt.position.set(ts,Jt,Cn);var sn=1-Qi*.65;yt.scale.set(((_e=In.sx)!==null&&_e!==void 0?_e:1)*sn,((ze=In.sy)!==null&&ze!==void 0?ze:1)*sn,((q=In.sz)!==null&&q!==void 0?q:1)*sn),yt.rotation.set(-((ie=qt.spin)!==null&&ie!==void 0?ie:0),(Ae=In.ry)!==null&&Ae!==void 0?Ae:0,((Le=qt.spin)!==null&&Le!==void 0?Le:0)*.22)}else if(qt&&qt.mode==="kinematic")yt.position.set(qt.x,(nt=(Ce=qt.y)!==null&&Ce!==void 0?Ce:In.y)!==null&&nt!==void 0?nt:0,qt.z),yt.rotation.set((Ft=In.rx)!==null&&Ft!==void 0?Ft:0,-((_t=(lt=qt.angle)!==null&&lt!==void 0?lt:In.ry)!==null&&_t!==void 0?_t:0),(Xt=In.rz)!==null&&Xt!==void 0?Xt:0);else if(In.dropShadowOf&&ct?.has(In.dropShadowOf)){var Li=ct.get(In.dropShadowOf),Ss=He?(ke=He(Li,Li.x,Li.z))!==null&&ke!==void 0?ke:-1:0;yt.position.set(Li.x,Ss+.008,Li.z);var bs=Math.max(0,Li.y-Ss-Li.radius);yt.material&&(yt.material.opacity=.22/(1+bs*2));var sn=1+bs*.4;yt.scale.set(sn,sn,sn),yt.visible=!Li.captured&&In.visible!==!1}else yt.position.set((mt=In.x)!==null&&mt!==void 0?mt:0,(It=In.y)!==null&&It!==void 0?It:0,(pn=In.z)!==null&&pn!==void 0?pn:0),yt.rotation.set((Pt=In.rx)!==null&&Pt!==void 0?Pt:0,(Kt=In.ry)!==null&&Kt!==void 0?Kt:0,(J=In.rz)!==null&&J!==void 0?J:0),yt.scale.set((jt=In.sx)!==null&&jt!==void 0?jt:1,(zt=In.sy)!==null&&zt!==void 0?zt:1,(O=In.sz)!==null&&O!==void 0?O:1)}}catch(ui){U={error:ui}}finally{try{jn&&!jn.done&&(E=ci.return)&&E.call(ci)}finally{if(U)throw U.error}}var T;if(ct)try{for(var te=Kn(ct.values()),me=te.next();!me.done;me=te.next()){var qt=me.value;if(qt.stageId===w.id&&qt.captured){T=qt;break}}}catch(ui){V={error:ui}}finally{try{me&&!me.done&&(L=te.return)&&L.call(te)}finally{if(V)throw V.error}}var he=function(ui){var Fl=!!T,Dr=T&&(_=T.captureElapsed)!==null&&_!==void 0?_:0;ui.pieces.forEach(function(mo,is){var ji,kn,wn,fi,_i,vo;if(mo.visible=Fl,!!Fl){var Ol=is*2.399,Bl=(kn=(ji=T.captureTarget)===null||ji===void 0?void 0:ji.x)!==null&&kn!==void 0?kn:ui.origin.x,go=(fi=(wn=T.captureTarget)===null||wn===void 0?void 0:wn.y)!==null&&fi!==void 0?fi:ui.origin.y,mh=(vo=(_i=T.captureTarget)===null||_i===void 0?void 0:_i.z)!==null&&vo!==void 0?vo:ui.origin.z;mo.position.set(Bl+Math.cos(Ol)*Dr*(.5+is%4*.17),go+.3+Math.sin(Math.min(1,Dr/2)*Math.PI)*(1+is%5*.15),mh+Math.sin(Ol)*Dr*(.5+is%4*.17)),mo.rotation.set(Dr*3+is,Dr*2+is,Math.sin(Dr+is))}})};try{for(var de=Kn(Qe.confettiSystems),tt=de.next();!tt.done;tt=de.next()){var it=tt.value;he(it)}}catch(ui){y={error:ui}}finally{try{tt&&!tt.done&&(D=de.return)&&D.call(de)}finally{if(y)throw y.error}}var qe=an>=Vt,Re=Qe.lastTime<0||yn<Qe.lastTime?0:Math.min(.05,yn-Qe.lastTime),At=Bn.followTargetId?ct?.get(Bn.followTargetId):void 0,Ot=At?At.z*((ne=Bn.followZFactor)!==null&&ne!==void 0?ne:.12):(oe=Bn.lookAtZ)!==null&&oe!==void 0?oe:0;Qe.lastTime<0||yn<Qe.lastTime?Qe.focusZ=Ot:Ge||(Qe.focusZ+=(Ot-Qe.focusZ)*(1-Math.exp(-6*Re))),Qe.lastTime=yn,Qe.camera.aspect=Vt/Math.max(1,an);var rn=Math.max(0,1-yn/1.5),Mt=!Bn.followTargetId&&((fe=Bn.introLift)!==null&&fe!==void 0?fe:2)===0;if(!Ge){var Bt=Mt?Math.sin(yn*.42)*1.15:0,zn=Mt?(Math.cos(yn*.42)-1)*.55:0,Pn=(qe?(Be=Bn.cameraX)!==null&&Be!==void 0?Be:10:(Ve=Bn.landscapeCameraX)!==null&&Ve!==void 0?Ve:13)+Bt,Tn=qe?((Me=Bn.cameraY)!==null&&Me!==void 0?Me:18)+rn*((xe=Bn.introLift)!==null&&xe!==void 0?xe:2):(We=Bn.landscapeCameraY)!==null&&We!==void 0?We:15,ai=(qe?(vt=Bn.cameraZ)!==null&&vt!==void 0?vt:21:(Ye=Bn.landscapeCameraZ)!==null&&Ye!==void 0?Ye:18)+zn,at=Re===0?Tn:Qe.camera.position.y+(Tn-Qe.camera.position.y)*(1-Math.exp(-6*Re));Qe.camera.position.set(Pn,at,ai+Qe.focusZ),Qe.camera.fov=qe?(Ze=Bn.cameraFov)!==null&&Ze!==void 0?Ze:39:(Ue=Bn.landscapeCameraFov)!==null&&Ue!==void 0?Ue:22.6199,Qe.camera.lookAt((gt=Bn.lookAtX)!==null&&gt!==void 0?gt:0,(ht=Bn.lookAtY)!==null&&ht!==void 0?ht:.15,Qe.focusZ)}if(Qe.camera.updateProjectionMatrix(),S<2||A<2)return d.fillStyle=Qe.skyColor,d.fillRect(0,0,P,M),Qe;var On=p();if(!((Te=(Xe=(ee=On.getContext)===null||ee===void 0?void 0:ee.call(On))===null||Xe===void 0?void 0:Xe.isContextLost)===null||Te===void 0)&&Te.call(Xe))return d.fillStyle=Qe.skyColor,d.fillRect(0,0,P,M),Qe;var ln=Math.max(S,A,1),oi=520,Ni=ln>oi?oi/ln:1,wi=Math.max(2,Math.round(S*Ni)),qi=Math.max(2,Math.round(A*Ni)),Sn=a.width!==wi||a.height!==qi;if(Sn&&(On.setPixelRatio(1),On.setSize(wi,qi,!1),c.width=wi,c.height=qi,u=void 0),!Qe.compiled){Qe.compiled=!0;var Ln=[];Qe.guidePool[0]&&!Qe.guidePool[0].visible&&(Qe.guidePool[0].visible=!0,Qe.guidePool[0].position.set(0,-99,0),Ln.push(Qe.guidePool[0]));try{for(var Ti=Kn(Qe.confettiSystems),bn=Ti.next();!bn.done;bn=Ti.next()){var it=bn.value;it.pieces[0]&&!it.pieces[0].visible&&(it.pieces[0].visible=!0,it.pieces[0].position.set(0,-99,0),Ln.push(it.pieces[0]))}}catch(ui){k={error:ui}}finally{try{bn&&!bn.done&&(Z=Ti.return)&&Z.call(Ti)}finally{if(k)throw k.error}}On.compile(Qe.scene,Qe.camera);try{for(var Di=Kn(Ln),Ei=Di.next();!Ei.done;Ei=Di.next()){var ns=Ei.value;ns.visible=!1}}catch(ui){X={error:ui}}finally{try{Ei&&!Ei.done&&(G=Di.return)&&G.call(Di)}finally{if(X)throw X.error}}}var Ul=!1;if(ct)try{for(var ws=Kn(ct.values()),Ts=ws.next();!Ts.done;Ts=ws.next()){var qt=Ts.value;if(qt.stageId===w.id&&(qt.mode==="kinematic"||qt.mode==="dynamic"&&(!qt.atRest||qt.captured))){Ul=!0;break}}}catch(ui){H={error:ui}}finally{try{Ts&&!Ts.done&&(W=ws.return)&&W.call(ws)}finally{if(H)throw H.error}}var js=Math.floor(yn*20),ph=Qe.wavingFlags.length>0&&Qe.lastFlagStep!==js,ya=Mt&&Math.abs(yn-Qe.lastRenderedTime)>=.032,fo=Ul&&Qe.lastRenderedTime!==yn,Es=Sn||u!==w.id||Qe.guideDirty||Qe.textureDirty||Qe.lastRenderedTime<0||Qe.lastRenderedW!==wi||Qe.lastRenderedH!==qi||ph||ya||fo;if(Es){if(Qe.wavingFlags.length>0&&Qe.lastFlagStep!==js){try{for(var ea=Kn(Qe.wavingFlags),As=ea.next();!As.done;As=ea.next()){var po=As.value;UM(po.geo,po.rest,js/20)}}catch(ui){pe={error:ui}}finally{try{As&&!As.done&&(ve=ea.return)&&ve.call(ea)}finally{if(pe)throw pe.error}}Qe.lastFlagStep=js}On.setClearColor(Qe.skyColor,1),On.render(Qe.scene,Qe.camera),a.width>0&&a.height>0&&(l.drawImage(a,0,0,wi,qi),u=w.id),Qe.lastRenderedTime=yn,Qe.lastRenderedW=wi,Qe.lastRenderedH=qi,Qe.guideDirty=!1,Qe.textureDirty=!1}return Qe.lastWidth=P,Qe.lastHeight=M,c.width>0&&c.height>0&&d.drawImage(c,0,0,P,M),Qe}function v(){var w,d;try{for(var S=Kn(s.values()),A=S.next();!A.done;A=S.next()){var P=A.value;P.focusZ=0,P.lastTime=-1,P.lastRenderedTime=-1,P.lastFlagStep=-1,P.guideDirty=!0,P.setGuide([])}}catch(M){w={error:M}}finally{try{A&&!A.done&&(d=S.return)&&d.call(S)}finally{if(w)throw w.error}}}function I(){var w,d,S,A,P,M,R;try{for(var U=Kn(s.values()),E=U.next();!E.done;E=U.next()){var V=E.value;V.scene.traverse(function(G){var H,W;if(G.isMesh&&(G.geometry&&!Array.from(i.values()).includes(G.geometry)&&G.geometry.dispose(),G.material))try{for(var pe=(H=void 0,Kn(Array.isArray(G.material)?G.material:[G.material])),ve=pe.next();!ve.done;ve=pe.next()){var ae=ve.value;ae.dispose()}}catch(_e){H={error:_e}}finally{try{ve&&!ve.done&&(W=pe.return)&&W.call(pe)}finally{if(H)throw H.error}}})}}catch(G){w={error:G}}finally{try{E&&!E.done&&(d=U.return)&&d.call(U)}finally{if(w)throw w.error}}try{for(var L=Kn(i.values()),y=L.next();!y.done;y=L.next()){var D=y.value;D.dispose()}}catch(G){S={error:G}}finally{try{y&&!y.done&&(A=L.return)&&A.call(L)}finally{if(S)throw S.error}}try{for(var k=Kn(r.values()),Z=k.next();!Z.done;Z=k.next()){var X=Z.value;X.dispose()}}catch(G){P={error:G}}finally{try{Z&&!Z.done&&(M=k.return)&&M.call(k)}finally{if(P)throw P.error}}s.clear(),i.clear(),r.clear(),(R=o?.forceContextLoss)===null||R===void 0||R.call(o),o?.dispose(),o=void 0,a=void 0,c=void 0,l=void 0,u=void 0}return{getStage:b,renderStage:g,reset:v,dispose:I}}var Ms=function(){return Ms=Object.assign||function(n){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])}return n},Ms.apply(this,arguments)},br=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},wr=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))},Rl=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},Ym=function(n,e,t){return Math.max(e,Math.min(t,n))},Qs=function(n,e){return Math.hypot(e.x-n.x,e.y-n.y)};function Zm(n){var e=n.id,t=n.nodes,i=n.edges,r=n.gates,s=r===void 0?[]:r,a=n.onEvent,o=a===void 0?function(){}:a,c=new Map(t.map(function(y){return[y.id,Ms({},y)]})),l=new Map(i.map(function(y){return[y.id,Ms({speedScale:1,enabled:!0,bidirectional:!1,cost:0},y)]})),u=new Map(s.map(function(y){return[y.id,Ms({},y)]})),p=new Map,h=p,m=0,x=0,b=function(y){return c.get(y)},g=function(y){return wr([],br(u.values()),!1).find(function(D){return D.parameters.nodeId===y})},v=function(y){var D=y.parameters;if(D.mode==="open")return!0;if(D.mode==="closed")return!1;var k=D.openSeconds+D.closedSeconds,Z=(m+D.phaseOffsetSeconds)%k;return Z<D.openSeconds},I=function(y){return wr([],br(l.values()),!1).filter(function(D){return D.enabled&&(D.from===y||D.bidirectional&&D.to===y)}).sort(function(D,k){return D.id<k.id?-1:D.id>k.id?1:0})},w=function(y,D){return wr([],br(l.values()),!1).find(function(k){return k.enabled&&(k.from===y&&k.to===D||k.bidirectional&&k.from===D&&k.to===y)})};function d(y,D){var k,Z,X,G;if(y===D)return[y];for(var H=new Map([[y,0]]),W=new Map,pe=new Set([y]);pe.size;){var ve=wr([],br(pe),!1).sort(function(lt,_t){return H.get(lt)-H.get(_t)||(lt<_t?-1:lt>_t?1:0)})[0];if(pe.delete(ve),ve===D)break;try{for(var ae=(k=void 0,Rl(I(ve))),_e=ae.next();!_e.done;_e=ae.next()){var ze=_e.value,q=ze.from===ve?ze.to:ze.from,ie=g(q),Ae=b(q),Le=ie?ie.parameters.holdSeconds*90+(v(ie)?0:ie.parameters.closedSeconds*90):0,Ce=H.get(ve)+Qs(b(ve),Ae)/ze.speedScale+ze.cost+((X=Ae.cost)!==null&&X!==void 0?X:0)+Le;Ce>=((G=H.get(q))!==null&&G!==void 0?G:1/0)||(H.set(q,Ce),W.set(q,ve),pe.add(q))}}catch(lt){k={error:lt}}finally{try{_e&&!_e.done&&(Z=ae.return)&&Z.call(ae)}finally{if(k)throw k.error}}}if(!H.has(D))return[];for(var nt=[D],Ft=D;Ft!==y;)Ft=W.get(Ft),nt.unshift(Ft);return nt}function S(y){var D,k=y.route.length>=2&&y.segment<y.route.length-1;if(!k){var Z=(D=y.route[Math.min(y.segment,y.route.length-1)])!==null&&D!==void 0?D:y.startNode,X=d(Z,y.target);y.route=X.length?X:[Z],y.segment=0,y.distance=0,y.arrived=!1,y.active=y.route.length>=2;return}var G=y.route[y.segment],H=y.route[y.segment+1],W=Qs(b(G),b(H));if(y.arrived||y.distance>=W-1e-4){var X=d(H,y.target);y.route=X.length?X:[H],y.segment=0,y.distance=0,y.arrived=!1,y.active=y.route.length>=2;return}var pe=d(H,y.target);y.route=pe.length?wr([G],br(pe),!1):[G,H],y.segment=0}function A(y){var D,k=d(y.startNode,y.targetNode),Z=b(y.startNode),X=k.length>=2?b(k[1]):Z,G=k.length>=2?Math.atan2(X.y-Z.y,X.x-Z.x):0,H=Math.floor((G%(Math.PI*2)+Math.PI*2+1e-6)%(Math.PI*2)/(Math.PI/2))%4,W=Ms(Ms({},y),{loop:(D=y.loop)!==null&&D!==void 0?D:"none",originNode:y.startNode,destinationNode:y.targetNode,target:y.targetNode,networkId:e,route:k.length?k:[y.startNode],segment:0,distance:0,x:Z.x,y:Z.y,heading:G,frame:[0,1,2,3][H],flipX:Math.cos(G)<0,hold:0,arrived:!1,active:y.active&&k.length>=2,blockedTicks:0,blockedEmitted:!1,speedMultiplier:1});return p.set(W.id,W),W}function P(y){if(M("pathArrive",y,y.target),y.loop==="none"){y.active=!1;return}var D=y.target,k=y.loop==="ping-pong"?D===y.destinationNode?y.originNode:y.destinationNode:D===y.originNode?y.destinationNode:y.originNode;y.startNode=D,y.target=k,y.route=d(D,k),y.segment=0,y.distance=0,y.arrived=!1,y.route.length<2&&(y.active=!1)}function M(y,D,k){o(y,{componentId:D.id,nodeId:k})}function R(y,D){var k,Z,X=y.route[y.segment+1],G=g(X);if(G&&!v(G)){y.blockedTicks++,y.blockedTicks>=30&&!y.blockedEmitted&&(y.blockedEmitted=!0,M("pathBlocked",y,X));return}if(!y.arrived){if(y.arrived=!0,y.segment+1===y.route.length-1){X===y.target?P(y):(y.active=!1,y.blockedEmitted||(y.blockedEmitted=!0,M("pathBlocked",y,X)));return}y.hold=Math.max((k=b(X).holdSeconds)!==null&&k!==void 0?k:0,(Z=G?.parameters.holdSeconds)!==null&&Z!==void 0?Z:0)}if(y.hold>0){y.hold=Math.max(0,y.hold-D),y.blockedTicks++,y.blockedTicks>=30&&!y.blockedEmitted&&(y.blockedEmitted=!0,M("pathBlocked",y,X));return}y.segment++,y.distance=0,y.arrived=!1,y.blockedTicks=0,y.blockedEmitted=!1}function U(y,D){var k,Z;if(y.spacing<=0)return D;var X=y.route[y.segment],G=y.route[y.segment+1],H=Qs(b(X),b(G)),W=H-y.distance,pe=D;try{for(var ve=Rl(h.values()),ae=ve.next();!ae.done;ae=ve.next()){var _e=ae.value;if(!(_e.id===y.id||!_e.active||_e.route.length<2||_e.segment>=_e.route.length-1)){var ze=_e.route[_e.segment],q=_e.route[_e.segment+1],ie=1/0;if(ze===X&&q===G&&(_e.distance>y.distance||_e.distance===y.distance&&_e.id<y.id))ie=_e.distance-y.distance;else if(ze===G)ie=W+_e.distance;else if(q===G&&ze!==X){var Ae=Qs(b(ze),b(q))-_e.distance;Ae<y.spacing&&(Ae<W||Ae===W&&_e.id<y.id)&&(ie=W)}ie<1/0&&(pe=Math.min(pe,Math.max(0,ie-y.spacing)))}}}catch(Le){k={error:Le}}finally{try{ae&&!ae.done&&(Z=ve.return)&&Z.call(ve)}finally{if(k)throw k.error}}return pe}function E(y){var D=b(y.route[y.segment]),k=b(y.route[y.segment+1]),Z=Qs(D,k),X=Ym(y.distance/Math.max(1e-4,Z),0,1),G=D.x+(k.x-D.x)*X,H=D.y+(k.y-D.y)*X,W=Math.atan2(k.y-D.y,k.x-D.x),pe=Math.min(y.cornerRadius,Z/3),ve=y.route[y.segment+2];if(pe>0&&ve){var ae=b(ve),_e=Qs(k,ae),ze=Math.min(pe,_e/3);if(y.distance>Z-pe){var q={x:k.x-(k.x-D.x)/Z*pe,y:k.y-(k.y-D.y)/Z*pe},ie={x:k.x+(ae.x-k.x)/_e*ze,y:k.y+(ae.y-k.y)/_e*ze},Ae=Ym((y.distance-(Z-pe))/(pe*2),0,.5),Le=1-Ae;G=Le*Le*q.x+2*Le*Ae*k.x+Ae*Ae*ie.x,H=Le*Le*q.y+2*Le*Ae*k.y+Ae*Ae*ie.y;var Ce=2*Le*(k.x-q.x)+2*Ae*(ie.x-k.x),nt=2*Le*(k.y-q.y)+2*Ae*(ie.y-k.y);Math.abs(Ce)+Math.abs(nt)>.001&&(W=Math.atan2(nt,Ce))}}return{x:G,y:H,heading:W}}function V(y){var D,k,Z,X;m+=y,x++;var G=wr([],br(p.values()),!1).sort(function(ke,mt){return ke.id<mt.id?-1:ke.id>mt.id?1:0}),H=G.length?x%G.length:0,W=wr(wr([],br(G.slice(H)),!1),br(G.slice(0,H)),!1);try{for(var pe=Rl(W),ve=pe.next();!ve.done;ve=pe.next()){var ae=ve.value;if(!(!ae.active||ae.route.length<2||ae.segment>=ae.route.length-1)){var _e=ae.route[ae.segment],ze=ae.route[ae.segment+1],q=Qs(b(_e),b(ze));if(!(ae.distance>=q-1e-4&&(R(ae,y),!ae.active||ae.route.length<2||ae.segment>=ae.route.length-1))){var ie=ae.route[ae.segment],Ae=ae.route[ae.segment+1],Le=Qs(b(ie),b(Ae)),Ce=Le-ae.distance,nt=(X=(Z=w(ie,Ae))===null||Z===void 0?void 0:Z.speedScale)!==null&&X!==void 0?X:1,Ft=Math.min(Ce,ae.speed*nt*Math.max(0,ae.speedMultiplier)*y),lt=U(ae,Ft);lt<=1e-4?(ae.blockedTicks++,ae.blockedTicks>=30&&!ae.blockedEmitted&&(ae.blockedEmitted=!0,M("pathBlocked",ae,Ae))):(ae.distance+=lt,ae.blockedTicks=0,ae.blockedEmitted=!1);var _t=E(ae);ae.x=_t.x,ae.y=_t.y,ae.heading=_t.heading;var Xt=Math.floor((ae.heading%(Math.PI*2)+Math.PI*2+1e-6)%(Math.PI*2)/(Math.PI/2))%4;ae.frame=[0,1,2,3][Xt],ae.flipX=Math.cos(ae.heading)<0}}}}catch(ke){D={error:ke}}finally{try{ve&&!ve.done&&(k=pe.return)&&k.call(pe)}finally{if(D)throw D.error}}}function L(){return{id:e,nodeCount:c.size,edgeCount:l.size,activeAgents:wr([],br(p.values()),!1).filter(function(y){return y.active}).length,queuedAgents:wr([],br(p.values()),!1).filter(function(y){return y.active&&y.blockedTicks>0}).length,agents:wr([],br(p.values()),!1).map(function(y){var D;return{id:y.id,x:y.x,y:y.y,heading:y.heading,frame:(D=y.frame)!==null&&D!==void 0?D:0,flipX:!!y.flipX,active:y.active,targetNode:y.target,route:wr([],br(y.route),!1),segment:y.segment,distance:y.distance,blocked:y.blockedTicks>0}})}}return{addAgent:A,removeAgent:function(y){return p.delete(y)},getAgent:function(y){return p.get(y)},setTarget:function(y,D){var k=p.get(y);return!k||!b(D)?!1:(k.target=D,k.destinationNode=D,k.active=!0,S(k),!0)},setEdge:function(y,D,k){var Z,X,G=l.get(y);if(!G)return!1;G.enabled=D,k!==void 0&&(G.cost=k);try{for(var H=Rl(p.values()),W=H.next();!W.done;W=H.next()){var pe=W.value;S(pe)}}catch(ve){Z={error:ve}}finally{try{W&&!W.done&&(X=H.return)&&X.call(H)}finally{if(Z)throw Z.error}}return!0},setGate:function(y,D,k){var Z,X,G=u.get(y);if(!G)return!1;G.parameters=Ms(Ms({},G.parameters),{mode:D,holdSeconds:k});try{for(var H=Rl(p.values()),W=H.next();!W.done;W=H.next()){var pe=W.value;S(pe)}}catch(ve){Z={error:ve}}finally{try{W&&!W.done&&(X=H.return)&&X.call(H)}finally{if(Z)throw Z.error}}return!0},tick:V,snapshot:L}}var Pl=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},oh=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},lh=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))},ch={A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01111","10000","10000","10000","10000","10000","01111"],D:["11110","10001","10001","10001","10001","10001","11110"],E:["11111","10000","10000","11110","10000","10000","11111"],F:["11111","10000","10000","11110","10000","10000","10000"],G:["01111","10000","10000","10111","10001","10001","01111"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["11111","00100","00100","00100","00100","00100","11111"],J:["00111","00010","00010","00010","10010","10010","01100"],K:["10001","10010","10100","11000","10100","10010","10001"],L:["10000","10000","10000","10000","10000","10000","11111"],M:["10001","11011","10101","10101","10001","10001","10001"],N:["10001","11001","10101","10011","10001","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],P:["11110","10001","10001","11110","10000","10000","10000"],Q:["01110","10001","10001","10001","10101","10010","01101"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],V:["10001","10001","10001","10001","10001","01010","00100"],W:["10001","10001","10001","10101","10101","10101","01010"],X:["10001","10001","01010","00100","01010","10001","10001"],Y:["10001","10001","01010","00100","00100","00100","00100"],Z:["11111","00001","00010","00100","01000","10000","11111"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00010","00100","01000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","10000","11110","00001","00001","11110"],6:["01110","10000","10000","11110","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],"!":["00100","00100","00100","00100","00100","00000","00100"],"?":["01110","10001","00001","00010","00100","00000","00100"],".":["00000","00000","00000","00000","00000","00110","00110"],",":["00000","00000","00000","00000","00110","00110","00100"],":":["00000","00110","00110","00000","00110","00110","00000"],"+":["00000","00100","00100","11111","00100","00100","00000"],"-":["00000","00000","00000","11111","00000","00000","00000"],"/":["00001","00010","00010","00100","01000","01000","10000"],"'":["00100","00100","00000","00000","00000","00000","00000"]," ":["000","000","000","000","000","000","000"]},Ll=function(n){var e,t,i,r,s=0;try{for(var a=Pl(n),o=a.next();!o.done;o=a.next()){var c=o.value;s+=((r=(i=ch[c])===null||i===void 0?void 0:i[0].length)!==null&&r!==void 0?r:5)+1}}catch(l){e={error:l}}finally{try{o&&!o.done&&(t=a.return)&&t.call(a)}finally{if(e)throw e.error}}return Math.max(0,s-1)},FM=function(n,e){var t,i,r=[],s="";try{for(var a=Pl(n),o=a.next();!o.done;o=a.next()){var c=o.value;s&&Ll(s+c)>e&&(r.push(s),s=""),s+=c}}catch(l){t={error:l}}finally{try{o&&!o.done&&(i=a.return)&&i.call(a)}finally{if(t)throw t.error}}return s&&r.push(s),r};function OM(n,e,t){var i,r,s,a,o;t===void 0&&(t=1);var c=Math.max(1,Math.floor(e/Math.max(1,t))),l=[];try{for(var u=Pl(String(n).toUpperCase().split(`
`)),p=u.next();!p.done;p=u.next()){var h=p.value,m=h.split(/\s+/).filter(Boolean);if(!m.length){l.push("");continue}var x="";try{for(var b=(s=void 0,Pl(m)),g=b.next();!g.done;g=b.next()){var v=g.value;if(Ll(v)>c){x&&l.push(x);var I=FM(v,c);l.push.apply(l,lh([],oh(I.slice(0,-1)),!1)),x=(o=I.at(-1))!==null&&o!==void 0?o:""}else{var w=x?x+" "+v:v;Ll(w)<=c?x=w:(x&&l.push(x),x=v)}}}catch(d){s={error:d}}finally{try{g&&!g.done&&(a=b.return)&&a.call(b)}finally{if(s)throw s.error}}x&&l.push(x)}}catch(d){i={error:d}}finally{try{p&&!p.done&&(r=u.return)&&r.call(u)}finally{if(i)throw i.error}}return l}var Jm=function(n){var e,t=Math.max(0,(e=n.padding)!==null&&e!==void 0?e:4),i=n.pixelPanel&&n.padding===void 0;return{x:i?8:t,y:i?4:t}},BM=function(n,e,t,i){var r,s=e.wrap===!1?String(n).toUpperCase().split(`
`):OM(n,i,t),a=s.slice(0,16),o=Math.round(t*8*((r=e.lineHeight)!==null&&r!==void 0?r:1.2));return{allLines:s,lines:a,renderedWidth:Math.max.apply(Math,lh([0],oh(a.map(function(c){return Ll(c)*t})),!1)),renderedHeight:(a.length-1)*o+7*t}};function hf(n,e){for(var t,i=Jm(e),r=Math.max(0,e.width-2*i.x),s=Math.max(0,e.height-2*i.y),a=Math.max(1,Math.floor(e.fontSize/8)),o=e.autoFit===!1?a:Math.min(a,Math.max(1,Math.ceil(((t=e.minFontSize)!==null&&t!==void 0?t:12)/8))),c=lh([],oh(new Set(lh([],oh(String(n).toUpperCase()),!1).filter(function(x){return x!==`
`&&!ch[x]}))),!1),l,u=a;u>=o;u--){var p=BM(n,e,u,r),h=p.renderedWidth>r,m=p.allLines.length>16||p.renderedHeight>s;if(l={lines:p.lines,scale:u,fontSize:u*8,renderedWidth:p.renderedWidth,renderedHeight:p.renderedHeight,overflowsWidth:h,overflowsHeight:m,unsupportedChars:c},e.autoFit===!1||!h&&!m)break}return l}function $m(n,e,t){var i,r=hf(e,t),s=r.lines,a=r.scale,o=Jm(t),c=Math.max(0,t.width-2*o.x),l=Math.max(0,t.height-2*o.y),u=Math.round(r.fontSize*((i=t.lineHeight)!==null&&i!==void 0?i:1.2)),p=o.y+(l-r.renderedHeight)/2;return n.fillStyle=t.color,s.forEach(function(h,m){var x,b,g,v=Ll(h)*a,I=t.align==="left"?o.x:t.align==="right"?t.width-v-o.x:o.x+(c-v)/2,w=I;try{for(var d=Pl(h),S=d.next();!S.done;S=d.next()){var A=S.value,P=(g=ch[A])!==null&&g!==void 0?g:ch["?"];P.forEach(function(M,R){for(var U=0;U<M.length;U++)M[U]==="1"&&n.fillRect(Math.round(w+U*a),Math.round(p+m*u+R*a),a,a)}),w+=(P[0].length+1)*a}}catch(M){x={error:M}}finally{try{S&&!S.done&&(b=d.return)&&b.call(d)}finally{if(x)throw x.error}}}),r}var es=function(){return es=Object.assign||function(n){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])}return n},es.apply(this,arguments)},ff=Math.PI*2,Qn=function(n,e){return((Math.imul(n+1,2654435769)^Math.imul(e,2246822507))>>>0)/4294967296};function pf(n,e,t){var i,r,s=[n.color,n.color2,n.color3].filter(Boolean),a=((i=n.spread)!==null&&i!==void 0?i:360)*Math.PI/180,o=((r=n.direction)!==null&&r!==void 0?r:-90)*Math.PI/180;return Array.from({length:n.count},function(c,l){var u,p,h=o+((l+.2+Qn(l,1)*.6)/n.count-.5)*a,m=n.speed*(.42+.65*Qn(l,2));return es(es({},e),{clipId:t,shape:"pixel-confetti",age:-.12*Qn(l,3),vx:Math.cos(h)*m,vy:Math.sin(h)*m,gravity:(u=n.gravity)!==null&&u!==void 0?u:250,life:((p=n.lifetime)!==null&&p!==void 0?p:.7)*(.6+.4*Qn(l,4)),color:s[l%s.length],size:3+Math.floor(3*Qn(l,5)),angle:ff*Qn(l,6),spin:(Qn(l,7)-.5)*12})})}function Km(n){var e=Math.min(12,Math.ceil(Math.sqrt(n.count))),t=Math.ceil(n.count/e),i=n.speed;return pf(n).map(function(r,s){return es(es({},r),{screen:!0,x:(s%e+.15+.7*Qn(s,8))/e,y:(Math.floor(s/e)+.15+.7*Qn(s,9))/t,vx:i*(Qn(s,10)-.5)*.7,vy:i*(.3+.5*Qn(s,11)),size:r.size+1})})}var hh=function(n,e){return(n%e+e)%e};function Qm(n,e,t){var i=e.x,r=e.y,s=e.vx,a=e.vy,o=e.age,c=e.life,l=e.gravity,u=e.size,p=e.angle,h=e.spin,m=e.color;if(!(o<0)){var x=s*o,b=a*o+l*o*o/2,g=Math.round(t?t.x+hh(i*t.width+x,t.width):i+x),v=Math.round(t?t.y+hh(r*t.height+b,t.height):r+b),I=Math.round((p+h*o)/(Math.PI/4))&3;if(n.globalAlpha*=Math.min(1,(c-o)*4),n.fillStyle="#3c293388",I===0)n.fillRect(g-u+1,v+1,u*2+1,u+1);else if(I===2)n.fillRect(g+1,v-u+1,u+1,u*2+1);else for(var w=-1;w<=1;w++)n.fillRect(g+w*u+1,v+w*u*(I===1?1:-1)+1,u+1,u+1);if(n.fillStyle=m,I===0)n.fillRect(g-u,v,u*2,u);else if(I===2)n.fillRect(g,v-u,u,u*2);else for(var w=-1;w<=1;w++)n.fillRect(g+w*u,v+w*u*(I===1?1:-1),u,u)}}function mf(n,e,t){var i,r,s=[n.color,n.color2,n.color3,"#ff6b6b","#4ecdc4","#fff3b0"].filter(Boolean),a=((i=n.spread)!==null&&i!==void 0?i:360)*Math.PI/180,o=((r=n.direction)!==null&&r!==void 0?r:-90)*Math.PI/180;return Array.from({length:n.count},function(c,l){var u,p,h=o+((l+.2+Qn(l,11)*.6)/n.count-.5)*a,m=n.speed*(.45+.65*Qn(l,12));return es(es({},e),{clipId:t,shape:"confetti",age:-.15*Qn(l,13),vx:Math.cos(h)*m,vy:Math.sin(h)*m,gravity:(u=n.gravity)!==null&&u!==void 0?u:140,life:((p=n.lifetime)!==null&&p!==void 0?p:2.6)*(.75+.35*Qn(l,14)),color:s[l%s.length],size:5+Math.floor(5*Qn(l,15)),kind:l%5===0?"star":"ribbon",angle:ff*Qn(l,16),spin:(Qn(l,17)-.5)*5.5,flutter:1.6+2.2*Qn(l,18),phase:ff*Qn(l,19)})})}function jm(n){var e=Math.min(14,Math.ceil(Math.sqrt(n.count))),t=Math.ceil(n.count/e),i=n.speed;return mf(n,{x:0,y:0}).map(function(r,s){var a;return es(es({},r),{screen:!0,x:(s%e+.12+.76*Qn(s,20))/e,y:(Math.floor(s/e)+.08+.84*Qn(s,21))/t,vx:i*(Qn(s,22)-.5)*.65,vy:i*(.38+.55*Qn(s,23)),gravity:Math.min((a=n.gravity)!==null&&a!==void 0?a:90,90)})})}function e0(n,e,t){var i=e.x,r=e.y,s=e.vx,a=e.vy,o=e.age,c=e.life,l=e.gravity,u=e.size,p=e.angle,h=e.spin,m=e.flutter,x=e.phase,b=e.color,g=e.kind;if(!(o<0)){var v=Math.sin(o*m+x)*14,I=s*o+v,w=a*o+l*o*o/2,d=t?t.x+hh(i*t.width+I,t.width):i+I,S=t?t.y+hh(r*t.height+w,t.height):r+w,A=Math.min(1,o*2.8,(c-o)*2.2);if(!(A<=0)){n.save(),n.globalAlpha*=A,n.translate(d,S),n.rotate(p+h*o);var P=Math.cos(o*m*1.4+x);if(n.scale(1,Math.max(.22,Math.abs(P))),n.fillStyle=b,g==="star"){var M=u*.85;n.beginPath();for(var R=0;R<8;R++){var U=R%2===0?M:M*.38,E=R*Math.PI/4;R===0?n.moveTo(Math.cos(E)*U,Math.sin(E)*U):n.lineTo(Math.cos(E)*U,Math.sin(E)*U)}n.closePath(),n.fill()}else n.fillRect(-u*.7,-u*.34,u*1.4,u*.68),n.fillStyle="#ffffff55",n.fillRect(-u*.7,-u*.34,u*1.4,u*.2);n.restore()}}}function t0(n,e,t,i,r){var s=e.width,a=e.height;if(!(s<=0||a<=0)){var o=Math.min(3,Math.floor(Math.min(s,a)/8));if(!o){n.fillStyle=t,n.fillRect(0,0,s,a);return}var c=i?o*2:0,l=a-(i?o:o*3),u=r>=0?.5+.5*Math.sin(r*4):0;e.enabled&&!i&&r>=0&&(n.save(),n.shadowColor="#ffd05a99",n.shadowBlur=8+u*9,n.fillStyle=t,n.fillRect(o,c+o,s-2*o,a-c-2*o),n.restore()),n.fillStyle=e.stroke,n.fillRect(o,0,s-2*o,a),n.fillRect(0,o,s,a-2*o),n.fillStyle=t,n.fillRect(o,c+o,s-2*o,a-c-2*o),n.fillStyle="#431d1380",n.fillRect(o,l,s-2*o,a-o-l),n.fillStyle=e.enabled?"#fff4be":"#ffffff55",n.fillRect(2*o,c+o,s-4*o,i?o:o*2),n.fillStyle="#ffffff55",n.fillRect(o,c+3*o,o,Math.max(0,l-c-3*o)),n.fillStyle="#521b2444",n.fillRect(s-2*o,c+3*o,o,Math.max(0,l-c-3*o));var p=r>=0?r%1.9:-1,h=(p-.1)/.55;if(e.enabled&&!i&&h>=0&&h<1){n.save(),n.beginPath(),n.rect(2*o,c+3*o,s-4*o,Math.max(0,l-c-3*o)),n.clip();for(var m=Math.floor(((s+14*o)*h-6*o)/o)*o,x=c+3*o,b=0;x<l;x+=o,b++){var g=m-Math.floor(b/2)*o;n.fillStyle="#fff4be44",n.fillRect(g-2*o,x,9*o,o),n.fillStyle="#fffef0aa",n.fillRect(g,x,4*o,o)}n.restore()}if(e.enabled&&!i&&r>=0){var v=Math.max(0,Math.sin(r*4.2)),I=Math.max(0,Math.sin(r*4.2+2.2)),w=function(d,S,A){if(!(A<.25)){n.save(),n.globalAlpha*=A*.95,n.fillStyle="#fffef4";var P=A>.65?o*2:o;n.fillRect(Math.round(d-P),Math.round(S-o/2),P*2+o,o),n.fillRect(Math.round(d-o/2),Math.round(S-P),o,P*2+o),n.restore()}};w(5*o,c+4*o,v),w(s-6*o,c+5*o,I)}}}function uh(n,e,t,i,r,s){var a=Math.max(0,Math.min(s,i/2,r/2));n.beginPath(),typeof n.roundRect=="function"?n.roundRect(e,t,i,r,a):(n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath())}function df(n,e,t,i,r){if(!(r<=.02||i<=.5)){n.save(),n.translate(e,t),n.globalAlpha*=r,n.fillStyle="#fffef0",n.beginPath();for(var s=0;s<8;s++){var a=s%2===0?i:i*.24,o=s*Math.PI/4;s===0?n.moveTo(Math.cos(o)*a,Math.sin(o)*a):n.lineTo(Math.cos(o)*a,Math.sin(o)*a)}n.closePath(),n.fill(),n.restore()}}function n0(n,e,t,i,r){var s,a,o,c=e.width,l=e.height;if(!(c<=0||l<=0)){var u=Math.min((s=e.radius)!==null&&s!==void 0?s:16,c/2,l/2),p=i?2:6,h=i?3:0,m=r>=0?.5-.5*Math.cos(r*2.4):0;e.enabled&&!i&&r>=0&&(n.save(),n.shadowColor="#ffd23f99",n.shadowBlur=10+m*12,uh(n,0,h,c,l-h,u),n.fillStyle=t,n.fill(),n.restore()),n.save(),uh(n,0,h+2,c,Math.max(4,l-h-2),u),n.fillStyle="#0e2830",n.fill(),n.restore(),n.save(),uh(n,0,h,c,Math.max(4,l-p),u),n.fillStyle=t,n.fill(),n.clip();var x=(a=n.createLinearGradient)===null||a===void 0?void 0:a.call(n,0,h,0,l-p);if(x?.addColorStop&&(x.addColorStop(0,"#ffffffa8"),x.addColorStop(.42,"#ffffff26"),x.addColorStop(.45,"#00000000"),x.addColorStop(1,"#00000024"),n.fillStyle=x,n.fillRect(0,h,c,l-p)),n.fillStyle="#fffef0bb",n.fillRect(u*.55,h+3,Math.max(0,c-u*1.1),3),e.enabled&&!i&&r>=0){var b=(r%2.4-.15)/.95;if(b>0&&b<1){var g=b*b*(3-2*b),v=Math.sin(b*Math.PI),I=-c*.36+c*1.72*g;n.save(),n.globalAlpha*=v,n.translate(I,h),n.transform(1,0,-.36,1,0,0);var w=(o=n.createLinearGradient)===null||o===void 0?void 0:o.call(n,-48,0,48,0);w?.addColorStop?(w.addColorStop(0,"#ffffff00"),w.addColorStop(.32,"#ffffff48"),w.addColorStop(.5,"#fffef8cc"),w.addColorStop(.68,"#ffffff48"),w.addColorStop(1,"#ffffff00"),n.fillStyle=w,n.fillRect(-48,0,96,l)):(n.fillStyle="#fffef8a8",n.fillRect(-14,0,28,l)),n.restore()}}if(n.restore(),e.strokeWidth&&(n.save(),uh(n,0,h,c,Math.max(4,l-p),u),n.strokeStyle=e.stroke,n.lineWidth=e.strokeWidth,n.stroke(),n.restore()),e.enabled&&!i&&r>=0){var d=Math.max(0,Math.sin(r*2.4)),S=d*d,A=Math.max(0,Math.sin(r*2.4+2.1)),P=A*A,M=Math.max(0,Math.sin(r*2.4+4.2)),R=M*M;df(n,c*.12,h+9,4+S*6,S*.92),df(n,c*.88,h+10,3.8+P*5.5,P*.9),df(n,c*.76,Math.max(h+14,l-p-8),3+R*4.2,R*.8)}}}function dh(n){if(/\s/.test(n)||n.length>512)return!1;var e=/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*){1,9}$/,t=/^https:\/\/apps\.apple\.com\/([a-z]{2}\/)?app\/([a-zA-Z0-9-]+\/)?id[1-9][0-9]{5,19}$/;return e.test(n)&&!/id=example\.|[.=]placeholder(\.|$)|id=com\.example(\.|$)/.test(n)||t.test(n)}var Nl=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},Dl=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},vf=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))};function i0(n){var e,t,i;n===void 0&&(n={});var r=(e=n.timeoutMs)!==null&&e!==void 0?e:5e3,s=(t=n.pollMs)!==null&&t!==void 0?t:25;if(![r,s].every(function(X){return Number.isFinite(X)&&X>=1&&X<=6e4}))throw Error("Invalid Unity host deadline/poll interval");var a=(i=n.getHost)!==null&&i!==void 0?i:(function(){return window.mraid}),o=new Set,c=new Set,l=[],u={},p=!1,h=!1,m=!1,x=!1,b=!1,g=!1,v,I,w,d,S,A,P=function(){return m||x};function M(){var X,G,H;clearTimeout(S),clearTimeout(A);try{for(var W=Nl(l.splice(0)),pe=W.next();!pe.done;pe=W.next()){var ve=Dl(pe.value,2),ae=ve[0],_e=ve[1];try{(H=u.mraid)===null||H===void 0||H.removeEventListener(ae,_e)}catch{}}}catch(ze){X={error:ze}}finally{try{pe&&!pe.done&&(G=W.return)&&G.call(W)}finally{if(X)throw X.error}}}function R(X){d?.(X instanceof Error?X:Error(String(X))),w=void 0,d=void 0}function U(X){var G,H;if(!P()){var W=p;if(m=!0,p=!1,h=!1,M(),R(X),W)try{for(var pe=Nl(vf([],Dl(c),!1)),ve=pe.next();!ve.done;ve=pe.next()){var ae=ve.value;ae()}}catch(_e){G={error:_e}}finally{try{ve&&!ve.done&&(H=pe.return)&&H.call(pe)}finally{if(G)throw G.error}}o.clear(),c.clear()}}function E(X,G){return l.push([X,G]),u.mraid.addEventListener(X,G),V(X,G)}function V(X,G){if(P()){try{u.mraid.removeEventListener(X,G)}catch{}return!1}return!0}function L(X){var G,H;if(!P()){if(typeof X!="boolean"){U(Error("Invalid Unity viewability event"));return}if(!p){v=X;return}if(h!==X){h=X;try{for(var W=Nl(vf([],Dl(o),!1)),pe=W.next();!pe.done;pe=W.next()){var ve=pe.value;if(P())break;ve(h)}}catch(ae){G={error:ae}}finally{try{pe&&!pe.done&&(H=W.return)&&H.call(W)}finally{if(G)throw G.error}}}}}var y=function(X){X==="hidden"&&U(Error("Unity host closed"))},D=function(){var X;p&&!P()&&((X=n.onResize)===null||X===void 0||X.call(n))};function k(){var X,G,H,W;if(!(!b||p||g||P())){g=!0;try{var pe=u.mraid.getState();if(P()||pe==="loading")return;if(pe==="hidden")throw Error("Unity host closed before ready");if(!["default","expanded","resized"].includes(pe))throw Error("Invalid Unity host state");var ve=u.mraid.getVersion();if(P())return;if(ve!=="3.0")throw Error("Unity Ads UA requires MRAID 3.0");try{for(var ae=Nl([["viewableChange",L],["stateChange",y],["sizeChange",D]]),_e=ae.next();!_e.done;_e=ae.next()){var ze=Dl(_e.value,2),q=ze[0],ie=ze[1];if(!E(q,ie))return}}catch(Ft){X={error:Ft}}finally{try{_e&&!_e.done&&(G=ae.return)&&G.call(ae)}finally{if(X)throw X.error}}var Ae=u.mraid.isViewable();if(P())return;if(typeof Ae!="boolean")throw Error("Invalid Unity initial viewability");h=v??Ae,p=!0,clearTimeout(S),clearTimeout(A),w?.(),w=void 0,d=void 0;try{for(var Le=Nl(vf([],Dl(o),!1)),Ce=Le.next();!Ce.done;Ce=Le.next()){var nt=Ce.value;if(P())break;nt(h)}}catch(Ft){H={error:Ft}}finally{try{Ce&&!Ce.done&&(W=Le.return)&&W.call(Le)}finally{if(H)throw H.error}}}catch(Ft){U(Ft)}finally{g=!1}}}function Z(){if(!P())try{var X=a();if(P())return;if(!X){A=setTimeout(Z,s);return}if(u.mraid=X,l.push(["ready",k]),u.mraid.addEventListener("ready",k),!V("ready",k))return;b=!0,k()}catch(G){U(G)}}return{init:function(){return I||(I=new Promise(function(X,G){w=X,d=G}),P()?(R(Error("Unity bridge destroyed")),I):(S=setTimeout(function(){return U(Error("Unity MRAID readiness timed out"))},r),Z(),I))},isReady:function(){return p&&!P()},isVisible:function(){return p&&h&&!P()},isClosed:P,onVisibilityChanged:function(X){return P()||o.add(X),function(){return o.delete(X)}},onClosed:function(X){return P()||c.add(X),function(){return c.delete(X)}},openStore:function(X){if(!p||!h||P()||!dh(X))throw Error("Unity store request not permitted");u.mraid.open(X)},destroy:function(){x||(x=!0,p=!1,h=!1,M(),R(Error("Unity bridge destroyed")),o.clear(),c.clear())}}}var uo=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")},ho=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},gf=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))};function r0(n){var e;n===void 0&&(n={});var t=(e=n.getHost)!==null&&e!==void 0?e:(function(){return window.mraid}),i,r=!1,s=!1,a=!1,o=!1,c=!1,l,u,p,h,m,x=new Set,b=new Set,g=[];function v(){var E,V;clearTimeout(h),clearTimeout(m);try{for(var L=uo(g.splice(0)),y=L.next();!y.done;y=L.next()){var D=ho(y.value,2),k=D[0],Z=D[1];try{i?.removeEventListener(k,Z)}catch{}}}catch(X){E={error:X}}finally{try{y&&!y.done&&(V=L.return)&&V.call(L)}finally{if(E)throw E.error}}}function I(E,V){if(g.push([E,V]),i.addEventListener(E,V),a||o){try{i.removeEventListener(E,V)}catch{}return!1}return!0}function w(E){var V=E instanceof Error?E:Error(String(E));p?.(V),u=void 0,p=void 0}function d(E,V){var L,y;if(!(a||o)&&(a=!0,r=!1,s=!1,v(),w(E),V))try{for(var D=uo(gf([],ho(b),!1)),k=D.next();!k.done;k=D.next()){var Z=k.value;Z()}}catch(X){L={error:X}}finally{try{k&&!k.done&&(y=D.return)&&y.call(D)}finally{if(L)throw L.error}}}function S(){var E,V,L,y;if(!(!c||r||a||o))try{var D=i.getState();if(a||o||D==="loading")return;if(D==="hidden"){d(Error("MRAID closed before ready"),!0);return}if(!["default","expanded","resized"].includes(D))throw Error("Invalid MRAID state");try{for(var k=uo([["viewableChange",P],["stateChange",M],["sizeChange",R]]),Z=k.next();!Z.done;Z=k.next()){var X=ho(Z.value,2),G=X[0],H=X[1];if(!I(G,H))return}}catch(ae){E={error:ae}}finally{try{Z&&!Z.done&&(V=k.return)&&V.call(k)}finally{if(E)throw E.error}}var W=i.isViewable();if(a||o)return;if(typeof W!="boolean")throw Error("Invalid MRAID viewability");s=W,r=!0,clearTimeout(h),clearTimeout(m),u?.(),u=void 0,p=void 0;try{for(var pe=uo(gf([],ho(x),!1)),ve=pe.next();!ve.done;ve=pe.next()){var H=ve.value;H(s)}}catch(ae){L={error:ae}}finally{try{ve&&!ve.done&&(y=pe.return)&&y.call(pe)}finally{if(L)throw L.error}}}catch(ae){d(ae,r)}}var A=function(){return S()},P=function(E){var V,L;if(!(!r||a||o)){if(typeof E!="boolean"){d(Error("Invalid MRAID visibility event"),!0);return}s=E;try{for(var y=uo(gf([],ho(x),!1)),D=y.next();!D.done;D=y.next()){var k=D.value;k(s)}}catch(Z){V={error:Z}}finally{try{D&&!D.done&&(L=y.return)&&L.call(y)}finally{if(V)throw V.error}}}},M=function(E){E==="hidden"&&d(Error("MRAID closed"),!0)},R=function(){var E;r&&!a&&!o&&((E=n.onResize)===null||E===void 0||E.call(n))};function U(){var E,V,L;if(!(a||o))try{if(i=t(),a||o)return;if(!i){m=setTimeout(U,(L=n.pollMs)!==null&&L!==void 0?L:50);return}if(![i.getState,i.isViewable,i.addEventListener,i.removeEventListener,i.open].every(function(G){return typeof G=="function"}))throw Error("Incomplete MRAID 2 interface");try{for(var y=uo([["ready",A]]),D=y.next();!D.done;D=y.next()){var k=ho(D.value,2),Z=k[0],X=k[1];if(!I(Z,X))return}}catch(G){E={error:G}}finally{try{D&&!D.done&&(V=y.return)&&V.call(y)}finally{if(E)throw E.error}}c=!0,S()}catch(G){d(G,!1)}}return{init:function(){var E;return l||(l=new Promise(function(V,L){u=V,p=L}),a||o?(w(Error("MRAID bridge destroyed")),l):(h=setTimeout(function(){return d(Error("MRAID readiness timed out"),!1)},(E=n.timeoutMs)!==null&&E!==void 0?E:5e3),U(),l))},isReady:function(){return r&&!a&&!o},isVisible:function(){return s&&r&&!a&&!o},isClosed:function(){return a||o},onVisibilityChanged:function(E){return!a&&!o&&x.add(E),function(){return x.delete(E)}},onClosed:function(E){return!a&&!o&&b.add(E),function(){return b.delete(E)}},openStore:function(E){if(!r||!s||a||o||!dh(E))throw Error("MRAID store request not permitted");i.open(E)},destroy:function(){o||(o=!0,r=!1,s=!1,v(),w(Error("MRAID bridge destroyed")),x.clear(),b.clear())}}}var Lt=function(){return Lt=Object.assign||function(n){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])}return n},Lt.apply(this,arguments)},zM=function(n,e,t,i){function r(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(u){try{l(i.next(u))}catch(p){a(p)}}function c(u){try{l(i.throw(u))}catch(p){a(p)}}function l(u){u.done?s(u.value):r(u.value).then(o,c)}l((i=i.apply(n,e||[])).next())})},kM=function(n,e){var t={label:0,sent:function(){if(s[0]&1)throw s[1];return s[1]},trys:[],ops:[]},i,r,s,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(l){return function(u){return c([l,u])}}function c(l){if(i)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(t=0)),t;)try{if(i=1,r&&(s=l[0]&2?r.return:l[0]?r.throw||((s=r.return)&&s.call(r),0):r.next)&&!(s=s.call(r,l[1])).done)return s;switch(r=0,s&&(l=[l[0]&2,s.value]),l[0]){case 0:case 1:s=l;break;case 4:return t.label++,{value:l[1],done:!1};case 5:t.label++,r=l[1],l=[0];continue;case 7:l=t.ops.pop(),t.trys.pop();continue;default:if(s=t.trys,!(s=s.length>0&&s[s.length-1])&&(l[0]===6||l[0]===2)){t=0;continue}if(l[0]===3&&(!s||l[1]>s[0]&&l[1]<s[3])){t.label=l[1];break}if(l[0]===6&&t.label<s[1]){t.label=s[1],s=l;break}if(s&&t.label<s[2]){t.label=s[2],t.ops.push(l);break}s[2]&&t.ops.pop(),t.trys.pop();continue}l=e.call(n,t)}catch(u){l=[6,u],r=0}finally{i=s=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}},Fe=function(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,s=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)s.push(r.value)}catch(o){a={error:o}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return s},Ke=function(n,e,t){if(t||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return n.concat(s||Array.prototype.slice.call(e))},je=function(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")};function a0(n){if(n!=="standalone"){if(n==="unity-ads-ua-playable")return i0();if(n==="applovin-growth-playable")return r0();throw Error("E_NATIVE_TARGET")}}function xf(n){var e=[{id:"sdk-top-left",left:0,top:0,right:Math.min(48,n.width),bottom:Math.min(48,n.height)},{id:"sdk-top-right",left:Math.max(0,n.width-56),top:0,right:n.width,bottom:Math.min(56,n.height)},{id:"sdk-bottom-left",left:0,top:Math.max(0,n.height-28),right:Math.min(48,n.width),bottom:n.height}];return{left:Math.min(48,n.width),top:Math.min(56,n.height),right:Math.max(0,n.width-56),bottom:Math.max(0,n.height-28),zones:e}}function fh(n,e){var t,i,r=(i=(t=n.measureText)===null||t===void 0?void 0:t.call(n,e))===null||i===void 0?void 0:i.width,s=/(\d+(?:\.\d+)?)px/.exec(n.font||"");return Number.isFinite(r)?r:Ke([],Fe(e),!1).length*(s?Number(s[1]):16)*.6}function s0(n,e,t,i){var r,s,a,o,c,l,u;n.font=t.fontWeight+" "+i+"px "+t.fontFamily;var p=Math.max(0,t.width-2*((u=t.padding)!==null&&u!==void 0?u:4)),h=[];try{for(var m=je(String(e).split(`
`)),x=m.next();!x.done;x=m.next()){var b=x.value;if(t.wrap===!1){h.push(b);continue}var g=b.trim()?b.trim().split(/\s+/):[""],v=void 0;try{for(var I=(a=void 0,je(g)),w=I.next();!w.done;w=I.next()){var d=w.value,S=v?v+" "+d:d;if(fh(n,S)<=p){v=S;continue}if(v&&h.push(v),fh(n,d)<=p){v=d;continue}var A="";try{for(var P=(c=void 0,je(d)),M=P.next();!M.done;M=P.next()){var R=M.value;A&&fh(n,A+R)>p?(h.push(A),A=R):A+=R}}catch(U){c={error:U}}finally{try{M&&!M.done&&(l=P.return)&&l.call(P)}finally{if(c)throw c.error}}v=A}}catch(U){a={error:U}}finally{try{w&&!w.done&&(o=I.return)&&o.call(I)}finally{if(a)throw a.error}}h.push(v)}}catch(U){r={error:U}}finally{try{x&&!x.done&&(s=m.return)&&s.call(m)}finally{if(r)throw r.error}}return h}function o0(n,e,t){var i,r,s=(i=t.padding)!==null&&i!==void 0?i:4,a=Math.max(0,t.width-2*s),o=Math.max(0,t.height-2*s),c=Math.min(t.fontSize,(r=t.minFontSize)!==null&&r!==void 0?r:12),l=t.fontSize,u=s0(n,e,t,l),p,h=function(){var m;n.font=t.fontWeight+" "+l+"px "+t.fontFamily;var x=Math.max.apply(Math,Ke([0],Fe(u.map(function(I){return fh(n,I)})),!1)),b=l*((m=t.lineHeight)!==null&&m!==void 0?m:1.2),g=u.length>16;g&&(u=u.slice(0,16));var v=u.length*b;return{lines:u,fontSize:l,scale:l/t.fontSize,renderedWidth:x,renderedHeight:v,availableWidth:a,availableHeight:o,padding:s,lineHeight:b,overflowsWidth:x>a+.01,overflowsHeight:g||v>o+.01,unsupportedChars:[]}};if(p=h(),t.autoFit!==!1)for(;(p.overflowsWidth||p.overflowsHeight)&&l>c;)l=Math.max(c,l-1),u=s0(n,e,t,l),p=h();return p}function VM(n,e,t){var i=o0(n,e,t),r=i.padding;n.fillStyle=t.color,n.font=t.fontWeight+" "+i.fontSize+"px "+t.fontFamily,n.textAlign=t.align,n.textBaseline="middle";var s=t.align==="left"?r:t.align==="right"?t.width-r:t.width/2,a=(t.height-i.renderedHeight)/2;return i.lines.forEach(function(o,c){return n.fillText(o,s,a+(c+.5)*i.lineHeight)}),i}function GM(n,e,t){var i,r,s,a,o,c=t===void 0?{}:t,l=c.edit,u=l===void 0?!1:l,p=c.sceneId,h=p===void 0?n.base.startScene:p,m=c.onSelect,x=m===void 0?function(){}:m,b=c.network,g=b===void 0?"standalone":b,v=c.review,I=v===void 0?!1:v,w=a0(g),d=e.getContext("2d"),S=new Map(n.components.map(function(f){return[f.id,f]})),A=new Map(n.assets.map(function(f){return[f.id,f]})),P=new Map,M=new Map(n.events.map(function(f){return[f.id,f]})),R=new Map(n.gameplay.filter(function(f){return f.kind==="responsive-layout"}).map(function(f){return[f.componentId,f.parameters]})),U=(s=globalThis.matchMedia)===null||s===void 0?void 0:s.call(globalThis,"(prefers-reduced-motion: reduce)"),E,V=new Map,L=V;function y(){var f=R.size>0&&e.clientWidth>e.clientHeight;return{width:f?Math.max(n.base.width,n.base.height):n.base.width,height:f?Math.min(n.base.width,n.base.height):n.base.height,landscape:f}}function D(){E!==y().landscape&&(it(),ii())}try{for(var k=je(n.assets),Z=k.next();!Z.done;Z=k.next()){var X=Z.value;if(X.mime.startsWith("image/")){var G=new Image;G.src="data:"+X.mime+";base64,"+X.data,P.set(X.id,G)}}}catch(f){i={error:f}}finally{try{Z&&!Z.done&&(r=k.return)&&r.call(k)}finally{if(i)throw i.error}}var H=h,W={},pe=[],ve=[],ae=[],_e=[],ze=new Set,q=0,ie=0,Ae=0,Le=0,Ce=0,nt=!1,Ft=0,lt=0,_t=!1,Xt=[],ke,mt,It,pn,Pt,Kt,J,jt,zt,O=[],_,ne=[],oe=[],fe,Be=0,Ve=!1,Me=0,xe=g==="standalone",We=g==="standalone",vt=g==="standalone",Ye=!1,Ze=!1,Ue=new Map,gt=new Map,ht=new Map,ee=new Map,Xe=new Set,Te=new Map,Je=new Set,st=new Map,Pe=new Map,ct=new Map,Ge=new Map,He=new Map,Nt=new Map,Vt=0,dn=0,an,Qe,yn=new Map,Bn=new Map,yi=new Map,ci=new Map,jn=new Map,Gn=new Map,ei=new Map,yt,Tr=1,In=1,qt=new Map,Qi=new Map,ts=new Map,Jt,Cn;n.components.some(function(f){return f.contract==="native.stage3d.v1"})&&(Cn=qm(n,A,function(){Ze||Promise.resolve().then(function(){Ze||ii()})}));var sn=function(f){var C;return(C=ht.get(f))!==null&&C!==void 0?C:S.get(f)},Li=function(){var f,C;Vt++,Je.clear(),st.clear(),ct.clear(),Ge.clear();try{for(var F=je(Xe),N=F.next();!N.done;N=F.next()){var B=N.value;try{B.stop()}catch{}}}catch($){f={error:$}}finally{try{N&&!N.done&&(C=F.return)&&C.call(F)}finally{if(f)throw f.error}}Xe.clear(),Pe.clear()},Ss=function(f){var C,F;if(!yt||f!==void 0&&yt.pointerId!==f)return!1;var N=yt.pointerId;yt.behavior.parameters.powerVariableId&&(W[yt.behavior.parameters.powerVariableId]=0),yt=void 0;try{!((C=e.hasPointerCapture)===null||C===void 0)&&C.call(e,N)&&((F=e.releasePointerCapture)===null||F===void 0||F.call(e,N))}catch{}return!0},bs=function(f){var C,F,N;if(!Jt||f!==void 0&&Jt.pointerId!==f)return!1;var B=Jt.pointerId;Jt.behavior.parameters.powerVariableId&&(W[Jt.behavior.parameters.powerVariableId]=0),(C=Cn?.getStage(S.get(Jt.stageId)))===null||C===void 0||C.setGuide([]),Jt=void 0;try{!((F=e.hasPointerCapture)===null||F===void 0)&&F.call(e,B)&&((N=e.releasePointerCapture)===null||N===void 0||N.call(e,B))}catch{}return!0},T=function(f){var C,F;if(!It||f!==void 0&&It.pointerId!==f)return!1;var N=It.pointerId;It=void 0;try{!((C=e.hasPointerCapture)===null||C===void 0)&&C.call(e,N)&&((F=e.releasePointerCapture)===null||F===void 0||F.call(e,N))}catch{}return!0},te=function(f){var C,F;_?.pointerId===f.pointerId&&(_=void 0);try{for(var N=je(He.values()),B=N.next();!B.done;B=N.next()){var $=B.value;$.pointerId===f.pointerId&&$.held&&($.held=!1,$.releasedAt=q)}}catch(re){C={error:re}}finally{try{B&&!B.done&&(F=N.return)&&F.call(N)}finally{if(C)throw C.error}}var z=T(f.pointerId);return Kt===f.pointerId?(Pt=void 0,Kt=void 0,!0):z},me=function(f){var C,F,N,B,$,z,re,K;It&&((re=ht.get(It.targetId))===null||re===void 0?void 0:re.instanceId)===f&&T(),yt&&((K=ht.get(yt.targetId))===null||K===void 0?void 0:K.instanceId)===f&&Ss();var le=[];pe=pe.filter(function(Oe){return Oe.id!==f});try{for(var Q=je(ht),ce=Q.next();!ce.done;ce=Q.next()){var j=Fe(ce.value,2),ue=j[0],Y=j[1];if(Y.instanceId===f){le.push(ue),ht.delete(ue),Ue.delete(ue),ee.delete(ue),yi.delete(ue),jn.delete(ue),Gn.delete(ue);try{for(var ge=(N=void 0,je(ci.values())),Se=ge.next();!Se.done;Se=ge.next()){var Ee=Se.value;Ee.removeAgent(ue)}}catch(Oe){N={error:Oe}}finally{try{Se&&!Se.done&&(B=ge.return)&&B.call(ge)}finally{if(N)throw N.error}}try{for(var Ie=($=void 0,je(gt.keys())),we=Ie.next();!we.done;we=Ie.next()){var be=we.value;be.endsWith(":"+ue)&&gt.delete(be)}}catch(Oe){$={error:Oe}}finally{try{we&&!we.done&&(z=Ie.return)&&z.call(Ie)}finally{if($)throw $.error}}}}}catch(Oe){C={error:Oe}}finally{try{ce&&!ce.done&&(F=Q.return)&&F.call(Q)}finally{if(C)throw C.error}}ae=ae.filter(function(Oe){return!le.includes(Oe.targetId)})},he=function(f){for(;f;){if(f.prototype)return f.id;f=sn(f.parentId)}},de=function(){var f,C;return{viewport:y(),components:Object.fromEntries(Ke([],Fe(Ue),!1).map(function(F){var N=Fe(F,2),B=N[0],$=N[1];return[B,Lt(Lt({},$),{parameters:Lt({},$.parameters)})]})),mode:u?"edit":"play",scene:H,variables:Lt({},W),time:q,instances:pe.map(function(F){return{id:F.id,prototypeId:F.prototypeId,x:F.transform[4],y:F.transform[5]}}),particles:ve.length,animations:ae.length,contacts:ze.size,spriteFrames:Object.fromEntries(Ke([],Fe(ee),!1).map(function(F){var N,B=Fe(F,2),$=B[0],z=B[1];return[$,(N=z.frame)!==null&&N!==void 0?N:0]})),input:{dragging:!!It,pointerId:(f=It?.pointerId)!==null&&f!==void 0?f:null,pressed:Pt??null},feedback:{presses:He.size,floatingTexts:ne.length,flashes:oe.length,shaking:!!fe,tutorialHands:Me},match:{boards:Object.fromEntries(Ke([],Fe(yn),!1).map(function(F){var N=Fe(F,2),B=N[0],$=N[1];return[B,$.snapshot()]})),selected:an??null,cells:Ke([],Fe(Nt),!1).map(function(F){var N=Fe(F,2),B=N[0],$=N[1];return Lt({id:B},$)})},physics:bn(),physics3d:ph(),paths:Object.fromEntries(Ke([],Fe(ci),!1).map(function(F){var N=Fe(F,2),B=N[0],$=N[1];return[B,$.snapshot()]})),audio:{state:(C=ke?.state)!==null&&C!==void 0?C:"locked",voices:Xe.size,blocked:dn},network:{target:g,ready:We,visible:vt,started:xe,closed:Ye},diagnostics:Ke([],Fe(Xt),!1)}},tt=function(){return!u&&!nt&&!document.hidden&&We&&vt&&xe&&!Ye},it=function(){var f,C;_=void 0,Ss(),bs(),T(),Qe=void 0;try{for(var F=je(yn.values()),N=F.next();!N.done;N=F.next()){var B=N.value;B.cancelSelection()}}catch($){f={error:$}}finally{try{N&&!N.done&&(C=F.return)&&C.call(F)}finally{if(f)throw f.error}}yn.size&&(an=void 0),Pt=void 0,Kt=void 0,He.clear()},qe=function(f){_t=!0,Xt.push(f),Xt=Xt.slice(-16),_e=[]},Re=function(f){var C,F,N;return Lt(Lt(Lt({},f.parameters),f.prototypeId?(C=Ue.get(f.prototypeId))===null||C===void 0?void 0:C.parameters:{}),(N=Ue.get((F=f.runtimeId)!==null&&F!==void 0?F:f.id))===null||N===void 0?void 0:N.parameters)};function At(f,C){var F,N=He.get(f.id);if(!N||U?.matches)return C;var B=Ke([],Fe(C),!1),$=N.held?0:q-((F=N.releasedAt)!==null&&F!==void 0?F:q),z=N.held?0:Math.min(1,$/N.behavior.springBackSeconds),re=N.held?N.behavior.scaleDown:N.behavior.scaleDown+(1-N.behavior.scaleDown)*(1-Math.pow(1-z,3)),K=Re(f);B[4]+=(1-re)*(B[0]*K.width+B[2]*K.height)/2,B[5]+=(1-re)*(B[1]*K.width+B[3]*K.height)/2;for(var le=0;le<4;le++)B[le]*=re;return B}function Ot(f){var C,F,N,B,$,z,re,K=f.transform,le=(N=(F=Ue.get((C=f.runtimeId)!==null&&C!==void 0?C:f.id))===null||F===void 0?void 0:F.transform)!==null&&N!==void 0?N:K,Q=R.get((B=f.prototypeId)!==null&&B!==void 0?B:f.id);if(!Q)return At(f,le);var ce=y(),j=Ke([],Fe(le),!1);ce.landscape&&(j[4]+=Q.x-K[4],j[5]+=Q.y-K[5],j[0]*=Q.scaleX,j[1]*=Q.scaleX,j[2]*=Q.scaleY,j[3]*=Q.scaleY);var ue=($=Q.anchor)!==null&&$!==void 0?$:"none";if(ue==="none"&&!Q.respectSafeArea)return At(f,j);var Y=Q.respectSafeArea?xf(ce):{left:0,top:0,right:ce.width,bottom:ce.height},ge=Re(f),Se=(z=Q.marginX)!==null&&z!==void 0?z:0,Ee=(re=Q.marginY)!==null&&re!==void 0?re:0,Ie=Math.abs(j[0])*ge.width+Math.abs(j[2])*ge.height,we=Math.abs(j[1])*ge.width+Math.abs(j[3])*ge.height;return ue!=="none"?(j[4]=ue.endsWith("left")?Y.left+Se:ue.endsWith("right")?Y.right-Ie-Se:(Y.left+Y.right-Ie)/2,j[5]=ue.startsWith("top")?Y.top+Ee:ue.startsWith("bottom")?Y.bottom-we-Ee:(Y.top+Y.bottom-we)/2):(j[4]=Math.max(Y.left+Se,Math.min(Y.right-Ie-Se,j[4])),j[5]=Math.max(Y.top+Ee,Math.min(Y.bottom-we-Ee,j[5]))),At(f,j)}var rn=function(f){return(ht.has(f)?Ke([],Fe(ht.values()),!1):Ke(Ke([],Fe(n.components),!1),Fe(pe),!1)).filter(function(C){return C.parentId===f&&!C.prototype}).sort(function(C,F){return C.order-F.order||(C.id<F.id?-1:C.id>F.id?1:0)})},Mt=function(){return n.components.filter(function(f){return f.sceneId===H&&!f.parentId&&!f.prototype}).sort(function(f,C){return f.order-C.order||(f.id<C.id?-1:f.id>C.id?1:0)})},Bt=function(f){if(_e.length>=256){qe("Event queue budget exhausted");return}_e.push(f)};function zn(f){if(!f)return!0;if(f.all)return f.all.every(zn);if(f.any)return f.any.some(zn);var C=W[f.variableId],F=f.compareVariableId?W[f.compareVariableId]:f.value;return{eq:function(){return C===F},ne:function(){return C!==F},lt:function(){return C<F},lte:function(){return C<=F},gt:function(){return C>F},gte:function(){return C>=F}}[f.op]()}function Pn(f){var C,F,N;an=void 0,Qe=void 0,f||Nt.clear();try{for(var B=je(n.gameplay),$=B.next();!$.done;$=B.next()){var z=$.value;if(z.kind==="match-tile"){var re=S.get(z.componentId);if(f&&re.id!==f&&!yr(re,f))continue;Ue.delete(re.id),Nt.set(re.id,{row:z.parameters.row,column:z.parameters.column,group:z.parameters.group,sceneId:re.sceneId,boardId:(N=re.parentId)!==null&&N!==void 0?N:re.sceneId})}}}catch(K){C={error:K}}finally{try{$&&!$.done&&(F=B.return)&&F.call(B)}finally{if(C)throw C.error}}}function Tn(){var f,C,F=function(z){var re,K;if(yn.has(z.componentId))return"continue";var le=z.componentId,Q=z.parameters,ce=n.gameplay.filter(function(be){return be.kind==="match-tile"&&S.get(be.componentId).parentId===le}).sort(function(be,Oe){return be.parameters.row-Oe.parameters.row||be.parameters.column-Oe.parameters.column}).map(function(be){return Lt({id:be.componentId},be.parameters)}),j=new Map;try{for(var ue=(re=void 0,je(ce)),Y=ue.next();!Y.done;Y=ue.next()){var ge=Y.value;if(!j.has(ge.group)){var Se=S.get(ge.id);j.set(ge.group,{fill:Se.parameters.fill,children:rn(ge.id).filter(function(be){return["native.image.v1","native.text.v1"].includes(be.contract)})})}}}catch(be){re={error:be}}finally{try{Y&&!Y.done&&(K=ue.return)&&K.call(ue)}finally{if(re)throw re.error}}Bn.set(le,j);var Ee=S.get(ce[Q.columns].id).transform[5]-S.get(ce[0].id).transform[5],Ie=function(be,Oe,De){var Ne,et=De.from,ft=et===void 0?be:et,$e=De.progress,Ct=$e===void 0?0:$e,wt=De.offsetRows,Gt=wt===void 0?0:wt,dt=De.scale,xt=dt===void 0?1:dt,Yt=De.opacity,Dt=Yt===void 0?1:Yt,rt=ce[be],ot=S.get(rt.id),kt=S.get(ce[ft].id),St=j.get(Oe),ut=Ke([],Fe(ot.transform),!1);ut[4]+=(kt.transform[4]-ot.transform[4])*Ct,ut[5]+=(kt.transform[5]-ot.transform[5]+Gt*Ee)*Ct,ut[4]+=(1-xt)*(ut[0]*ot.parameters.width+ut[2]*ot.parameters.height)/2,ut[5]+=(1-xt)*(ut[1]*ot.parameters.width+ut[3]*ot.parameters.height)/2;for(var Rt=0;Rt<4;Rt++)ut[Rt]*=xt;Ue.set(rt.id,Lt(Lt({},Ue.get(rt.id)),{transform:ut,parameters:Lt(Lt({},(Ne=Ue.get(rt.id))===null||Ne===void 0?void 0:Ne.parameters),{fill:St.fill,opacity:Dt})})),Nt.get(rt.id).group=Oe;var cn=rn(rt.id).filter(function(Ht){return["native.image.v1","native.text.v1"].includes(Ht.contract)});cn.forEach(function(Ht,en){var _n,tn,on=St.children[en];if(!(!on||on.contract!==Ht.contract)){var ti=(_n=Ue.get(Ht.id))!==null&&_n!==void 0?_n:{transform:Ke([],Fe(Ht.transform),!1),parameters:{}};Ht.contract==="native.image.v1"?ti.assetId=(tn=on.assetSlots[0])===null||tn===void 0?void 0:tn.assetId:ti.parameters.text=on.parameters.text,Ue.set(Ht.id,ti)}})},we=Ff(Lt(Lt({},Q),{slots:ce,paint:Ie,onEvent:function(be){an=void 0,Bt({kind:be,componentId:le})}}));yn.set(le,we)};try{for(var N=je(n.gameplay.filter(function(z){return z.kind==="match-board"})),B=N.next();!B.done;B=N.next()){var $=B.value;F($)}}catch(z){f={error:z}}finally{try{B&&!B.done&&(C=N.return)&&C.call(N)}finally{if(f)throw f.error}}}function ai(f){var C,F;Tn();try{for(var N=je(yn),B=N.next();!B.done;B=N.next()){var $=Fe(B.value,2),z=$[0],re=$[1];(!f||f===z||yr(S.get(z),f))&&re.reset()}}catch(K){C={error:K}}finally{try{B&&!B.done&&(F=N.return)&&F.call(N)}finally{if(C)throw C.error}}}function at(f){return he(f)?Ke([],Fe(ht.values()),!1).filter(function(C){return C.prototypeId===f.id}):[f]}function On(f,C,F){var N,B=Re(f),$=(N=Ue.get(f.id))!==null&&N!==void 0?N:{transform:Ke([],Fe(f.transform),!1),parameters:{}},z=Ke([],Fe($.transform),!1),re=f.parentId?kn(sn(f.parentId)):ds(),K=wn(Ls(re),C,F);z[4]=K.x-(z[0]*B.width+z[2]*B.height)/2,z[5]=K.y-(z[1]*B.width+z[3]*B.height)/2,Ue.set(f.id,Lt(Lt({},$),{transform:z})),f.prototypeId&&(f.transform=Ke([],Fe(z),!1))}function ln(f,C,F){var N,B,$,z;F===void 0&&(F=!1);var re=(N=Ue.get(f.id))!==null&&N!==void 0?N:{transform:Ke([],Fe(f.transform),!1),parameters:{}},K=(z=($=S.get((B=f.prototypeId)!==null&&B!==void 0?B:f.id))===null||$===void 0?void 0:$.transform)!==null&&z!==void 0?z:f.transform,le=Math.hypot(K[0],K[1])*(F?-1:1),Q=Math.hypot(K[2],K[3]),ce=C+(F?0:Math.atan2(K[1],K[0])),j=Math.cos(ce),ue=Math.sin(ce),Y=Ke([],Fe(re.transform),!1);Y[0]=j*le,Y[1]=ue*le,Y[2]=-ue*Q,Y[3]=j*Q,Ue.set(f.id,Lt(Lt({},re),{transform:Y}))}function oi(f,C){var F=yi.get(f.id);if(F)return F;var N=kn(f),B=Re(f),$=wn(N,B.width/2,B.height/2);return F=Lt({id:f.id,sourceId:C.componentId,instanceId:f.instanceId,x:$.x,y:$.y,vx:0,vy:0,width:Math.hypot(N[0],N[1])*B.width,height:Math.hypot(N[2],N[3])*B.height,angle:Math.atan2(N[1],N[0]),restElapsed:0,atRest:!0},C.parameters),yi.set(f.id,F),F}function Ni(){var f,C,F,N,B,$,z,re,K,le,Q,ce,j=new Set,ue=[];try{for(var Y=je(n.gameplay.filter(function(ut){return ut.kind==="physics-body"})),ge=Y.next();!ge.done;ge=Y.next()){var Se=ge.value,Ee=S.get(Se.componentId);if(Ee.sceneId===H)try{for(var Ie=(F=void 0,je(at(Ee))),we=Ie.next();!we.done;we=Ie.next()){var be=we.value;if(_i(be)){if(ue.length>=64){qe("Physics body budget exhausted");break}var Oe=oi(be,Se),De=kn(be),Ne=Re(be),et=wn(De,Ne.width/2,Ne.height/2);if(j.add(be.id),Oe.width=Math.hypot(De[0],De[1])*Ne.width,Oe.height=Math.hypot(De[2],De[3])*Ne.height,Oe.mode!=="dynamic"){var ft=jn.get(be.id),$e=be.parentId?kn(sn(be.parentId)):ds(),Ct=(Q=ft?.vx)!==null&&Q!==void 0?Q:0,wt=(ce=ft?.vy)!==null&&ce!==void 0?ce:0;Oe.x=et.x,Oe.y=et.y,Oe.angle=Math.atan2(De[1],De[0]),Oe.vx=$e[0]*Ct+$e[2]*wt,Oe.vy=$e[1]*Ct+$e[3]*wt}else Oe.atRest&&(Oe.x=et.x,Oe.y=et.y);ue.push(Oe)}}}catch(ut){F={error:ut}}finally{try{we&&!we.done&&(N=Ie.return)&&N.call(Ie)}finally{if(F)throw F.error}}}}catch(ut){f={error:ut}}finally{try{ge&&!ge.done&&(C=Y.return)&&C.call(Y)}finally{if(f)throw f.error}}try{for(var Gt=je(yi.keys()),dt=Gt.next();!dt.done;dt=Gt.next()){var xt=dt.value;!j.has(xt)&&!ht.has(xt)&&yi.delete(xt)}}catch(ut){B={error:ut}}finally{try{dt&&!dt.done&&($=Gt.return)&&$.call(Gt)}finally{if(B)throw B.error}}var Yt=[];try{for(var Dt=je(n.gameplay.filter(function(ut){return ut.kind==="capture-zone"})),rt=Dt.next();!rt.done;rt=Dt.next()){var Se=rt.value,Ee=S.get(Se.componentId);if(Ee.sceneId===H)try{for(var ot=(K=void 0,je(at(Ee))),kt=ot.next();!kt.done;kt=ot.next()){var be=kt.value;if(_i(be)){var De=kn(be),Ne=Re(be),et=wn(De,Ne.width/2,Ne.height/2),St=Math.max(.1,Math.min(Math.hypot(De[0],De[1]),Math.hypot(De[2],De[3])));Yt.push(Lt(Lt({id:be.id,sourceId:Ee.id,instanceId:be.instanceId,x:et.x,y:et.y},Se.parameters),{radius:Se.parameters.radius*St}))}}}catch(cn){K={error:cn}}finally{try{kt&&!kt.done&&(le=ot.return)&&le.call(ot)}finally{if(K)throw K.error}}}}catch(ut){z={error:ut}}finally{try{rt&&!rt.done&&(re=Dt.return)&&re.call(Dt)}finally{if(z)throw z.error}}return{bodies:ue,zones:Yt}}function wi(f){var C,F,N,B=Ni(),$=B.bodies,z=B.zones,re=y();Ph({bodies:$,zones:z,bounds:{left:0,top:0,right:re.width,bottom:re.height},dt:f,onEvent:function(j,ue,Y){var ge,Se={kind:j,componentId:ue.sourceId,instanceId:ue.instanceId};if(Y&&(Se.otherId=Y.sourceId),Bt(Se),j==="zoneCapture"){var Ee=sn(ue.id),Ie=S.get(Y.sourceId);if(Y.hideCaptured&&Ee){var we=(ge=Ue.get(Ee.id))!==null&&ge!==void 0?ge:{transform:Ke([],Fe(Ee.transform),!1),parameters:{}};we.parameters.visible=!1,Ue.set(Ee.id,we)}Y.stopBody&&Ie&&Ee&&On(Ee,Y.x,Y.y)}}});try{for(var K=je($),le=K.next();!le.done;le=K.next()){var Q=le.value,ce=sn(Q.id);!ce||Q.mode!=="dynamic"||(Q.spinToRotation&&ln(ce,(N=Q.angle)!==null&&N!==void 0?N:0),On(ce,Q.x,Q.y))}}catch(j){C={error:j}}finally{try{le&&!le.done&&(F=K.return)&&F.call(K)}finally{if(C)throw C.error}}}function qi(){var f,C,F,N,B;try{for(var $=je(n.gameplay.filter(function(we){return we.kind==="oscillate"})),z=$.next();!z.done;z=$.next()){var re=z.value,K=S.get(re.componentId);if(K.sceneId===H)try{for(var le=(F=void 0,je(at(K))),Q=le.next();!Q.done;Q=le.next()){var ce=Q.value,j=jn.get(ce.id);j||(j={base:Ke([],Fe(Ot(ce)),!1),vx:0,vy:0},jn.set(ce.id,j));var ue=re.parameters,Y=(q/ue.periodSeconds+ue.phase)*Math.PI*2,ge=Math.sin(Y)*ue.amplitude,Se=Math.cos(Y)*ue.amplitude*Math.PI*2/ue.periodSeconds,Ee=(B=Ue.get(ce.id))!==null&&B!==void 0?B:{parameters:{}},Ie=Ke([],Fe(j.base),!1);ue.axis==="x"?(Ie[4]+=ge,j.vx=Se,j.vy=0):(Ie[5]+=ge,j.vy=Se,j.vx=0),Ue.set(ce.id,Lt(Lt({},Ee),{transform:Ie})),jn.set(ce.id,j)}}catch(we){F={error:we}}finally{try{Q&&!Q.done&&(N=le.return)&&N.call(le)}finally{if(F)throw F.error}}}}catch(we){f={error:we}}finally{try{z&&!z.done&&(C=$.return)&&C.call($)}finally{if(f)throw f.error}}}function Sn(){var f,C;ci.clear();var F=function(z){var re=n.gameplay.filter(function(le){return le.kind==="path-gate"&&le.parameters.networkBehaviorId===z.id}),K=Zm({id:z.id,nodes:z.parameters.nodes,edges:z.parameters.edges,gates:re,onEvent:function(le,Q){var ce,j=sn(Q.componentId),ue=(ce=j?.prototypeId)!==null&&ce!==void 0?ce:Q.componentId;Bt(Lt({kind:le,componentId:ue,instanceId:j?.instanceId},Q.nodeId?{nodeId:Q.nodeId}:{}))}});ci.set(z.id,K)};try{for(var N=je(n.gameplay.filter(function(z){return z.kind==="path-network"})),B=N.next();!B.done;B=N.next()){var $=B.value;F($)}}catch(z){f={error:z}}finally{try{B&&!B.done&&(C=N.return)&&C.call(N)}finally{if(f)throw f.error}}}function Ln(f,C){var F,N,B,$,z,re,K,le,Q,ce,j,ue,Y;C===void 0&&(C=!0);var ge=0;try{for(var Se=je(n.gameplay.filter(function(ut){return ut.kind==="path-agent"})),Ee=Se.next();!Ee.done;Ee=Se.next()){var Ie=Ee.value,we=S.get(Ie.componentId),be=ci.get(Ie.parameters.networkBehaviorId);if(!(we.sceneId!==H||!be))try{for(var Oe=(B=void 0,je(at(we))),De=Oe.next();!De.done;De=Oe.next()){var Ne=De.value;if(++ge>64){qe("Path agent budget exhausted");break}var et=be.getAgent(Ne.id);et||(et=be.addAgent(Lt(Lt({},Ie.parameters),{id:Ne.id,startNode:(j=Ne.pathStartNode)!==null&&j!==void 0?j:Ie.parameters.startNode,targetNode:(ue=Ne.pathTargetNode)!==null&&ue!==void 0?ue:Ie.parameters.targetNode}))),et.speedMultiplier=Math.max(0,Number(Ie.parameters.speedMultiplierVariableId?W[Ie.parameters.speedMultiplierVariableId]:1))}}catch(ut){B={error:ut}}finally{try{De&&!De.done&&($=Oe.return)&&$.call(Oe)}finally{if(B)throw B.error}}}}catch(ut){F={error:ut}}finally{try{Ee&&!Ee.done&&(N=Se.return)&&N.call(Se)}finally{if(F)throw F.error}}if(C){var ft=function(ut,Rt){var cn=n.gameplay.find(function(Ht){return Ht.id===ut});S.get(cn.componentId).sceneId===H&&Rt.tick(f)};try{for(var $e=je(ci),Ct=$e.next();!Ct.done;Ct=$e.next()){var wt=Fe(Ct.value,2),Gt=wt[0],dt=wt[1];ft(Gt,dt)}}catch(ut){z={error:ut}}finally{try{Ct&&!Ct.done&&(re=$e.return)&&re.call($e)}finally{if(z)throw z.error}}}try{for(var xt=je(n.gameplay.filter(function(ut){return ut.kind==="path-agent"})),Yt=xt.next();!Yt.done;Yt=xt.next()){var Ie=Yt.value,we=S.get(Ie.componentId),Dt=ci.get(Ie.parameters.networkBehaviorId);if(!(we.sceneId!==H||!Dt))try{for(var rt=(Q=void 0,je(at(we))),ot=rt.next();!ot.done;ot=rt.next()){var Ne=ot.value,et=Dt.getAgent(Ne.id);if(et){if(et.orientToPath==="rotate")ln(Ne,et.heading);else if(et.orientToPath==="flip-x")ln(Ne,0,et.flipX);else if(et.orientToPath==="iso-4"){var kt=(Y=Ue.get(Ne.id))!==null&&Y!==void 0?Y:{transform:Ke([],Fe(Ne.transform),!1),parameters:{}};kt.pathFrame=et.frame,Ue.set(Ne.id,kt)}var St=Ne.parentId?wn(kn(sn(Ne.parentId)),et.x,et.y):et;On(Ne,St.x,St.y)}}}catch(cn){Q={error:cn}}finally{try{ot&&!ot.done&&(ce=rt.return)&&ce.call(rt)}finally{if(Q)throw Q.error}}}}catch(ut){K={error:ut}}finally{try{Yt&&!Yt.done&&(le=xt.return)&&le.call(xt)}finally{if(K)throw K.error}}}function Ti(f){var C,F,N,B,$,z,re,K,le,Q,ce=new Set;try{for(var j=je(n.gameplay.filter(function(on){return on.kind==="value-meter"})),ue=j.next();!ue.done;ue=j.next()){var Y=ue.value,ge=S.get(Y.componentId);if(ge.sceneId===H)try{for(var Se=(N=void 0,je(at(ge))),Ee=Se.next();!Ee.done;Ee=Se.next()){var Ie=Ee.value,we=Y.parameters,be=Number(W[we.variableId]),Oe=Gn.get(Ie.id);Oe||(Oe={base:Ke([],Fe(Ot(Ie)),!1),value:Number.isFinite(be)?Math.max(we.min,Math.min(we.max,be)):we.min},Gn.set(Ie.id,Oe)),ce.add(Ie.id);var De=Math.max(we.min,Math.min(we.max,be)),Ne=we.smoothingSeconds?1-Math.exp(-f/we.smoothingSeconds):1;Oe.value+=((Number.isFinite(De)?De:we.min)-Oe.value)*Ne;var et=Math.max(0,Math.min(1,(Oe.value-we.min)/(we.max-we.min))),ft=Ke([],Fe(Oe.base),!1),$e=(le=Ue.get(Ie.id))!==null&&le!==void 0?le:{parameters:{}},Ct=we.axis==="x"?Re(Ie).width:Re(Ie).height;if(we.axis==="x"?(ft[0]*=et,ft[1]*=et):(ft[2]*=et,ft[3]*=et),we.direction==="negative"){var wt=Ct*(1-et);we.axis==="x"?(ft[4]+=Oe.base[0]*wt,ft[5]+=Oe.base[1]*wt):(ft[4]+=Oe.base[2]*wt,ft[5]+=Oe.base[3]*wt)}Ue.set(Ie.id,Lt(Lt({},$e),{transform:ft}))}}catch(on){N={error:on}}finally{try{Ee&&!Ee.done&&(B=Se.return)&&B.call(Se)}finally{if(N)throw N.error}}}}catch(on){C={error:on}}finally{try{ue&&!ue.done&&(F=j.return)&&F.call(j)}finally{if(C)throw C.error}}try{for(var Gt=je(Gn.keys()),dt=Gt.next();!dt.done;dt=Gt.next()){var xt=dt.value;ce.has(xt)||Gn.delete(xt)}}catch(on){$={error:on}}finally{try{dt&&!dt.done&&(z=Gt.return)&&z.call(Gt)}finally{if($)throw $.error}}try{for(var Yt=je(n.gameplay.filter(function(on){return on.kind==="camera-follow"})),Dt=Yt.next();!Dt.done;Dt=Yt.next()){var Y=Dt.value,rt=S.get(Y.componentId),De=sn(Y.parameters.targetId);if(!(rt.sceneId!==H||!De)){var ot=ei.get(rt.id);ot||(ot={base:Ke([],Fe(rt.transform),!1),x:Y.parameters.minX,y:Y.parameters.minY},ei.set(rt.id,ot));var kt=function(Zn,ri){for(var pi=[],mi=Zn;mi&&mi.id!==ri.id;mi=sn(mi.parentId))pi.unshift(mi);return pi.reduce(function(Wn,En){return wa(Wn,Ot(En))},ds())},ft=yr(De,rt.id)?kt(De,rt):kn(De),we=Re(De),St=wn(ft,we.width/2,we.height/2),ut=y(),Rt=Y.parameters,cn=Math.max(Rt.minX,Rt.maxX-ut.width/Rt.zoom),Ht=Math.max(Rt.minY,Rt.maxY-ut.height/Rt.zoom),en=Math.max(Rt.minX,Math.min(cn,St.x-ut.width/(2*Rt.zoom))),_n=Math.max(Rt.minY,Math.min(Ht,St.y-ut.height/(2*Rt.zoom))),Ne=1-Math.exp(-Rt.smoothing*f);ot.x+=(en-ot.x)*Ne,ot.y+=(_n-ot.y)*Ne;var $e=(Q=Ue.get(rt.id))!==null&&Q!==void 0?Q:{parameters:{}},tn=Ke([],Fe(ot.base),!1);tn[0]*=Rt.zoom,tn[1]*=Rt.zoom,tn[2]*=Rt.zoom,tn[3]*=Rt.zoom,tn[4]-=ot.x*Rt.zoom,tn[5]-=ot.y*Rt.zoom,Ue.set(rt.id,Lt(Lt({},$e),{transform:tn}))}}}catch(on){re={error:on}}finally{try{Dt&&!Dt.done&&(K=Yt.return)&&K.call(Yt)}finally{if(re)throw re.error}}}function bn(){return{bodies:Ke([],Fe(yi.values()),!1).map(function(f){return{id:f.id,sourceId:f.sourceId,x:f.x,y:f.y,vx:f.vx,vy:f.vy,atRest:!!f.atRest,captured:!!f.captured}}),aiming:yt?{componentId:yt.sourceId,pointerId:yt.pointerId,power:yt.power}:null}}function Di(f){for(var C=f;C;){if(C.contract==="native.stage3d.v1")return C;C=C.parentId?sn(C.parentId):void 0}}function Ei(f,C){var F,N,B,$,z,re,K=qt.get(f.id);if(K)return K;var le=Re(f),Q=Di(f);return K=Lt({id:f.id,sourceId:C.componentId,stageId:Q?.id,x:(F=le.x)!==null&&F!==void 0?F:0,y:(N=le.y)!==null&&N!==void 0?N:0,z:(B=le.z)!==null&&B!==void 0?B:0,vx:0,vy:0,vz:0,spin:0,atRest:!0,captured:!1,captureElapsed:0,airborne:!1,restElapsed:0,movingTime:0,lastSafe:{x:($=le.x)!==null&&$!==void 0?$:0,y:(z=le.y)!==null&&z!==void 0?z:0,z:(re=le.z)!==null&&re!==void 0?re:0}},C.parameters),qt.set(f.id,K),K}function ns(){var f,C,F,N,B,$,z,re=[],K=[],le=[];if(!Cn)return{bodies:re,walls:K,zones:le};try{for(var Q=je(n.gameplay.filter(function(Ie){return Ie.kind==="physics-3d"})),ce=Q.next();!ce.done;ce=Q.next()){var j=ce.value,ue=S.get(j.componentId);if(!(!ue||ue.sceneId!==H||!_i(ue))){var Y=Ei(ue,j);Y.mode==="dynamic"?re.push(Y):K.push(Y)}}}catch(Ie){f={error:Ie}}finally{try{ce&&!ce.done&&(C=Q.return)&&C.call(Q)}finally{if(f)throw f.error}}try{for(var ge=je(n.gameplay.filter(function(Ie){return Ie.kind==="capture-zone-3d"})),Se=ge.next();!Se.done;Se=ge.next()){var j=Se.value,ue=S.get(j.componentId);if(!(!ue||ue.sceneId!==H||!_i(ue))){var Ee=Re(ue);le.push(Lt({id:ue.id,sourceId:ue.id,x:(B=Ee.x)!==null&&B!==void 0?B:0,y:($=Ee.y)!==null&&$!==void 0?$:0,z:(z=Ee.z)!==null&&z!==void 0?z:0},j.parameters))}}}catch(Ie){F={error:Ie}}finally{try{Se&&!Se.done&&(N=ge.return)&&N.call(ge)}finally{if(F)throw F.error}}return{bodies:re,walls:K,zones:le}}function Ul(f){var C,F,N,B,$,z,re,K,le,Q;if(Cn){var ce=function(De){var Ne=S.get(De.componentId);if(!Ne||Ne.sceneId!==H)return"continue";var et=Qi.get(Ne.id);if(!et){var ft=Re(Ne);et={x:($=ft.x)!==null&&$!==void 0?$:0,y:(z=ft.y)!==null&&z!==void 0?z:0,z:(re=ft.z)!==null&&re!==void 0?re:0},Qi.set(Ne.id,et)}var $e=De.parameters,Ct=q*$e.angularSpeed+$e.phase,wt=Math.sin(Ct)*$e.amplitude,Gt=Math.cos(Ct)*$e.amplitude*$e.angularSpeed,dt=(K=qt.get(Ne.id))!==null&&K!==void 0?K:n.gameplay.find(function(ot){return ot.kind==="physics-3d"&&ot.componentId===Ne.id})?Ei(Ne,n.gameplay.find(function(ot){return ot.kind==="physics-3d"&&ot.componentId===Ne.id})):void 0,xt=et.x+($e.axis==="x"?wt:0),Yt=et.y+($e.axis==="y"?wt:0),Dt=et.z+($e.axis==="z"?wt:0);if(dt)dt.x=xt,dt.y=Yt,dt.z=Dt,dt.vx=$e.axis==="x"?Gt:0,dt.vy=$e.axis==="y"?Gt:0,dt.vz=$e.axis==="z"?Gt:0;else{var rt=(le=Ue.get(Ne.id))!==null&&le!==void 0?le:{transform:Ke([],Fe(Ne.transform),!1),parameters:{}};rt.parameters.x=xt,rt.parameters.y=Yt,rt.parameters.z=Dt,Ue.set(Ne.id,rt)}};try{for(var j=je(n.gameplay.filter(function(De){return De.kind==="oscillate-3d"})),ue=j.next();!ue.done;ue=j.next()){var Y=ue.value;ce(Y)}}catch(De){C={error:De}}finally{try{ue&&!ue.done&&(F=j.return)&&F.call(j)}finally{if(C)throw C.error}}var ge=ns(),Se=ge.bodies,Ee=ge.walls,Ie=ge.zones;Nh({bodies:Se,walls:Ee,zones:Ie,dt:f,onEvent:function(De,Ne,et){var ft={kind:De,componentId:Ne.sourceId};et&&(ft.otherId=et.sourceId),Bt(ft)}});try{for(var we=je(Se),be=we.next();!be.done;be=we.next()){var Oe=be.value;Oe.captured&&(Oe.captureElapsed=((Q=Oe.captureElapsed)!==null&&Q!==void 0?Q:0)+f)}}catch(De){N={error:De}}finally{try{be&&!be.done&&(B=we.return)&&B.call(we)}finally{if(N)throw N.error}}}}function ws(f){var C,F,N;if(!Cn)return null;var B=sn(f);if(!B||B.contract!=="native.mesh3d.v1")return null;var $=Di(B);if(!$)return null;var z=Cn.getStage($);if(!z||!z.lastWidth||!z.lastHeight)return null;var re=qt.get(B.id),K=Re(B),le=z.project({x:re?re.x:(C=K.x)!==null&&C!==void 0?C:0,y:re?re.y:(F=K.y)!==null&&F!==void 0?F:0,z:re?re.z:(N=K.z)!==null&&N!==void 0?N:0},z.lastWidth,z.lastHeight);return wn(kn($),le.x,le.y)}function Ts(){if(!Jt||!Cn)return{vx:0,vz:0,power:0,pull:0};var f=S.get(Jt.stageId),C=Cn.getStage(f),F=qt.get(Jt.targetId),N=Jt.behavior.parameters;if(!C||!F||!C.lastWidth||!C.lastHeight)return{vx:0,vz:0,power:0,pull:0};var B=Ls(kn(f)),$=wn(B,Jt.start.x,Jt.start.y),z=wn(B,Jt.current.x,Jt.current.y),re=Math.hypot(Jt.current.x-Jt.start.x,Jt.current.y-Jt.start.y),K=C.unproject($.x,$.y,C.lastWidth,C.lastHeight,F.y),le=C.unproject(z.x,z.y,C.lastWidth,C.lastHeight,F.y);if(!K||!le)return{vx:0,vz:0,power:0,pull:re};var Q=(K.x-le.x)*N.dragScale,ce=(K.z-le.z)*N.dragScale,j=Math.hypot(Q,ce);return j>N.maxSpeed&&(Q*=N.maxSpeed/j,ce*=N.maxSpeed/j),{vx:Q,vz:ce,power:Math.min(1,Math.hypot(Q,ce)/Math.max(.001,N.maxSpeed)),pull:re}}function js(f){if(!(!Jt||!Cn)){Jt.current=f;var C=Ts(),F=Jt.behavior.parameters;Jt.power=C.power,F.powerVariableId&&(W[F.powerVariableId]=C.power);var N=S.get(Jt.stageId),B=Cn.getStage(N),$=qt.get(Jt.targetId);if(B&&$&&F.showTrajectory&&C.pull>=F.minPullPx){var z=ns(),re=z.walls,K=z.zones;B.setGuide(qf({body:$,walls:re,zones:K,vx:C.vx,vz:C.vz,dots:F.trajectoryDots}))}else B?.setGuide([])}}function ph(){return{bodies:Ke([],Fe(qt.values()),!1).map(function(f){return{id:f.id,sourceId:f.sourceId,x:f.x,y:f.y,z:f.z,vx:f.vx,vy:f.vy,vz:f.vz,atRest:!!f.atRest,captured:!!f.captured,airborne:!!f.airborne}}),aiming:Jt?{componentId:Jt.sourceId,pointerId:Jt.pointerId,power:Jt.power}:null,projected:Object.fromEntries(ts)}}function ya(){it(),V.clear(),ne=[],oe=[],fe=void 0,Be=0,Ve=!1,Me=0,W=Object.fromEntries(n.variables.map(function(f){return[f.id,f.initial]})),Li(),dn=0,ht.clear(),ee.clear(),yi.clear(),jn.clear(),qt.clear(),Qi.clear(),ts.clear(),Cn?.reset(),Gn.clear(),ei.clear(),yt=void 0,pe=[],ve=[],ae=[],Ue.clear(),Pn(),gt.clear(),ze.clear(),_e=[],q=0,ie=0,Ae=0,_t=!1,Le=0,H=n.base.startScene,Pt=void 0,Kt=void 0,pn=void 0,jt=void 0,u||(ai(),Sn(),ns(),Ln(0,!1),Ti(0),Bt({kind:"sceneEnter",sceneId:H}))}function fo(){var f,C;if(!(!ke||ke.state!=="running"||!st.size)){var F=Ke([],Fe(st.values()),!1);st.clear();try{for(var N=je(F),B=N.next();!B.done;B=N.next()){var $=B.value;po($)}}catch(z){f={error:z}}finally{try{B&&!B.done&&(C=N.return)&&C.call(N)}finally{if(f)throw f.error}}}}function Es(f){if(f===void 0&&(f=!1),!ke)return Promise.resolve(void 0);if(ke.state==="running")return Promise.resolve().then(fo),Promise.resolve(ke);if(!mt||f){var C=ke,F=Promise.resolve().then(function(){return C.resume()}).then(function(){if(C.state==="running")return fo(),C}).catch(function(){}).finally(function(){mt===F&&(mt=void 0)});mt=F}return mt}function ea(){var f,C,F=Ke([],Fe(Pe.values()),!1),N=F.some(function(Q){return Q.bus==="voice"}),B=F.some(function(Q){return Q.bus==="stinger"}),$=B?.2:N?.25:1;try{for(var z=je(F),re=z.next();!re.done;re=z.next()){var K=re.value;if(K.bus==="music"){var le=K.volume*$;K.gain.gain.setTargetAtTime&&K.gain.gain.setTargetAtTime(le,ke.currentTime,.04)}}}catch(Q){f={error:Q}}finally{try{re&&!re.done&&(C=z.return)&&C.call(z)}finally{if(f)throw f.error}}}function As(f,C,F){var N,B=(N=F.parameters.bus)!==null&&N!==void 0?N:"sfx";f.connect(C),C.connect(ke.destination),Xe.add(f),Pe.set(f,{gain:C,bus:B,volume:F.parameters.volume}),f.onended=function(){Xe.delete(f),Pe.delete(f),F.parameters.loop&&Je.delete(F.id),ea()},ea()}function po(f){return zM(this,void 0,void 0,function(){var C,F,N,B,$,z,re,K,le,Q,ce,j,ue,Y,ge,Se,Ee,Ie,we,be,Oe,De,Ne,et,ft,$e,Ct,wt,Gt,dt;return kM(this,function(xt){switch(xt.label){case 0:return Xe.size>=32?[2]:ke?(C=ke,F=Vt,N=(et=f.parameters.cooldownMs)!==null&&et!==void 0?et:45,B=C.currentTime,N>0&&B-((ft=ct.get(f.id))!==null&&ft!==void 0?ft:-1/0)<N/1e3?[2]:f.parameters.loop&&Je.has(f.id)?[2]:($=S.get(f.componentId),z=A.get(($e=$?.assetSlots[0])===null||$e===void 0?void 0:$e.assetId),re=z?.mime==="audio/wav"||z?.mime==="audio/mpeg",!re&&f.parameters.allowSynthFallback===!1?(dn++,[2]):(ct.set(f.id,B),K=C.state!=="running",K?[4,Es()]:[3,2]))):(f.parameters.loop&&st.set(f.id,f),[2]);case 1:K=!xt.sent(),xt.label=2;case 2:if(K)return f.parameters.loop&&st.set(f.id,f),[2];if(ke!==C||C.state!=="running"||F!==Vt||Xe.size>=32)return[2];if(le=(Ct=Ge.get(f.id))!==null&&Ct!==void 0?Ct:0,Q=[0,-.5,.5,-1,1],ce=((wt=f.parameters.pitchJitter)!==null&&wt!==void 0?wt:0)*Q[le%Q.length],j=Number((Gt=W[f.parameters.pitchVariableId])!==null&&Gt!==void 0?Gt:0),ue=Math.max(-12,Math.min(12,ce+j*((dt=f.parameters.pitchStep)!==null&&dt!==void 0?dt:0))),Y=Math.pow(2,ue/12),Ge.set(f.id,le+1),!re)return[3,8];f.parameters.loop&&Je.add(f.id),xt.label=3;case 3:if(xt.trys.push([3,6,,7]),ge=Te.get(z.hash),ge)return[3,5];for(Se=atob(z.data),Ee=new Uint8Array(Se.length),Ie=0;Ie<Se.length;Ie++)Ee[Ie]=Se.charCodeAt(Ie);return[4,new Promise(function(Yt,Dt){var rt=C.decodeAudioData(Ee.buffer,Yt,Dt);rt&&typeof rt.then=="function"&&rt.then(Yt,Dt)})];case 4:ge=xt.sent(),Te.set(z.hash,ge),xt.label=5;case 5:return ke!==C||C.state!=="running"||F!==Vt||Xe.size>=32?(f.parameters.loop&&F===Vt&&Je.delete(f.id),[2]):(we=C.createBufferSource(),be=C.createGain(),we.buffer=ge,we.loop=f.parameters.loop,we.playbackRate&&(we.playbackRate.value=Y),be.gain.value=f.parameters.volume,As(we,be,f),we.start(),[3,7]);case 6:return Oe=xt.sent(),Je.delete(f.id),qe("Audio decode failed"),[3,7];case 7:return[2];case 8:return De=C.createOscillator(),Ne=C.createGain(),De.frequency.value=f.parameters.frequency*Y,De.type="sine",Ne.gain.setValueAtTime(f.parameters.volume,C.currentTime),Ne.gain.exponentialRampToValueAtTime(.001,C.currentTime+f.parameters.seconds),As(De,Ne,f),De.start(),De.stop(C.currentTime+f.parameters.seconds),[2]}})})}function ui(f,C){for(var F=Ke([],Fe(Nt.values()),!1).filter(function(Q){return Q.boardId===f}),N=function(Q,ce){var j;return(j=F.find(function(ue){return ue.row===Q&&ue.column===ce}))===null||j===void 0?void 0:j.group},B=function(Q){for(var ce=function(Y){var ge=N(Q,Y);if(ge&&ge===N(Q,Y+1)&&ge===N(Q,Y+2)&&C.some(function(Se){return Se.row===Q&&Se.column>=Y&&Se.column<=Y+2}))return{value:!0}},j=0;j<14;j++){var ue=ce(j);if(typeof ue=="object")return ue}},$=0;$<16;$++){var z=B($);if(typeof z=="object")return z.value}for(var re=function(Q){for(var ce=function(Y){var ge=N(Y,Q);if(ge&&ge===N(Y+1,Q)&&ge===N(Y+2,Q)&&C.some(function(Se){return Se.column===Q&&Se.row>=Y&&Se.row<=Y+2}))return{value:!0}},j=0;j<14;j++){var ue=ce(j);if(typeof ue=="object")return ue}},K=0;K<16;K++){var le=re(K);if(typeof le=="object")return le.value}return!1}function Fl(f){var C,F,N,B=Nt.get(f.id);if(!(!B||B.sceneId!==H||!Re(f).enabled||!_i(f))){var $=yn.get(f.parentId);if($){an=$.select(f.id);return}if(an===f.id){an=void 0;return}var z=Nt.get(an);if(!z||z.sceneId!==H||z.boardId!==B.boardId){an=f.id;return}var re=S.get(an);if(Math.abs(z.row-B.row)+Math.abs(z.column-B.column)!==1){an=f.id;return}if(z.group===B.group){an=void 0,Bt({kind:"invalidMatch",componentId:(C=f.parentId)!==null&&C!==void 0?C:f.id});return}var K=z.row,le=z.column,Q=B.row,ce=B.column,j=Ke([],Fe(Ot(re)),!1),ue=Ke([],Fe(Ot(f)),!1);if(z.row=Q,z.column=ce,B.row=K,B.column=le,ui(B.boardId,[z,B])){var Y=function(ge,Se){var Ee,Ie=(Ee=Ue.get(ge.id))!==null&&Ee!==void 0?Ee:{transform:Ke([],Fe(Ot(ge)),!1),parameters:{}};Ie.transform=Ke([],Fe(Ie.transform),!1),Ie.transform[4]=Se[4],Ie.transform[5]=Se[5],Ue.set(ge.id,Ie)};Y(re,ue),Y(f,j),an=void 0,Bt({kind:"validMatch",componentId:(F=f.parentId)!==null&&F!==void 0?F:f.id})}else z.row=K,z.column=le,B.row=Q,B.column=ce,an=void 0,Bt({kind:"invalidMatch",componentId:(N=f.parentId)!==null&&N!==void 0?N:f.id})}}function Dr(f,C,F,N){var B;if(pe.length>=128){qe("Instance budget exhausted");return}var $=S.get(f),z=function(Q){return 1+n.components.filter(function(ce){return ce.parentId===Q}).reduce(function(ce,j){return ce+z(j.id)},0)};if(ht.size+z($.id)>4096){qe("Runtime node budget exhausted");return}var re="instance."+ ++Ae;function K(Q,ce){var j,ue,Y=Q.id===$.id?re:re+":"+Q.id,ge=Lt(Lt({},Q),{id:Y,runtimeId:Y,instanceId:re,prototypeId:Q.id,prototype:!1,parentId:ce,transform:Ke([],Fe(Q.transform),!1),spawnTime:q});ht.set(Y,ge);try{for(var Se=je(n.components.filter(function(we){return we.parentId===Q.id})),Ee=Se.next();!Ee.done;Ee=Se.next()){var Ie=Ee.value;K(Ie,Y)}}catch(we){j={error:we}}finally{try{Ee&&!Ee.done&&(ue=Se.return)&&ue.call(Se)}finally{if(j)throw j.error}}return ge}var le=K($,void 0);return le.transform[4]=C,le.transform[5]=F,N&&(le.pathStartNode=N.startNode,le.pathTargetNode=N.targetNode,le.parentId=(B=n.gameplay.find(function(Q){return Q.id===N.networkBehaviorId}))===null||B===void 0?void 0:B.componentId),pe.push(le),N&&Ln(0,!1),le}function mo(f,C,F){var N,B,$,z,re,K,le,Q,ce,j,ue,Y,ge,Se,Ee,Ie,we,be,Oe,De,Ne,et;if(++lt>1024){qe("Action budget exhausted");return}if(f.kind==="add"||f.kind==="set"){var ft=W[f.variableId],$e=f.kind==="add"?ft+f.value:f.value;if(typeof $e=="number"&&(!Number.isFinite($e)||Math.abs($e)>1e12)){qe("Variable range exceeded");return}W[f.variableId]=$e,ft!==$e&&Bt({kind:"variableChange",variableId:f.variableId,instanceId:C.instanceId})}else if(f.kind==="setComponent"||f.kind==="setAsset"){var Ct=sn(f.componentId),wt=(ce=Ue.get(Ct.id))!==null&&ce!==void 0?ce:{transform:Ke([],Fe(Ct.transform),!1),parameters:{}};f.kind==="setComponent"?wt.parameters[f.key]=f.value:wt.assetId=f.assetId,Ue.set(Ct.id,wt)}else if(f.kind==="resetMatch")Pn(f.componentId),ai(f.componentId);else if(f.kind==="copyMatchAsset"){var Gt=(j=yn.get(f.boardId))===null||j===void 0?void 0:j.snapshot().lastMatch,dt=S.get(f.componentId),xt=Gt&&((Y=(ue=Bn.get(f.boardId))===null||ue===void 0?void 0:ue.get(Gt.group))===null||Y===void 0?void 0:Y.children.find(function(Qt){return Qt.contract==="native.image.v1"}));if(Gt&&xt){var Yt=S.get(Gt.from),Dt=wn(kn(Yt),Yt.parameters.width/2,Yt.parameters.height/2),rt=dt.parentId?kn(S.get(dt.parentId)):ds(),ot=wn(Ls(rt),Dt.x,Dt.y),kt=(ge=Ue.get(dt.id))!==null&&ge!==void 0?ge:{transform:Ke([],Fe(dt.transform),!1),parameters:{}};kt.transform=Ke([],Fe(kt.transform),!1),kt.transform[4]=ot.x-dt.parameters.width/2,kt.transform[5]=ot.y-dt.parameters.height/2,kt.assetId=(Se=xt.assetSlots[0])===null||Se===void 0?void 0:Se.assetId,Ue.set(dt.id,kt)}}else if(f.kind==="hintMatch")an=void 0,(Ee=yn.get(f.componentId))===null||Ee===void 0||Ee.showHint();else if(f.kind==="spawn")Dr(f.prototypeId,f.x,f.y);else if(f.kind==="spawnAt"){var dt=(Ie=C.instanceId?Ke([],Fe(ht.values()),!1).find(function(mn){return mn.instanceId===C.instanceId&&mn.prototypeId===f.targetComponentId}):void 0)!==null&&Ie!==void 0?Ie:sn(f.targetComponentId);if(dt){var St=Re(dt),Dt=wn(kn(dt),St.width/2,St.height/2),ut=S.get(f.prototypeId);Dr(f.prototypeId,Dt.x+f.offsetX-ut.parameters.width/2,Dt.y+f.offsetY-ut.parameters.height/2)}}else if(f.kind==="spawnOnPath")Dr(f.prototypeId,0,0,{startNode:f.startNode,targetNode:f.targetNode,networkBehaviorId:f.networkBehaviorId});else if(["setVelocity","applyImpulse","stopBody"].includes(f.kind)){var Rt=S.get(f.componentId),cn=C.instanceId?Ke([],Fe(ht.values()),!1).filter(function(Qt){return Qt.instanceId===C.instanceId&&Qt.prototypeId===Rt.id}):at(Rt),Ht=n.gameplay.find(function(Qt){return Qt.kind==="physics-body"&&Qt.componentId===Rt.id});try{for(var en=je(cn),_n=en.next();!_n.done;_n=en.next()){var Ct=_n.value,tn=oi(Ct,Ht);f.kind==="setVelocity"?(tn.vx=f.vx,tn.vy=f.vy):f.kind==="applyImpulse"?(tn.vx+=f.ix,tn.vy+=f.iy):(tn.vx=0,tn.vy=0,tn.atRest=!0),tn.captured=!1,tn.exited=!1,tn.restElapsed=0,f.kind!=="stopBody"&&(tn.atRest=!1)}}catch(Qt){N={error:Qt}}finally{try{_n&&!_n.done&&(B=en.return)&&B.call(en)}finally{if(N)throw N.error}}}else if(f.kind==="setPosition"){var on=S.get(f.componentId),cn=C.instanceId?Ke([],Fe(ht.values()),!1).filter(function(bt){return bt.instanceId===C.instanceId&&bt.prototypeId===on.id}):at(on),Ht=n.gameplay.find(function(bt){return bt.kind==="physics-body"&&bt.componentId===on.id});try{for(var ti=je(cn),Ai=ti.next();!Ai.done;Ai=ti.next()){var Ct=Ai.value,tn=oi(Ct,Ht);tn.x=f.x,tn.y=f.y,tn.vx=0,tn.vy=0,tn.captured=!1,tn.exited=!1,tn.atRest=!0,On(Ct,f.x,f.y)}}catch(bt){$={error:bt}}finally{try{Ai&&!Ai.done&&(z=ti.return)&&z.call(ti)}finally{if($)throw $.error}}}else if(f.kind==="setPathEdge")(we=ci.get(f.behaviorId))===null||we===void 0||we.setEdge(f.edgeId,f.enabled,f.cost);else if(f.kind==="setPathGate")(Oe=ci.get((be=n.gameplay.find(function(Qt){return Qt.id===f.behaviorId}))===null||be===void 0?void 0:be.parameters.networkBehaviorId))===null||Oe===void 0||Oe.setGate(f.behaviorId,f.mode,f.holdSeconds);else if(f.kind==="setPathTarget"){var Fi=S.get(f.componentId),Ht=n.gameplay.find(function(mn){return mn.kind==="path-agent"&&mn.componentId===Fi.id}),Oi=ci.get(Ht.parameters.networkBehaviorId);try{for(var Hn=je(C.instanceId?Ke([],Fe(ht.values()),!1).filter(function(mn){return mn.instanceId===C.instanceId&&mn.prototypeId===Fi.id}):at(Fi)),Zn=Hn.next();!Zn.done;Zn=Hn.next()){var Ct=Zn.value;Ct.pathTargetNode=f.targetNode,Oi?.setTarget(Ct.id,f.targetNode)}}catch(mn){re={error:mn}}finally{try{Zn&&!Zn.done&&(K=Hn.return)&&K.call(Hn)}finally{if(re)throw re.error}}}else if(f.kind==="compute"){var ri=Number(W[f.variableId]),pi=f.operandVariableId!==void 0?Number(W[f.operandVariableId]):f.value;if(f.op==="div"&&pi===0){qe("Division by zero");return}var $e={add:function(){return ri+pi},sub:function(){return ri-pi},mul:function(){return ri*pi},div:function(){return pi===0?ri:ri/pi},min:function(){return Math.min(ri,pi)},max:function(){return Math.max(ri,pi)},set:function(){return pi}}[f.op]();if(f.round&&($e=Math.round($e)),!Number.isFinite($e)||Math.abs($e)>1e12){qe("Variable range exceeded");return}var ft=W[f.variableId];W[f.variableId]=$e,ft!==$e&&Bt({kind:"variableChange",variableId:f.variableId,instanceId:C.instanceId})}else if(f.kind==="despawn")me(C.instanceId);else if(f.kind==="changeScene")jt=f.sceneId;else if(f.kind==="restart")jt="__restart";else if(f.kind==="cameraShake")U?.matches||(fe={intensity:f.intensity,seconds:f.seconds,elapsed:0});else if(f.kind==="screenFlash")oe.push({color:f.color,opacity:f.opacity,seconds:f.seconds,elapsed:0}),oe.length>8&&oe.shift();else if(f.kind==="floatingText"){var mi=S.get(f.componentId),Yt=C.instanceId?(De=Ke([],Fe(ht.values()),!1).find(function(bt){return bt.instanceId===C.instanceId&&bt.prototypeId===f.componentId}))!==null&&De!==void 0?De:mi:(Ne=sn(f.componentId))!==null&&Ne!==void 0?Ne:mi,dt=Yt?.sceneId===H?Yt:mi;if(dt){var Dt=void 0;if(dt.contract==="native.mesh3d.v1"&&(Dt=ws(dt.id)),!Dt){var St=Re(dt);Dt=wn(kn(dt),St.width/2,St.height/2)}ne.push({x:Dt.x,y:Dt.y,text:f.text.replace(/\{\{([a-z0-9_.-]+)\}\}/g,function(Bi,Cs){var Ur;return String((Ur=W[Cs])!==null&&Ur!==void 0?Ur:"")}),color:f.color,fontSize:f.fontSize,risePx:f.risePx,seconds:f.seconds,elapsed:0}),ne.length>32&&ne.shift()}}else if(f.kind==="store")C.kind==="click"&&C.pointerId!==void 0&&!_&&(_={pointerId:C.pointerId,targetId:C.targetId,condition:F},(et=e.setPointerCapture)===null||et===void 0||et.call(e,C.pointerId));else if(f.behaviorId){var Wn=n.gameplay.find(function(Qt){return Qt.id===f.behaviorId});if(f.kind==="playAudio")po(Wn);else if(f.kind==="animate"){var En=S.get(Wn.componentId),cn=he(En)?Ke([],Fe(ht.values()),!1).filter(function(mn){return mn.prototypeId===En.id&&(!C.instanceId||mn.instanceId===C.instanceId)}):[En],xo=function(mn){var bt=Wn.id+":"+mn.id;ae=ae.filter(function(Cs){return Cs.id!==bt});var Bi=Lt({},Wn.parameters);Bi.fromCurrent&&(Bi.from=Bi.property==="opacity"?Re(mn).opacity:Ot(mn)[Bi.property==="x"?4:5]),ae.push(Lt(Lt({},Wn),{parameters:Bi,id:bt,behaviorId:Wn.id,targetId:mn.id,elapsed:0,baseTransform:Ke([],Fe(mn.transform),!1)}))};try{for(var si=je(cn),Xn=si.next();!Xn.done;Xn=si.next()){var dt=Xn.value;xo(dt)}}catch(mn){le={error:mn}}finally{try{Xn&&!Xn.done&&(Q=si.return)&&Q.call(si)}finally{if(le)throw le.error}}}else f.kind==="stopAnimation"?ae=ae.filter(function(Qt){return Qt.behaviorId!==Wn.id}):f.kind==="emit"&&is(Wn,C)}}function is(f,C){var F,N,B,$,z,re,K=f.parameters,le=K.shape==="pixel-confetti",Q=K.shape==="confetti",ce=le||Q;if(!(ce&&U?.matches)){if(ve.length+K.count>256){qe("Particle budget exhausted");return}if(le&&K.coverage==="screen"){ve.push.apply(ve,Ke([],Fe(Km(K)),!1));return}if(Q&&K.coverage==="screen"){ve.push.apply(ve,Ke([],Fe(jm(K)),!1));return}for(var j=S.get(f.componentId),ue=C.instanceId&&(F=Ke([],Fe(ht.values()),!1).find(function(De){return De.instanceId===C.instanceId&&De.prototypeId===j.id}))!==null&&F!==void 0?F:j,Y=Ot(ue),ge,Se=sn(ue.parentId);Se;Se=sn(Se.parentId)){if(ce&&Se.contract==="native.group.v1"&&Re(Se).clip){ge=Se.id;break}Y=wa(Ot(Se),Y)}var Ee=Re(ue),Ie=K.origin==="anchor"?wn(Y,0,0):ce||K.origin==="center"?wn(Y,Ee.width/2,Ee.height/2):{x:Y[4]+ue.parameters.width/2,y:Y[5]+ue.parameters.height/2};if(le){ve.push.apply(ve,Ke([],Fe(pf(K,Ie,ge)),!1));return}if(Q){ve.push.apply(ve,Ke([],Fe(mf(K,Ie,ge)),!1));return}for(var we=0;we<K.count;we++){var be=((N=K.spread)!==null&&N!==void 0?N:360)===360?we*2.399963:-Math.PI/2+((we+.5)/K.count-.5)*((B=K.spread)!==null&&B!==void 0?B:360)*Math.PI/180,Oe=K.speed*(.5+we%7/14);ve.push(Lt(Lt({},Ie),{vx:Math.cos(be)*Oe,vy:Math.sin(be)*Oe,life:($=K.lifetime)!==null&&$!==void 0?$:.7,gravity:(z=K.gravity)!==null&&z!==void 0?z:250,color:K.color,shape:(re=K.shape)!==null&&re!==void 0?re:"circle"}))}}}function ji(){for(var f=function(){var C,F,N,B,$,z,re=_e.shift();if(Ft++,["contactBegin","boundaryExit"].includes(re.kind)&&re.instanceId&&!ht.has(re.instanceId))return"continue";try{for(var K=(C=void 0,je(n.eventBindings)),le=K.next();!le.done;le=K.next()){var Q=le.value;if(Object.entries(M.get(Q.eventId)).every(function(we){var be=Fe(we,2),Oe=be[0],De=be[1];return Oe==="id"||re[Oe]===De})&&zn(Q.condition)){try{for(var ce=(N=void 0,je(Q.actions)),j=ce.next();!j.done;j=ce.next()){var ue=j.value;if(lt>=1024||_t)break;mo(ue,re,Q.condition)}}catch(we){N={error:we}}finally{try{j&&!j.done&&(B=ce.return)&&B.call(ce)}finally{if(N)throw N.error}}if(jt)break}}}catch(we){C={error:we}}finally{try{le&&!le.done&&(F=K.return)&&F.call(K)}finally{if(C)throw C.error}}if(jt){var Y=jt;if(jt=void 0,Y==="__restart")ya();else if(Y!==H){var ge=H;Li(),H=Y,an=void 0,pe=[],ve=[],ne=[],oe=[],fe=void 0,Ve=!1,Me=0,ht.clear(),yi.clear(),jn.clear(),qt.clear(),Qi.clear(),ts.clear(),Cn?.reset(),Gn.clear(),ei.clear(),yt=void 0,Sn(),_e=_e.filter(function(we){return we.kind==="variableChange"}),Ue.clear(),Qe=void 0;try{for(var Se=($=void 0,je(yn.values())),Ee=Se.next();!Ee.done;Ee=Se.next()){var Ie=Ee.value;Ie.reset()}}catch(we){$={error:we}}finally{try{Ee&&!Ee.done&&(z=Se.return)&&z.call(Se)}finally{if($)throw $.error}}ze.clear(),gt.clear(),ae=[],it(),V.clear(),Pt=void 0,Kt=void 0,ns(),Ln(0,!1),Ti(0),Bt({kind:"sceneExit",sceneId:ge}),Bt({kind:"sceneEnter",sceneId:H})}}};_e.length&&!_t&&Ft<256&&lt<1024;)f();_e.length&&qe("Event/action budget exhausted")}function kn(f){return wa(f.parentId?kn(sn(f.parentId)):ds(),Ot(f))}var wn=function(f,C,F){return{x:f[0]*C+f[2]*F+f[4],y:f[1]*C+f[3]*F+f[5]}};function fi(f,C){var F=Re(f),N=[[0,0],[F.width,0],[F.width,F.height],[0,F.height]].map(function(B){var $=Fe(B,2),z=$[0],re=$[1];return wn(C,z,re)});return{left:Math.min.apply(Math,Ke([],Fe(N.map(function(B){return B.x})),!1)),right:Math.max.apply(Math,Ke([],Fe(N.map(function(B){return B.x})),!1)),top:Math.min.apply(Math,Ke([],Fe(N.map(function(B){return B.y})),!1)),bottom:Math.max.apply(Math,Ke([],Fe(N.map(function(B){return B.y})),!1))}}function _i(f){return Re(f).visible&&Re(f).opacity>0&&(!f.parentId||_i(sn(f.parentId)))}function vo(f,C){for(var F=Re(f),N=kn(f),B=Math.min(F.width,F.height)/2,$=C==="circle"?Array.from({length:32},function(K,le){return wn(N,F.width/2+Math.cos(le*Math.PI/16)*B,F.height/2+Math.sin(le*Math.PI/16)*B)}):[[0,0],[F.width,0],[F.width,F.height],[0,F.height]].map(function(K){var le=Fe(K,2),Q=le[0],ce=le[1];return wn(N,Q,ce)}),z=f.parentId?sn(f.parentId):void 0,re=function(){var K=Re(z);if(z.contract==="native.group.v1"&&K.clip){for(var le=kn(z),Q=[[0,0],[K.width,0],[K.width,K.height],[0,K.height]].map(function(ge){var Se=Fe(ge,2),Ee=Se[0],Ie=Se[1];return wn(le,Ee,Ie)}),ce=0,j=0;j<4;j++)ce+=Q[j].x*Q[(j+1)%4].y-Q[(j+1)%4].x*Q[j].y;for(var ue=ce>=0?1:-1,Y=function(ge){var Se,Ee,Ie=Q[ge],we=Q[(ge+1)%4],be=function(Gt){return ue*((we.x-Ie.x)*(Gt.y-Ie.y)-(we.y-Ie.y)*(Gt.x-Ie.x))},Oe=$;$=[];var De=Oe[Oe.length-1],Ne=be(De);try{for(var et=(Se=void 0,je(Oe)),ft=et.next();!ft.done;ft=et.next()){var $e=ft.value,Ct=be($e);if(Ct>=0!=Ne>=0){var wt=Ne/(Ne-Ct);$.push({x:De.x+($e.x-De.x)*wt,y:De.y+($e.y-De.y)*wt})}Ct>=0&&$.push($e),De=$e,Ne=Ct}}catch(Gt){Se={error:Gt}}finally{try{ft&&!ft.done&&(Ee=et.return)&&Ee.call(et)}finally{if(Se)throw Se.error}}},j=0;j<4&&$.length;j++)Y(j)}z=z.parentId?sn(z.parentId):void 0};z;)re();return $}function Ol(f,C){var F,N,B,$,z,re;if(f.length<3||C.length<3)return!1;try{for(var K=je([f,C]),le=K.next();!le.done;le=K.next())for(var Q=le.value,ce=0;ce<Q.length;ce++){var j=Q[ce],ue=Q[(ce+1)%Q.length],Y=j.y-ue.y,ge=ue.x-j.x,Se=1/0,Ee=-1/0,Ie=1/0,we=-1/0;try{for(var be=(B=void 0,je(f)),Oe=be.next();!Oe.done;Oe=be.next()){var De=Oe.value,Ne=De.x*Y+De.y*ge;Se=Math.min(Se,Ne),Ee=Math.max(Ee,Ne)}}catch($e){B={error:$e}}finally{try{Oe&&!Oe.done&&($=be.return)&&$.call(be)}finally{if(B)throw B.error}}try{for(var et=(z=void 0,je(C)),ft=et.next();!ft.done;ft=et.next()){var De=ft.value,Ne=De.x*Y+De.y*ge;Ie=Math.min(Ie,Ne),we=Math.max(we,Ne)}}catch($e){z={error:$e}}finally{try{ft&&!ft.done&&(re=et.return)&&re.call(et)}finally{if(z)throw z.error}}if(Ee<Ie||we<Se)return!1}}catch($e){F={error:$e}}finally{try{le&&!le.done&&(N=K.return)&&N.call(K)}finally{if(F)throw F.error}}return!0}function Bl(f){var C,F,N,B,$,z,re,K,le,Q,ce,j,ue,Y,ge,Se,Ee,Ie,we,be,Oe,De,Ne,et,ft,$e,Ct,wt,Gt,dt,xt,Yt=y();q+=f,qi();try{for(var Dt=je(He),rt=Dt.next();!rt.done;rt=Dt.next()){var ot=Fe(rt.value,2),kt=ot[0],St=ot[1];!St.held&&q-((we=St.releasedAt)!==null&&we!==void 0?we:q)>=St.behavior.springBackSeconds&&He.delete(kt)}}catch(Wt){C={error:Wt}}finally{try{rt&&!rt.done&&(F=Dt.return)&&F.call(Dt)}finally{if(C)throw C.error}}fe&&(fe.elapsed+=f,fe.elapsed>=fe.seconds&&(fe=void 0));try{for(var ut=je(oe),Rt=ut.next();!Rt.done;Rt=ut.next()){var cn=Rt.value;cn.elapsed+=f}}catch(Wt){N={error:Wt}}finally{try{Rt&&!Rt.done&&(B=ut.return)&&B.call(ut)}finally{if(N)throw N.error}}oe=oe.filter(function(Wt){return Wt.elapsed<Wt.seconds});try{for(var Ht=je(ne),en=Ht.next();!en.done;en=Ht.next()){var _n=en.value;_n.elapsed+=f}}catch(Wt){$={error:Wt}}finally{try{en&&!en.done&&(z=Ht.return)&&z.call(Ht)}finally{if($)throw $.error}}ne=ne.filter(function(Wt){return Wt.elapsed<Wt.seconds});try{for(var tn=je(yn),on=tn.next();!on.done;on=tn.next()){var ti=Fe(on.value,2),kt=ti[0],Ai=ti[1];S.get(kt).sceneId===H&&_i(S.get(kt))&&Ai.tick(f)}}catch(Wt){re={error:Wt}}finally{try{on&&!on.done&&(K=tn.return)&&K.call(tn)}finally{if(re)throw re.error}}var Fi=function(Wt){var qn,Yi,ur=S.get(Wt.componentId);if(ur.sceneId!==H)return"continue";var as=he(ur)?Ke([],Fe(ht.values()),!1).filter(function(zi){return zi.prototypeId===ur.id}):[ur];try{for(var tr=(qn=void 0,je(as)),Zi=tr.next();!Zi.done;Zi=tr.next()){var Ji=Zi.value,zr=Wt.id+":"+Ji.id;if(Wt.kind==="motion"){var nr=(be=Ue.get(Ji.id))!==null&&be!==void 0?be:{transform:Ke([],Fe(Ji.transform),!1),parameters:{}},os=(Oe=nr.velocity)!==null&&Oe!==void 0?Oe:{x:Wt.parameters.vx,y:Wt.parameters.vy};os.y+=Wt.parameters.gravity*f,nr.transform[4]+=os.x*f,nr.transform[5]+=os.y*f,nr.velocity=os,Ue.set(Ji.id,nr),Ji.prototypeId&&(Ji.transform=nr.transform);var ls=kn(Ji);(ls[5]>Yt.height||ls[4]<-300||ls[4]>Yt.width+300)&&(nr.exited||(nr.exited=!0,Bt({kind:"boundaryExit",componentId:ur.id,instanceId:Ji.instanceId})))}else if(Wt.kind==="timer"){var na=((De=gt.get(zr))!==null&&De!==void 0?De:0)+f;gt.set(zr,na),na>=Wt.parameters.seconds&&na-f<Wt.parameters.seconds&&(Bt({kind:"timer",behaviorId:Wt.id,componentId:ur.id}),Wt.parameters.repeat&&gt.set(zr,na-Wt.parameters.seconds))}}}catch(zi){qn={error:zi}}finally{try{Zi&&!Zi.done&&(Yi=tr.return)&&Yi.call(tr)}finally{if(qn)throw qn.error}}};try{for(var Oi=je(n.gameplay),Hn=Oi.next();!Hn.done;Hn=Oi.next()){var Zn=Hn.value;Fi(Zn)}}catch(Wt){le={error:Wt}}finally{try{Hn&&!Hn.done&&(Q=Oi.return)&&Q.call(Oi)}finally{if(le)throw le.error}}wi(f),Ul(f),Ln(f),Ti(f);var ri=[],pi=function(Wt){var qn,Yi,ur=S.get(Wt.componentId);if(ur.sceneId!==H)return"continue";try{for(var as=(qn=void 0,je(he(ur)?Ke([],Fe(ht.values()),!1).filter(function(Ji){return Ji.prototypeId===ur.id}):[ur])),tr=as.next();!tr.done;tr=as.next()){var Zi=tr.value;if(_i(Zi)){if(ri.length>=256){qe("Collider budget exhausted");break}ri.push({b:Wt,c:Zi,box:fi(Zi,kn(Zi)),polygon:vo(Zi,Wt.parameters.shape)})}}}catch(Ji){qn={error:Ji}}finally{try{tr&&!tr.done&&(Yi=as.return)&&Yi.call(as)}finally{if(qn)throw qn.error}}};try{for(var mi=je(n.gameplay.filter(function(Wt){return Wt.kind==="collider"})),Wn=mi.next();!Wn.done;Wn=mi.next()){var Zn=Wn.value;pi(Zn)}}catch(Wt){ce={error:Wt}}finally{try{Wn&&!Wn.done&&(j=mi.return)&&j.call(mi)}finally{if(ce)throw ce.error}}var En=new Set,xo=0;e:for(var si=0;si<ri.length;si++)for(var Zn=si+1;Zn<ri.length;Zn++){var Xn=ri[si],Qt=ri[Zn];if(!(Xn.c.instanceId&&Xn.c.instanceId===Qt.c.instanceId)){var mn=Xn.box,bt=Qt.box,Bi=mn.left<bt.right&&mn.right>bt.left&&mn.top<bt.bottom&&mn.bottom>bt.top;if(Bi){if(++xo>4096){qe("Collision budget exhausted");break e}Bi=Ol(Xn.polygon,Qt.polygon)}if(Bi){var Cs=[Xn.c.id,Qt.c.id].sort().join("|");if(En.add(Cs),!ze.has(Cs))try{for(var Ur=(ue=void 0,je([[Xn,Qt],[Qt,Xn]])),ta=Ur.next();!ta.done;ta=Ur.next()){var yo=Fe(ta.value,2),_o=yo[0],Mo=yo[1];Bt({kind:"contactBegin",componentId:(Ne=_o.c.prototypeId)!==null&&Ne!==void 0?Ne:_o.c.id,otherId:(et=Mo.c.prototypeId)!==null&&et!==void 0?et:Mo.c.id,instanceId:(ft=_o.c.instanceId)!==null&&ft!==void 0?ft:Mo.c.instanceId})}}catch(qn){ue={error:qn}}finally{try{ta&&!ta.done&&(Y=Ur.return)&&Y.call(Ur)}finally{if(ue)throw ue.error}}}}}ze=En;try{for(var _a=je(ae),Fr=_a.next();!Fr.done;Fr=_a.next()){var si=Fr.value;si.elapsed+=f;var An=si.parameters,Wl=($e=An.delay)!==null&&$e!==void 0?$e:0,Or=si.elapsed-Wl;if(!(Or<0)){var So=Or/An.seconds,Mi=An.loop?So%1:Math.min(1,So),ss=(Ct=An.easing)!==null&&Ct!==void 0?Ct:"ease-out",lr=Mi;An.loop&&ss==="ease-in-out"?lr=.5-.5*Math.cos(Mi*Math.PI*2):ss==="ease-out"?lr=1-Math.pow(1-Mi,3):ss==="ease-in"?lr=Math.pow(Mi,3):ss==="ease-in-out"?lr=Mi<.5?4*Math.pow(Mi,3):1-Math.pow(-2*Mi+2,3)/2:ss==="back-out"&&(lr=1+2.70158*Math.pow(Mi-1,3)+1.70158*Math.pow(Mi-1,2));var Ma=An.from+(An.to-An.from)*lr,hi=sn((wt=si.targetId)!==null&&wt!==void 0?wt:si.componentId);if(hi){var Vn=(Gt=Ue.get(hi.id))!==null&&Gt!==void 0?Gt:{transform:Ke([],Fe(hi.transform),!1),parameters:{}},cr=(dt=si.baseTransform)!==null&&dt!==void 0?dt:hi.transform;if(An.property==="opacity")Vn.parameters.opacity=Math.max(0,Math.min(1,Ma));else if(["scale","scaleX","scaleY","rotation"].includes(An.property)){(xt=Vn.animationAxes)!==null&&xt!==void 0||(Vn.animationAxes={scale:1,scaleX:1,scaleY:1,rotation:0}),Vn.animationAxes[An.property]=Ma;var Er=Vn.animationAxes,Rs=Er.rotation*Math.PI/180,Br=Math.cos(Rs),vi=Math.sin(Rs),er=Er.scale*Er.scaleX,vn=Er.scale*Er.scaleY;Vn.transform[0]=(cr[0]*Br+cr[2]*vi)*er,Vn.transform[1]=(cr[1]*Br+cr[3]*vi)*er,Vn.transform[2]=(-cr[0]*vi+cr[2]*Br)*vn,Vn.transform[3]=(-cr[1]*vi+cr[3]*Br)*vn}else Vn.transform[An.property==="x"?4:5]=Ma;Ue.set(hi.id,Vn),An.loop&&Or>=An.seconds&&(si.elapsed=Wl+Or%An.seconds)}}}}catch(Wt){ge={error:Wt}}finally{try{Fr&&!Fr.done&&(Se=_a.return)&&Se.call(_a)}finally{if(ge)throw ge.error}}ae=ae.filter(function(Wt){var qn,Yi;return sn((qn=Wt.targetId)!==null&&qn!==void 0?qn:Wt.componentId)&&(Wt.elapsed<Wt.parameters.seconds+((Yi=Wt.parameters.delay)!==null&&Yi!==void 0?Yi:0)||Wt.parameters.loop)});try{for(var fn=je(ve),Ps=fn.next();!Ps.done;Ps=fn.next()){var An=Ps.value;if(An.shape==="pixel-confetti"||An.shape==="confetti"){An.age+=f;continue}An.life-=f,An.x+=An.vx*f,An.y+=An.vy*f,An.vy+=An.gravity*f}}catch(Wt){Ee={error:Wt}}finally{try{Ps&&!Ps.done&&(Ie=fn.return)&&Ie.call(fn)}finally{if(Ee)throw Ee.error}}ve=ve.filter(function(Wt){var qn;return Wt.life>((qn=Wt.age)!==null&&qn!==void 0?qn:0)}),ji()}function go(f,C){var F,N,B;if(d.beginPath(),f.contract==="native.ellipse.v1")d.ellipse(C.width/2,C.height/2,C.width/2,C.height/2,0,0,Math.PI*2);else if(f.contract==="native.path.v1"){var $=function(j,ue){({M:function(){return d.moveTo.apply(d,Ke([],Fe(ue),!1))},L:function(){return d.lineTo.apply(d,Ke([],Fe(ue),!1))},C:function(){return d.bezierCurveTo.apply(d,Ke([],Fe(ue),!1))},Q:function(){return d.quadraticCurveTo.apply(d,Ke([],Fe(ue),!1))},Z:function(){return d.closePath()}})[j]()};try{for(var z=je(C.commands),re=z.next();!re.done;re=z.next()){var K=Fe(re.value),le=K[0],Q=K.slice(1);$(le,Q)}}catch(j){F={error:j}}finally{try{re&&!re.done&&(N=z.return)&&N.call(z)}finally{if(F)throw F.error}}}else{var ce=Math.min((B=C.radius)!==null&&B!==void 0?B:0,C.width/2,C.height/2);typeof d.roundRect=="function"?d.roundRect(0,0,C.width,C.height,ce):(d.moveTo(ce,0),d.arcTo(C.width,0,C.width,C.height,ce),d.arcTo(C.width,C.height,0,C.height,ce),d.arcTo(0,C.height,0,0,ce),d.arcTo(0,0,C.width,0,ce),d.closePath())}}function mh(f,C,F){var N,B,$,z=(N=Ue.get(f.id))===null||N===void 0?void 0:N.pathFrame;if(z!==void 0)return Math.min(C.frameCount-1,z);if(u||!C.frameRate)return 0;if(f.contract!=="native.walk-sprite.v1")return Math.floor(Math.max(0,q-((B=f.spawnTime)!==null&&B!==void 0?B:0))*C.frameRate)%C.frameCount;var re=($=f.runtimeId)!==null&&$!==void 0?$:f.id,K=ee.get(re);if(!K)return ee.set(re,{x:F[4],y:F[5],phase:0,lastMove:-1/0,frame:0}),0;var le=Math.hypot(F[4]-K.x,F[5]-K.y)>.3;if(le){var Q=q-K.lastMove;K.phase=Number.isFinite(Q)&&Q<.25?K.phase+Math.min(Q,.12)*C.frameRate:0,K.lastMove=q}return K.x=F[4],K.y=F[5],q-K.lastMove>.11&&(K.phase=0),K.frame=Math.floor(K.phase)%C.frameCount,K.frame}function zl(f,C,F,N){var B,$,z,re,K,le,Q,ce,j,ue;if(C===void 0&&(C=ds()),F===void 0&&(F=[]),f.contract!=="native.mesh3d.v1"){var Y=Re(f);if(!(!Y.visible||Y.opacity<=0)){var ge=wa(C,Ot(f));d.save(),d.transform.apply(d,Ke([],Fe(Ot(f)),!1)),d.globalAlpha*=Y.opacity;var Se=He.get(f.id);Se?.behavior.liftShadow&&(d.shadowColor="#00000055",d.shadowBlur=8,d.shadowOffsetY=4);var Ee=F;if(f.contract==="native.group.v1"&&Y.clip&&(d.beginPath(),d.rect(0,0,Y.width,Y.height),d.clip(),Ee=Ke(Ke([],Fe(F),!1),[{matrix:ge,width:Y.width,height:Y.height}],!1)),!["native.group.v1","native.text.v1","native.image.v1","native.sprite.v1","native.walk-sprite.v1","native.stage3d.v1","native.mesh3d.v1"].includes(f.contract)){var Ie=f.contract==="native.button.v1",we=Pt===f.id,be=Ie?Y.enabled?we?Y.pressedFill:pn===f.id?Y.hoverFill:Y.fill:Y.disabledFill:Y.fill;if(Ie&&(Y.presentation==="pixel-cta"||Y.presentation==="shiny-cta")){var Oe=(K=L.get(f.id))!==null&&K!==void 0?K:ie;V.set(f.id,Oe);var De=!u&&!U?.matches?ie-Oe:-1;Y.presentation==="shiny-cta"?n0(d,Y,be,we,De):t0(d,Y,be,we,De)}else Y.pixelFrame&&(d.save(),d.translate(3,4),go(f,Y),d.fillStyle="#3c293366",d.fill(),d.restore()),go(f,Y),d.fillStyle=be,d.fill(),Y.pixelFrame&&!(Y.radius>0)&&(d.fillStyle="#ffffff22",d.fillRect(2,2,Math.max(0,Y.width-4),2),d.fillRect(2,2,2,Math.max(0,Y.height-4))),Y.strokeWidth&&(d.strokeStyle=Y.stroke,d.lineWidth=Y.strokeWidth,d.stroke());an===f.id&&(go(f,Y),d.strokeStyle="#ffffff",d.lineWidth=5,d.stroke())}var Ne;if(f.contract==="native.text.v1"){var et=Y.text.replace(/\{\{([a-z0-9_.-]+)\}\}/g,function(Fi,Oi){var Hn;return String((Hn=W[Oi])!==null&&Hn!==void 0?Hn:"")});Y.pixelPanel&&(d.fillStyle="#3c293366",d.fillRect(3,4,Y.width,Y.height),d.fillStyle=Y.panelFill,d.fillRect(0,0,Y.width,Y.height),d.strokeStyle=(le=Y.panelStroke)!==null&&le!==void 0?le:Y.color,d.lineWidth=2,d.strokeRect(1,1,Y.width-2,Y.height-2),d.fillStyle="#ffffff22",d.fillRect(3,3,Math.max(0,Y.width-6),2));var ft=Y.fontFamily==="pixel"?hf(et,Y):void 0;ft&&!ft.unsupportedChars.length?Ne=$m(d,et,Y):Ne=VM(d,et,ft?Lt(Lt({},Y),{fontFamily:"sans-serif",fontWeight:"700"}):Y)}if(["native.image.v1","native.sprite.v1","native.walk-sprite.v1"].includes(f.contract)){var $e=P.get((ce=(Q=Ue.get(f.id))===null||Q===void 0?void 0:Q.assetId)!==null&&ce!==void 0?ce:(j=f.assetSlots[0])===null||j===void 0?void 0:j.assetId);if($e?.complete&&$e.naturalWidth){d.save(),d.beginPath(),d.rect(0,0,Y.width,Y.height),d.clip();var Ct=f.contract!=="native.image.v1",wt=Ct?Math.min(Y.frameColumns,Y.frameCount):1,Gt=Ct?Math.ceil(Y.frameCount/wt):1,dt=$e.width/wt,xt=$e.height/Gt,Yt=Ct?mh(f,Y,ge):0,Dt=Yt%wt*dt,rt=Math.floor(Yt/wt)*xt,ot=Y.fit==="cover"?Math.max(Y.width/dt,Y.height/xt):Math.min(Y.width/dt,Y.height/xt),kt=Y.fit==="stretch"?Y.width:dt*ot,St=Y.fit==="stretch"?Y.height:xt*ot;d.imageSmoothingEnabled=(ue=Y.smoothing)!==null&&ue!==void 0?ue:!0,d.drawImage($e,Dt,rt,dt,xt,(Y.width-kt)/2,(Y.height-St)/2,kt,St),d.restore()}}if(f.contract==="native.stage3d.v1"&&Cn){var Dt=Math.hypot(ge[0],ge[1]),rt=Math.hypot(ge[2],ge[3]),ut=Cn.renderStage(f,d,Y.width*Dt*Tr*In,Y.height*rt*Tr*In,Y.width,Y.height,{time:q,ambientTime:ie,propsOf:Re,bodies3d:qt,aimLocked:!!Jt,groundFn:No,worldWidth:Y.width*Dt,worldHeight:Y.height*rt});try{for(var Rt=je(qt),cn=Rt.next();!cn.done;cn=Rt.next()){var Ht=Fe(cn.value,2),en=Ht[0],_n=Ht[1];if(_n.stageId===f.id&&_n.mode==="dynamic"){var tn=ut.project({x:_n.x,y:_n.y,z:_n.z},Y.width,Y.height);ts.set(en,wn(ge,tn.x,tn.y))}}}catch(Hn){B={error:Hn}}finally{try{cn&&!cn.done&&($=Rt.return)&&$.call(Rt)}finally{if(B)throw B.error}}}O.push({c:f,m:ge,clips:Ee,instance:N??f.prototypeId,textMetrics:Ne});try{for(var on=je(rn(f.id)),ti=on.next();!ti.done;ti=on.next()){var Ai=ti.value;zl(Ai,ge,Ee,N??f.prototypeId)}}catch(Fi){z={error:Fi}}finally{try{ti&&!ti.done&&(re=on.return)&&re.call(on)}finally{if(z)throw z.error}}Y.clip&&f.contract==="native.group.v1"&&vh(f.id),d.restore()}}}function vh(f,C){var F,N;if(!U?.matches)try{for(var B=je(ve),$=B.next();!$.done;$=B.next()){var z=$.value;z.shape!=="pixel-confetti"&&z.shape!=="confetti"||z.clipId!==f||!!z.screen!=!!C||(d.save(),z.shape==="confetti"?e0(d,z,C):Qm(d,z,C),d.restore())}}catch(re){F={error:re}}finally{try{$&&!$.done&&(N=B.return)&&N.call(B)}finally{if(F)throw F.error}}}function l0(f,C,F,N){d.save(),d.translate(f,C),d.globalAlpha=.92,d.lineWidth=2,d.lineJoin="round",F==="tap"&&(d.strokeStyle="#fff0bd",d.globalAlpha=.7*(1-N),d.beginPath(),d.arc(0,0,12+N*12,0,Math.PI*2),d.stroke(),d.globalAlpha=.92),d.fillStyle="#fff0bd",d.strokeStyle="#193b46",d.beginPath(),d.moveTo(-7,10),d.lineTo(-9,-1),d.quadraticCurveTo(-9,-5,-5,-5),d.lineTo(-3,-3),d.lineTo(-3,-17),d.quadraticCurveTo(-3,-22,1,-22),d.quadraticCurveTo(5,-22,5,-17),d.lineTo(5,-6),d.quadraticCurveTo(9,-9,11,-5),d.quadraticCurveTo(15,-7,16,-2),d.lineTo(14,9),d.quadraticCurveTo(12,18,3,18),d.lineTo(-1,18),d.quadraticCurveTo(-5,17,-7,10),d.closePath(),d.fill(),d.stroke(),d.restore()}function c0(){var f,C,F,N,B,$;if(Me=0,!u)try{for(var z=je(n.gameplay.filter(function(wt){return wt.kind==="tutorial-hand"})),re=z.next();!re.done;re=z.next()){var K=re.value,le=S.get(K.componentId),Q=sn(K.parameters.targetId);if(!(!le||le.sceneId!==H||!Q||Q.sceneId!==H||!_i(Q))&&!(K.parameters.hideOnFirstInput&&Ve)){var ce=xe?q:ie;if(!(ce-Be<K.parameters.idleDelaySeconds)){Me++;var j=K.parameters.destinationId?sn(K.parameters.destinationId):void 0,ue=Re(Q),Y=void 0;Q.contract==="native.mesh3d.v1"&&(Y=ws(Q.id)),Y||(Y=wn(kn(Q),ue.width/2,ue.height/2));var ge=ce%1.2/1.2,Se=U?.matches?0:ge*ge*(3-2*ge),Ee=Y.x,Ie=Y.y;if(K.parameters.mode!=="tap"){var we=j?wn(kn(j),Re(j).width/2,Re(j).height/2):{x:Y.x-36,y:Y.y+48};Ee=Y.x+(we.x-Y.x)*Se,Ie=Y.y+(we.y-Y.y)*Se}l0(Ee+8,Ie+22,K.parameters.mode,Se)}}}}catch(wt){f={error:wt}}finally{try{re&&!re.done&&(C=z.return)&&C.call(z)}finally{if(f)throw f.error}}try{for(var be=je(ne),Oe=be.next();!Oe.done;Oe=be.next()){var De=Oe.value,Ne=Math.min(1,De.elapsed/De.seconds);d.save(),d.globalAlpha=1-Ne,d.fillStyle=De.color,d.strokeStyle="#193b46",d.lineWidth=3,d.font="900 "+De.fontSize+"px sans-serif",d.textAlign="center",d.textBaseline="middle";var Ie=De.y-(U?.matches?0:De.risePx*Ne);d.strokeText(De.text,De.x,Ie),d.fillText(De.text,De.x,Ie),d.restore()}}catch(wt){F={error:wt}}finally{try{Oe&&!Oe.done&&(N=be.return)&&N.call(be)}finally{if(F)throw F.error}}try{for(var et=je(oe),ft=et.next();!ft.done;ft=et.next()){var $e=ft.value,Ne=Math.min(1,$e.elapsed/$e.seconds),Ct=y();d.save(),d.globalAlpha=$e.opacity*(1-Ne),d.fillStyle=$e.color,d.fillRect(0,0,Ct.width,Ct.height),d.restore()}}catch(wt){B={error:wt}}finally{try{ft&&!ft.done&&($=et.return)&&$.call(et)}finally{if(B)throw B.error}}}function u0(){if(yt){var f=yi.get(yt.targetId),C=yt.behavior.parameters;if(f){var F=yt.current.x-yt.start.x,N=yt.current.y-yt.start.y,B=Math.hypot(F,N),$=Math.min(C.maxPullPx,B),z=B>.001?$/B:0;d.save(),d.lineCap="round";var re=Math.max(12,Math.min(f.width,f.height)*.62);if(d.strokeStyle="#173a2f66",d.lineWidth=3.5,d.beginPath(),d.arc(f.x,f.y,re,0,Math.PI*2),d.stroke(),d.strokeStyle=C.trajectoryColor,d.lineWidth=2,d.beginPath(),d.arc(f.x,f.y,re,0,Math.PI*2),d.stroke(),C.showTrajectory&&B>=C.minPullPx){var K=gh(),le=Ni(),Q=le.bodies,ce=le.zones,j=y(),ue=Gf({body:Lt(Lt({},f),{vx:K.vx,vy:K.vy,atRest:!1}),bodies:Q,zones:ce,bounds:{left:0,top:0,right:j.width,bottom:j.height},dots:C.trajectoryDots,bounces:C.trajectoryBounces});ue.forEach(function(Se,Ee){var Ie=.96-.52*(Ee/Math.max(1,ue.length)),we=Math.max(2.2,4.5-Ee*.22);d.globalAlpha=Ie,d.fillStyle="#173a2f88",d.beginPath(),d.arc(Se.x,Se.y,we+1.3,0,Math.PI*2),d.fill(),d.fillStyle=C.trajectoryColor,d.beginPath(),d.arc(Se.x,Se.y,we,0,Math.PI*2),d.fill()})}if(B>=4){var Y=f.x+F*z,ge=f.y+N*z;d.globalAlpha=.9,d.strokeStyle="#173a2f66",d.lineWidth=5,d.beginPath(),d.moveTo(f.x,f.y),d.lineTo(Y,ge),d.stroke(),d.strokeStyle=C.trajectoryColor,d.lineWidth=2.6,d.beginPath(),d.moveTo(f.x,f.y),d.lineTo(Y,ge),d.stroke(),d.fillStyle="#173a2f88",d.beginPath(),d.arc(Y,ge,5.2,0,Math.PI*2),d.fill(),d.fillStyle=C.trajectoryColor,d.beginPath(),d.arc(Y,ge,3.6,0,Math.PI*2),d.fill()}d.restore()}}}function h0(f){var C,F,N,B;try{for(var $=je(Mt()),z=$.next();!z.done;z=$.next()){var re=z.value,K=re.contract==="native.group.v1"?rn(re.id):[re];try{for(var le=(N=void 0,je(K)),Q=le.next();!Q.done;Q=le.next()){var ce=Q.value;if(ce.contract==="native.stage3d.v1"&&_i(ce)&&Re(ce).skyColor)return Re(ce).skyColor;if(!(ce.contract!=="native.rectangle.v1"||!_i(ce))){var j=Re(ce);if(!(j.opacity<.95||!j.fill||j.fill==="transparent")&&(/(?:^|\.)(background|backdrop|bg)(?:\.fill)?$/.test(ce.id)||j.width>=f.width*.9&&j.height>=f.height*.9))return j.fill}}}catch(ue){N={error:ue}}finally{try{Q&&!Q.done&&(B=le.return)&&B.call(le)}finally{if(N)throw N.error}}}}catch(ue){C={error:ue}}finally{try{z&&!z.done&&(F=$.return)&&F.call($)}finally{if(C)throw C.error}}return"#102a34"}function ii(){var f,C,F,N,B,$;L=V,V=new Map;var z=y();E!==void 0&&E!==z.landscape&&it(),E=z.landscape;var re=Math.min(devicePixelRatio||1,2),K=e.clientWidth,le=e.clientHeight;(e.width!==Math.round(K*re)||e.height!==Math.round(le*re))&&(e.width=Math.round(K*re),e.height=Math.round(le*re)),d.setTransform(re,0,0,re,0,0),d.fillStyle=h0(z),d.fillRect(0,0,K,le);var Q=Math.min(K/z.width,le/z.height),ce=(K-z.width*Q)/2,j=(le-z.height*Q)/2;if(Tr=Q||1,In=re,d.translate(ce,j),d.scale(Q,Q),fe){var ue=Math.min(1,fe.elapsed/fe.seconds),Y=fe.intensity*(1-ue);d.translate(Math.sin(fe.elapsed*95)*Y,Math.cos(fe.elapsed*113)*Y)}d.save(),d.beginPath(),d.rect(0,0,z.width,z.height),d.clip(),O=[];try{for(var ge=je(Mt()),Se=ge.next();!Se.done;Se=ge.next()){var Ee=Se.value;zl(Ee)}}catch(xt){f={error:xt}}finally{try{Se&&!Se.done&&(C=ge.return)&&C.call(ge)}finally{if(f)throw f.error}}try{for(var Ie=je(pe),we=Ie.next();!we.done;we=Ie.next()){var Ee=we.value;Ee.parentId||zl(Ee,ds(),[],Ee.prototypeId)}}catch(xt){F={error:xt}}finally{try{we&&!we.done&&(N=Ie.return)&&N.call(Ie)}finally{if(F)throw F.error}}if(u0(),u&&zt){for(var be=S.get(zt);be?.parentId;)be=S.get(be.parentId);be?.prototype&&zl(be)}vh(),d.save();try{for(var Oe=je(ve),De=Oe.next();!De.done;De=Oe.next()){var Ne=De.value;if(!(Ne.shape==="pixel-confetti"||Ne.shape==="confetti")){var et=Math.min(1,Ne.life*2),ft=1.5+2.5*et;if(d.globalAlpha=et,d.globalCompositeOperation=Ne.shape==="square"?"source-over":"lighter",d.fillStyle=Ne.color,Ne.shape==="square"){var $e=Math.max(2,Math.round(ft*1.6));d.fillRect(Math.round(Ne.x-$e/2),Math.round(Ne.y-$e/2),$e,$e);continue}d.globalCompositeOperation="lighter",d.shadowColor=Ne.color,d.shadowBlur=ve.length<=16?6:0,d.strokeStyle=Ne.color,d.lineWidth=1.5+et,d.beginPath(),d.moveTo(Ne.x-Ne.vx*.025,Ne.y-Ne.vy*.025),d.lineTo(Ne.x,Ne.y),d.stroke(),d.beginPath(),d.arc(Ne.x,Ne.y,ft,0,Math.PI*2),d.fill()}}}catch(xt){B={error:xt}}finally{try{De&&!De.done&&($=Oe.return)&&$.call(Oe)}finally{if(B)throw B.error}}if(d.restore(),c0(),u&&zt){var Ct=O.filter(function(xt){return xt.c.contract!=="native.group.v1"&&(xt.c.id===zt||yr(xt.c,zt))});if(Ct.length){var wt=Ct.map(function(xt){return fi(xt.c,xt.m)}),Gt=Math.min.apply(Math,Ke([],Fe(wt.map(function(xt){return xt.left})),!1)),dt=Math.min.apply(Math,Ke([],Fe(wt.map(function(xt){return xt.top})),!1));d.strokeStyle="#55e6ef",d.lineWidth=2/Q,d.strokeRect(Gt,dt,Math.max.apply(Math,Ke([],Fe(wt.map(function(xt){return xt.right})),!1))-Gt,Math.max.apply(Math,Ke([],Fe(wt.map(function(xt){return xt.bottom})),!1))-dt)}}d.restore(),Q>0&&vh(void 0,{x:-ce/Q,y:-j/Q,width:K/Q,height:le/Q})}function d0(f){var C,F,N,B,$=Array.isArray(f)?Ke([],Fe(new Set(f)),!1):void 0;ii();var z=y(),re=new Set,K=[];try{for(var le=je(O),Q=le.next();!Q.done;Q=le.next()){var ce=Q.value,j=(N=ce.c.prototypeId)!==null&&N!==void 0?N:ce.c.id;if(!(ce.c.contract==="native.group.v1"||$&&!$.includes(j))){re.add(j);var ue=fi(ce.c,ce.m),Y=((B=Re(ce.c).strokeWidth)!==null&&B!==void 0?B:0)/2;ue.left-=Y,ue.right+=Y,ue.top-=Y,ue.bottom+=Y;var ge={left:Math.max(0,-ue.left),right:Math.max(0,ue.right-z.width),top:Math.max(0,-ue.top),bottom:Math.max(0,ue.bottom-z.height)};Object.values(ge).some(function(Ee){return Ee>.01})&&K.push({id:j,contract:ce.c.contract,bounds:ue,overflow:ge})}}}catch(Ee){C={error:Ee}}finally{try{Q&&!Q.done&&(F=le.return)&&F.call(le)}finally{if(C)throw C.error}}var Se=$?$.filter(function(Ee){return!re.has(Ee)}):[];return{ok:K.length===0&&Se.length===0,viewport:Lt(Lt({},z),{canvasWidth:e.clientWidth,canvasHeight:e.clientHeight}),issues:K,missing:Se}}function f0(f){var C,F,N,B,$,z,re,K,le,Q,ce,j,ue,Y,ge,Se,Ee,Ie,we,be,Oe,De,Ne,et,ft,$e,Ct,wt,Gt,dt,xt,Yt,Dt,rt=f===void 0?{}:f,ot=rt.ids,kt=rt.interactiveIds,St=rt.network,ut=St===void 0?"standalone":St,Rt=rt.minTouchPx,cn=Rt===void 0?44:Rt,Ht=Array.isArray(ot)?Ke([],Fe(new Set(ot)),!1):void 0;ii();var en=y(),_n=Math.min(e.clientWidth/en.width,e.clientHeight/en.height),tn=xf(en,ut),on=[],ti=new Set,Ai=function(ye){var Tt;return!Ht||Ht.includes((Tt=ye.c.prototypeId)!==null&&Tt!==void 0?Tt:ye.c.id)},Fi=O.filter(Ai),Oi=new Set(n.events.filter(function(ye){return ye.kind==="click"}).map(function(ye){return ye.componentId}));try{for(var Hn=je(n.gameplay),Zn=Hn.next();!Zn.done;Zn=Hn.next()){var ri=Zn.value;["drag","match-tile","aim-launch","aim-launch-3d"].includes(ri.kind)&&Oi.add(ri.componentId)}}catch(ye){C={error:ye}}finally{try{Zn&&!Zn.done&&(F=Hn.return)&&F.call(Hn)}finally{if(C)throw C.error}}var pi=new Set(kt??Oi),mi=new Set(n.gameplay.filter(function(ye){return(ye.kind==="aim-launch"||ye.kind==="aim-launch-3d")&&ye.parameters.dragMode==="anywhere"}).map(function(ye){return ye.componentId})),Wn=function(ye){var Tt;return pi.has((Tt=ye.c.prototypeId)!==null&&Tt!==void 0?Tt:ye.c.id)},En=function(ye,Tt,Ut,gn,li,Jn){return on.push(Lt(Lt({kind:ye,severity:Tt,id:Ut},Jn?{otherId:Jn}:{}),{detail:gn,metrics:li}))},xo=function(ye){var Tt=[[0,0],[ye.width,0],[ye.width,ye.height],[0,ye.height]].map(function(Ut){var gn=Fe(Ut,2),li=gn[0],Jn=gn[1];return wn(ye.matrix,li,Jn)});return{left:Math.min.apply(Math,Ke([],Fe(Tt.map(function(Ut){return Ut.x})),!1)),right:Math.max.apply(Math,Ke([],Fe(Tt.map(function(Ut){return Ut.x})),!1)),top:Math.min.apply(Math,Ke([],Fe(Tt.map(function(Ut){return Ut.y})),!1)),bottom:Math.max.apply(Math,Ke([],Fe(Tt.map(function(Ut){return Ut.y})),!1))}};try{for(var si=je(Fi),Xn=si.next();!Xn.done;Xn=si.next()){var Qt=Xn.value,mn=(Ne=Qt.c.prototypeId)!==null&&Ne!==void 0?Ne:Qt.c.id;ti.add(mn);var bt=fi(Qt.c,Qt.m),Bi=((et=Re(Qt.c).strokeWidth)!==null&&et!==void 0?et:0)/2;bt.left-=Bi,bt.right+=Bi,bt.top-=Bi,bt.bottom+=Bi;var Cs=Qt.c.contract==="native.group.v1"&&!Re(Qt.c).clip,Ur=Qt.c.contract==="native.image.v1"&&Qt.clips.length===0&&Re(Qt.c).fit==="cover"&&bt.left<=0&&bt.top<=0&&bt.right>=en.width&&bt.bottom>=en.height||Qt.c.contract==="native.stage3d.v1"&&bt.left<=0&&bt.top<=0&&bt.right>=en.width&&bt.bottom>=en.height,ta=Qt.c.contract==="native.rectangle.v1"&&Bi===0&&bt.left<=0&&bt.top<=0&&bt.right>=en.width&&bt.bottom>=en.height||Ur;if(!Cs){var yo={left:Math.max(0,-bt.left),right:Math.max(0,bt.right-en.width),top:Math.max(0,-bt.top),bottom:Math.max(0,bt.bottom-en.height)};if(!ta&&!p0(Qt.c)&&Object.values(yo).some(function(ye){return ye>.01})&&En("stage-overflow","blocker",mn,"Component extends beyond the active stage.",{bounds:bt,overflow:yo}),Qt.c.contract==="native.image.v1"&&Qt.clips.length===0){var _o=bt.right-bt.left,Mo=bt.bottom-bt.top,_a=/(?:^|\.)(backdrop|background|bg)$/.test(mn)||Re(Qt.c).fit==="cover"&&!Qt.c.parentId&&bt.left<=1&&bt.top<=1&&(_o>=en.width*.4||Mo>=en.height*.4);_a&&(bt.left>.5||bt.top>.5||bt.right<en.width-.5||bt.bottom<en.height-.5)&&En("backdrop-incomplete","blocker",mn,"Backdrop image does not cover the full active stage, leaving a visible seam.",{bounds:bt,stage:{width:en.width,height:en.height}})}try{for(var Fr=($=void 0,je(Qt.clips)),An=Fr.next();!An.done;An=Fr.next()){var Wl=An.value,Or=xo(Wl),So={left:Math.max(0,Or.left-bt.left),right:Math.max(0,bt.right-Or.right),top:Math.max(0,Or.top-bt.top),bottom:Math.max(0,bt.bottom-Or.bottom)};Object.values(So).some(function(ye){return ye>.01})&&En("parent-clip-crop","blocker",mn,"Component is cropped by an ancestor clipping group.",{bounds:bt,clip:Or,crop:So})}}catch(ye){$={error:ye}}finally{try{An&&!An.done&&(z=Fr.return)&&z.call(Fr)}finally{if($)throw $.error}}}if(Qt.textMetrics){var Mi=Qt.textMetrics;(Mi.overflowsWidth||Mi.overflowsHeight)&&En("text-overflow","blocker",mn,"Text does not fit its component after wrapping and auto-fit.",Mi);var ss=(ft=Mi.fontSize)!==null&&ft!==void 0?ft:Mi.scale*8;ss<12&&En("text-illegible",ss<8?"blocker":"warning",mn,"Rendered text is below the recommended legible size.",Lt({renderedFontSize:ss},Mi));var lr=Re(Qt.c);if(lr.pixelPanel&&lr.align!=="center"){var Ma=Math.max(0,lr.width-2*(lr.padding===void 0?8:lr.padding));Ma-(($e=Mi.renderedWidth)!==null&&$e!==void 0?$e:0)>12&&En("panel-off-center","blocker",mn,"Text inside a framed pixel panel is not horizontally centered.",{align:lr.align,innerWidth:Ma,renderedWidth:(Ct=Mi.renderedWidth)!==null&&Ct!==void 0?Ct:0})}}if(Wn(Qt)&&!mi.has(mn)&&(Qt.c.contract!=="native.group.v1"||bt.right>bt.left&&bt.bottom>bt.top)){var hi=(bt.right-bt.left)*_n,Vn=(bt.bottom-bt.top)*_n;(hi<cn-.01||Vn<cn-.01)&&En("touch-target-small","blocker",mn,"Interactive target is smaller than the required physical touch size.",{width:hi,height:Vn,minTouchPx:cn,scale:_n})}if(Wn(Qt)||Qt.c.contract==="native.text.v1")try{for(var cr=(re=void 0,je(tn.zones)),Er=cr.next();!Er.done;Er=cr.next()){var Rs=Er.value,hi=Math.min(bt.right,Rs.right)-Math.max(bt.left,Rs.left),Vn=Math.min(bt.bottom,Rs.bottom)-Math.max(bt.top,Rs.top);hi>.01&&Vn>.01&&En("sdk-safe-area-collision","blocker",mn,"Component intersects a reserved ad-SDK overlay zone.",{bounds:bt,zone:Rs,intersection:{width:hi,height:Vn},network:ut})}}catch(ye){re={error:ye}}finally{try{Er&&!Er.done&&(K=cr.return)&&K.call(cr)}finally{if(re)throw re.error}}}}catch(ye){N={error:ye}}finally{try{Xn&&!Xn.done&&(B=si.return)&&B.call(si)}finally{if(N)throw N.error}}for(var Br=Fi.filter(function(ye){return Wn(ye)&&ye.c.contract!=="native.group.v1"}),vi=0;vi<Br.length;vi++)for(var er=vi+1;er<Br.length;er++){var vn=Br[vi],fn=Br[er],Ps=(wt=vn.c.prototypeId)!==null&&wt!==void 0?wt:vn.c.id,Wt=(Gt=fn.c.prototypeId)!==null&&Gt!==void 0?Gt:fn.c.id;if(!(Ps===Wt||yr(vn.c,fn.c.id)||yr(fn.c,vn.c.id))){var qn=fi(vn.c,vn.m),Yi=fi(fn.c,fn.m),hi=Math.min(qn.right,Yi.right)-Math.max(qn.left,Yi.left),Vn=Math.min(qn.bottom,Yi.bottom)-Math.max(qn.top,Yi.top);hi>1&&Vn>1&&En("interactive-overlap","blocker",Ps,"Interactive targets overlap.",{intersection:{width:hi,height:Vn},first:qn,second:Yi},Wt)}}var ur=function(ye){if(!ye||ye==="transparent")return!1;var Tt=/^#([0-9a-f]{4}|[0-9a-f]{8})$/i.exec(ye);if(Tt)return Tt[1].length===4?Tt[1][3].toLowerCase()==="f":Tt[1].slice(6).toLowerCase()==="ff";var Ut=/^rgba\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\s*\)$/i.exec(ye);return Ut?Number(Ut[1])>=.95:!0},as=[];Fi.forEach(function(ye,Tt){var Ut,gn;ye.c.contract==="native.rectangle.v1"&&!Wn(ye)&&((Ut=Re(ye.c).opacity)!==null&&Ut!==void 0?Ut:1)>=.95&&ur(Re(ye.c).fill)&&as.push({rowIndex:Tt,row:ye,order:(gn=ye.c.order)!==null&&gn!==void 0?gn:0,bounds:fi(ye.c,ye.m)})});var tr=Fi.filter(function(ye,Tt){var Ut,gn=fi(ye.c,ye.m),li=(Ut=ye.c.order)!==null&&Ut!==void 0?Ut:0;return!as.some(function(Jn){return Jn.rowIndex>Tt&&Jn.order>li&&Jn.row.c.id!==ye.c.id&&!yr(Jn.row.c,ye.c.id)&&!yr(ye.c,Jn.row.c.id)&&Jn.bounds.left<=gn.left+1&&Jn.bounds.right>=gn.right-1&&Jn.bounds.top<=gn.top+1&&Jn.bounds.bottom>=gn.bottom-1})}),Zi=tr.map(function(ye,Tt){return{row:ye,rowIndex:Tt}}).filter(function(ye){var Tt,Ut=ye.row;if(Ut.c.contract!=="native.rectangle.v1")return!1;var gn=fi(Ut.c,Ut.m),li=gn.right-gn.left,Jn=gn.bottom-gn.top,cs=((Tt=Re(Ut.c).strokeWidth)!==null&&Tt!==void 0?Tt:0)===0&&gn.left<=0&&gn.right>=en.width;return!cs&&li>=180&&Jn>=140&&!Wn(Ut)}).map(function(ye){var Tt,Ut=ye.row,gn=ye.rowIndex;return{id:(Tt=Ut.c.prototypeId)!==null&&Tt!==void 0?Tt:Ut.c.id,row:Ut,rowIndex:gn,bounds:fi(Ut.c,Ut.m)}}),Ji=function(ye,Tt,Ut,gn){var li,Jn;gn===void 0&&(gn=!1);var cs=(li=ye.c.prototypeId)!==null&&li!==void 0?li:ye.c.id,Po=(Ut.left+Ut.right)/2,us=(Ut.top+Ut.bottom)/2,Eh=(Jn=ye.c.order)!==null&&Jn!==void 0?Jn:0;return Zi.filter(function(Un){var hs;return Un.id!==cs&&(!gn||Un.rowIndex<Tt||((hs=Un.row.c.order)!==null&&hs!==void 0?hs:0)===Eh)&&Ut.right-Ut.left<=Un.bounds.right-Un.bounds.left+4&&Ut.bottom-Ut.top<=Un.bounds.bottom-Un.bounds.top+4&&Po>=Un.bounds.left&&Po<=Un.bounds.right&&us>=Un.bounds.top&&us<=Un.bounds.bottom}).sort(function(Un,hs){return(Un.bounds.right-Un.bounds.left)*(Un.bounds.bottom-Un.bounds.top)-(hs.bounds.right-hs.bounds.left)*(hs.bounds.bottom-hs.bounds.top)||hs.rowIndex-Un.rowIndex})[0]},zr=new Map,nr=new Map;if(Zi.length){tr.forEach(function(ye,Tt){var Ut,gn=(Ut=ye.c.prototypeId)!==null&&Ut!==void 0?Ut:ye.c.id,li=fi(ye.c,ye.m),Jn=(li.left+li.right)/2,cs=(li.top+li.bottom)/2,Po=ye.c.contract==="native.button.v1"&&!Nt.has(ye.c.id),us=ye.c.parentId?sn(ye.c.parentId):void 0,Eh=ye.c.contract==="native.text.v1"&&Re(ye.c).align==="center"&&us?.contract!=="native.button.v1";if(Po||Eh){var Un=Ji(ye,Tt,li,!1);Un&&(zr.has(Un.id)||zr.set(Un.id,{panel:Un,items:[]}),zr.get(Un.id).items.push({id:gn,bounds:li,cx:Jn,cy:cs,isBtn:Po}))}if(["native.text.v1","native.image.v1","native.button.v1"].includes(ye.c.contract)&&us?.contract!=="native.button.v1"){var Un=Ji(ye,Tt,li,!0);Un&&(nr.has(Un.id)||nr.set(Un.id,{panel:Un,content:[]}),nr.get(Un.id).content.push({row:ye,id:gn,bounds:li}))}});try{for(var os=je(zr.values()),ls=os.next();!ls.done;ls=os.next()){var na=ls.value,zi=na.panel,Sh=na.items;if(Sh.some(function(ye){return ye.isBtn})){var Ii=zi.bounds,Sa=(Ii.left+Ii.right)/2;try{for(var Xl=(ce=void 0,je(Sh)),bo=Xl.next();!bo.done;bo=Xl.next()){var ia=bo.value,wo={left:ia.bounds.left-Ii.left,right:Ii.right-ia.bounds.right,top:ia.bounds.top-Ii.top,bottom:Ii.bottom-ia.bounds.bottom},Af=Math.min(wo.left,wo.right,wo.top,wo.bottom);(Af<10||Af*_n<8)&&En("panel-edge-cramped","blocker",ia.id,"Element sits too close to its enclosing panel edge.",{panelId:zi.id,margins:wo,scale:_n,minStagePx:10,minCssPx:8},zi.id)}}catch(ye){ce={error:ye}}finally{try{bo&&!bo.done&&(j=Xl.return)&&j.call(Xl)}finally{if(ce)throw ce.error}}var bh=[],g0=function(ye){var Tt=bh.find(function(Ut){return Math.abs(Ut.cy-ye.cy)<=16&&Ut.isBtn===ye.isBtn});Tt?Tt.items.push(ye):bh.push({cy:ye.cy,isBtn:ye.isBtn,items:[ye]})};try{for(var ql=(ue=void 0,je(Sh)),To=ql.next();!To.done;To=ql.next()){var ia=To.value;g0(ia)}}catch(ye){ue={error:ye}}finally{try{To&&!To.done&&(Y=ql.return)&&Y.call(ql)}finally{if(ue)throw ue.error}}try{for(var Yl=(ge=void 0,je(bh)),Eo=Yl.next();!Eo.done;Eo=Yl.next()){var wh=Eo.value,x0=Math.min.apply(Math,Ke([],Fe(wh.items.map(function(ye){return ye.bounds.left})),!1)),y0=Math.max.apply(Math,Ke([],Fe(wh.items.map(function(ye){return ye.bounds.right})),!1)),If=(x0+y0)/2,Cf=If-Sa;Math.abs(Cf)>3&&En("panel-off-center","blocker",wh.items[0].id,"Element is not horizontally centered inside its enclosing panel.",{panelId:zi.id,offsetX:Cf,groupCenterX:If,panelCenterX:Sa,scale:_n},zi.id)}}catch(ye){ge={error:ye}}finally{try{Eo&&!Eo.done&&(Se=Yl.return)&&Se.call(Yl)}finally{if(ge)throw ge.error}}}}}catch(ye){le={error:ye}}finally{try{ls&&!ls.done&&(Q=os.return)&&Q.call(os)}finally{if(le)throw le.error}}try{for(var Zl=je(nr.values()),Ao=Zl.next();!Ao.done;Ao=Zl.next())for(var Rf=Ao.value,zi=Rf.panel,Jl=Rf.content,_0=zr.has(zi.id),vi=0;vi<Jl.length;vi++)for(var er=vi+1;er<Jl.length;er++){var vn=Jl[vi],fn=Jl[er];if(!(vn.id===fn.id||yr(vn.row.c,fn.row.c.id)||yr(fn.row.c,vn.row.c.id))){var M0=vn.row.c.contract==="native.image.v1"&&fn.row.c.contract==="native.image.v1";if(!(M0&&(!_0||vn.row.c.parentId&&vn.row.c.parentId===fn.row.c.parentId))){var hi=Math.min(vn.bounds.right,fn.bounds.right)-Math.max(vn.bounds.left,fn.bounds.left),Vn=Math.min(vn.bounds.bottom,fn.bounds.bottom)-Math.max(vn.bounds.top,fn.bounds.top);hi>2&&Vn>2&&En("panel-content-overlap","blocker",vn.id,"Panel elements overlap each other.",{panelId:zi.id,intersection:{width:hi,height:Vn},first:vn.bounds,second:fn.bounds},fn.id)}}}}catch(ye){Ee={error:ye}}finally{try{Ao&&!Ao.done&&(Ie=Zl.return)&&Ie.call(Zl)}finally{if(Ee)throw Ee.error}}}var ba=tr.filter(function(ye){if(ye.c.contract!=="native.text.v1")return!1;var Tt=ye.c.parentId?sn(ye.c.parentId):void 0;return Tt?.contract!=="native.button.v1"}).map(function(ye){var Tt,Ut,gn=String((Tt=Re(ye.c).text)!==null&&Tt!==void 0?Tt:"").replace(/\{\{([a-z0-9_.-]+)\}\}/g,function(li,Jn){var cs;return String((cs=W[Jn])!==null&&cs!==void 0?cs:"")}).trim();return{row:ye,id:(Ut=ye.c.prototypeId)!==null&&Ut!==void 0?Ut:ye.c.id,bounds:fi(ye.c,ye.m),raw:gn,norm:gn.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}}).filter(function(ye){return ye.raw.length>0}),S0=Zi.filter(function(ye){var Tt,Ut;return((Tt=zr.get(ye.id))===null||Tt===void 0?void 0:Tt.items.some(function(gn){return gn.isBtn}))||((Ut=nr.get(ye.id))===null||Ut===void 0?void 0:Ut.content.some(function(gn){return gn.row.c.contract==="native.button.v1"}))});try{for(var $l=je(S0),Io=$l.next();!Io.done;Io=$l.next()){var zi=Io.value,Ii=zi.bounds,Sa=(Ii.left+Ii.right)/2,b0=Ii.right-Ii.left;try{for(var Kl=(Oe=void 0,je(ba)),Co=Kl.next();!Co.done;Co=Kl.next()){var kr=Co.value;if(Re(kr.row.c).align==="center"&&!(kr.bounds.bottom>Ii.top+6||Ii.top-kr.bounds.bottom>48)){var Pf=kr.bounds.right-kr.bounds.left,Ro=(kr.bounds.left+kr.bounds.right)/2,w0=Math.min(kr.bounds.right,Ii.right)-Math.max(kr.bounds.left,Ii.left);(Ro>=Ii.left&&Ro<=Ii.right||w0>=Pf*.6)&&Pf<=b0+60&&Math.abs(Ro-Sa)>4&&En("header-off-center","blocker",kr.id,"Centered text above a panel is not horizontally aligned with the panel below it.",{panelId:zi.id,offsetX:Ro-Sa,textCenterX:Ro,panelCenterX:Sa,scale:_n},zi.id)}}}catch(gn){Oe={error:gn}}finally{try{Co&&!Co.done&&(De=Kl.return)&&De.call(Kl)}finally{if(Oe)throw Oe.error}}}}catch(ye){we={error:ye}}finally{try{Io&&!Io.done&&(be=$l.return)&&be.call($l)}finally{if(we)throw we.error}}for(var vi=0;vi<ba.length;vi++)for(var er=vi+1;er<ba.length;er++){var vn=ba[vi],fn=ba[er];if(!(vn.id===fn.id||yr(vn.row.c,fn.row.c.id)||yr(fn.row.c,vn.row.c.id))){var hi=Math.min(vn.bounds.right,fn.bounds.right)-Math.max(vn.bounds.left,fn.bounds.left),Vn=Math.min(vn.bounds.bottom,fn.bounds.bottom)-Math.max(vn.bounds.top,fn.bounds.top);if(hi>2&&Vn>2&&En("panel-content-overlap","blocker",vn.id,"Visible text elements overlap.",{intersection:{width:hi,height:Vn},first:vn.bounds,second:fn.bounds},fn.id),vn.norm&&fn.norm){var Lf=Fe(vn.norm.length<=fn.norm.length?[vn.norm,fn.norm]:[fn.norm,vn.norm],2),Ql=Lf[0],Nf=Lf[1];(Ql===Nf&&Ql.length>=6||Ql.length>=12&&Nf.includes(Ql))&&En("duplicate-visible-copy","blocker",vn.id,"Duplicate visible copy appears in multiple text elements simultaneously.",{first:vn.raw,second:fn.raw},fn.id)}}}var Vr=ba.filter(function(ye){return!/^[\d\s/.,:%+\-x]+$/i.test(ye.raw)}),jl=Vr.reduce(function(ye,Tt){return ye+(Tt.norm?Tt.norm.split(" ").filter(Boolean).length:0)},0),Th=Vr.reduce(function(ye,Tt){return ye+Tt.raw.replace(/\s+/g," ").length},0);jl>20||Th>130||Vr.length>5?En("text-clutter-heavy","blocker",(xt=(dt=Vr[0])===null||dt===void 0?void 0:dt.id)!==null&&xt!==void 0?xt:null,"Too much visible copy on one screen; keep playable ads visual and concise.",{blocks:Vr.length,wordCount:jl,charCount:Th,texts:Vr.map(function(ye){return ye.raw})}):(jl>12||Vr.length>4)&&En("text-clutter-heavy","warning",(Dt=(Yt=Vr[0])===null||Yt===void 0?void 0:Yt.id)!==null&&Dt!==void 0?Dt:null,"Screen copy is getting dense; consider trimming narration so gameplay carries the experience.",{blocks:Vr.length,wordCount:jl,charCount:Th,texts:Vr.map(function(ye){return ye.raw})});var Df=Ht?Ht.filter(function(ye){if(ti.has(ye))return!1;var Tt=sn(ye);return Tt?.contract==="native.mesh3d.v1"?!1:!Tt||_i(Tt)}):[];return{ok:!on.some(function(ye){return ye.severity==="blocker"})&&Df.length===0,viewport:Lt(Lt({},en),{canvasWidth:e.clientWidth,canvasHeight:e.clientHeight,scale:_n}),defects:on,missing:Df,interactive:Br.map(function(ye){var Tt;return{id:(Tt=ye.c.prototypeId)!==null&&Tt!==void 0?Tt:ye.c.id,bounds:fi(ye.c,ye.m)}}),safeArea:tn}}function yr(f,C){for(;f.parentId;){if(f.parentId===C)return!0;f=sn(f.parentId)}return!1}function p0(f){for(var C=function(B){if(n.gameplay.some(function($){var z;return $.kind==="camera-follow"&&$.componentId===((z=B.prototypeId)!==null&&z!==void 0?z:B.id)}))return{value:!0}},F=f;F;F=F.parentId?sn(F.parentId):void 0){var N=C(F);if(typeof N=="object")return N.value}return!1}function kl(f){var C=y(),F=e.getBoundingClientRect(),N=Math.min(F.width/C.width,F.height/C.height);return{x:(f.clientX-F.left-(F.width-C.width*N)/2)/N,y:(f.clientY-F.top-(F.height-C.height*N)/2)/N}}function m0(f,C){var F,N,B,$;try{try{for(var z=je(f.clips),re=z.next();!re.done;re=z.next()){var K=re.value,le=wn(Ls(K.matrix),C.x,C.y);if(le.x<0||le.y<0||le.x>K.width||le.y>K.height)return!1}}catch(be){F={error:be}}finally{try{re&&!re.done&&(N=z.return)&&N.call(z)}finally{if(F)throw F.error}}var Q=wn(Ls(f.m),C.x,C.y),ce=Re(f.c);if(f.c.contract==="native.path.v1"){var j=new Path2D,ue=function(be,Oe){({M:function(){return j.moveTo.apply(j,Ke([],Fe(Oe),!1))},L:function(){return j.lineTo.apply(j,Ke([],Fe(Oe),!1))},C:function(){return j.bezierCurveTo.apply(j,Ke([],Fe(Oe),!1))},Q:function(){return j.quadraticCurveTo.apply(j,Ke([],Fe(Oe),!1))},Z:function(){return j.closePath()}})[be]()};try{for(var Y=je(ce.commands),ge=Y.next();!ge.done;ge=Y.next()){var Se=Fe(ge.value),Ee=Se[0],Ie=Se.slice(1);ue(Ee,Ie)}}catch(be){B={error:be}}finally{try{ge&&!ge.done&&($=Y.return)&&$.call(Y)}finally{if(B)throw B.error}}d.save(),d.setTransform(1,0,0,1,0,0),d.lineWidth=ce.strokeWidth;var we=d.isPointInPath(j,Q.x,Q.y)||ce.strokeWidth>0&&d.isPointInStroke(j,Q.x,Q.y);return d.restore(),we}return f.c.contract==="native.ellipse.v1"?Math.pow((Q.x-ce.width/2)/(ce.width/2),2)+Math.pow((Q.y-ce.height/2)/(ce.height/2),2)<=1:Q.x>=0&&Q.y>=0&&Q.x<=ce.width&&Q.y<=ce.height}catch{return!1}}function Vl(f){return Ke([],Fe(O),!1).reverse().find(function(C){return C.c.contract!=="native.group.v1"&&C.c.sceneId===H&&sn(C.c.id)&&_i(C.c)&&m0(C,f)})}function Gl(f){for(var C=[];f;)C.push(f),f=sn(f.parentId);return C}function gh(){if(!yt)return{vx:0,vy:0,power:0,pull:0};var f=yt.behavior.parameters,C=yt.current.x-yt.start.x,F=yt.current.y-yt.start.y,N=Math.hypot(C,F),B=Math.max(0,Math.min(1,(N-f.minPullPx)/Math.max(1,f.maxPullPx-f.minPullPx))),$=f.minSpeed+(f.maxSpeed-f.minSpeed)*B,z=f.invert?-1:1;return{vx:N?C/N*$*z:0,vy:N?F/N*$*z:0,power:B,pull:N}}function yf(f){if(yt){yt.current=f;var C=gh();yt.power=C.power,yt.behavior.parameters.powerVariableId&&(W[yt.behavior.parameters.powerVariableId]=C.power)}}function xh(f){var C,F;f===void 0&&(f=!1);try{var N=(C=globalThis.AudioContext)!==null&&C!==void 0?C:globalThis.webkitAudioContext;N&&!ke&&(ke=new N,(F=ke.addEventListener)===null||F===void 0||F.call(ke,"statechange",function(){ke?.state==="running"&&fo()})),Es(f)}catch{}}var _f=function(f){var C,F,N,B,$,z,re,K,le,Q,ce;D();var j=kl(f),ue=Vl(j);if(!(!ue&&u)){if(u){ue&&(zt=ue.c.id,x(($=ue.c.prototypeId)!==null&&$!==void 0?$:ue.c.id));return}if(!(!f.isTrusted||f.button!==void 0&&f.button!==0||f.isPrimary===!1||nt||Ye||It&&It.pointerId!==f.pointerId||yt&&yt.pointerId!==f.pointerId||Jt&&Jt.pointerId!==f.pointerId||w&&(!We||!vt))){var Y=!xe;Be=q,Ve=!0,xe=!0,xh(!0),Y&&!_t&&(Ft=lt=0,ji());var ge=ue?Gl(ue.c):[],Se=Cn&&!ge.some(function(rt){return rt.contract==="native.button.v1"})?n.gameplay.find(function(rt){var ot;return rt.kind==="aim-launch-3d"&&((ot=S.get(rt.componentId))===null||ot===void 0?void 0:ot.sceneId)===H}):void 0;if(Se){var Ee=S.get(Se.componentId),Ie=n.gameplay.find(function(rt){return rt.kind==="physics-3d"&&rt.componentId===Ee.id}),we=Ie?Ei(Ee,Ie):void 0,be=ws(Ee.id),Oe=Se.parameters.dragMode==="anywhere"||be&&Math.hypot(j.x-be.x,j.y-be.y)<=Se.parameters.hitRadiusPx;if(we&&we.atRest&&!we.captured&&Oe){Jt={behavior:Se,targetId:Ee.id,sourceId:Ee.id,stageId:Se.parameters.stageId,pointerId:f.pointerId,start:j,current:j,power:0},js(j),(z=e.setPointerCapture)===null||z===void 0||z.call(e,f.pointerId);return}}var De=n.gameplay.find(function(rt){return rt.kind==="aim-launch"&&S.get(rt.componentId).sceneId===H&&(rt.parameters.dragMode==="anywhere"&&!ge.some(function(ot){return ot.contract==="native.button.v1"})||ge.some(function(ot){var kt;return((kt=ot.prototypeId)!==null&&kt!==void 0?kt:ot.id)===rt.componentId}))});if(De){var Ne=S.get(De.componentId),et=(re=ge.find(function(ot){var kt;return((kt=ot.prototypeId)!==null&&kt!==void 0?kt:ot.id)===Ne.id}))!==null&&re!==void 0?re:at(Ne).find(function(ot){return _i(ot)}),we=et&&oi(et,n.gameplay.find(function(ot){return ot.kind==="physics-body"&&ot.componentId===Ne.id}));if(we&&(!De.parameters.onlyWhenAtRest||we.atRest)){yt={behavior:De,targetId:et.id,sourceId:Ne.id,pointerId:f.pointerId,start:j,current:j,power:0},yf(j),(K=e.setPointerCapture)===null||K===void 0||K.call(e,f.pointerId),ii();return}}var ft=function(rt){var ot=n.gameplay.find(function(kt){var St;return kt.kind==="press-feedback"&&kt.componentId===((St=rt.prototypeId)!==null&&St!==void 0?St:rt.id)});ot&&(rt.contract!=="native.button.v1"||Re(rt).enabled)&&He.set(rt.id,{behavior:ot.parameters,pointerId:f.pointerId,held:!0})};try{for(var $e=je(ge),Ct=$e.next();!Ct.done;Ct=$e.next()){var wt=Ct.value;ft(wt)}}catch(rt){C={error:rt}}finally{try{Ct&&!Ct.done&&(F=$e.return)&&F.call($e)}finally{if(C)throw C.error}}var Gt=ge.find(function(rt){var ot;return((ot=Nt.get(rt.id))===null||ot===void 0?void 0:ot.sceneId)===H});if(Gt){var dt=yn.get(Gt.parentId);if(dt?.snapshot().busy)return;Fl(Gt),dt&&!dt.snapshot().busy&&(Qe={pointerId:f.pointerId,boardId:Gt.parentId,tileId:Gt.id,start:j},(le=e.setPointerCapture)===null||le===void 0||le.call(e,f.pointerId))}Pt=(Q=ge.find(function(rt){return rt.contract==="native.button.v1"&&Re(rt).enabled}))===null||Q===void 0?void 0:Q.id,Kt=Pt?f.pointerId:void 0;var xt=n.gameplay.find(function(rt){return rt.kind==="drag"&&ge.some(function(ot){var kt;return((kt=ot.prototypeId)!==null&&kt!==void 0?kt:ot.id)===rt.componentId})});if(xt){var wt=ge.find(function(ot){var kt;return((kt=ot.prototypeId)!==null&&kt!==void 0?kt:ot.id)===xt.componentId});It={b:xt,targetId:wt.id,start:j,m:Ke([],Fe(Ot(wt)),!1),pointerId:f.pointerId},e.setPointerCapture(f.pointerId)}Ft=lt=0,_t=!1;try{for(var Yt=je(ge),Dt=Yt.next();!Dt.done;Dt=Yt.next()){var wt=Dt.value;(wt.contract!=="native.button.v1"||Re(wt).enabled)&&Bt({kind:"click",componentId:(ce=wt.prototypeId)!==null&&ce!==void 0?ce:wt.id,instanceId:wt.instanceId,targetId:wt.id,pointerId:f.pointerId})}}catch(rt){N={error:rt}}finally{try{Dt&&!Dt.done&&(B=Yt.return)&&B.call(Yt)}finally{if(N)throw N.error}}ji(),ii()}}};function Mf(f,C){if(!Qe||Qe.pointerId!==f.pointerId)return!1;if(!f.isTrusted||!tt())return!0;var F=Qe,N=yn.get(F.boardId);if(N.snapshot().busy)return Qe=void 0,!0;var B=Ls(kn(S.get(F.boardId))),$=wn(B,F.start.x,F.start.y),z=wn(B,C.x,C.y),re=z.x-$.x,K=z.y-$.y,le=S.get(F.tileId);if(Math.max(Math.abs(re),Math.abs(K))<Math.min(le.parameters.width,le.parameters.height)*.35)return!0;var Q=Nt.get(le.id),ce=Math.abs(re)>Math.abs(K),j=Q.row+(ce?0:Math.sign(K)),ue=Q.column+(ce?Math.sign(re):0),Y=Ke([],Fe(Nt),!1).find(function(ge){var Se=Fe(ge,2),Ee=Se[1];return Ee.boardId===F.boardId&&Ee.row===j&&Ee.column===ue});return Y&&N.swap(le.id,Y[0])&&(an=void 0,ii()),Qe=void 0,!0}var Sf=function(f){var C,F;if(!nt){D();var N=y(),B=kl(f);if(Jt?.pointerId===f.pointerId){f.isTrusted&&tt()&&js(B);return}if(yt?.pointerId===f.pointerId){f.isTrusted&&tt()&&yf(B),ii();return}var $=Vl(B);if(pn=$?(C=Gl($.c).find(function(be){return be.contract==="native.button.v1"}))===null||C===void 0?void 0:C.id:void 0,!Mf(f,B)&&!(!It||It.pointerId!==f.pointerId)){var z=sn(It.targetId);if(!z){T();return}var re=z.parentId?kn(sn(z.parentId)):ds(),K=Ls(re),le=wn(K,It.start.x,It.start.y),Q=wn(K,B.x,B.y),ce=Ke([],Fe(It.m),!1),j=It.b.parameters.axis;if(j!=="y"){var ue=It.m[4]+Q.x-le.x;Number.isFinite(It.b.parameters.minX)&&(ue=Math.max(It.b.parameters.minX,ue)),Number.isFinite(It.b.parameters.maxX)&&(ue=Math.min(It.b.parameters.maxX,ue)),ce[4]=ue}if(j!=="x"){var Y=It.m[5]+Q.y-le.y;Number.isFinite(It.b.parameters.minY)&&(Y=Math.max(It.b.parameters.minY,Y)),Number.isFinite(It.b.parameters.maxY)&&(Y=Math.min(It.b.parameters.maxY,Y)),ce[5]=Y}if(!z.parentId)j!=="y"&&(ce[4]=Math.max(0,Math.min(N.width-z.parameters.width,ce[4])));else{var ge=fi(z,wa(re,ce)),Se=0;ge.left<0||ge.right-ge.left>N.width?Se=-ge.left:ge.right>N.width&&(Se=N.width-ge.right);var Ee=j==="y"?0:re[0],Ie=j==="x"?0:re[2];Math.abs(Ee)>=Math.abs(Ie)&&Math.abs(Ee)>1e-8?ce[4]+=Se/Ee:Math.abs(Ie)>1e-8&&(ce[5]+=Se/Ie)}var we=(F=Ue.get(z.id))!==null&&F!==void 0?F:{parameters:{}};Ue.set(z.id,Lt(Lt({},we),{transform:ce}))}}},bf=function(f){var C;D();var F=kl(f),N=_;if(Jt?.pointerId===f.pointerId){var B=Jt,$=Ts(),z=qt.get(B.targetId);(C=Cn?.getStage(S.get(B.stageId)))===null||C===void 0||C.setGuide([]),Jt=void 0,B.behavior.parameters.powerVariableId&&(W[B.behavior.parameters.powerVariableId]=0);var re=Math.hypot($.vx,$.vz);f.isTrusted&&xh(!0),z&&f.isTrusted&&tt()&&$.pull>=B.behavior.parameters.minPullPx&&re>=B.behavior.parameters.minSpeed&&(z.vx=$.vx,z.vy=0,z.vz=$.vz,z.atRest=!1,z.restElapsed=0,z.movingTime=0,z.captured=!1,z.lastSafe={x:z.x,y:z.y,z:z.z},Bt({kind:"launch",componentId:B.sourceId})),te(f),ji();return}if(yt?.pointerId===f.pointerId){var B=yt,$=gh(),z=yi.get(B.targetId);yt=void 0,B.behavior.parameters.powerVariableId&&(W[B.behavior.parameters.powerVariableId]=0),z&&f.isTrusted&&tt()&&$.pull>=B.behavior.parameters.minPullPx&&(z.vx=$.vx,z.vy=$.vy,z.atRest=!1,z.restElapsed=0,z.captured=!1,z.exited=!1,Bt({kind:"launch",componentId:B.sourceId,instanceId:z.instanceId})),te(f),ji(),ii();return}if(Mf(f,F),Qe?.pointerId===f.pointerId&&(Qe=void 0),te(f),!(I||N?.pointerId!==f.pointerId||!f.isTrusted||!tt()||navigator.userActivation&&navigator.userActivation.isActive!==!0||!zn(N.condition))){var K=Vl(F);!K||!Gl(K.c).some(function(le){return le.id===N.targetId&&(le.contract!=="native.button.v1"||Re(le).enabled)})||(w?w.openStore(n.base.storeUrl):window.open(n.base.storeUrl,"_blank","noopener"))}},Hl=function(f){Jt?.pointerId===f.pointerId&&bs(f.pointerId),yt?.pointerId===f.pointerId&&(yt.behavior.parameters.powerVariableId&&(W[yt.behavior.parameters.powerVariableId]=0),yt=void 0),Qe?.pointerId===f.pointerId&&(Qe=void 0),te(f)},wf=function(f){f?.isTrusted&&!u&&!nt&&!Ye&&xh(!0)},yh=function(){Ze||ii()},Is=typeof globalThis.ResizeObserver=="function"?new globalThis.ResizeObserver(yh):void 0;try{(a=Is?.observe)===null||a===void 0||a.call(Is,e)}catch{}var Tf=function(){Le=0,Ce=0,document.hidden&&it(),ke&&(document.hidden?ke.suspend().catch(function(){}):!nt&&xe&&Es())};document.addEventListener("visibilitychange",Tf),(o=globalThis.addEventListener)===null||o===void 0||o.call(globalThis,"resize",yh),e.addEventListener("pointerdown",_f),e.addEventListener("pointermove",Sf),e.addEventListener("pointerup",bf),e.addEventListener("pointercancel",Hl),e.addEventListener("lostpointercapture",Hl),e.addEventListener("click",wf);var _h=w?.onVisibilityChanged(function(f){vt=f,Le=0,Ce=0,f||it(),ke&&(f?!nt&&xe&&Es():ke.suspend().catch(function(){}))}),Mh=w?.onClosed(function(){Ye=!0,Le=0,Ce=0,it(),Li()}),Ui,rs;function Ef(f){var C=!u&&!nt&&!document.hidden&&We&&vt&&!Ye;if(C&&Ce&&(ie+=Math.min((f-Ce)/1e3,5/60)),tt()){Ft=lt=0,_t=!1,Ce&&(Le+=Math.min((f-Ce)/1e3,5/60));for(var F=0;F<5&&Le>=1/60;F++)rs?.(),Bl(1/60),Le-=1/60;ji(),Ui?.()&&(nt=!0,Ui=void 0,rs=void 0)}else Le=0;Ce=f,ii(),J=requestAnimationFrame(Ef)}ya(),u&&(H=h),ii(),J=requestAnimationFrame(Ef),w&&w.init().then(function(){Ze||(We=!0,vt=w.isVisible(),Le=0,Ce=0)}).catch(function(){Ze||(Ye=!0,it(),Li())});var v0=I?{freezeReview:function(){nt=!0,Ui=void 0,rs=void 0,Le=0,Ce=0,Ss(),T(),Qe=void 0,ke?.suspend().catch(function(){}),ii()},seekReview:function(f,C){var F,N,B,$,z=C===void 0?{}:C,re=z.motion,K=re===void 0?!1:re,le=z.trustedEvent;nt=!0,Ui=void 0,rs=void 0,ya();var Q=yn.get("harvest.board"),ce=K&&le instanceof globalThis.Event&&le.isTrusted,j=function(){var St=ke;ke=void 0;try{Ft=lt=0,_t=!1,Bl(1/60),ji()}finally{ke=St}},ue=function(){var St;if(ce)try{var ut=(St=globalThis.AudioContext)!==null&&St!==void 0?St:globalThis.webkitAudioContext;ut&&(ke??(ke=new ut)),Es()}catch{}Le=0,Ce=0,nt=!1,ii()};if(S.has("salvage.ship")&&Object.hasOwn(W,"salvage.phase")){if(!["opening","first-catch","end-card","timeout"].includes(f))throw Error("Review moment unavailable");var Y=S.get("salvage.ship"),ge=function(St){var ut,Rt=pe.filter(function(en){return en.prototypeId.startsWith("salvage.core")}).sort(function(en,_n){return _n.transform[5]-en.transform[5]})[0],cn=Ue.get(Y.id),Ht=Ke([],Fe((ut=cn?.transform)!==null&&ut!==void 0?ut:Y.transform),!1);Ht[4]=St&&Rt?Math.max(20,Math.min(306,Rt.transform[4]-8)):20,Ue.set(Y.id,Lt(Lt({},cn),{transform:Ht,parameters:Lt(Lt({},cn?.parameters),{visible:St})}))},Se,Ee,Ie=function(){return W["salvage.phase"]!=="cta"?!1:(Se??(Se=q),q-Se>=.65)};if(f==="opening"){if(K){Ui=function(){return q>=4},ue();return}ii();return}if(f==="timeout"){var we=(F=n.gameplay.find(function(St){return St.id==="salvage.deadline"}))===null||F===void 0?void 0:F.parameters.seconds;if(!Number.isFinite(we))throw Error("Timeout replay unavailable");if(ge(!1),K){for(;q<we-.25&&W["salvage.phase"]!=="cta";)ge(!1),j();if(W["salvage.phase"]==="cta")throw Error("Timeout replay unavailable");rs=function(){W["salvage.phase"]!=="cta"&&ge(!1)},Ui=function(){return Ie()||q>=we+1},ue();return}for(var be=0;W["salvage.phase"]!=="cta"&&be<3600;be++)ge(!1),j();if(W["salvage.phase"]!=="cta")throw Error("Timeout card unavailable");ii();return}var Oe=f==="first-catch"?1:3;if(K){for(var be=0;W["salvage.catches"]<Oe-1&&be<3600;be++)ge(!0),j();if(W["salvage.catches"]!==Oe-1)throw Error("Review replay unavailable");rs=function(){W["salvage.catches"]<Oe&&ge(!0)},Ui=function(){return Oe===1&&W["salvage.catches"]>=1?(Ee??(Ee=q),q-Ee>=1):Oe===3&&Ie()||q>=20},ue();return}for(var be=0;W["salvage.catches"]<Oe&&be<3600;be++)ge(!0),j();if(W["salvage.catches"]!==Oe)throw Error("Review catch unavailable");if(Oe===1)for(var be=0;be<84;be++)j();else{for(var be=0;W["salvage.phase"]!=="cta"&&be<300;be++)j();if(W["salvage.phase"]!=="cta")throw Error("End card unavailable")}ii();return}if(!Q){if(!["opening","first-input","end-card","timeout"].includes(f))throw Error("Review moment unavailable");if(f==="opening"){K?(Ui=function(){return q>=4},ue()):ii();return}var De=n.gameplay.find(function(St){return St.kind==="aim-launch"&&S.get(St.componentId).sceneId===H}),Ne=n.gameplay.find(function(St){return St.kind==="aim-launch-3d"&&S.get(St.componentId).sceneId===H}),et=n.events.find(function(St){var ut;return St.kind==="click"&&((ut=S.get(St.componentId))===null||ut===void 0?void 0:ut.sceneId)===H&&n.eventBindings.some(function(Rt){return Rt.eventId===St.id})}),ft=function(){var St,ut;if(Ne){var Rt=S.get(Ne.componentId),cn=n.gameplay.find(function(En){return En.kind==="physics-3d"&&En.componentId===Rt.id}),Ht=Ei(Rt,cn),en=n.gameplay.find(function(En){return En.kind==="capture-zone-3d"&&S.get(En.componentId).sceneId===H}),_n=0,tn=-Ne.parameters.maxSpeed*.45;if(en){var on=S.get(en.componentId),ti=Re(on),Ai=((St=ti.x)!==null&&St!==void 0?St:0)-Ht.x,Fi=((ut=ti.z)!==null&&ut!==void 0?ut:0)-Ht.z,Oi=Math.hypot(Ai,Fi)||1;_n=Ai/Oi*Ne.parameters.maxSpeed*.55,tn=Fi/Oi*Ne.parameters.maxSpeed*.55}Ht.vx=_n,Ht.vy=0,Ht.vz=tn,Ht.atRest=!1,Ht.restElapsed=0,Ht.movingTime=0,Ht.lastSafe={x:Ht.x,y:Ht.y,z:Ht.z},Bt({kind:"launch",componentId:Rt.id}),ji();return}if(De){var Hn=S.get(De.componentId),Zn=at(Hn)[0],Ht=oi(Zn,n.gameplay.find(function(Xn){return Xn.kind==="physics-body"&&Xn.componentId===Hn.id})),en=n.gameplay.find(function(Xn){return Xn.kind==="capture-zone"&&S.get(Xn.componentId).sceneId===H}),_n=De.parameters.maxSpeed*.45,ri=0;if(en){var on=S.get(en.componentId),pi=wn(kn(on),Re(on).width/2,Re(on).height/2),Ai=pi.x-Ht.x,mi=pi.y-Ht.y,Wn=Math.hypot(Ai,mi)||1;_n=Ai/Wn*De.parameters.maxSpeed*.45,ri=mi/Wn*De.parameters.maxSpeed*.45}Ht.vx=_n,Ht.vy=ri,Ht.atRest=!1,Ht.restElapsed=0,Bt({kind:"launch",componentId:Hn.id,instanceId:Zn.instanceId})}else if(et)Bt({kind:"click",componentId:et.componentId,targetId:et.componentId});else throw Error("Review primary input unavailable");ji()};if(f==="first-input"){if(ft(),K)Ui=function(){return q>=2},ue();else{for(var be=0;be<60;be++)j();ii()}return}f==="end-card"&&ft();var $e=f==="timeout"?Math.min(60,Math.max(1,(B=(N=n.gameplay.find(function(St){return St.kind==="timer"}))===null||N===void 0?void 0:N.parameters.seconds)!==null&&B!==void 0?B:10)):60,Ct=function(){var St;return((St=n.scenes.find(function(ut){return ut.id===H}))===null||St===void 0?void 0:St.role)==="end-card"},wt=function(){var St,ut;return f==="timeout"?(St=n.scenes.find(function(Rt){return Rt.role==="end-card"&&/fail|loss|timeout/i.test(Rt.id)}))!==null&&St!==void 0?St:n.scenes.find(function(Rt){return Rt.role==="end-card"}):(ut=n.scenes.find(function(Rt){return Rt.role==="end-card"&&!/fail|loss|timeout/i.test(Rt.id)}))!==null&&ut!==void 0?ut:n.scenes.find(function(Rt){return Rt.role==="end-card"})};if(K){Ui=function(){return Ct()&&q>=1||q>=$e+1},ue();return}for(var be=0;be<$e*60&&!Ct();be++)j();if(!Ct()||f==="timeout"&&!/fail|loss|timeout/i.test(H)||f==="end-card"&&/fail|loss|timeout/i.test(H)){var Gt=wt();if(!Gt)throw Error("End card unavailable");H=Gt.id,yt=void 0,it(),Bt({kind:"sceneEnter",sceneId:H}),ji()}for(var be=0;be<45;be++)j();ii();return}var dt,xt=function(){return W["harvest.phase"]!=="cta"?!1:(dt??(dt=q),q-dt>=.65)};if(f==="opening"&&K&&(Ui=function(){return q>=7},Le=0,Ce=0,nt=!1),f==="timeout"){if(!Q)throw Error("Review moment unavailable");if(K){var Yt=($=n.gameplay.find(function(St){return St.id==="harvest.deadline"}))===null||$===void 0?void 0:$.parameters.seconds;if(!Number.isFinite(Yt))throw Error("Timeout replay unavailable");for(;q<Yt-.25&&W["harvest.phase"]!=="cta";)j();if(W["harvest.phase"]==="cta")throw Error("Timeout replay unavailable");Ui=function(){return xt()||q>=Yt+1},ue();return}for(var be=0;W["harvest.phase"]!=="cta"&&be<3600;be++)j();if(W["harvest.phase"]!=="cta")throw Error("Timeout card unavailable")}else if(f!=="opening"){if(!Q||!["first-harvest","end-card"].includes(f))throw Error("Review moment unavailable");for(var Dt=f==="first-harvest"?1:3,rt=function(St){var ut=Q.snapshot().legalMoves[0];if(!ut||!Q.swap(ut.from,ut.to))throw Error("Review move unavailable");if(K&&St===Dt-1){var Rt=q+(Dt===1?3:8);return Ui=function(){return q>=Rt||Dt===3&&xt()},ue(),{value:void 0}}for(var cn=0;Q.snapshot().busy&&cn<240;cn++)j();if(Q.snapshot().busy)throw Error("Review replay did not settle")},ot=0;ot<Dt;ot++){var kt=rt(ot);if(typeof kt=="object")return kt.value}if(Dt===1)for(var be=0;be<84;be++)j();else{for(var be=0;W["harvest.phase"]!=="cta"&&be<300;be++)j();if(W["harvest.phase"]!=="cta")throw Error("End card unavailable")}}ii()},pickReview:function(f,C){var F=Vl(kl({clientX:f,clientY:C}));return F?Gl(F.c).map(function(N){var B;return(B=N.prototypeId)!==null&&B!==void 0?B:N.id}):[]},reviewBounds:function(f){var C=y(),F=e.clientWidth,N=e.clientHeight,B=Math.min(F/C.width,N/C.height);return O.filter(function($){return f.includes($.c.id)}).map(function($){var z=fi($.c,$.m);return{left:(F-C.width*B)/2+z.left*B,top:(N-C.height*B)/2+z.top*B,width:(z.right-z.left)*B,height:(z.bottom-z.top)*B}})}}:void 0;return Lt(Lt({},v0),{state:de,auditViewport:d0,auditSceneLayout:f0,restart:function(){Ui=void 0,rs=void 0,ya(),ii()},select:function(f){zt=f},inspectScene:function(f){u&&n.scenes.some(function(C){return C.id===f})&&(H=f,zt=void 0)},pause:function(f){nt=f,Le=0,Ce=0,f&&it(),ke&&(f?ke.suspend().catch(function(){}):xe&&Es())},destroy:function(){var f,C;Ze=!0,cancelAnimationFrame(J),it(),Li(),Cn?.dispose(),_h?.(),Mh?.(),w?.destroy(),(f=Is?.disconnect)===null||f===void 0||f.call(Is),document.removeEventListener("visibilitychange",Tf),(C=globalThis.removeEventListener)===null||C===void 0||C.call(globalThis,"resize",yh),e.removeEventListener("pointerdown",_f),e.removeEventListener("pointermove",Sf),e.removeEventListener("pointerup",bf),e.removeEventListener("pointercancel",Hl),e.removeEventListener("lostpointercapture",Hl),e.removeEventListener("click",wf),ke?.close().catch(function(){})}})}return R0(HM);})();
