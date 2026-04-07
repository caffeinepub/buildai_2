// Pure TypeScript app generator — no external APIs needed
// Generates complete, self-contained mobile app HTML from a prompt

function detectAppType(prompt: string): string {
  const p = prompt.toLowerCase();
  if (/chat|messenger|message|dm|inbox/.test(p)) return "chat";
  if (/todo|task|list|checklist|remind/.test(p)) return "todo";
  if (/calculat|calc|math|arithmetic/.test(p)) return "calculator";
  if (/shop|store|ecommerce|e-commerce|product|buy|sell|cart/.test(p))
    return "shopping";
  if (/social|feed|post|timeline|profile|follow/.test(p)) return "social";
  if (/dashboard|admin|analytics|panel|management|chart|stat/.test(p))
    return "dashboard";
  if (/music|player|audio|song|playlist|track/.test(p)) return "music";
  if (/fitness|health|workout|gym|exercise|run|steps/.test(p)) return "fitness";
  return "productivity";
}

function extractAppTitle(prompt: string, projectName: string): string {
  if (projectName && projectName.length > 0) return projectName;
  const words = prompt.split(" ").slice(0, 3).join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function generateApp(prompt: string, projectName: string): string {
  const appType = detectAppType(prompt);
  const title = extractAppTitle(prompt, projectName);

  switch (appType) {
    case "chat":
      return generateChatApp(title);
    case "todo":
      return generateTodoApp(title);
    case "calculator":
      return generateCalculatorApp(title);
    case "shopping":
      return generateShoppingApp(title);
    case "social":
      return generateSocialApp(title);
    case "dashboard":
      return generateDashboardApp(title);
    case "music":
      return generateMusicApp(title);
    case "fitness":
      return generateFitnessApp(title);
    default:
      return generateProductivityApp(title);
  }
}

const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body{height:100%;font-family:'Segoe UI',system-ui,sans-serif;color:#e8e8f5;overflow:hidden;}
:root{
  --cyan:#38bdf8;
  --purple:#818cf8;
  --bg:#0a0a12;
  --surface:#111120;
  --surface2:#1a1a2e;
  --border:rgba(255,255,255,0.08);
  --text:#e8e8f5;
  --muted:#8892a4;
}
a{text-decoration:none;color:inherit;}
button{cursor:pointer;border:none;background:none;font-family:inherit;color:inherit;}
input,textarea{font-family:inherit;outline:none;}
`;

function wrapHtml(
  title: string,
  body: string,
  script: string,
  extraCss = "",
  bg = "#0a0a12",
): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${title}</title>
<style>
${BASE_CSS}
body{background:${bg};}
${extraCss}
</style>
</head>
<body>
${body}
<script>
${script}
<\/script>
</body>
</html>`;
}

function generateChatApp(title: string): string {
  const body = `<div id="app" style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0;">
    <button style="color:var(--cyan);font-size:18px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;">&#8592;</button>
    <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;">AI</div>
    <div>
      <div style="font-weight:600;font-size:14px;">${title}</div>
      <div style="color:#22c55e;font-size:11px;">&#9679; Online</div>
    </div>
    <div style="margin-left:auto;display:flex;gap:8px;">
      <button style="color:var(--muted);font-size:18px;">&#x1F50D;</button>
      <button style="color:var(--muted);font-size:18px;">&#x22EF;</button>
    </div>
  </div>
  <div id="msgs" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;">
    <div style="display:flex;justify-content:flex-start;">
      <div style="max-width:72%;background:var(--surface2);border-radius:16px 16px 16px 4px;padding:10px 14px;font-size:14px;">Hey! How can I help you today? &#128512;</div>
    </div>
    <div style="display:flex;justify-content:flex-end;">
      <div style="max-width:72%;background:linear-gradient(135deg,#1e40af,#7c3aed);border-radius:16px 16px 4px 16px;padding:10px 14px;font-size:14px;">I want to build something awesome with AI!</div>
    </div>
    <div style="display:flex;justify-content:flex-start;">
      <div style="max-width:72%;background:var(--surface2);border-radius:16px 16px 16px 4px;padding:10px 14px;font-size:14px;">Great! I can help you build websites, apps, and more &#129302;</div>
    </div>
    <div id="typing" style="display:none;justify-content:flex-start;">
      <div style="background:var(--surface2);border-radius:16px;padding:10px 14px;">
        <span style="display:inline-flex;gap:4px;">
          <span style="width:6px;height:6px;background:var(--muted);border-radius:50%;animation:bounce 1s infinite;"></span>
          <span style="width:6px;height:6px;background:var(--muted);border-radius:50%;animation:bounce 1s 0.2s infinite;"></span>
          <span style="width:6px;height:6px;background:var(--muted);border-radius:50%;animation:bounce 1s 0.4s infinite;"></span>
        </span>
      </div>
    </div>
  </div>
  <div style="padding:12px 16px;background:var(--surface);border-top:1px solid var(--border);display:flex;align-items:center;gap:8px;flex-shrink:0;">
    <button style="color:var(--muted);font-size:20px;">&#128247;</button>
    <input id="msgInput" type="text" placeholder="Type a message..." 
      style="flex:1;background:var(--surface2);border:1px solid var(--border);border-radius:24px;padding:10px 16px;font-size:14px;color:var(--text);"
      onkeydown="if(event.key==='Enter'){sendMsg();}"
    />
    <button onclick="sendMsg()" style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));display:flex;align-items:center;justify-content:center;color:#000;font-size:16px;">&#10148;</button>
  </div>
  <div style="display:flex;background:var(--surface);border-top:1px solid var(--border);padding:8px 0;flex-shrink:0;">
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--cyan);"><span style="font-size:20px;">&#128172;</span><span style="font-size:10px;">Chats</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128100;</span><span style="font-size:10px;">Contacts</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128222;</span><span style="font-size:10px;">Calls</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#9881;</span><span style="font-size:10px;">Settings</span></button>
  </div>
</div>`;

  const css = `@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-8px)}}
#msgs::-webkit-scrollbar{width:4px;}
#msgs::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}`;

  const script = `const REPLIES=['That is a great idea! Let me help you with that &#127775;','Sure! I can generate complete code for that &#128161;','Interesting! Here is what I recommend... &#129504;','Let me analyze that and get back to you in seconds! &#9889;','Done! I have prepared a complete solution for you &#127881;'];
let rIdx=0;
function sendMsg(){
  const input=document.getElementById('msgInput');
  const msgs=document.getElementById('msgs');
  const typing=document.getElementById('typing');
  const text=input.value.trim();
  if(!text)return;
  const ub=document.createElement('div');
  ub.style.cssText='display:flex;justify-content:flex-end;';
  ub.innerHTML='<div style="max-width:72%;background:linear-gradient(135deg,#1e40af,#7c3aed);border-radius:16px 16px 4px 16px;padding:10px 14px;font-size:14px;">'+text+'</div>';
  msgs.insertBefore(ub,typing);
  input.value='';
  typing.style.display='flex';
  msgs.scrollTop=msgs.scrollHeight;
  setTimeout(()=>{
    typing.style.display='none';
    const ab=document.createElement('div');
    ab.style.cssText='display:flex;justify-content:flex-start;';
    ab.innerHTML='<div style="max-width:72%;background:var(--surface2);border-radius:16px 16px 16px 4px;padding:10px 14px;font-size:14px;">'+REPLIES[rIdx%REPLIES.length]+'</div>';
    msgs.insertBefore(ab,typing);
    rIdx++;
    msgs.scrollTop=msgs.scrollHeight;
  },1500);
}`;

  return wrapHtml(title, body, script, css);
}

function generateTodoApp(title: string): string {
  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:18px 16px 10px;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0;">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
      <h1 style="font-size:22px;font-weight:700;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${title}</h1>
      <span id="count" style="background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;">0 tasks</span>
    </div>
    <div style="background:var(--surface2);border-radius:4px;height:5px;overflow:hidden;">
      <div id="progress" style="height:100%;background:linear-gradient(to right,var(--cyan),var(--purple));width:0%;transition:width 0.4s ease;"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;">
      <button onclick="setFilter('all')" id="f-all" style="flex:1;padding:6px;border-radius:8px;font-size:12px;font-weight:600;background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;">All</button>
      <button onclick="setFilter('active')" id="f-active" style="flex:1;padding:6px;border-radius:8px;font-size:12px;font-weight:600;background:var(--surface2);color:var(--muted);">Active</button>
      <button onclick="setFilter('done')" id="f-done" style="flex:1;padding:6px;border-radius:8px;font-size:12px;font-weight:600;background:var(--surface2);color:var(--muted);">Done</button>
    </div>
  </div>
  <div id="taskList" style="flex:1;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px;"></div>
  <div style="padding:12px 16px;background:var(--surface);border-top:1px solid var(--border);display:flex;gap:8px;flex-shrink:0;">
    <input id="taskInput" type="text" placeholder="Add a new task..."
      style="flex:1;background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:12px 16px;font-size:14px;color:var(--text);"
      onkeydown="if(event.key==='Enter'){addTask();}"
    />
    <button onclick="addTask()" style="width:46px;height:46px;border-radius:12px;background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:22px;display:flex;align-items:center;justify-content:center;font-weight:700;">+</button>
  </div>
</div>`;

  const css = `#taskList::-webkit-scrollbar{width:4px;}
#taskList::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}
.task-item{display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:13px 14px;transition:transform 0.15s;}
.task-check{width:22px;height:22px;border-radius:50%;border:2px solid var(--cyan);flex-shrink:0;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background 0.2s;}
.task-check.checked{background:linear-gradient(135deg,var(--cyan),var(--purple));border-color:transparent;}
.task-text{flex:1;font-size:14px;word-break:break-word;}
.task-text.done{text-decoration:line-through;color:var(--muted);}
.task-del{color:var(--muted);font-size:16px;cursor:pointer;padding:4px;}`;

  const script = `let tasks=[
  {id:1,text:'Design the app wireframes',done:false},
  {id:2,text:'Set up project repository',done:true},
  {id:3,text:'Build authentication flow',done:false},
  {id:4,text:'Deploy to production',done:false},
];
let filter='all',nextId=5;
function render(){
  const list=document.getElementById('taskList');
  const filtered=tasks.filter(t=>filter==='all'?true:filter==='active'?!t.done:t.done);
  const total=tasks.length,done=tasks.filter(t=>t.done).length;
  document.getElementById('count').textContent=total+' task'+(total!==1?'s':'');
  document.getElementById('progress').style.width=total>0?(done/total*100)+'%':'0%';
  if(!filtered.length){list.innerHTML='<div style="text-align:center;padding:40px;color:var(--muted);font-size:14px;">No tasks here yet &#10024;</div>';return;}
  list.innerHTML=filtered.map(t=>'<div class="task-item"><div class="task-check '+(t.done?'checked':'')+'" onclick="toggle('+t.id+')">'+(t.done?'<svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#000" stroke-width="2" fill="none" stroke-linecap="round"/></svg>':'')+'</div><span class="task-text '+(t.done?'done':'')+'">'+t.text+'</span><button class="task-del" onclick="del('+t.id+')">&#10005;</button></div>').join('');
}
function toggle(id){tasks=tasks.map(t=>t.id===id?Object.assign({},t,{done:!t.done}):t);render();}
function del(id){tasks=tasks.filter(t=>t.id!==id);render();}
function addTask(){
  const inp=document.getElementById('taskInput');
  const text=inp.value.trim();
  if(!text)return;
  tasks.push({id:nextId++,text:text,done:false});
  inp.value='';render();
}
function setFilter(f){
  filter=f;
  ['all','active','done'].forEach(function(x){
    const btn=document.getElementById('f-'+x);
    if(x===f){btn.style.background='linear-gradient(135deg,var(--cyan),var(--purple))';btn.style.color='#000';}
    else{btn.style.background='var(--surface2)';btn.style.color='var(--muted)';}
  });
  render();
}
render();`;

  return wrapHtml(title, body, script, css);
}

function generateCalculatorApp(title: string): string {
  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:16px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;flex-shrink:0;">
    <span style="font-size:20px;">&#128290;</span>
    <h1 style="font-size:18px;font-weight:700;">${title}</h1>
    <button onclick="clearHistory()" style="margin-left:auto;color:var(--muted);font-size:12px;padding:4px 10px;border-radius:8px;border:1px solid var(--border);">Clear</button>
  </div>
  <div style="padding:12px 16px;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0;">
    <div id="history" style="color:var(--muted);font-size:13px;min-height:18px;text-align:right;margin-bottom:4px;font-family:monospace;"></div>
    <div id="display" style="font-size:40px;font-weight:300;text-align:right;font-family:monospace;color:var(--text);letter-spacing:-1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">0</div>
  </div>
  <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--border);overflow:hidden;">
    <button onclick="calc('AC')" style="background:var(--surface2);color:#ef4444;font-size:16px;font-weight:600;padding:0;display:flex;align-items:center;justify-content:center;">AC</button>
    <button onclick="calc('+/-')" style="background:var(--surface2);color:var(--cyan);font-size:16px;font-weight:600;padding:0;display:flex;align-items:center;justify-content:center;">+/-</button>
    <button onclick="calc('%')" style="background:var(--surface2);color:var(--cyan);font-size:20px;font-weight:600;padding:0;display:flex;align-items:center;justify-content:center;">%</button>
    <button onclick="calc('/')" style="background:linear-gradient(135deg,rgba(56,189,248,0.15),rgba(129,140,248,0.15));color:var(--cyan);font-size:22px;font-weight:600;padding:0;display:flex;align-items:center;justify-content:center;">&#247;</button>
    <button onclick="calc('7')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">7</button>
    <button onclick="calc('8')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">8</button>
    <button onclick="calc('9')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">9</button>
    <button onclick="calc('*')" style="background:linear-gradient(135deg,rgba(56,189,248,0.15),rgba(129,140,248,0.15));color:var(--cyan);font-size:22px;font-weight:600;padding:0;display:flex;align-items:center;justify-content:center;">&times;</button>
    <button onclick="calc('4')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">4</button>
    <button onclick="calc('5')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">5</button>
    <button onclick="calc('6')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">6</button>
    <button onclick="calc('-')" style="background:linear-gradient(135deg,rgba(56,189,248,0.15),rgba(129,140,248,0.15));color:var(--cyan);font-size:26px;font-weight:400;padding:0;display:flex;align-items:center;justify-content:center;">-</button>
    <button onclick="calc('1')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">1</button>
    <button onclick="calc('2')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">2</button>
    <button onclick="calc('3')" style="background:var(--surface);font-size:22px;padding:0;display:flex;align-items:center;justify-content:center;">3</button>
    <button onclick="calc('+')" style="background:linear-gradient(135deg,rgba(56,189,248,0.15),rgba(129,140,248,0.15));color:var(--cyan);font-size:26px;font-weight:400;padding:0;display:flex;align-items:center;justify-content:center;">+</button>
    <button onclick="calc('0')" style="background:var(--surface);font-size:22px;padding:0;grid-column:span 2;display:flex;align-items:center;justify-content:flex-start;padding-left:28px;">0</button>
    <button onclick="calc('.')" style="background:var(--surface);font-size:26px;padding:0;display:flex;align-items:center;justify-content:center;">.</button>
    <button onclick="calc('=')" style="background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:26px;font-weight:700;padding:0;display:flex;align-items:center;justify-content:center;">=</button>
  </div>
</div>`;

  const script = `var cur='0',prev='',op='',justCalc=false;
function update(){document.getElementById('display').textContent=cur;}
function calc(v){
  if(v==='AC'){cur='0';prev='';op='';justCalc=false;document.getElementById('history').textContent='';update();return;}
  if(v==='+/-'){cur=String(parseFloat(cur)*-1);update();return;}
  if(v==='%'){cur=String(parseFloat(cur)/100);update();return;}
  if(v==='/'||v==='+'||v==='-'||v==='*'){
    if(op&&!justCalc){
      var r=parseFloat(prev),c=parseFloat(cur),res=op==='+'?r+c:op==='-'?r-c:op==='*'?r*c:r/c;
      cur=String(parseFloat(res.toFixed(10)));
    }
    prev=cur;op=v;cur='0';justCalc=false;
    document.getElementById('history').textContent=prev+' '+(v==='*'?'x':v==='/'?'/':v);
    update();return;
  }
  if(v==='.'){if(cur.indexOf('.')<0){cur+='.';justCalc=false;}update();return;}
  if(v==='='){
    if(!op||!prev)return;
    var r2=parseFloat(prev),c2=parseFloat(cur),res2=op==='+'?r2+c2:op==='-'?r2-c2:op==='*'?r2*c2:r2/c2;
    var sym=op==='*'?'x':op==='/'?'/':op;
    document.getElementById('history').textContent=prev+' '+sym+' '+cur+' =';
    cur=String(parseFloat(res2.toFixed(10)));
    op='';prev='';justCalc=true;update();return;
  }
  if(justCalc){cur=v;justCalc=false;}
  else{cur=cur==='0'?v:cur+v;}
  update();
}
function clearHistory(){document.getElementById('history').textContent='';}
document.addEventListener('keydown',function(e){
  if('0123456789'.indexOf(e.key)>=0)calc(e.key);
  if(e.key==='+'||e.key==='-'||e.key==='*'||e.key==='/')calc(e.key);
  if(e.key==='Enter'||e.key==='=')calc('=');
  if(e.key==='Backspace'){cur=cur.length>1?cur.slice(0,-1):'0';update();}
  if(e.key==='Escape')calc('AC');
  if(e.key==='.')calc('.');
});`;

  return wrapHtml(title, body, script);
}

function generateShoppingApp(title: string): string {
  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;flex-shrink:0;">
    <span style="font-size:22px;">&#127839;</span>
    <h1 style="font-size:18px;font-weight:700;flex:1;">${title}</h1>
    <button onclick="toggleCart()" style="position:relative;color:var(--text);font-size:22px;">
      &#128722;
      <span id="cartBadge" style="position:absolute;top:-6px;right:-6px;background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:9px;font-weight:700;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;">0</span>
    </button>
  </div>
  <div style="padding:12px 16px;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0;">
    <div style="display:flex;align-items:center;gap:8px;background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:8px 14px;">
      <span style="color:var(--muted);">&#128269;</span>
      <input type="text" placeholder="Search products..." style="flex:1;background:none;color:var(--text);font-size:14px;" oninput="searchProducts(this.value)"/>
    </div>
  </div>
  <div style="flex:1;overflow:hidden;position:relative;">
    <div id="products" style="height:100%;overflow-y:auto;padding:12px 16px;display:grid;grid-template-columns:1fr 1fr;gap:12px;"></div>
    <div id="cart" style="display:none;position:absolute;inset:0;background:var(--bg);overflow-y:auto;padding:16px;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
        <button onclick="toggleCart()" style="color:var(--cyan);font-size:22px;">&#8592;</button>
        <h2 style="font-size:18px;font-weight:700;">My Cart</h2>
      </div>
      <div id="cartItems"></div>
      <div id="cartTotal" style="margin-top:16px;padding:16px;background:var(--surface);border-radius:14px;border:1px solid var(--border);"></div>
      <button onclick="checkout()" style="width:100%;margin-top:12px;padding:15px;background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:15px;font-weight:700;border-radius:14px;">Checkout &#128722;</button>
    </div>
  </div>
  <div style="display:flex;background:var(--surface);border-top:1px solid var(--border);padding:8px 0;flex-shrink:0;">
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--cyan);"><span style="font-size:20px;">&#127968;</span><span style="font-size:10px;">Home</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128269;</span><span style="font-size:10px;">Search</span></button>
    <button onclick="toggleCart()" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128722;</span><span style="font-size:10px;">Cart</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128100;</span><span style="font-size:10px;">Profile</span></button>
  </div>
</div>`;

  const css = `#products::-webkit-scrollbar,#cart::-webkit-scrollbar{width:0;}
.prod-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:hidden;}
.prod-img{height:100px;display:flex;align-items:center;justify-content:center;font-size:40px;}
.add-btn{width:100%;padding:8px;background:linear-gradient(135deg,rgba(56,189,248,0.15),rgba(129,140,248,0.15));color:var(--cyan);font-size:13px;font-weight:600;border-top:1px solid var(--border);cursor:pointer;}`;

  const script = `var ALL_PRODUCTS=[
  {id:1,name:'Wireless Earbuds',price:29.99,emoji:'&#127911;',color:'#1e3a5f'},
  {id:2,name:'Smart Watch',price:89.99,emoji:'&#8987;',color:'#1e1e3f'},
  {id:3,name:'Phone Case',price:14.99,emoji:'&#128241;',color:'#1e2e1e'},
  {id:4,name:'Power Bank',price:39.99,emoji:'&#9889;',color:'#2e1e1e'},
  {id:5,name:'USB-C Cable',price:9.99,emoji:'&#128268;',color:'#2e2e1e'},
  {id:6,name:'Laptop Stand',price:49.99,emoji:'&#128187;',color:'#1e2e2e'},
];
var cart={},filtered=ALL_PRODUCTS.slice();
function renderProducts(){
  document.getElementById('products').innerHTML=filtered.map(function(p){
    return '<div class="prod-card"><div class="prod-img" style="background:'+p.color+';">'+p.emoji+'</div><div style="padding:10px;"><div style="font-size:13px;font-weight:600;margin-bottom:2px;">'+p.name+'</div><div style="font-size:14px;font-weight:700;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">$'+p.price+'</div></div><button class="add-btn" onclick="addToCart('+p.id+',this)">+ Add to Cart</button></div>';
  }).join('');
}
function addToCart(id,btn){
  cart[id]=(cart[id]||0)+1;
  var total=Object.values(cart).reduce(function(a,b){return a+b;},0);
  document.getElementById('cartBadge').textContent=total;
  btn.textContent='Added!';
  setTimeout(function(){btn.textContent='+ Add to Cart';},1200);
}
function toggleCart(){
  var c=document.getElementById('cart');
  if(c.style.display==='none'){renderCart();c.style.display='block';}
  else c.style.display='none';
}
function renderCart(){
  var items=Object.keys(cart).filter(function(id){return cart[id]>0;});
  if(!items.length){
    document.getElementById('cartItems').innerHTML='<div style="text-align:center;padding:40px;color:var(--muted);">Cart is empty &#128722;</div>';
    document.getElementById('cartTotal').innerHTML='';return;
  }
  var total=0;
  document.getElementById('cartItems').innerHTML=items.map(function(id){
    var p=ALL_PRODUCTS.find(function(x){return x.id==id;});
    var qty=cart[id];total+=p.price*qty;
    return '<div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);"><div style="width:44px;height:44px;border-radius:12px;background:'+p.color+';display:flex;align-items:center;justify-content:center;font-size:22px;">'+p.emoji+'</div><div style="flex:1;"><div style="font-size:13px;font-weight:600;">'+p.name+'</div><div style="font-size:12px;color:var(--muted);">Qty: '+qty+'</div></div><div style="font-weight:700;color:var(--cyan);">$'+(p.price*qty).toFixed(2)+'</div></div>';
  }).join('');
  document.getElementById('cartTotal').innerHTML='<div style="display:flex;justify-content:space-between;font-size:15px;"><span style="color:var(--muted);">Total</span><span style="font-weight:700;font-size:18px;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">$'+total.toFixed(2)+'</span></div>';
}
function searchProducts(q){
  var lower=q.toLowerCase();
  filtered=ALL_PRODUCTS.filter(function(p){return p.name.toLowerCase().indexOf(lower)>=0;});
  renderProducts();
}
function checkout(){
  var total=Object.keys(cart).reduce(function(s,id){var p=ALL_PRODUCTS.find(function(x){return x.id==id;});return s+p.price*cart[id];},0);
  alert('Order placed!\\nTotal: $'+total.toFixed(2));
}
renderProducts();`;

  return wrapHtml(title, body, script, css);
}

function generateSocialApp(title: string): string {
  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;flex-shrink:0;">
    <h1 style="font-size:20px;font-weight:800;flex:1;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${title}</h1>
    <button style="color:var(--muted);font-size:20px;">&#128247;</button>
    <button style="color:var(--muted);font-size:20px;">&#128172;</button>
  </div>
  <div style="padding:12px 16px;background:var(--surface);border-bottom:1px solid var(--border);overflow-x:auto;white-space:nowrap;flex-shrink:0;">
    <div style="display:inline-flex;gap:12px;">
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;">
        <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));padding:2px;">
          <div style="width:100%;height:100%;border-radius:50%;background:#1a1a2e;display:flex;align-items:center;justify-content:center;font-size:22px;">&#129303;</div>
        </div>
        <span style="font-size:10px;color:var(--muted);">You</span>
      </div>
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;">
        <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));padding:2px;"><div style="width:100%;height:100%;border-radius:50%;background:#1a1a2e;display:flex;align-items:center;justify-content:center;font-size:22px;">&#128526;</div></div>
        <span style="font-size:10px;color:var(--muted);">Alex</span>
      </div>
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;">
        <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));padding:2px;"><div style="width:100%;height:100%;border-radius:50%;background:#1a1a2e;display:flex;align-items:center;justify-content:center;font-size:22px;">&#129395;</div></div>
        <span style="font-size:10px;color:var(--muted);">Sam</span>
      </div>
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;">
        <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));padding:2px;"><div style="width:100%;height:100%;border-radius:50%;background:#1a1a2e;display:flex;align-items:center;justify-content:center;font-size:22px;">&#129299;</div></div>
        <span style="font-size:10px;color:var(--muted);">Jay</span>
      </div>
    </div>
  </div>
  <div id="feed" style="flex:1;overflow-y:auto;padding:0;"></div>
  <div style="display:flex;background:var(--surface);border-top:1px solid var(--border);padding:8px 0;flex-shrink:0;">
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--cyan);"><span style="font-size:22px;">&#127968;</span><span style="font-size:10px;">Home</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--muted);"><span style="font-size:22px;">&#128269;</span><span style="font-size:10px;">Explore</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--muted);"><span style="font-size:22px;">+</span><span style="font-size:10px;">Post</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--muted);"><span style="font-size:22px;">&#128148;</span><span style="font-size:10px;">Activity</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--muted);"><span style="font-size:22px;">&#128100;</span><span style="font-size:10px;">Profile</span></button>
  </div>
</div>`;

  const css = `#feed::-webkit-scrollbar{width:0;}
.post-card{border-bottom:1px solid var(--border);padding:14px 16px;}`;

  const script = `var posts=[
  {id:1,user:'Alex Chen',avatar:'&#128526;',time:'2m ago',text:'Just shipped a new AI feature! The future is here &#129302; #AI #BuildAI',likes:142,liked:false,comments:23},
  {id:2,user:'Sam Dev',avatar:'&#129395;',time:'15m ago',text:'Dark mode is not a feature, it is a lifestyle &#128526; Who agrees?',likes:89,liked:true,comments:11},
  {id:3,user:'Jay Code',avatar:'&#129299;',time:'1h ago',text:'Building in public: Day 47. Launched my portfolio built with BuildAI. Zero code needed! &#128640;',likes:267,liked:false,comments:45},
  {id:4,user:'Mia Design',avatar:'&#128522;',time:'3h ago',text:'Color palette of the day: Cyan + Purple gradient &#127752; Pure energy!',likes:334,liked:false,comments:62},
];
function renderFeed(){
  document.getElementById('feed').innerHTML=posts.map(function(p){
    return '<div class="post-card"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;"><div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));padding:1.5px;flex-shrink:0;"><div style="width:100%;height:100%;border-radius:50%;background:#1a1a2e;display:flex;align-items:center;justify-content:center;font-size:18px;">'+p.avatar+'</div></div><div><div style="font-size:13px;font-weight:600;">'+p.user+'</div><div style="font-size:11px;color:var(--muted);">'+p.time+'</div></div><button style="margin-left:auto;color:var(--muted);">&#8943;</button></div><div style="font-size:14px;line-height:1.5;margin-bottom:12px;">'+p.text+'</div><div style="display:flex;gap:20px;"><button onclick="toggleLike('+p.id+')" style="display:flex;align-items:center;gap:5px;color:'+(p.liked?'#ef4444':'var(--muted)')+';font-size:13px;">'+(p.liked?'&#10084;':'&#9825;')+' '+p.likes+'</button><button style="display:flex;align-items:center;gap:5px;color:var(--muted);font-size:13px;">&#128172; '+p.comments+'</button><button style="display:flex;align-items:center;gap:5px;color:var(--muted);font-size:13px;">&#8634; Share</button></div></div>';
  }).join('');
}
function toggleLike(id){var p=posts.find(function(x){return x.id===id;});p.liked=!p.liked;p.likes+=p.liked?1:-1;renderFeed();}
renderFeed();`;

  return wrapHtml(title, body, script, css);
}

function generateDashboardApp(title: string): string {
  const bars = [72, 48, 91, 65, 84, 38, 70];
  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const barsHtml = bars
    .map(
      (h, i) =>
        `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;">
      <div style="width:100%;border-radius:6px 6px 0 0;background:${i === 5 ? "var(--surface2)" : "linear-gradient(to top,var(--cyan),var(--purple))"};height:${h}%;opacity:${i === 6 ? "1" : "0.7"};"></div>
      <span style="font-size:9px;color:var(--muted);">${days[i]}</span>
    </div>`,
    )
    .join("");

  const pages = [
    ["/ Home", "2,840", "62%"],
    ["/ Dashboard", "1,240", "32%"],
    ["/ Pricing", "820", "18%"],
    ["/ Blog", "540", "12%"],
  ];
  const pagesHtml = pages
    .map(
      ([page, views, pct]) =>
        `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);">
      <div style="flex:1;"><div style="font-size:12px;font-weight:500;">${page}</div><div style="font-size:11px;color:var(--muted);">${views} views</div></div>
      <div style="text-align:right;"><div style="font-size:12px;color:var(--cyan);font-weight:600;">${pct}</div>
      <div style="height:3px;width:60px;background:var(--surface2);border-radius:2px;margin-top:3px;"><div style="height:100%;background:linear-gradient(to right,var(--cyan),var(--purple));width:${pct};border-radius:2px;"></div></div></div>
    </div>`,
    )
    .join("");

  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:16px 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;border-bottom:1px solid var(--border);">
    <div>
      <h1 style="font-size:20px;font-weight:700;">${title}</h1>
      <p style="font-size:12px;color:var(--muted);">Real-time overview</p>
    </div>
    <button style="padding:6px 12px;border-radius:8px;border:1px solid var(--border);font-size:12px;color:var(--muted);">Last 7 days &#9660;</button>
  </div>
  <div style="flex:1;overflow-y:auto;padding:16px 20px;display:flex;flex-direction:column;gap:14px;">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px;"><div style="font-size:11px;color:var(--muted);margin-bottom:6px;">Total Revenue</div><div style="font-size:22px;font-weight:700;color:var(--cyan);">$48.2K</div><div style="font-size:11px;color:#22c55e;margin-top:2px;">&#8593; 12.4%</div></div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px;"><div style="font-size:11px;color:var(--muted);margin-bottom:6px;">Active Users</div><div style="font-size:22px;font-weight:700;color:var(--purple);">3,841</div><div style="font-size:11px;color:#22c55e;margin-top:2px;">&#8593; 8.1%</div></div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px;"><div style="font-size:11px;color:var(--muted);margin-bottom:6px;">Conversions</div><div style="font-size:22px;font-weight:700;color:#f59e0b;">642</div><div style="font-size:11px;color:#ef4444;margin-top:2px;">&#8595; 2.3%</div></div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px;"><div style="font-size:11px;color:var(--muted);margin-bottom:6px;">Avg Session</div><div style="font-size:22px;font-weight:700;color:#a78bfa;">4:32</div><div style="font-size:11px;color:#22c55e;margin-top:2px;">&#8593; 5.7%</div></div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><span style="font-size:13px;font-weight:600;">Revenue Trend</span><span style="font-size:11px;color:var(--muted);">This week</span></div>
      <div style="display:flex;align-items:flex-end;gap:6px;height:80px;">${barsHtml}</div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px;">
      <div style="font-size:13px;font-weight:600;margin-bottom:12px;">Top Pages</div>${pagesHtml}
    </div>
  </div>
</div>`;

  const css = "div::-webkit-scrollbar{width:0;}";

  return wrapHtml(title, body, "", css, "#070720");
}

function generateMusicApp(title: string): string {
  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:16px;">
    <div id="albumArt" style="width:200px;height:200px;border-radius:24px;background:linear-gradient(135deg,#1e1b4b,#312e81,#1e40af);display:flex;align-items:center;justify-content:center;font-size:80px;box-shadow:0 0 60px rgba(56,189,248,0.25),0 20px 60px rgba(0,0,0,0.5);transition:transform 0.3s;">&#127925;</div>
    <div style="text-align:center;">
      <div id="trackName" style="font-size:20px;font-weight:700;margin-bottom:4px;">${title}</div>
      <div id="artistName" style="font-size:14px;color:var(--muted);">AI Beats Studio</div>
    </div>
    <div style="display:flex;gap:16px;">
      <button style="color:var(--muted);font-size:12px;padding:4px 12px;border:1px solid var(--border);border-radius:20px;">&#9733; Favorite</button>
      <button style="color:var(--muted);font-size:12px;padding:4px 12px;border:1px solid var(--border);border-radius:20px;">&#128226; Playlist</button>
    </div>
    <div style="width:100%;max-width:300px;">
      <div style="position:relative;height:4px;background:var(--surface2);border-radius:4px;cursor:pointer;" onclick="seekTo(event,this)">
        <div id="prog" style="height:100%;width:35%;background:linear-gradient(to right,var(--cyan),var(--purple));border-radius:4px;transition:width 1s linear;"></div>
        <div id="progThumb" style="position:absolute;top:50%;left:35%;transform:translate(-50%,-50%);width:14px;height:14px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px var(--cyan);"></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:6px;">
        <span id="curTime" style="font-size:11px;color:var(--muted);">1:08</span>
        <span id="totTime" style="font-size:11px;color:var(--muted);">3:24</span>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:24px;">
      <button onclick="prevTrack()" style="color:var(--muted);font-size:28px;">&#9665;&#9665;</button>
      <button id="playBtn" onclick="togglePlay()" style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:28px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 24px rgba(56,189,248,0.35);">&#9654;</button>
      <button onclick="nextTrack()" style="color:var(--muted);font-size:28px;">&#9655;&#9655;</button>
    </div>
    <div style="display:flex;align-items:center;gap:10px;width:100%;max-width:280px;">
      <span style="color:var(--muted);font-size:16px;">&#128265;</span>
      <input type="range" min="0" max="100" value="75" style="flex:1;accent-color:var(--cyan);height:4px;"/>
      <span style="color:var(--muted);font-size:16px;">&#128266;</span>
    </div>
  </div>
  <div style="padding:0 16px 8px;flex-shrink:0;">
    <div style="font-size:11px;color:var(--muted);margin-bottom:8px;letter-spacing:1px;">UP NEXT</div>
    <div id="queue" style="display:flex;flex-direction:column;gap:6px;"></div>
  </div>
  <div style="display:flex;background:var(--surface);border-top:1px solid var(--border);padding:8px 0;flex-shrink:0;">
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#127968;</span><span style="font-size:10px;">Home</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--cyan);"><span style="font-size:20px;">&#127925;</span><span style="font-size:10px;">Now Playing</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128191;</span><span style="font-size:10px;">Library</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128269;</span><span style="font-size:10px;">Search</span></button>
  </div>
</div>`;

  const script = `var tracks=[
  {name:'Neon Pulse',artist:'AI Beats Studio',emoji:'&#127925;',duration:'3:24',totalSec:204},
  {name:'Cyber Dawn',artist:'SynthWave AI',emoji:'&#127926;',duration:'4:12',totalSec:252},
  {name:'Digital Rain',artist:'CodeBeats',emoji:'&#127928;',duration:'3:55',totalSec:235},
  {name:'Zero Gravity',artist:'AI Orchestra',emoji:'&#127929;',duration:'5:01',totalSec:301},
];
var cur=0,playing=false,progress=35,interval=null;
function renderQueue(){
  var q=tracks.filter(function(_,i){return i!==cur;}).slice(0,2);
  document.getElementById('queue').innerHTML=q.map(function(t){
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--surface);border-radius:12px;"><div style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,var(--surface2),#1e1b4b);display:flex;align-items:center;justify-content:center;font-size:18px;">'+t.emoji+'</div><div style="flex:1;"><div style="font-size:12px;font-weight:600;">'+t.name+'</div><div style="font-size:11px;color:var(--muted);">'+t.artist+'</div></div><span style="font-size:11px;color:var(--muted);">'+t.duration+'</span></div>';
  }).join('');
}
function updateDisplay(){
  var t=tracks[cur];
  document.getElementById('trackName').textContent=t.name;
  document.getElementById('artistName').textContent=t.artist;
  document.getElementById('totTime').textContent=t.duration;
  renderQueue();
}
function togglePlay(){
  playing=!playing;
  document.getElementById('playBtn').innerHTML=playing?'&#9646;&#9646;':'&#9654;';
  if(playing){interval=setInterval(tick,1000);}else{clearInterval(interval);}
}
function tick(){
  progress=Math.min(progress+100/tracks[cur].totalSec,100);
  if(progress>=100){nextTrack();return;}
  document.getElementById('prog').style.width=progress+'%';
  document.getElementById('progThumb').style.left=progress+'%';
  var elapsed=Math.round(progress*tracks[cur].totalSec/100),m=Math.floor(elapsed/60),s=elapsed%60;
  document.getElementById('curTime').textContent=m+':'+(s<10?'0':'')+s;
}
function seekTo(e,bar){var r=bar.getBoundingClientRect();progress=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));document.getElementById('prog').style.width=progress+'%';document.getElementById('progThumb').style.left=progress+'%';}
function nextTrack(){clearInterval(interval);playing=false;progress=0;cur=(cur+1)%tracks.length;updateDisplay();document.getElementById('playBtn').innerHTML='&#9654;';}
function prevTrack(){clearInterval(interval);playing=false;progress=0;cur=(cur-1+tracks.length)%tracks.length;updateDisplay();document.getElementById('playBtn').innerHTML='&#9654;';}
updateDisplay();`;

  return wrapHtml(title, body, script);
}

function generateFitnessApp(title: string): string {
  const bars = [72, 48, 91, 65, 84, 38, 70];
  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const barsHtml = bars
    .map(
      (h, i) =>
        `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;"><div style="width:100%;border-radius:6px 6px 0 0;background:${i === 5 ? "var(--surface2)" : "linear-gradient(to top,var(--cyan),var(--purple))"};height:${h}%;"></div><span style="font-size:9px;color:var(--muted);">${days[i]}</span></div>`,
    )
    .join("");

  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:16px;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div><h1 style="font-size:20px;font-weight:700;">${title}</h1><p style="font-size:12px;color:var(--muted);">Today's Goal: 10,000 steps</p></div>
      <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),var(--purple));display:flex;align-items:center;justify-content:center;font-size:18px;">&#127939;</div>
    </div>
  </div>
  <div style="flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;">
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:18px;display:flex;align-items:center;gap:16px;">
      <div style="position:relative;width:90px;height:90px;flex-shrink:0;">
        <svg viewBox="0 0 90 90" style="width:90px;height:90px;transform:rotate(-90deg);">
          <circle cx="45" cy="45" r="38" fill="none" stroke="var(--surface2)" stroke-width="8"/>
          <circle cx="45" cy="45" r="38" fill="none" stroke="url(#grad)" stroke-width="8" stroke-linecap="round" stroke-dasharray="239" stroke-dashoffset="72"/>
          <defs><linearGradient id="grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#818cf8"/></linearGradient></defs>
        </svg>
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;"><span style="font-size:16px;font-weight:700;color:var(--cyan);">6,842</span><span style="font-size:9px;color:var(--muted);">steps</span></div>
      </div>
      <div style="flex:1;">
        <div style="margin-bottom:10px;"><div style="font-size:11px;color:var(--muted);margin-bottom:3px;">Calories Burned</div><div style="font-size:18px;font-weight:700;color:#f59e0b;">324 kcal</div></div>
        <div><div style="font-size:11px;color:var(--muted);margin-bottom:3px;">Active Time</div><div style="font-size:18px;font-weight:700;color:#22c55e;">48 min</div></div>
      </div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><span style="font-size:14px;font-weight:600;">Today's Workouts</span><button onclick="addWorkout()" style="color:var(--cyan);font-size:12px;font-weight:600;">+ Add</button></div>
      <div id="workoutList" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:16px;">
      <div style="font-size:14px;font-weight:600;margin-bottom:12px;">Weekly Steps</div>
      <div style="display:flex;align-items:flex-end;gap:6px;height:70px;">${barsHtml}</div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:16px;display:flex;align-items:center;gap:14px;">
      <div style="width:48px;height:48px;border-radius:14px;background:rgba(239,68,68,0.15);display:flex;align-items:center;justify-content:center;font-size:24px;">&#128148;</div>
      <div><div style="font-size:11px;color:var(--muted);">Heart Rate</div><div style="font-size:24px;font-weight:700;color:#ef4444;">72 <span style="font-size:13px;font-weight:400;">bpm</span></div></div>
      <div style="margin-left:auto;font-size:11px;color:#22c55e;">Normal &#10003;</div>
    </div>
  </div>
  <div style="display:flex;background:var(--surface);border-top:1px solid var(--border);padding:8px 0;flex-shrink:0;">
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--cyan);"><span style="font-size:20px;">&#127968;</span><span style="font-size:10px;">Home</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#127939;</span><span style="font-size:10px;">Workout</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128198;</span><span style="font-size:10px;">History</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128100;</span><span style="font-size:10px;">Profile</span></button>
  </div>
</div>`;

  const css = "div::-webkit-scrollbar{width:0;}";

  const script = `var workouts=[
  {name:'Morning Run',sets:'5.2 km',icon:'&#127939;',done:true},
  {name:'Push-ups',sets:'3x20 reps',icon:'&#127947;',done:false},
  {name:'Cycling',sets:'15 min',icon:'&#128692;',done:false},
];
function renderWorkouts(){
  document.getElementById('workoutList').innerHTML=workouts.map(function(w,i){
    return '<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--surface2);border-radius:12px;"><div onclick="toggleW('+i+')" style="width:36px;height:36px;border-radius:10px;background:'+(w.done?'linear-gradient(135deg,var(--cyan),var(--purple))':'var(--surface)')+';border:'+(w.done?'none':'1px solid var(--border)')+';display:flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;">'+(w.done?'&#10003;':w.icon)+'</div><div style="flex:1;"><div style="font-size:13px;font-weight:600;'+(w.done?'text-decoration:line-through;color:var(--muted);':'')+'">'+(w.name)+'</div><div style="font-size:11px;color:var(--muted);">'+w.sets+'</div></div></div>';
  }).join('');
}
function toggleW(i){workouts[i].done=!workouts[i].done;renderWorkouts();}
function addWorkout(){
  var names=['Plank 3x60s','Squats 3x15','Yoga 20 min','Jump Rope 200x'];
  var icons=['&#129354;','&#129340;','&#129470;','&#129296;'];
  var r=Math.floor(Math.random()*names.length);
  workouts.push({name:names[r],sets:'Goal set!',icon:icons[r],done:false});
  renderWorkouts();
}
renderWorkouts();`;

  return wrapHtml(title, body, script, css);
}

function generateProductivityApp(title: string): string {
  const body = `<div style="display:flex;flex-direction:column;height:100vh;background:var(--bg);">
  <div style="padding:16px;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
      <h1 style="font-size:20px;font-weight:700;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${title}</h1>
      <button style="font-size:20px;">&#128276;</button>
    </div>
    <p style="font-size:12px;color:var(--muted);">Stay focused. Ship faster.</p>
  </div>
  <div style="flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;">
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:18px;text-align:center;">
      <div style="font-size:12px;color:var(--muted);margin-bottom:8px;letter-spacing:2px;">FOCUS SESSION</div>
      <div id="timer" style="font-size:48px;font-weight:200;font-family:monospace;letter-spacing:-2px;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">25:00</div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:14px;">
        <button id="timerBtn" onclick="toggleTimer()" style="padding:10px 28px;border-radius:12px;background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;font-size:14px;font-weight:700;">Start</button>
        <button onclick="resetTimer()" style="padding:10px 20px;border-radius:12px;background:var(--surface2);border:1px solid var(--border);color:var(--muted);font-size:14px;">Reset</button>
      </div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-size:14px;font-weight:600;">Quick Notes</span><button onclick="addNote()" style="color:var(--cyan);font-weight:700;font-size:18px;">+</button></div>
      <div id="notes" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:16px;">
      <div style="font-size:14px;font-weight:600;margin-bottom:10px;">Today's Goals</div>
      <div id="goals" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:12px;text-align:center;"><div style="font-size:22px;font-weight:700;color:var(--cyan);">4</div><div style="font-size:10px;color:var(--muted);">Sessions</div></div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:12px;text-align:center;"><div style="font-size:22px;font-weight:700;color:var(--purple);">6</div><div style="font-size:10px;color:var(--muted);">Tasks Done</div></div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:12px;text-align:center;"><div style="font-size:22px;font-weight:700;color:#f59e0b;">92%</div><div style="font-size:10px;color:var(--muted);">Focus Score</div></div>
    </div>
  </div>
  <div style="display:flex;background:var(--surface);border-top:1px solid var(--border);padding:8px 0;flex-shrink:0;">
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--cyan);"><span style="font-size:20px;">&#127968;</span><span style="font-size:10px;">Home</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#127358;</span><span style="font-size:10px;">Focus</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#128203;</span><span style="font-size:10px;">Notes</span></button>
    <button style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--muted);"><span style="font-size:20px;">&#9881;</span><span style="font-size:10px;">Settings</span></button>
  </div>
</div>`;

  const css = "div::-webkit-scrollbar{width:0;}";

  const script = `var timerSec=1500,running=false,timerInt=null;
var notes=[{text:'Design new landing page',color:'#1e3a5f'},{text:'Review PR #42',color:'#2e1e3f'}];
var goals=[{text:'Complete sprint tasks',done:false},{text:'Daily standup',done:true},{text:'Ship new feature',done:false}];
function formatTime(s){return Math.floor(s/60)+':'+(s%60<10?'0':'')+(s%60);}
function updateTimerDisplay(){document.getElementById('timer').textContent=formatTime(timerSec);}
function toggleTimer(){
  running=!running;
  document.getElementById('timerBtn').textContent=running?'Pause':'Resume';
  if(running){timerInt=setInterval(function(){if(timerSec>0){timerSec--;updateTimerDisplay();}else{clearInterval(timerInt);running=false;document.getElementById('timerBtn').textContent='Start';timerSec=1500;updateTimerDisplay();}},1000);}
  else clearInterval(timerInt);
}
function resetTimer(){clearInterval(timerInt);running=false;timerSec=1500;updateTimerDisplay();document.getElementById('timerBtn').textContent='Start';}
function renderNotes(){
  document.getElementById('notes').innerHTML=notes.map(function(n,i){
    return '<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:'+n.color+';">'+'<span style="flex:1;font-size:13px;">'+n.text+'</span><button onclick="delNote('+i+')" style="color:rgba(255,255,255,0.4);font-size:14px;">&#10005;</button></div>';
  }).join('');
}
function addNote(){
  var t=prompt('New note:');if(!t)return;
  var colors=['#1e3a5f','#2e1e3f','#1e2e1e','#2e2e1e'];
  notes.push({text:t,color:colors[Math.floor(Math.random()*colors.length)]});
  renderNotes();
}
function delNote(i){notes.splice(i,1);renderNotes();}
function renderGoals(){
  document.getElementById('goals').innerHTML=goals.map(function(g,i){
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);"><div onclick="toggleGoal('+i+')" style="width:20px;height:20px;border-radius:50%;border:'+(g.done?'none':'2px solid var(--cyan)')+';background:'+(g.done?'linear-gradient(135deg,var(--cyan),var(--purple))':'none')+';cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'+(g.done?'<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2.5 2.5 3.5-4" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>':'')+'</div><span style="font-size:13px;'+(g.done?'text-decoration:line-through;color:var(--muted);':'')+'">'+(g.text)+'</span></div>';
  }).join('');
}
function toggleGoal(i){goals[i].done=!goals[i].done;renderGoals();}
renderNotes();renderGoals();`;

  return wrapHtml(title, body, script, css);
}
