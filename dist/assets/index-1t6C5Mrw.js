(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class e{constructor({id:e,data:t={},faceUp:n=!1,backImage:r=null,backColor:i=null}){this.id=e,this.data=t,this.faceUp=n,this.backImage=r,this.backColor=i}flip(){return this.faceUp=!this.faceUp,this}clone(){return new e({id:this.id,data:structuredClone(this.data),faceUp:this.faceUp,backImage:this.backImage,backColor:this.backColor})}},t=class{constructor(e=`deck`,t=[]){this.name=e,this._cards=[...t]}get cards(){return this._cards}get size(){return this._cards.length}get isEmpty(){return this._cards.length===0}get top(){return this._cards[0]??null}get bottom(){return this._cards[this._cards.length-1]??null}shuffle(){for(let e=this._cards.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this._cards[e],this._cards[t]]=[this._cards[t],this._cards[e]]}return this}draw(e=1){return this._cards.splice(0,Math.min(e,this._cards.length))}drawOne(){return this.draw(1)[0]??null}addTop(e){return this._cards.unshift(e),this}addBottom(e){return this._cards.push(e),this}transfer(e,t,n=`top`){let r=this._cards.findIndex(t=>t.id===e.id);if(r===-1)return!1;let[i]=this._cards.splice(r,1);return n===`bottom`?t.addBottom(i):t.addTop(i),!0}reset(e){return this._cards=[...e],this}},n=class{constructor(e){this.playerId=e,this._cards=[]}get cards(){return this._cards}get size(){return this._cards.length}get isEmpty(){return this._cards.length===0}addCard(e){return this._cards.push(e),this}addCards(e){return e.forEach(e=>this.addCard(e)),this}removeCard(e){let t=this._cards.findIndex(t=>t.id===e);return t===-1?null:this._cards.splice(t,1)[0]}hasCard(e){return this._cards.some(t=>t.id===e)}clear(){let e=[...this._cards];return this._cards=[],e}},r=new Map;function i(e){return r.has(e)||r.set(e,new Audio(e)),r.get(e)}function a(e){i(e).cloneNode().play().catch(()=>{})}var o={flip:()=>a(`/flip-card.mp3`),place:()=>a(`/place-card.mp3`),shuffle:()=>a(`/shuffle-cards.mp3`),take:()=>a(`/take-card.mp3`)},s=globalThis,c=s.ShadowRoot&&(s.ShadyCSS===void 0||s.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,l=Symbol(),u=new WeakMap,d=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==l)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(c&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=u.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&u.set(t,e))}return e}toString(){return this.cssText}},ee=e=>new d(typeof e==`string`?e:e+``,void 0,l),f=(e,...t)=>new d(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,l),te=(e,t)=>{if(c)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=s.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ne=c?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return ee(t)})(e):e,{is:re,defineProperty:ie,getOwnPropertyDescriptor:ae,getOwnPropertyNames:oe,getOwnPropertySymbols:se,getPrototypeOf:ce}=Object,p=globalThis,le=p.trustedTypes,ue=le?le.emptyScript:``,de=p.reactiveElementPolyfillSupport,m=(e,t)=>e,h={toAttribute(e,t){switch(t){case Boolean:e=e?ue:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},g=(e,t)=>!re(e,t),fe={attribute:!0,type:String,converter:h,reflect:!1,useDefault:!1,hasChanged:g};Symbol.metadata??=Symbol(`metadata`),p.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=fe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ie(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ae(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??fe}static _$Ei(){if(this.hasOwnProperty(m(`elementProperties`)))return;let e=ce(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(m(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m(`properties`))){let e=this.properties,t=[...oe(e),...se(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ne(e))}else e!==void 0&&t.push(ne(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return te(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?h:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?h:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??g)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:`open`},_[m(`elementProperties`)]=new Map,_[m(`finalized`)]=new Map,de?.({ReactiveElement:_}),(p.reactiveElementVersions??=[]).push(`2.1.2`);var v=globalThis,pe=e=>e,y=v.trustedTypes,me=y?y.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,he=`$lit$`,b=`lit$${Math.random().toFixed(9).slice(2)}$`,ge=`?`+b,_e=`<${ge}>`,x=document,S=()=>x.createComment(``),C=e=>e===null||typeof e!=`object`&&typeof e!=`function`,w=Array.isArray,ve=e=>w(e)||typeof e?.[Symbol.iterator]==`function`,T=`[ 	
\f\r]`,E=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,be=/>/g,D=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),xe=/'/g,Se=/"/g,Ce=/^(?:script|style|textarea|title)$/i,O=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),k=Symbol.for(`lit-noChange`),A=Symbol.for(`lit-nothing`),we=new WeakMap,j=x.createTreeWalker(x,129);function Te(e,t){if(!w(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return me===void 0?t:me.createHTML(t)}var Ee=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=E;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===E?c[1]===`!--`?o=ye:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=D):(Ce.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=D):o=be:o===D?c[0]===`>`?(o=i??E,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?D:c[3]===`"`?Se:xe):o===Se||o===xe?o=D:o===ye||o===be?o=E:(o=D,i=void 0);let d=o===D&&e[t+1].startsWith(`/>`)?` `:``;a+=o===E?n+_e:l>=0?(r.push(s),n.slice(0,l)+he+n.slice(l)+b+d):n+b+(l===-2?t:d)}return[Te(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},M=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Ee(t,n);if(this.el=e.createElement(l,r),j.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=j.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(he)){let t=u[o++],n=i.getAttribute(e).split(b),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Oe:r[1]===`?`?ke:r[1]===`@`?Ae:F}),i.removeAttribute(e)}else e.startsWith(b)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Ce.test(i.tagName)){let e=i.textContent.split(b),t=e.length-1;if(t>0){i.textContent=y?y.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],S()),j.nextNode(),c.push({type:2,index:++a});i.append(e[t],S())}}}else if(i.nodeType===8)if(i.data===ge)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(b,e+1))!==-1;)c.push({type:7,index:a}),e+=b.length-1}a++}}static createElement(e,t){let n=x.createElement(`template`);return n.innerHTML=e,n}};function N(e,t,n=e,r){if(t===k)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=C(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=N(e,i._$AS(e,t.values),i,r)),t}var De=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??x).importNode(t,!0);j.currentNode=r;let i=j.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new P(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new je(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=j.nextNode(),a++)}return j.currentNode=x,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},P=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=N(this,e,t),C(e)?e===A||e==null||e===``?(this._$AH!==A&&this._$AR(),this._$AH=A):e!==this._$AH&&e!==k&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ve(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==A&&C(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=M.createElement(Te(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new De(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=we.get(e.strings);return t===void 0&&we.set(e.strings,t=new M(e)),t}k(t){w(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(S()),this.O(S()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=pe(e).nextSibling;pe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},F=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=A,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=A}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=N(this,e,t,0),a=!C(e)||e!==this._$AH&&e!==k,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=N(this,r[n+o],t,o),s===k&&(s=this._$AH[o]),a||=!C(s)||s!==this._$AH[o],s===A?e=A:e!==A&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Oe=class extends F{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===A?void 0:e}},ke=class extends F{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==A)}},Ae=class extends F{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=N(this,e,t,0)??A)===k)return;let n=this._$AH,r=e===A&&n!==A||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==A&&(n===A||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},je=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}},Me=v.litHtmlPolyfillSupport;Me?.(M,P),(v.litHtmlVersions??=[]).push(`3.3.3`);var Ne=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new P(t.insertBefore(S(),e),e,void 0,n??{})}return i._$AI(e),i},I=globalThis,L=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ne(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};L._$litElement$=!0,L.finalized=!0,I.litElementHydrateSupport?.({LitElement:L});var Pe=I.litElementPolyfillSupport;Pe?.({LitElement:L}),(I.litElementVersions??=[]).push(`4.2.2`);var Fe=class extends L{static properties={card:{type:Object},faceUp:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};static styles=f`
    :host {
      display: inline-block;
      width: var(--card-width, 120px);
      height: var(--card-height, 180px);
      perspective: 600px;
      cursor: pointer;
      user-select: none;
    }
    :host([disabled]) { cursor: default; pointer-events: none; }

    /* ── Drag ── */
    :host(.dragging) { opacity: .4; }

    /* ── Animation distribution ── */
    :host(.dealing) {
      animation: card-deal var(--card-deal-duration, 320ms) cubic-bezier(.2,0,.3,1) both;
    }
    @keyframes card-deal {
      from { transform: translateY(-24px) scale(.85); opacity: 0; }
      to   { transform: translateY(0)     scale(1);   opacity: 1; }
    }

    /* ── Animation retournement ── */
    :host(.flipping) {
      animation: card-lift var(--card-flip-duration, 400ms) ease;
    }
    @keyframes card-lift {
      0%   { scale: 1;    }
      40%  { scale: 1.1;  }
      100% { scale: 1;    }
    }

    .card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform var(--card-flip-duration, 400ms) cubic-bezier(.4,0,.2,1);
      border-radius: var(--card-radius, 10px);
    }
    :host([faceUp]) .card-inner { transform: rotateY(180deg); }

    .card-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      border-radius: inherit;
      overflow: hidden;
      border: 2px solid var(--card-border-color, #999);
      background: var(--card-bg, #fff);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,.2);
    }

    /* --- DOS --- */
    .card-back { background: var(--card-back-bg, #2c3e50); }
    .card-back img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--card-back-image-fit, contain);
      object-position: var(--card-back-image-position, center);
      border-radius: inherit;
      display: block;
    }

    /* --- FACE --- */
    .card-front { transform: rotateY(180deg); }

    .card-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 100%;
      padding: var(--card-padding, 8px);
      box-sizing: border-box;
      gap: 4px;
    }
    .card-image {
      width: 100%;
      flex: 1 1 0;
      min-height: 0;
      object-fit: var(--card-image-fit, cover);
      border-radius: calc(var(--card-radius, 10px) - 4px);
    }
    .card-emoji {
      font-size: var(--card-emoji-size, 2rem);
      line-height: 1;
      flex-shrink: 0;
    }
    .card-title {
      font-size: var(--card-title-size, .75rem);
      font-weight: 700;
      color: var(--card-title-color, #222);
      text-align: center;
      flex-shrink: 0;
      line-height: 1.2;
    }
    .card-desc {
      font-size: var(--card-desc-size, .6rem);
      color: var(--card-desc-color, #666);
      text-align: center;
      flex-shrink: 0;
      line-height: 1.3;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
    }
  `;constructor(){super(),this.card=null,this.faceUp=!1,this.disabled=!1,this._initialized=!1}firstUpdated(){let e=parseFloat(getComputedStyle(this).getPropertyValue(`--card-deal-duration`)||`320`);this.classList.add(`dealing`),setTimeout(()=>this.classList.remove(`dealing`),e),requestAnimationFrame(()=>{this._initialized=!0})}updated(e){if(e.has(`faceUp`)&&this._initialized){o.flip();let e=parseFloat(getComputedStyle(this).getPropertyValue(`--card-flip-duration`)||`400`);this.classList.add(`flipping`),setTimeout(()=>this.classList.remove(`flipping`),e)}}_onClick(){this.disabled||this.dispatchEvent(new CustomEvent(`card-click`,{detail:{card:this.card},bubbles:!0,composed:!0}))}_onDragStart(e){if(!this.card||this.disabled){e.preventDefault();return}e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,this.card.id),this.classList.add(`dragging`),this.dispatchEvent(new CustomEvent(`card-dragstart`,{detail:{card:this.card},bubbles:!0,composed:!0}))}_onDragEnd(){this.classList.remove(`dragging`)}_defaultFront(){let e=this.card?.data??{};return O`
      <div class="card-content">
        ${e.image?O`<img class="card-image" src="${e.image}" alt="" />`:``}
        ${e.emoji?O`<span class="card-emoji">${e.emoji}</span>`:``}
        ${e.title?O`<span class="card-title">${e.title}</span>`:``}
        ${e.description?O`<span class="card-desc">${e.description}</span>`:``}
      </div>
    `}render(){return O`
      <div class="card-inner"
        draggable="true"
        @click=${this._onClick}
        @dragstart=${this._onDragStart}
        @dragend=${this._onDragEnd}>
        <div class="card-face card-back"
          style=${this.card?.backColor?`background:${this.card.backColor}`:``}>
          ${this.card?.backImage?O`<img src="${this.card.backImage}" alt="" />`:O`<slot name="back"><span style="color:#fff;font-size:2rem">🂠</span></slot>`}
        </div>
        <div class="card-face card-front">
          <slot name="front">${this._defaultFront()}</slot>
        </div>
      </div>
    `}};customElements.define(`card-element`,Fe);var Ie=class extends L{static properties={deck:{type:Object},label:{type:String},_dragOver:{state:!0}};static styles=f`
    :host {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      user-select: none;
    }
    .stack {
      position: relative;
      width: var(--card-width, 120px);
      height: var(--card-height, 180px);
      cursor: pointer;
    }
    .stack-layer {
      position: absolute;
      inset: 0;
      border-radius: var(--card-radius, 10px);
      background: var(--card-back-bg, #2c3e50);
      border: 2px solid var(--card-border-color, #999);
      box-shadow: 0 2px 8px rgba(0,0,0,.2);
      overflow: hidden;
    }
    .stack-layer img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--card-back-image-fit, contain);
      object-position: var(--card-back-image-position, center);
      display: block;
    }
    .stack-layer:nth-child(1) { transform: translate(4px,  4px); opacity: .5; }
    .stack-layer:nth-child(2) { transform: translate(2px,  2px); opacity: .7; }
    .stack-layer:nth-child(3) { transform: translate(0,    0);               }

    /* ── Animation mélange ── */
    :host(.shuffling) .stack-layer:nth-child(1) {
      animation: shuffle-1 var(--shuffle-duration, 600ms) ease;
    }
    :host(.shuffling) .stack-layer:nth-child(2) {
      animation: shuffle-2 var(--shuffle-duration, 600ms) ease;
      animation-delay: 60ms;
    }
    :host(.shuffling) .stack-layer:nth-child(3) {
      animation: shuffle-3 var(--shuffle-duration, 600ms) ease;
      animation-delay: 120ms;
    }
    @keyframes shuffle-1 {
      0%,100% { transform: translate(4px,  4px) rotate(0deg);  }
      30%     { transform: translate(-14px, -8px) rotate(-12deg); }
      60%     { transform: translate(16px,  -4px) rotate(10deg);  }
    }
    @keyframes shuffle-2 {
      0%,100% { transform: translate(2px,  2px) rotate(0deg);  }
      30%     { transform: translate(-10px, -10px) rotate(-8deg);  }
      60%     { transform: translate(14px,  -2px) rotate(7deg);   }
    }
    @keyframes shuffle-3 {
      0%,100% { transform: translate(0, 0)   rotate(0deg);  }
      30%     { transform: translate(-6px,  -12px) rotate(-5deg);  }
      60%     { transform: translate(12px,  -6px)  rotate(5deg);   }
    }

    /* ── Drop target ── */
    .stack.drag-over,
    .empty.drag-over {
      outline: 3px solid var(--card-border-color, #999);
      outline-offset: 3px;
      filter: brightness(1.3);
    }

    .empty {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--card-width, 120px);
      height: var(--card-height, 180px);
      border: 2px dashed var(--card-border-color, #999);
      border-radius: var(--card-radius, 10px);
      color: #aaa;
      font-size: .85rem;
    }
    .count {
      font-size: .8rem;
      color: var(--deck-label-color, #555);
    }
  `;constructor(){super(),this.deck=null,this.label=``,this._dragOver=!1}playShuffleAnimation(){let e=parseFloat(getComputedStyle(this).getPropertyValue(`--shuffle-duration`)||`600`);this.classList.add(`shuffling`),setTimeout(()=>this.classList.remove(`shuffling`),e+150)}_onDraw(){this.dispatchEvent(new CustomEvent(`deck-draw`,{detail:{deck:this.deck},bubbles:!0,composed:!0}))}_onDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect=`move`,this._dragOver=!0}_onDragLeave(e){this.shadowRoot.contains(e.relatedTarget)||(this._dragOver=!1)}_onDrop(e){e.preventDefault(),this._dragOver=!1;let t=e.dataTransfer.getData(`text/plain`);t&&this.dispatchEvent(new CustomEvent(`deck-drop`,{detail:{cardId:t,deck:this.deck},bubbles:!0,composed:!0}))}render(){let e=this.deck?.size??0,t=this.deck?.top,n=t?.backColor?`background:${t.backColor}`:``,r=t?.backImage?O`<img src="${t.backImage}" alt="" />`:O``;return O`
      ${e>0?O`
          <div class="stack ${this._dragOver?`drag-over`:``}"
            @click=${this._onDraw}
            @dragover=${this._onDragOver}
            @dragleave=${this._onDragLeave}
            @drop=${this._onDrop}
            title="Tirer une carte">
            <div class="stack-layer" style=${n}>${r}</div>
            <div class="stack-layer" style=${n}>${r}</div>
            <div class="stack-layer" style=${n}>${r}</div>
          </div>`:O`<div class="empty ${this._dragOver?`drag-over`:``}"
            @dragover=${this._onDragOver}
            @dragleave=${this._onDragLeave}
            @drop=${this._onDrop}>Vide</div>`}
      <span class="count">${this.label||this.deck?.name} · ${e} carte${e>1?`s`:``}</span>
    `}};customElements.define(`deck-element`,Ie);var Le=class extends L{static properties={hand:{type:Object},label:{type:String},faceUp:{},_dragOver:{state:!0}};static styles=f`
    :host { display: block; user-select: none; }
    .hand-label {
      font-size: .8rem;
      color: var(--hand-label-color, #555);
      margin-bottom: 4px;
    }
    .cards {
      display: flex;
      flex-wrap: wrap;
      gap: var(--hand-gap, 8px);
      min-height: calc(var(--card-height, 180px) + 8px);
      padding: 4px;
      border-radius: var(--card-radius, 10px);
      border: 2px solid transparent;
      transition: border-color 150ms, background 150ms;
    }
    .cards.drag-over {
      border-color: var(--card-border-color, #999);
      background: var(--hand-drag-over-bg, rgba(255,255,255,.05));
    }
    card-element {
      transition: translate 200ms ease;
    }
    card-element:hover {
      translate: 0 -8px;
    }
  `;constructor(){super(),this.hand=null,this.label=``,this.faceUp=null,this._dragOver=!1}_onCardClick(e,t){this.dispatchEvent(new CustomEvent(`hand-card-click`,{detail:{card:t,hand:this.hand},bubbles:!0,composed:!0}))}_onDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect=`move`,this._dragOver=!0}_onDragLeave(e){this.shadowRoot.contains(e.relatedTarget)||(this._dragOver=!1)}_onDrop(e){e.preventDefault(),this._dragOver=!1;let t=e.dataTransfer.getData(`text/plain`);t&&this.dispatchEvent(new CustomEvent(`hand-drop`,{detail:{cardId:t,hand:this.hand},bubbles:!0,composed:!0}))}render(){let e=this.hand?.cards??[];return O`
      <div class="hand-label">
        ${this.label||this.hand?.playerId} · ${e.length} carte${e.length>1?`s`:``}
      </div>
      <div class="cards ${this._dragOver?`drag-over`:``}"
        @dragover=${this._onDragOver}
        @dragleave=${this._onDragLeave}
        @drop=${this._onDrop}>
        ${e.map(e=>O`
          <card-element
            .card=${e}
            ?faceUp=${this.faceUp??e.faceUp}
            @card-click=${t=>this._onCardClick(t,e)}
          ></card-element>
        `)}
      </div>
    `}};customElements.define(`hand-element`,Le);var Re=class extends L{static properties={cards:{type:Array},mode:{type:String},label:{type:String},faceUp:{},_dragOver:{state:!0},_dragOverIndex:{state:!0},_dragFromIndex:{state:!0}};static styles=f`
    :host {
      display: block;
      user-select: none;
    }

    .table-label {
      font-size: .8rem;
      color: var(--table-label-color, #555);
      margin-bottom: 6px;
    }

    /* ── Conteneur commun ── */
    .table {
      display: flex;
      align-items: center;
      min-height: calc(var(--card-height, 180px) + var(--table-padding, 16px) * 2);
      padding: var(--table-padding, 16px);
      border-radius: var(--table-radius, 12px);
      border: 2px dashed var(--table-border-color, #444);
      background: var(--table-bg, transparent);
      transition: background 150ms, border-color 150ms;
      box-sizing: border-box;
    }

    /* ── Mode free ── */
    .table.free {
      flex-wrap: wrap;
      gap: var(--table-gap, 8px);
    }
    .table.free.drag-over {
      border-color: var(--card-border-color, #999);
      background: var(--table-drag-over-bg, rgba(255,255,255,.05));
    }
    .empty-hint {
      color: var(--table-hint-color, #555);
      font-size: .8rem;
      pointer-events: none;
    }

    /* ── Mode ordered ── */
    .table.ordered {
      flex-wrap: nowrap;
      overflow-x: auto;
      gap: 0;
    }

    /* Zones d'insertion (entre chaque carte et aux extrémités) */
    .insert-zone {
      flex-shrink: 0;
      width: 6px;
      height: var(--card-height, 180px);
      border-radius: 3px;
      background: transparent;
      transition: width 150ms ease, background 150ms ease;
    }
    .insert-zone.drag-over {
      width: var(--table-insert-width, 28px);
      background: var(--table-insert-color, rgba(255,255,255,.25));
    }

    /* Numéro de position affiché sous la carte en mode ordered */
    .card-slot {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .card-slot .pos {
      font-size: .65rem;
      color: var(--table-pos-color, #666);
    }

    card-element { flex-shrink: 0; }
  `;constructor(){super(),this.cards=[],this.mode=`free`,this.label=``,this.faceUp=null,this._dragOver=!1,this._dragOverIndex=null,this._dragFromIndex=null}connectedCallback(){super.connectedCallback(),this.addEventListener(`card-dragstart`,this._onChildDragStart)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`card-dragstart`,this._onChildDragStart)}_onChildDragStart(e){let t=this.cards.findIndex(t=>t.id===e.detail.card.id);this._dragFromIndex=t>=0?t:null}_onFreeDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect=`move`,this._dragOver=!0}_onFreeDragLeave(e){this.shadowRoot.contains(e.relatedTarget)||(this._dragOver=!1)}_onFreeDrop(e){e.preventDefault(),this._dragOver=!1;let t=e.dataTransfer.getData(`text/plain`);if(t){if(this._dragFromIndex!==null){this._dragFromIndex=null;return}this.dispatchEvent(new CustomEvent(`table-drop`,{detail:{cardId:t,index:null},bubbles:!0,composed:!0}))}}_onInsertDragOver(e,t){e.preventDefault(),e.dataTransfer.dropEffect=`move`,this._dragOverIndex=t}_onInsertDragLeave(){this._dragOverIndex=null}_onInsertDrop(e,t){e.preventDefault(),this._dragOverIndex=null;let n=e.dataTransfer.getData(`text/plain`);if(n)if(this._dragFromIndex!==null){let e=this._dragFromIndex;this._dragFromIndex=null;let n=t>e?t-1:t;if(e===n)return;this.dispatchEvent(new CustomEvent(`table-reorder`,{detail:{fromIndex:e,toIndex:n},bubbles:!0,composed:!0}))}else this.dispatchEvent(new CustomEvent(`table-drop`,{detail:{cardId:n,index:t},bubbles:!0,composed:!0}))}_onCardClick(e,t,n){this.dispatchEvent(new CustomEvent(`table-card-click`,{detail:{card:t,index:n},bubbles:!0,composed:!0}))}_renderFree(){let e=this.cards;return O`
      <div
        class="table free ${this._dragOver?`drag-over`:``}"
        @dragover=${this._onFreeDragOver}
        @dragleave=${this._onFreeDragLeave}
        @drop=${this._onFreeDrop}>
        ${e.length===0?O`<span class="empty-hint">Déposez des cartes ici</span>`:e.map((e,t)=>O`
              <card-element
                .card=${e}
                ?faceUp=${this.faceUp??e.faceUp}
                @card-click=${n=>this._onCardClick(n,e,t)}>
              </card-element>
            `)}
      </div>
    `}_renderOrdered(){let e=this.cards,t=e.length+1;return O`
      <div class="table ordered">
        ${Array.from({length:t},(t,n)=>O`
          <div
            class="insert-zone ${this._dragOverIndex===n?`drag-over`:``}"
            @dragover=${e=>this._onInsertDragOver(e,n)}
            @dragleave=${this._onInsertDragLeave}
            @drop=${e=>this._onInsertDrop(e,n)}>
          </div>
          ${n<e.length?O`
            <div class="card-slot">
              <card-element
                .card=${e[n]}
                ?faceUp=${this.faceUp??e[n].faceUp}
                @card-click=${t=>this._onCardClick(t,e[n],n)}>
              </card-element>
              <span class="pos">${n+1}</span>
            </div>
          `:``}
        `)}
      </div>
    `}render(){return O`
      ${this.label?O`<div class="table-label">${this.label}</div>`:``}
      ${this.mode===`ordered`?this._renderOrdered():this._renderFree()}
    `}};customElements.define(`table-element`,Re);var R=`/team-button.png`,z=`#ffffff`,B=new t(`Pioche`,[{id:`lion`,data:{title:`Lion`,emoji:`🦁`,description:`Roi de la savane, félin social vivant en troupe.`},backImage:R,backColor:z},{id:`elephant`,data:{title:`Éléphant`,emoji:`🐘`,description:`Plus grand mammifère terrestre, mémoire exceptionnelle.`},backImage:R,backColor:z},{id:`tiger`,data:{title:`Tigre`,emoji:`🐯`,description:`Félin solitaire, chasseur nocturne redoutable.`},backImage:R,backColor:z},{id:`wolf`,data:{title:`Loup`,emoji:`🐺`,description:`Prédateur de meute, ancêtre du chien domestique.`},backImage:R,backColor:z},{id:`eagle`,data:{title:`Aigle`,emoji:`🦅`,description:`Rapace diurne, vue dix fois supérieure à l'humain.`},backImage:R,backColor:z},{id:`shark`,data:{title:`Requin`,emoji:`🦈`,description:`Prédateur marin apparu il y a 450 millions d'années.`},backImage:R,backColor:z},{id:`bear`,data:{title:`Ours`,emoji:`🐻`,description:`Omnivore puissant, hiberne durant l'hiver.`},backImage:R,backColor:z},{id:`snake`,data:{title:`Serpent`,emoji:`🐍`,description:`Reptile sans membres, détecte la chaleur par infrarouge.`},backImage:R,backColor:z}].map(t=>new e(t))),ze=new t(`Défausse`),V=new n(`Joueur 1`),Be=new n(`Joueur 2`);B.shuffle(),V.addCards(B.draw(2)),Be.addCards(B.draw(2));var H=[],U=[],W=document.createElement(`deck-element`),G=document.createElement(`deck-element`),K=document.createElement(`hand-element`),Ve=document.createElement(`hand-element`),q=document.createElement(`table-element`),J=document.createElement(`table-element`),Y=document.createElement(`button`),X=document.createElement(`button`);W.deck=B,G.deck=ze,G.label=`Défausse`,K.hand=V,Ve.hand=Be,q.cards=H,q.mode=`free`,q.label=`Table libre`,J.cards=U,J.mode=`ordered`,J.label=`Séquence ordonnée`,Y.className=`action`,Y.textContent=`Distribuer une carte`,X.className=`action`,X.textContent=`Mélanger la pioche`,W.addEventListener(`deck-draw`,()=>{let e=B.drawOne();e&&(V.addCard(e),o.take(),W.requestUpdate(),K.requestUpdate())}),K.addEventListener(`hand-card-click`,e=>{e.detail.card.faceUp=!e.detail.card.faceUp,K.requestUpdate()}),K.addEventListener(`hand-drop`,e=>{let{cardId:t}=e.detail,n=null,r=H.findIndex(e=>e.id===t);r!==-1&&([n]=H.splice(r,1),q.cards=[...H]);let i=U.findIndex(e=>e.id===t);i!==-1&&([n]=U.splice(i,1),J.cards=[...U]),n&&(V.addCard(n),K.requestUpdate())});function Z(){Y.disabled=B.isEmpty,X.disabled=B.isEmpty}G.addEventListener(`deck-drop`,e=>{let t=V.removeCard(e.detail.cardId);t&&(o.place(),ze.addTop(t),G.requestUpdate(),K.requestUpdate(),Z())}),q.addEventListener(`table-drop`,e=>{let t=V.removeCard(e.detail.cardId);t&&(o.place(),H.push(t),q.cards=[...H],K.requestUpdate())}),q.addEventListener(`table-card-click`,e=>{e.detail.card.faceUp=!e.detail.card.faceUp,q.cards=[...H]}),J.addEventListener(`table-drop`,e=>{let t=V.removeCard(e.detail.cardId);if(t){o.place();let n=e.detail.index??U.length;U.splice(n,0,t),J.cards=[...U],K.requestUpdate()}}),J.addEventListener(`table-reorder`,e=>{let{fromIndex:t,toIndex:n}=e.detail,[r]=U.splice(t,1);U.splice(n,0,r),J.cards=[...U]}),J.addEventListener(`table-card-click`,e=>{e.detail.card.faceUp=!e.detail.card.faceUp,J.cards=[...U]}),Y.addEventListener(`click`,()=>{let e=B.drawOne();e&&(V.addCard(e),o.take(),W.requestUpdate(),K.requestUpdate(),Z())}),X.addEventListener(`click`,()=>{B.shuffle(),o.shuffle(),W.playShuffleAnimation(),W.requestUpdate()}),W.addEventListener(`deck-draw`,()=>Z()),Z();function Q(e,t){let n=document.createElement(`section`),r=document.createElement(`h3`);return r.textContent=e,n.append(r,...t),n}var $=document.createElement(`div`);$.className=`actions`,$.append(Y,X),document.getElementById(`app`).append(Q(`Pioche & Défausse`,[W,G]),Q(`Main du Joueur 1 (clic = retourner · glisser vers table ou défausse)`,[K]),Q(`Main du Joueur 2`,[Ve]),q,J,$);