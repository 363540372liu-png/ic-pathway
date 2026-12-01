(()=>{
'use strict';
const L=window.HDL_LESSONS;
const STAGES=[
 ['数字电路与 HDL 入门','先理解数字、逻辑关系和存储元件。'],
 ['Verilog 语法','从模块与位宽，到分支、循环、复用与编译单元。'],
 ['RTL 基础设计','组合、寄存器、计数器、脉冲、ALU与状态机。'],
 ['SystemVerilog RTL','用明确的类型与过程表达已学电路。'],
 ['仿真与验证','激励、调度、自检与错误定位。'],
 ['同步设计与时序','用采样窗口和路径预算理解物理时间。'],
 ['综合与工程实践','完成验证闭环，再进入现有综合和工程课程。'],
 ['高级专题 · 选修','任务、握手、接口、随机与断言入门。']
];
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=id=>'#hdl-'+id;
const link=(id,t)=>'<a href="'+href(id)+'">'+e(t)+'</a>';
const isRoute=id=>['home','learning','hdl'].includes(id)||L.some(l=>href(l.id)==='#'+id);
const core=L.filter(l=>!l.optional);
const lessonState=(p,l)=>p.hdl?.[l.id]||{};
function normalize(raw){
 const out={};
 for(const l of L){
  const s=raw?.[l.id];if(!s||typeof s!=='object')continue;
  const draft=typeof s.draft==='string'?s.draft.slice(0,15000):'';
  const choice=Number.isInteger(s.choice)&&s.choice>=0&&s.choice<l.options.length?s.choice:null;
  const revision=s.quizRevision||1;
  const passed=s.passed===true&&choice===l.correct&&revision===(l.quizRevision||1);
  const historicalMastery=s.historicalMastery===true||(!s.vectorSteps&&s.done===true&&s.passed===true&&!!draft.trim()&&choice===(revision===1&&l.previousCorrect!==undefined?l.previousCorrect:l.correct));
  out[l.id]={draft,choice,passed,done:s.done===true&&(historicalMastery||passed)&&!!draft.trim(),historicalMastery,quizRevision:revision,viewedAt:Number.isSafeInteger(s.viewedAt)&&s.viewedAt>0?s.viewedAt:0,activities:window.IC_TEXTBOOK_MODEL?.normalizeActivities(l,s.activities)||{}};
  if(l.id==='vectors'&&window.IC_VECTOR_LESSON){
   if(Object.hasOwn(s,'vectorSteps'))out[l.id].vectorSteps=window.IC_VECTOR_LESSON.normalize(s.vectorSteps);
   if(s.vectorLearning&&typeof s.vectorLearning==='object'){
    const learning=out[l.id].vectorLearning=window.IC_VECTOR_LESSON.normalizeLearning(s.vectorLearning);
    if(out[l.id].vectorSteps)window.IC_VECTOR_LESSON.alignSteps(out[l.id].vectorSteps,learning);
    out[l.id].done=historicalMastery||window.IC_VECTOR_LESSON.complete(out[l.id].vectorSteps,learning);
   }else if(s.done===true&&passed&&draft.trim())out[l.id].historicalMastery=true;
   if(typeof s.vectorExtra==='string')out[l.id].vectorExtra=s.vectorExtra.slice(0,15000);
  }
 }
 return out;
}
function resume(p){
 const viewed=L.filter(l=>lessonState(p,l).viewedAt).sort((a,b)=>lessonState(p,b).viewedAt-lessonState(p,a).viewedAt)[0];
 const next=core.find(l=>!lessonState(p,l).done);
 return {viewed,next,target:viewed&&!lessonState(p,viewed).done?viewed:next||viewed||core[0]};
}
function nav(p){
 const current=L.find(l=>href(l.id)==='#'+p.last),next=resume(p).next;
 return '<div class="nav-group hdl-course-nav"><h2 class="nav-group-title">学习课程</h2><a href="#hdl" class="lesson-link hdl-map-link">路线与学习记录 <span>↗</span></a>'+STAGES.map((s,i)=>{
 const lessons=L.filter(l=>l.stage===i),done=lessons.filter(l=>lessonState(p,l).done).length;
 return '<details '+((current?current.stage===i:next?.stage===i)?'open':'')+'><summary class="hdl-nav-stage"><span>'+String(i+1).padStart(2,'0')+' '+e(s[0])+'</span><small>'+done+'/'+lessons.length+'</small></summary>'+lessons.map(l=>'<a class="lesson-link" href="'+href(l.id)+'"><span class="nav-number">'+String(L.indexOf(l)+1).padStart(2,'0')+'</span><span>'+e(l.title)+'</span>'+(lessonState(p,l).done?'<span class="nav-done" aria-label="已完成">✓</span>':'')+'</a>').join('')+'</details>';
 }).join('')+'</div>';
}
const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="#233b49" font-size="15">'+e(t)+'</text>';
function svg(body,label){return '<div class="hdl-diagram"><svg viewBox="0 0 760 250" role="img" aria-label="'+e(label)+'"><title>'+e(label)+'</title>'+body+'</svg></div>';}
function waves(rows,caption){let b='';for(let x=120;x<=720;x+=100)b+='<path d="M'+x+' 20V210" stroke="#d6e1e6" stroke-dasharray="4 4"/>';rows.forEach((r,j)=>{const y=55+j*45;b+=txt(8,y,r[0]);let d='';r[1].forEach((v,i)=>{const x=120+i*50,z=y-(v?24:0);d+=i?'H'+x+'V'+z:'M'+x+' '+z;d+='H'+(x+50);});b+='<path d="'+d+'" fill="none" stroke="'+(j===0?'#8299a5':'#177b75')+'" stroke-width="3"/>';});return svg(b+txt(120,240,caption),'理想时序波形，从左向右读；'+caption);}
function diagram(kind){
 if(kind==='switch-lamp')return svg(
  '<rect x="30" y="38" width="175" height="140" rx="12" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  '<rect x="275" y="38" width="210" height="140" rx="12" fill="#e2f0ec" stroke="#6aa599" stroke-width="2"/>'+
  '<rect x="555" y="38" width="175" height="140" rx="12" fill="#fff3e8" stroke="#d89d6a" stroke-width="2"/>'+
  '<path d="M205 88H275 M205 132H275 M485 110H555" stroke="#315d8d" stroke-width="3" fill="none"/>'+
  '<polygon points="275,88 265,82 265,94" fill="#315d8d"/><polygon points="275,132 265,126 265,138" fill="#315d8d"/><polygon points="555,110 545,104 545,116" fill="#315d8d"/>'+
  txt(68,68,'输入（可拨动）')+txt(56,100,'开关 a（0关 / 1开）')+txt(56,136,'开关 b（0关 / 1开）')+
  txt(312,72,'电路规则（规格）')+txt(296,110,'两个开关都打开')+txt(322,140,'小灯才亮')+
  txt(588,68,'输出（可观察）')+txt(582,110,'小灯 y')+txt(578,140,'0 = 灭，1 = 亮')+
  '<rect x="30" y="196" width="700" height="40" rx="8" fill="#f2f6fa" stroke="#d0deeb"/>'+
  txt(52,221,'4 种完整实验记录：  00 → 0（灭）   |   01 → 0（灭）   |   10 → 0（灭）   |   11 → 1（亮）'),
  '双开关与小灯的输入、规则、输出对应图');
 if(kind==='bit-weights')return svg(
  txt(32,28,'以 4 位二进制 1010 为例：把值为 1 的位权相加')+
  [0,1,2,3].map(i=>{const x=65+i*155,w=[8,4,2,1][i],v=[1,0,1,0][i],on=v===1;return '<rect x="'+x+'" y="44" width="115" height="72" rx="10" fill="'+(on?'#dcecf9':'#f2f5f8')+'" stroke="'+(on?'#315d8d':'#b7c6d4')+'" stroke-width="2"/>'+txt(x+32,68,'位权 ×'+w)+'<text x="'+(x+48)+'" y="102" fill="'+(on?'#1e4672':'#7a8f9f')+'" font-size="24" font-weight="700">'+v+'</text>';}).join('')+
  '<path d="M122 116V142H432V116 M277 142V156" stroke="#315d8d" stroke-width="2.5" fill="none"/>'+
  txt(215,176,'8 + 0 + 2 + 0 = 10（十进制）')+
  '<rect x="42" y="194" width="676" height="46" rx="8" fill="#f0f5fa" stroke="#c5d6e6"/>'+
  txt(62,222,"Verilog 常量写法：  4'b1010   →   4（4根线）  |  'b（二进制）  |  1010（数值）  =  4'd10  =  4'hA"),
  '4位二进制位权8、4、2、1拆解与Verilog定宽常量写法图');
 if(kind==='four-gates')return svg(
  [['AND 与门','a & b','全 1 才亮','双保险','1,1 → 1','#e2f0ec','#5f9d8f'],
   ['OR 或门','a | b','有 1 就亮','任一报警','1,1 → 1','#e9effa','#5b80b6'],
   ['NOT 非门','~a','0/1 翻转','唱反调','1 → 0','#f3edf8','#8667a5'],
   ['XOR 异或','a ^ b','不同才亮','找不同','1,1 → 0','#fff1e6','#c97c46']].map((g,i)=>{
   const x=20+i*183;
   return '<rect x="'+x+'" y="28" width="166" height="170" rx="12" fill="'+g[5]+'" stroke="'+g[6]+'" stroke-width="2"/>'+
   '<text x="'+(x+18)+'" y="58" fill="#1d3548" font-size="16" font-weight="700">'+g[0]+'</text>'+
   txt(x+18,86,'符号：'+g[1])+txt(x+18,114,'规则：'+g[2])+txt(x+18,142,'类比：'+g[3])+
   '<rect x="'+(x+14)+'" y="156" width="138" height="30" rx="6" fill="#ffffffcc"/>'+txt(x+28,176,g[4]);
  }).join('')+
  txt(40,228,'重点对比：OR 与 XOR 在 00、01、10 完全一样，唯独在 1,1 时 OR 输出 1、XOR 输出 0'),
  '与门、或门、非门、异或门四个基本逻辑门规则与类比对比图');
 if(kind==='decoder-2to4')return svg(
  '<rect x="26" y="42" width="165" height="156" rx="10" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  txt(46,70,'输入（控制与地址）')+txt(46,104,'总开关 en = 1')+txt(46,136,'左位 a[1] = 1')+txt(46,166,'右位 a[0] = 0')+
  '<rect x="255" y="34" width="215" height="172" rx="12" fill="#e2f0ec" stroke="#5f9d8f" stroke-width="2"/>'+
  txt(298,66,'2 → 4 译码器')+txt(275,98,'二进制 10 = 编号 2')+txt(275,130,'只让 2 号灯条件成立：')+txt(272,160,'y[2] = en & a[1] & ~a[0]')+txt(275,190,'其余三盏灯全为 0')+
  '<path d="M191 98H255 M191 130H255 M191 160H255" stroke="#315d8d" stroke-width="2.5"/>'+
  [3,2,1,0].map((bit,i)=>{const y=42+i*42,on=bit===2;return '<path d="M470 '+(y+15)+'H545" stroke="'+(on?'#c05835':'#8aa1b4')+'" stroke-width="'+(on?'3.5':'2')+'"/><rect x="545" y="'+y+'" width="185" height="32" rx="7" fill="'+(on?'#fff0e2':'#f2f5f8')+'" stroke="'+(on?'#c05835':'#b8c7d4')+'" stroke-width="2"/>'+txt(560,y+21,'y['+bit+'] = '+(on?'1（亮 ★）':'0（灭）'));}).join('')+
  txt(48,234,'输出 y[3:0] = 0100：每次最多只有 1 盏灯亮，这种编码叫“独热（One-Hot）”'),
  '2到4译码器示意图：en=1、地址10时只点亮2号灯y[2]，输出0100');
 if(kind==='parallel-vs-seq')return svg(
  '<rect x="20" y="24" width="285" height="195" rx="12" fill="#fdf1ef" stroke="#d48c80" stroke-width="2"/>'+
  '<text x="42" y="54" fill="#8f3626" font-size="16" font-weight="700">✗ 软件顺序思维（误解）</text>'+
  '<rect x="58" y="74" width="205" height="40" rx="8" fill="#fff" stroke="#d48c80"/>'+txt(78,99,'第 1 步：先算 y = a & b')+
  '<path d="M160 114V140" stroke="#b55342" stroke-width="2.5"/><polygon points="160,144 154,134 166,134" fill="#b55342"/>'+
  '<rect x="58" y="144" width="205" height="40" rx="8" fill="#fff" stroke="#d48c80"/>'+txt(74,169,'第 2 步：等完再算 z = a | b')+
  txt(52,208,'硬件不是这样排队运行的！')+
  '<rect x="335" y="24" width="405" height="195" rx="12" fill="#eef6f3" stroke="#5f9d8f" stroke-width="2"/>'+
  '<text x="358" y="54" fill="#1e5e52" font-size="16" font-weight="700">✓ 硬件并行电路（真实画面）</text>'+
  '<path d="M368 112H430 M430 88H485 M430 156H485 M430 88V156 M605 88H675 M605 156H675" stroke="#177b75" stroke-width="3" fill="none"/>'+
  txt(352,102,'a, b')+txt(350,132,'分叉')+
  '<rect x="485" y="64" width="120" height="48" rx="8" fill="#fff" stroke="#177b75" stroke-width="2"/>'+txt(506,93,'AND（y）')+
  '<rect x="485" y="132" width="120" height="48" rx="8" fill="#fff" stroke="#177b75" stroke-width="2"/>'+txt(512,161,'OR（z）')+
  txt(684,93,'y')+txt(684,161,'z')+
  txt(358,208,'两块门同时通电、同时工作，交换书写顺序电路不变'),
  '软件顺序执行与硬件并行电路对比图');
 if(kind==='latch-vs-dff')return svg(
  '<rect x="270" y="24" width="190" height="192" fill="#fff1e2"/>'+
  '<path d="M270 18V218" stroke="#c05835" stroke-width="2" stroke-dasharray="5 4"/>'+
  txt(242,16,'上升沿 ↑')+txt(315,16,'高电平窗口')+
  [['clk / gate',[0,0,1,1,1,1,0,0],'#7d93a1'],
   ['输入 D',[1,1,1,1,0,0,0,0],'#315d8d'],
   ['Q 锁存器',[0,0,1,1,0,0,0,0],'#c06b35'],
   ['Q D触发器',[0,0,1,1,1,1,1,1],'#177b75']].map((r,j)=>{
   const y=62+j*44;let d='';
   r[1].forEach((v,i)=>{const x=170+i*50,z=y-(v?22:0);d+=i?'H'+x+'V'+z:'M'+x+' '+z;d+='H'+(x+50);});
   return txt(16,y-4,r[0])+'<path d="'+d+'" fill="none" stroke="'+r[2]+'" stroke-width="3"/>';
  }).join('')+
  txt(580,144,'← 高电平跟着变 0')+txt(580,188,'← 没新沿，保持 1')+
  txt(22,238,'对比：高电平中途 D 从 1 变 0 → 锁存器（看电平）立刻变 0；D 触发器（看上升沿）稳稳保持 1'),
  '高有效锁存器与上升沿D触发器在高电平期间D变化时的波形对比图');
 if(kind==='tool-flow')return svg(
  [['1. 编写源码','design.v + tb.v','RTL 设计 + 测试台','#edf3fa','#9eb6ce'],
   ['2. 编译展开','iverilog -g2012','检查语法与连接','#e2f0ec','#5f9d8f'],
   ['3. 运行仿真','vvp sim.out','按时间推进激励','#fff3e8','#d89d6a'],
   ['4. 自检核对','PASS / 波形','核对预期与实际','#eef2fb','#6e86b8']].map((b,i)=>{
   const x=20+i*184;
   return (i?'<path d="M'+(x-20)+' 115H'+x+'" stroke="#315d8d" stroke-width="2.5"/><polygon points="'+x+',115 '+(x-9)+',109 '+(x-9)+',121" fill="#315d8d"/>':'')+
   '<rect x="'+x+'" y="50" width="164" height="130" rx="12" fill="'+b[3]+'" stroke="'+b[4]+'" stroke-width="2"/>'+
   '<text x="'+(x+16)+'" y="84" fill="#1d3548" font-size="16" font-weight="700">'+b[0]+'</text>'+
   txt(x+16,118,b[1])+txt(x+16,152,b[2]);
  }).join('')+
  txt(42,222,'记住闭环：编译通过只说明语法没错，必须运行仿真并核对输出，才证明功能符合规格'),
  'RTL与测试台经过编译、运行仿真到自检核对的完整流程');
 if(kind==='four-state-bus')return svg(
  [['0 · 低电平','确定逻辑 0','正常接地/关断','#edf3fa','#5b80b6'],
   ['1 · 高电平','确定逻辑 1','正常供电/导通','#e2f0ec','#177b75'],
   ['X · 未知/冲突','未初始化或双驱动','仿真里必须警惕','#fdf1ef','#c05835'],
   ['Z · 高阻态','悬空/未驱动','三态总线常见','#f4f1fa','#7e68a8']].map((s,i)=>{
   const x=22+i*182;
   return '<rect x="'+x+'" y="34" width="166" height="156" rx="12" fill="'+s[3]+'" stroke="'+s[4]+'" stroke-width="2"/>'+
   '<text x="'+(x+16)+'" y="68" fill="#1d3548" font-size="16" font-weight="700">'+s[0]+'</text>'+
   txt(x+16,106,s[1])+txt(x+16,140,s[2]);
  }).join('')+
  txt(32,226,'注意：用 == 比较含 X/Z 的信号可能得到 X 而跳过报错；测试台自检应使用严格相等 === / !=='),
  'Verilog四态值0、1、X、Z的物理含义与工程注意事项对比图');
 if(kind==='width-trunc')return svg(
  '<rect x="26" y="34" width="320" height="158" rx="12" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  '<text x="46" y="64" fill="#1d3548" font-size="16" font-weight="700">无符号 4 位加法溢出（截断）</text>'+
  txt(46,98,"  4'b1111 (15) + 4'b0001 (1)")+
  txt(46,128,"= 5'b1_0000 (16) → 5 位完整和")+
  txt(46,162,"装回 4 位目标：丢掉最高位 1 → 0000")+
  '<rect x="382" y="34" width="352" height="158" rx="12" fill="#fff3e8" stroke="#d89d6a" stroke-width="2"/>'+
  '<text x="402" y="64" fill="#1d3548" font-size="16" font-weight="700">4 位补码（signed）位权：-8, 4, 2, 1</text>'+
  txt(402,98,"1000 = -8   |   1111 = -8+4+2+1 = -1")+
  txt(402,128,"0111 = +7   |   范围：-8 ～ +7")+
  txt(402,162,"符号扩展到 8 位：复制最高位 → 1111_1000")+
  txt(38,226,'位宽是硬件里实打实的线数：想保留进位就先把操作数扩宽，再做运算'),
  '4位无符号截断与4位补码位权及符号扩展对比图');
 if(kind==='latch-trap')return svg(
  '<rect x="22" y="28" width="340" height="182" rx="12" fill="#eef6f3" stroke="#5f9d8f" stroke-width="2"/>'+
  '<text x="42" y="58" fill="#1e5e52" font-size="16" font-weight="700">✓ 全覆盖分支 → 纯组合 MUX</text>'+
  txt(42,92,'进入 always 块先给默认值 y = 0')+
  txt(42,122,'每个 case / else 分支都明确给 y 新值')+
  txt(42,152,'所有输入组合都有去向 → 不需要记忆')+
  txt(42,184,'综合结果：干净的组合选择电路')+
  '<rect x="394" y="28" width="344" height="182" rx="12" fill="#fdf1ef" stroke="#c05835" stroke-width="2"/>'+
  '<text x="414" y="58" fill="#8f3626" font-size="16" font-weight="700">✗ 漏掉 default / else → 意外锁存器</text>'+
  txt(414,92,'当 sel 落入未写分支时：y 没被赋新值')+
  txt(414,122,'硬件只能“保持上一次的 y”')+
  txt(414,152,'为了记住旧值，工具被迫插入 Latch')+
  txt(414,184,'隐患：电平敏感透明，时序极难收敛')+
  txt(46,234,'防锁存器铁律：组合过程开头先赋默认值，并写全 default / else 分支'),
  '组合逻辑全覆盖分支生成MUX与漏分支意外推断锁存器的对比图');
 if(kind==='for-unroll')return svg(
  '<rect x="24" y="42" width="215" height="148" rx="12" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  '<text x="42" y="72" fill="#1d3548" font-size="16" font-weight="700">源码里的 for 循环</text>'+
  txt(42,106,'for (i=0; i<4; i=i+1)')+
  txt(42,136,'  y[i] = a[i] ^ b[i];')+
  txt(42,168,'循环次数必须在综合前确定')+
  '<path d="M239 116H310" stroke="#315d8d" stroke-width="3"/><polygon points="314,116 303,109 303,123" fill="#315d8d"/>'+
  txt(248,100,'展开为')+
  '<rect x="318" y="26" width="418" height="184" rx="12" fill="#e2f0ec" stroke="#5f9d8f" stroke-width="2"/>'+
  '<text x="338" y="54" fill="#1e5e52" font-size="16" font-weight="700">综合后的 4 份并行硬件（不是 4 拍！）</text>'+
  [0,1,2,3].map(i=>{const y=68+i*33;return '<rect x="342" y="'+y+'" width="370" height="26" rx="5" fill="#fff" stroke="#6aa599"/>'+txt(356,y+18,'硬件副本 #'+i+' ：  y['+i+']  =  a['+i+']  ^  b['+i+']   （同时通电）');}).join('')+
  txt(36,236,'结论：可综合 for 是帮你“批量复制硬件”的简写；要分拍串行处理，必须用计数器 + 状态机'),
  '可综合for循环在综合阶段展开为多份并行硬件电路的示意图');
 if(kind==='hierarchy-tree')return svg(
  '<rect x="245" y="24" width="270" height="58" rx="10" fill="#edf3fa" stroke="#315d8d" stroke-width="2"/>'+
  '<text x="292" y="59" fill="#1d3548" font-size="16" font-weight="700">顶层模块 top（系统外壳）</text>'+
  '<path d="M380 82V112 M155 112H605 M155 112V132 M380 112V132 M605 112V132" stroke="#315d8d" stroke-width="2.5" fill="none"/>'+
  [['u_ctrl','控制/状态机','只负责调度节奏','#e2f0ec','#5f9d8f'],
   ['u_datapath','运算/数据通路','只负责算与存','#fff3e8','#d89d6a'],
   ['u_io','接口封装','统一对外端口','#eef2fb','#6e86b8']].map((m,i)=>{
   const x=50+i*225;
   return '<rect x="'+x+'" y="132" width="210" height="74" rx="10" fill="'+m[3]+'" stroke="'+m[4]+'" stroke-width="2"/>'+
   '<text x="'+(x+18)+'" y="160" fill="#1d3548" font-size="15" font-weight="700">'+m[0]+' · '+m[1]+'</text>'+
   txt(x+18,188,m[2]);
  }).join('')+
  txt(52,234,'好工程像搭积木：每个子模块职责单一、边界清晰，顶层只用命名端口连接把它们串起来'),
  '多模块工程层次结构树示意图');
 if(kind==='shift-pulse-wave')return svg(
  [['clk',[0,1,0,1,0,1,0,1,0,1,0,1],'#8299a5'],
   ['in (按键)',[0,0,1,1,1,1,1,1,0,0,0,0],'#315d8d'],
   ['d1 (本拍)',[0,0,0,1,1,1,1,1,1,0,0,0],'#5b80b6'],
   ['d2 (上拍)',[0,0,0,0,0,1,1,1,1,1,1,0],'#7e68a8'],
   ['pulse=d1&~d2',[0,0,0,1,1,0,0,0,0,0,0,0],'#c05835']].map((r,j)=>{
   const y=46+j*39;let d='';
   r[1].forEach((v,i)=>{const x=145+i*48,z=y-(v?20:0);d+=i?'H'+x+'V'+z:'M'+x+' '+z;d+='H'+(x+48);});
   return txt(12,y-2,r[0])+'<path d="'+d+'" fill="none" stroke="'+r[2]+'" stroke-width="3"/>';
  }).join('')+
  txt(32,238,'原理：d1 记住当前拍，d2 晚一拍；只有刚变高的那一拍满足 d1=1 且 d2=0，输出正好 1 拍宽的脉冲'),
  '两级移位寄存器实现单周期上升沿检测脉冲的波形图');
 if(kind==='alu-mux')return svg(
  '<rect x="26" y="42" width="128" height="148" rx="10" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  txt(46,78,'操作数 A')+txt(46,118,'操作数 B')+txt(46,158,'控制码 op')+
  [['ADD 加法','{1\'b0,A}+{1\'b0,B}','#e2f0ec','#5f9d8f'],
   ['SUB 减法','A - B','#eef2fb','#6e86b8'],
   ['AND / OR','A & B / A | B','#fff3e8','#d89d6a']].map((u,i)=>{
   const y=38+i*56;
   return '<path d="M154 '+(y+22)+'H230 M415 '+(y+22)+'H485" stroke="#315d8d" stroke-width="2.5"/>'+
   '<rect x="230" y="'+y+'" width="185" height="44" rx="8" fill="'+u[2]+'" stroke="'+u[3]+'" stroke-width="2"/>'+
   txt(244,y+27,u[0]+' · '+u[1]);
  }).join('')+
  '<polygon points="485,36 585,68 585,162 485,194" fill="#edf3fa" stroke="#315d8d" stroke-width="2"/>'+
  txt(508,120,'MUX')+
  '<path d="M585 96H645 M585 138H645" stroke="#177b75" stroke-width="3"/>'+
  txt(652,101,'result')+txt(652,143,'carry')+
  txt(36,232,'ALU 思维：各路运算并行算好，由多路选择器按 op 选出最终结果，并用多 1 位保留进位'),
  '小型ALU并行运算单元经多路选择器输出结果与进位的结构图');
 if(kind==='moore-vs-mealy')return svg(
  '<rect x="20" y="28" width="346" height="180" rx="12" fill="#eef6f3" stroke="#5f9d8f" stroke-width="2"/>'+
  '<text x="40" y="58" fill="#1e5e52" font-size="16" font-weight="700">Moore 型状态机（稳健）</text>'+
  '<rect x="44" y="84" width="120" height="52" rx="8" fill="#fff" stroke="#5f9d8f" stroke-width="2"/>'+txt(56,115,'状态寄存器')+
  '<path d="M164 110H220" stroke="#177b75" stroke-width="2.5"/><polygon points="224,110 214,104 214,116" fill="#177b75"/>'+
  '<rect x="224" y="84" width="120" height="52" rx="8" fill="#fff" stroke="#5f9d8f" stroke-width="2"/>'+txt(244,115,'输出解码')+
  txt(40,174,'输出只看当前状态 → 沿间绝不抖动')+
  '<rect x="392" y="28" width="348" height="180" rx="12" fill="#fff3e8" stroke="#d89d6a" stroke-width="2"/>'+
  '<text x="412" y="58" fill="#8f4a1e" font-size="16" font-weight="700">Mealy 型状态机（响应快）</text>'+
  '<rect x="414" y="84" width="118" height="52" rx="8" fill="#fff" stroke="#d89d6a" stroke-width="2"/>'+txt(426,115,'状态寄存器')+
  '<path d="M532 110H592 M480 156H652V136" stroke="#c06b35" stroke-width="2.5" fill="none"/>'+
  '<rect x="592" y="84" width="126" height="52" rx="8" fill="#fff" stroke="#d89d6a" stroke-width="2"/>'+txt(612,115,'输出解码')+
  txt(412,162,'当前输入直通 ↑')+txt(412,190,'输入沿间一变，输出可能立刻跟着变')+
  txt(52,236,'工程经验：需要对外输出干净无毛刺时，常用 Moore 型或把 Mealy 输出再打一拍寄存'),
  'Moore型与Mealy型状态机输出依赖路径对比框图');
 if(kind==='sv-always-map')return svg(
  '<rect x="24" y="72" width="175" height="96" rx="12" fill="#f2f5f8" stroke="#8aa1b4" stroke-width="2"/>'+
  '<text x="48" y="108" fill="#1d3548" font-size="16" font-weight="700">Verilog 旧写法</text>'+
  txt(48,140,'统一都写 always')+
  '<path d="M199 120H255 M255 56V184 M255 56H298 M255 120H298 M255 184H298" stroke="#315d8d" stroke-width="2.5" fill="none"/>'+
  [['always_comb','明确声明：纯组合逻辑','漏赋值时工具立刻报警告','#e2f0ec','#5f9d8f'],
   ['always_ff','明确声明：边沿触发器','只允许时序逻辑与 <=','#edf3fa','#315d8d'],
   ['always_latch','明确声明：有意锁存器','把刻意锁存与笔误分开','#fff3e8','#d89d6a']].map((k,i)=>{
   const y=28+i*64;
   return '<rect x="298" y="'+y+'" width="436" height="54" rx="10" fill="'+k[3]+'" stroke="'+k[4]+'" stroke-width="2"/>'+
   '<text x="316" y="'+(y+24)+'" fill="#1d3548" font-size="15" font-weight="700">'+k[0]+'</text>'+
   txt(448,y+24,k[1])+txt(316,y+45,k[2]);
  }).join('')+
  txt(38,236,'SystemVerilog 的核心升级：把设计师的“硬件意图”直接写进关键字，让工具在编译阶段就帮你抓 Bug'),
  'Verilog统一always拆分为SystemVerilog的always_comb、always_ff、always_latch对照图');
 if(kind==='tb-loop')return svg(
  '<rect x="24" y="34" width="215" height="156" rx="12" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  '<text x="42" y="64" fill="#1d3548" font-size="16" font-weight="700">Testbench 激励端</text>'+
  txt(42,98,'• 产生时钟 clk 与复位')+txt(42,128,'• 按时间推进测试向量')+txt(42,158,'• 覆盖正常与边界情况')+
  '<rect x="292" y="54" width="176" height="116" rx="12" fill="#e2f0ec" stroke="#177b75" stroke-width="2.5"/>'+
  '<text x="326" y="96" fill="#1e5e52" font-size="17" font-weight="700">DUT 待测设计</text>'+
  txt(316,132,'你要验证的 RTL 模块')+
  '<rect x="520" y="34" width="216" height="156" rx="12" fill="#fff3e8" stroke="#d89d6a" stroke-width="2"/>'+
  '<text x="538" y="64" fill="#1d3548" font-size="16" font-weight="700">Checker 自检比对</text>'+
  txt(538,98,'• 采样 DUT 实际输出')+txt(538,128,'• 与参考预期值比对')+txt(538,158,'• 不符立刻 $fatal 报错')+
  '<path d="M239 112H292 M468 112H520" stroke="#315d8d" stroke-width="3"/><polygon points="292,112 282,106 282,118" fill="#315d8d"/><polygon points="520,112 510,106 510,118" fill="#315d8d"/>'+
  txt(48,228,'好测试台不能只靠肉眼盯波形：必须自带预期模型，改坏一行 RTL 就能自动报 FAIL'),
  'Testbench激励驱动DUT再由Checker自动比对的闭环结构图');
 if(kind==='delta-queue')return svg(
  txt(32,30,'同一仿真时刻 t（例如 t = 10ns 的上升沿）内部的分层调度顺序：')+
  [['1. Active 区域','计算右边表达式、执行阻塞赋值 =','#edf3fa','#315d8d'],
   ['2. NBA 区域','统一提交前面排队的非阻塞赋值 <=','#e2f0ec','#177b75'],
   ['3. 观察/下一 delta','组合逻辑因新值再次触发求值，直到稳定','#fff3e8','#d89d6a']].map((q,i)=>{
   const x=24+i*244;
   return (i?'<path d="M'+(x-20)+' 116H'+x+'" stroke="#315d8d" stroke-width="2.5"/><polygon points="'+x+',116 '+(x-9)+',110 '+(x-9)+',122" fill="#315d8d"/>':'')+
   '<rect x="'+x+'" y="54" width="224" height="124" rx="12" fill="'+q[2]+'" stroke="'+q[3]+'" stroke-width="2"/>'+
   '<text x="'+(x+16)+'" y="88" fill="#1d3548" font-size="16" font-weight="700">'+q[0]+'</text>'+
   txt(x+16,126,q[1].slice(0,13))+txt(x+16,154,q[1].slice(13));
  }).join('')+
  txt(26,224,'这就是为什么 <= 不会发生读写竞争：所有触发器先在 Active 读旧值，再在 NBA 统一更新'),
  '仿真器同一时刻内Active区域、NBA区域与delta循环调度顺序图');
 if(kind==='cdc-sync')return svg(
  '<rect x="20" y="34" width="160" height="148" rx="10" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  txt(42,64,'时钟域 A (clk_a)')+txt(48,112,'单比特源信号')+
  '<path d="M214 20V200" stroke="#c05835" stroke-width="2" stroke-dasharray="6 4"/>'+
  txt(186,16,'跨时钟域边界')+
  '<rect x="250" y="34" width="486" height="148" rx="10" fill="#eef6f3" stroke="#5f9d8f" stroke-width="2"/>'+
  txt(272,62,'目标时钟域 B (clk_b) · 双触发器同步链')+
  '<rect x="285" y="84" width="165" height="72" rx="8" fill="#fff3e8" stroke="#c05835" stroke-width="2"/>'+
  txt(302,114,'第 1 级 DFF')+txt(296,142,'可能短暂亚稳态')+
  '<rect x="520" y="84" width="180" height="72" rx="8" fill="#fff" stroke="#177b75" stroke-width="2"/>'+
  txt(542,114,'第 2 级 DFF')+txt(536,142,'给足一拍恢复稳定')+
  '<path d="M180 120H285 M450 120H520" stroke="#315d8d" stroke-width="3"/>'+
  txt(28,224,'重要边界：双触发器只适用于慢变单比特信号；多位总线跨域必须用格雷码指针（异步 FIFO）或握手协议'),
  '跨时钟域双触发器同步链抑制亚稳态的结构图');
 if(kind==='fifo-ring')return svg(
  '<rect x="34" y="42" width="440" height="146" rx="12" fill="#edf3fa" stroke="#9eb6ce" stroke-width="2"/>'+
  txt(54,70,'FIFO 存储阵列（例如深度 8，按环形循环复用）')+
  [0,1,2,3,4,5,6,7].map(i=>{const x=54+i*50,filled=i>=2&&i<=5;return '<rect x="'+x+'" y="90" width="44" height="52" rx="5" fill="'+(filled?'#c8e5dd':'#fff')+'" stroke="'+(filled?'#177b75':'#a8bccd')+'" stroke-width="2"/>'+txt(x+16,121,String(i));}).join('')+
  txt(148,170,'↑ rptr (读指针)')+txt(348,170,'↑ wptr (写指针)')+
  '<rect x="502" y="42" width="234" height="146" rx="12" fill="#fff3e8" stroke="#d89d6a" stroke-width="2"/>'+
  '<text x="520" y="72" fill="#1d3548" font-size="15" font-weight="700">空 / 满判定（多 1 位折叠位）</text>'+
  txt(520,106,'• 空：wptr == rptr')+
  txt(520,136,'• 满：最高位相反，低位相同')+
  txt(520,166,'• 异步 FIFO 指针转格雷码跨域')+
  txt(38,226,'核心思想：数据乖乖留在双口 RAM 里不动，只靠读/写两个指针追逐来管理先进先出'),
  'FIFO环形缓冲区读写指针与空满判定示意图');
 if(kind==='uart-frame')return svg(
  txt(24,28,'UART 8N1 一帧完整 10 位时序（以发送 0xA5 = 1010_0101 为例，低位 LSB 先发）：')+
  [['空闲',1,'#eef2f6','#7d93a1'],['起始',0,'#fdf1ef','#c05835'],['D0',1,'#e2f0ec','#177b75'],['D1',0,'#edf3fa','#315d8d'],['D2',1,'#e2f0ec','#177b75'],['D3',0,'#edf3fa','#315d8d'],['D4',0,'#edf3fa','#315d8d'],['D5',1,'#e2f0ec','#177b75'],['D6',0,'#edf3fa','#315d8d'],['D7',1,'#e2f0ec','#177b75'],['停止',1,'#fff3e8','#c06b35']].map((b,i)=>{
   const x=20+i*65;
   return '<rect x="'+x+'" y="54" width="62" height="92" rx="6" fill="'+b[2]+'" stroke="'+b[3]+'" stroke-width="2"/>'+
   '<text x="'+(x+14)+'" y="84" fill="#1d3548" font-size="14" font-weight="700">'+b[0]+'</text>'+
   '<text x="'+(x+24)+'" y="126" fill="'+b[3]+'" font-size="20" font-weight="700">'+b[1]+'</text>';
  }).join('')+
  '<path d="M85 162H147" stroke="#315d8d" stroke-width="2"/>'+txt(86,184,'每格占 CLKS_PER_BIT 拍')+
  txt(24,224,'关键设计：start=1 那一拍先把整帧 {1\'b1, data, 1\'b0} 锁进 frame，防止发送中途外部 data 变化撕裂当前字节'),
  'UART 8N1 10位帧格式示意图：空闲高、起始0、8位数据低位先发、停止1');
 if(kind==='valid-ready-hs')return svg(
  '<rect x="26" y="42" width="186" height="140" rx="12" fill="#edf3fa" stroke="#315d8d" stroke-width="2"/>'+
  '<text x="48" y="76" fill="#1d3548" font-size="16" font-weight="700">上游 Producer</text>'+
  txt(48,112,'备好数据就拉高 valid')+txt(48,144,'没握手前必须稳住 data')+
  '<rect x="546" y="42" width="186" height="140" rx="12" fill="#e2f0ec" stroke="#177b75" stroke-width="2"/>'+
  '<text x="568" y="76" fill="#1d3548" font-size="16" font-weight="700">下游 Consumer</text>'+
  txt(568,112,'能收数据就拉高 ready')+txt(568,144,'忙不过来就拉低背压')+
  '<path d="M212 78H546 M212 114H546 M546 152H212" stroke="#315d8d" stroke-width="2.5"/>'+
  '<polygon points="546,78 536,72 536,84" fill="#315d8d"/><polygon points="546,114 536,108 536,120" fill="#315d8d"/><polygon points="212,152 222,146 222,158" fill="#177b75"/>'+
  txt(325,70,'data [N-1:0]  →')+txt(336,106,'valid  →')+txt(330,174,'←  ready (背压)')+
  txt(38,224,'握手铁律：时钟上升沿 valid && ready 同时为 1 才算成交；valid=1 且 ready=0 时，上游绝不能改 data 或撤 valid'),
  'Ready/Valid双向握手机制与背压保持规则示意图');
 if(kind==='fsm')return svg('<rect x="80" y="60" width="180" height="90" rx="35" fill="#e2f0ec"/><rect x="480" y="60" width="180" height="90" rx="35" fill="#fff0e9"/><path d="M260 85H480 M480 130H260" stroke="#177b75" stroke-width="3" fill="none"/>'+txt(120,110,'IDLE / busy=0')+txt(515,110,'RUN / busy=1')+txt(290,65,'start=1 →')+txt(290,165,'← finish=1')+txt(80,220,'箭头条件决定下一状态；有效时钟沿才更新当前状态'),'IDLE和RUN两状态机，在上升沿按条件转移');
 if(kind==='gates')return svg('<rect x="280" y="35" width="160" height="65" rx="12" fill="#e2f0ec"/><rect x="280" y="125" width="160" height="65" rx="12" fill="#e9edf8"/><path d="M110 60H280 M110 80H280 M440 65H650 M110 150H280 M110 170H280 M440 155H650" stroke="#177b75" stroke-width="3"/>'+txt(60,60,'a')+txt(60,85,'b')+txt(60,150,'a')+txt(60,175,'b')+txt(330,75,'AND &')+txt(330,165,'OR |')+txt(660,70,'y')+txt(660,160,'z'),'两个并行存在的组合逻辑门');
 if(kind==='path')return svg('<path d="M180 90H295 M445 90H560" stroke="#177b75" stroke-width="4"/><rect x="50" y="50" width="130" height="80" rx="8" fill="#e2f0ec"/><rect x="295" y="50" width="150" height="80" rx="8" fill="#fff0e9"/><rect x="560" y="50" width="140" height="80" rx="8" fill="#e2f0ec"/>'+txt(65,95,'发射寄存器')+txt(320,95,'组合逻辑')+txt(575,95,'捕获寄存器')+txt(195,70,'Q →')+txt(475,70,'→ D')+txt(70,180,'tCQ(max) + tcomb(max) + tsetup ≤ T')+txt(70,220,'无时钟偏斜的简化建立模型；不是完整 STA 报告'),'寄存器到寄存器的数据路径');
 if(kind==='setup')return svg('<rect x="330" y="20" width="120" height="150" fill="#ffecdf"/><path d="M60 140H410V45H700" fill="none" stroke="#8299a5" stroke-width="3"/><path d="M60 90H190V65H620V90H700" fill="none" stroke="#177b75" stroke-width="3"/><path d="M410 15V175" stroke="#c05835" stroke-dasharray="5 4"/>'+txt(65,35,'D 在橙色窗口内必须稳定')+txt(295,197,'8ns')+txt(380,197,'10ns ↑')+txt(470,197,'11ns')+txt(330,118,'setup')+txt(420,118,'hold'),'10ns采样，setup2ns，hold1ns，稳定窗口8到11ns');
 if(kind==='reset')return waves([['clk',[0,1,0,1,0,1,0,1,0,1,0,1]],['rst_n',[1,1,1,1,0,0,0,0,1,1,1,1]],['Q 同步',[1,1,1,1,1,0,0,0,0,1,1,1]],['Q 异步',[1,1,1,1,0,0,0,0,0,1,1,1]]],'低有效复位在第5格拉低；D恒为1；同步Q等下一上升沿清零');
 if(kind==='pipeline')return waves([['clk',[0,1,0,1,0,1,0,1,0,1,0,1]],['D',[0,0,1,1,1,1,0,0,0,0,0,0]],['a',[0,0,0,1,1,1,1,0,0,0,0,0]],['b',[0,0,0,0,0,1,1,1,1,0,0,0]]],'a在上升沿采D；b同沿采旧a，因此比a晚一拍');
 if(kind==='counter')return svg(txt(45,45,'rst_n=1，en依次为 1 → 1 → 0 → 1')+'<path d="M110 105H665" stroke="#177b75" stroke-width="3"/>'+[0,1,2,2,3].map((v,i)=>'<rect x="'+(60+i*135)+'" y="75" width="85" height="65" rx="8" fill="#e2f0ec"/>'+txt(95+i*135,113,String(v))+txt(65+i*135,180,i===0?'已复位起点':'第'+i+'个沿后')).join('')+txt(65,225,'en=0 时即使有时钟沿也保持；切换使能本身不更新Q'),'计数器逐拍状态，0到1到2到2到3');
 return waves([['clk',[0,1,0,1,0,1,0,1,0,1,0,1]],['D',[0,0,1,1,1,1,0,0,0,0,1,1]],['Q',[0,0,0,1,1,1,1,0,0,0,0,1]]],'D在沿间变化，Q保持；到下一上升沿才采样更新');
}
function highlight(code){
 const tokens=/\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b(?:module|endmodule|input|output|wire|reg|logic|bit|always|always_comb|always_ff|initial|begin|end|assign|if|else|case|endcase|default|parameter|localparam|genvar|generate|endgenerate|for|integer|function|endfunction|task|endtask|automatic|typedef|enum|struct|packed|package|endpackage|interface|endinterface|modport|class|endclass|rand|constraint|property|endproperty|assert|cover|posedge|negedge|repeat)\b|\b\d+'[sS]?[bBdDhHoO][0-9a-fA-F_xXzZ?]+|\$[A-Za-z_]\w*/g;
 return code.split('\n').map((line,i)=>{
 let result='',at=0;
 for(const m of line.matchAll(tokens)){
  result+=e(line.slice(at,m.index));const t=m[0],kind=t.startsWith('//')?'comment':t.startsWith('"')?'string':/^\d/.test(t)?'number':t.startsWith('$')?'system':'keyword';
  result+='<span class="syntax-'+kind+'">'+e(t)+'</span>';at=m.index+t.length;
 }
 result+=e(line.slice(at));return '<span class="code-line" data-line="'+(i+1)+'">'+(result||' ')+'</span>';
 }).join('\n');
}
function table(trace){
 return '<div class="teaching-table hdl-trace"><table><caption>跟着例子手算一遍</caption><thead><tr>'+trace.heads.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+trace.rows.map(r=>'<tr>'+r.map(c=>'<td>'+e(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function renderParagraph(text,terms,seen){
 let html=e(text);
 if(!terms?.length)return html;
 const candidates=[];
 for(const [rawTerm,desc] of terms){
  const primary=String(rawTerm).split(/[（(/]/)[0].trim();
  if(primary.length>=2&&!seen.has(primary))candidates.push([primary,rawTerm,desc]);
 }
 candidates.sort((a,b)=>b[0].length-a[0].length);
 for(const [key,label,desc] of candidates){
  const idx=html.indexOf(e(key));
  if(idx===-1)continue;
  // Avoid replacing inside HTML tags/attributes
  const before=html.slice(0,idx);
  if(before.lastIndexOf('<')>before.lastIndexOf('>'))continue;
  seen.add(key);
  const tip=e(label+'：'+desc);
  html=before+'<abbr class="inline-term" tabindex="0" title="'+tip+'" data-tip="'+tip+'">'+e(key)+'</abbr>'+html.slice(idx+e(key).length);
 }
 return html;
}
function workedExample(example){
 if(!example)return '';
 const comparison=example.rows?table({heads:example.heads,rows:example.rows}):'';
 const prediction=example.after?'<p>'+e(example.after)+'</p><details><summary>对照这次推导</summary><p>'+e(example.derivation)+'</p></details>':'';
 return '<section class="worked-example"><h3>'+e(example.title)+'</h3>'+example.body.map(p=>'<p>'+e(p)+'</p>').join('')+comparison+prediction+'</section>';
}
function prerequisiteHtml(l,p){
 if(!l.prerequisites.length)return '<p>本课从零开始，不要求编程基础。</p>';
 return '<p>用到这些已学概念；不熟时直接回看：</p><div class="prereq-links">'+l.prerequisites.map(id=>{
 const pre=L.find(x=>x.id===id);return '<a href="'+href(id)+'">'+e(pre.title)+' <span>'+ (lessonState(p,pre).done?'已完成':'回看')+'</span></a>';
 }).join('')+'</div>';
}
function lessonHeader(l,ix,p,micro=false){
 return '<header class="lesson-header study-header"><div class="lesson-topline"><a href="#hdl">← 学习路线</a><span>'+e(STAGES[l.stage][0])+' / '+String(ix+1).padStart(2,'0')+'</span></div><h1>'+e(l.title)+'</h1><p class="study-estimate">'+(l.optional?'进阶选修':'核心主线')+' · 初读约 '+l.minutes+' 分钟，动手时间另计</p><ul class="study-goals">'+l.goals.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul>'+(micro?'':'<nav class="knowledge-points" aria-label="本课知识点">'+(l.knowledge||[]).map(k=>'<button data-jump="'+({concept:'study-concept',code:'study-code',practice:'study-practice'}[k.id])+'">'+e(k.title)+'</button>').join('')+'</nav><details class="prereq-box" open><summary>前置知识 · '+l.prerequisites.length+' 课</summary>'+prerequisiteHtml(l,p)+(l.conceptDependencies?.length?'<p>做题时会用到：</p><ul class="concept-links">'+l.conceptDependencies.map(d=>'<li>'+link(d.taughtIn,d.concept)+'</li>').join('')+'</ul>':'')+'</details>')+'</header>';
}
function courseMap(api,host){
 const p=api.progress,r=resume(p),done=core.filter(l=>lessonState(p,l).done).length;
 document.title='学习路线 · 芯路';
 host.innerHTML='<header class="course-map-header"><p class="eyebrow">芯路 / 数字 IC 学习室</p><h1>Verilog → SystemVerilog</h1><p class="course-map-intro">从真值表到可验证的 RTL，一步一步学会描述电路。</p></header>'+
 '<section class="resume-panel" aria-label="学习进度"><div><span class="eyebrow">你的核心主线</span><h2>'+ (r.viewed?(r.target.id===r.viewed.id?'接着上次，继续理解。':'沿着路线，补齐下一步。'):'从这里开始，不需要编程基础。')+'</h2><p>'+(r.viewed?'最近学习：'+link(r.viewed.id,r.viewed.title)+'<br>本次建议：'+e(r.target.title):'先看学习方法，再认识二进制和逻辑门。')+'</p><a class="primary-button" href="'+href(r.target.id)+'">'+(r.viewed?'继续学习':'开始第一课')+' <span aria-hidden="true">→</span></a></div><div class="resume-progress"><strong>'+done+'<small> / '+core.length+'</small></strong><span>核心课已记录完成</span><progress value="'+done+'" max="'+core.length+'" aria-label="核心课程完成进度"></progress><p>另有 '+L.filter(l=>l.optional).length+' 课进阶选修，按需学习。</p></div></section>'+
 '<div class="map-guide"><p><strong>按本课方式动手</strong> 可以先操作信号、逐拍观察，或在工具里完成一个工程步骤</p><a href="#hdl-orientation">第一次来？先看学习方法 ↗</a></div>'+
 '<section class="course-finder" aria-label="查找课程"><label class="search-wrap" for="hdl-search"><span aria-hidden="true">⌕</span><input id="hdl-search" type="search" placeholder="查课程、语法或术语，例如 always_ff" autocomplete="off"><span class="sr-only">搜索课程与语法</span></label><div class="course-filters" role="group" aria-label="课程范围"><button data-filter="core" aria-pressed="true">核心主线</button><button data-filter="optional" aria-pressed="false">进阶选修</button><button data-filter="all" aria-pressed="false">全部</button></div><p id="hdl-search-count" role="status"></p></section>'+
 '<div id="hdl-map">'+STAGES.map((stage,i)=>{
 const ls=L.filter(l=>l.stage===i),complete=ls.filter(l=>lessonState(p,l).done).length;
 return '<details class="course-stage" data-stage="'+i+'" '+(i===(r.next?.stage??0)?'open':'')+'><summary><span class="stage-index">'+String(i+1).padStart(2,'0')+'</span><div><h2>'+e(stage[0])+'</h2><p>'+e(stage[1])+'</p></div><span class="stage-count">'+complete+' / '+ls.length+'</span><span class="stage-chevron" aria-hidden="true">⌄</span></summary><ol class="lesson-rows">'+ls.map(l=>'<li class="lesson-row" data-optional="'+l.optional+'" data-search="'+e(l.title+' '+l.concept.join(' ')+' '+l.code+' '+l.terms.map(t=>t.join(' ')).join(' '))+'"><a href="'+href(l.id)+'"><span class="row-number">'+String(L.indexOf(l)+1).padStart(2,'0')+'</span><div><h3>'+e(l.title)+'</h3><p>'+e(l.goals.join(' · '))+'</p></div><span class="row-meta">'+(window.IC_TEXTBOOK?.labels[window.IC_TEXTBOOK.level(l,lessonState(p,l))]||'未开始')+' · '+l.minutes+'分'+'</span><span class="row-arrow" aria-hidden="true">→</span></a></li>').join('')+'</ol></details>';
 }).join('')+'</div><div id="hdl-empty" class="empty-search" hidden><h2>暂时没有匹配的课程</h2><p>试试“时钟”“数组”或切换到全部课程。</p><button id="hdl-clear" class="secondary-button">清空搜索并显示全部</button></div>'+
 '<section class="further-study"><h2>阶段 7 · 工程工具与扩展实践</h2><p>配合主线项目，继续使用原有工具课和实践模块。</p><div class="project-links"><a href="#synthesis">RTL 到门级综合 ↗</a><a href="#constraints">时钟与输入输出约束 ↗</a><a href="#dc-run">DC 与报告 ↗</a><a href="#acceptance">完整工程验收 ↗</a><a href="#bits">原版24课 ↗</a><a href="#fpga">FPGA 工程实践 ↗</a></div></section>';
 let filter='core',query='';
 const search=host.querySelector('#hdl-search');
 function apply(){
  let n=0;host.querySelectorAll('.lesson-row').forEach(row=>{
   const scope=filter==='all'||(filter==='optional')===(row.dataset.optional==='true');
   row.hidden=!scope||!row.dataset.search.toLowerCase().includes(query);if(!row.hidden)n++;
  });
  host.querySelectorAll('.course-stage').forEach(stage=>{
   stage.hidden=![...stage.querySelectorAll('.lesson-row')].some(row=>!row.hidden);
   if(query||filter==='optional')stage.open=true;
  });
  host.querySelector('#hdl-search-count').textContent=query?'找到 '+n+' 课':(filter==='core'?''+core.length+' 课核心主线，覆盖基础 RTL 与自检；每课附语法对照与练习阶梯。':filter==='optional'?''+L.filter(l=>l.optional).length+' 课进阶选修，主线完成后按需进入。':'全部 '+L.length+' 课');
  host.querySelector('#hdl-empty').hidden=n>0;
  host.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
 }
 search.oninput=()=>{query=search.value.toLowerCase().trim();apply()};
 host.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;apply()});
 host.querySelector('#hdl-clear').onclick=()=>{filter='all';query='';search.value='';apply();search.focus();};apply();
}
let readingObserver;
function render(api,id){
 readingObserver?.disconnect();readingObserver=null;
 const {progress:p,persist,refreshNav}=api;p.hdl||={};
 const host=document.querySelector('#lesson'),l=L.find(l=>href(l.id)==='#'+id);
 document.body.classList.add('hdl-mode');document.body.classList.toggle('hdl-lesson-mode',!!l);
 document.querySelector('#pathbar').innerHTML='';
 if(!l){document.body.classList.remove('reading-focus');courseMap(api,host);return;}
 const ix=L.indexOf(l),st=p.hdl[l.id]||(p.hdl[l.id]={draft:'',choice:null,passed:false,done:false,viewedAt:0});
 st.viewedAt=Date.now();persist();document.title=l.title+' · 芯路';
 if(l.id==='vectors'&&window.IC_VECTOR_LESSON){
  window.IC_VECTOR_LESSON.render({api,host,header:lessonHeader(l,ix,p,true),state:st,lesson:l});
  return;
 }
 const sections=[['study-concept','理解概念'],...(l.diagram||l.trace||l.lab?.timing?[['study-example','看图与推演']]:[]),['study-code','逐步拆代码'],['study-quiz','预测与检查'],['study-practice','独立练习']];
 const seenTerms=new Set();
 host.innerHTML=lessonHeader(l,ix,p)+'<div class="study-layout"><div class="study-article">'+
 (l.learningTier?'<p class="learning-tier">'+e(l.learningTier)+' · 可按前置提示返回基础，所有课程均可直接阅读。</p>':'')+'<section id="study-concept" class="study-section"><p class="section-number">01 / 理解概念</p><h2>'+e(l.goals[0])+'</h2>'+l.concept.map(t=>'<p>'+renderParagraph(t,l.terms,seenTerms)+'</p>').join('')+workedExample(l.workedExample)+'</section>'+
 (l.diagram||l.trace||l.lab?.timing?'<section id="study-example" class="study-section"><p class="section-number">02 / 看图与推演</p><h2>先顺着这个例子走一遍</h2>'+(l.diagram?diagram(l.diagram)+'<p class="figure-caption">图示采用理想行为模型；横向滑动可查看完整图。</p>':'')+(l.trace?table(l.trace):'')+(['sample','pipeline','counter','reset'].includes(l.diagram)?'<div id="hdl-demo" class="experiment"></div>':'')+(l.diagram==='setup'?'<div id="hdl-window" class="experiment"></div>':'')+'</section>':'')+
 '<section id="study-code" class="study-section"><p class="section-number">代码 / 逐步拆解</p><h2>把规则对应到每一段代码</h2><p class="code-context">'+e(l.context)+'</p><div class="code-workbench"><div class="code-workbench-header"><span>'+e(l.language==='text'||!/^\s*(module|package)\b/m.test(l.code)&&l.code.split('\n').every(x=>!x.trim()||x.trim().startsWith('//'))?'行为规格 / 推导说明':l.language==='terminal'?'系统终端':l.language==='systemverilog'?'SystemVerilog · .sv':'Verilog · .v')+'</span><button id="hdl-copy" class="copy-button">复制代码</button></div><pre><code>'+highlight(l.code)+'</code></pre></div><ol class="code-explanations">'+l.notes.map(t=>'<li>'+e(t)+'</li>').join('')+'</ol><aside class="common-mistake"><strong>容易误会的地方</strong><p>'+e(l.trap)+'</p></aside></section>'+
 '<section id="study-quiz" class="study-section"><p class="section-number">练习 / 先预测</p><h2>'+e(l.q)+'</h2><form id="hdl-quiz"><fieldset><legend class="sr-only">本课理解检查</legend><div class="quiz-options">'+l.options.map((o,i)=>'<label class="quiz-option"><input type="radio" name="hdl-answer" value="'+i+'" '+(st.choice===i?'checked':'')+'><span>'+e(o)+'</span></label>').join('')+'</div></fieldset><button class="secondary-button">检查答案</button><p id="hdl-feedback" class="study-feedback" role="status">'+(st.passed?'答对了。'+e(l.answer):'选好再检查，答案会附推理说明。')+'</p></form></section>'+
 '<section id="study-practice" class="study-section"><p class="section-number">练习 / 独立完成</p><h2>'+e(l.task)+'</h2><label for="hdl-draft">你的推导、代码与验证记录</label><textarea id="hdl-draft" class="exercise-input" maxlength="15000" placeholder="先独立写。实际运行过时，注明工具和结果；还没运行也可以如实记录。"></textarea><p id="hdl-save-note" class="draft-note" role="status">解答随学习进度保存。</p><details class="reference-answer"><summary>写完后展开参考与解释</summary><pre class="hdl-answer">'+e(l.solution)+'</pre></details><div class="complete-row"><button id="hdl-complete" class="primary-button"></button><p id="hdl-completion" role="status"></p></div></section>'+
 '<nav class="lesson-navigation study-bottom-nav" aria-label="前后课程">'+(ix?'<div><small>上一课</small>'+link(L[ix-1].id,L[ix-1].title)+'</div>':'<a href="#hdl">学习路线</a>')+(ix<L.length-1?'<div><small>'+(!l.optional&&L[ix+1].optional?'核心主线已结束 · 下一课为选修':'下一课')+'</small>'+link(L[ix+1].id,L[ix+1].title+' →')+'</div>':'<a href="#hdl">返回学习路线 →</a>')+'</nav>'+
 '<details class="lesson-sources"><summary>参考资料与工具说明</summary><p>网页演示不执行HDL。Verilog采用常见2001语法；SV代码需启用相应模式，高级验证支持因工具而异。</p><div class="source-links"><a href="https://docs.amd.com/r/2024.1-English/ug903-vivado-using-constraints/Multicycle-Paths" target="_blank" rel="noopener">AMD · 多周期约束与边沿关系 ↗</a><a href="https://docs.altera.com/r/docs/683323/18.1/intel-quartus-prime-standard-edition-user-guide-design-recommendations/metastability-analysis-in-the-intel-quartus-prime-software" target="_blank" rel="noopener">Altera · 亚稳态与同步链 ↗</a><a href="https://steveicarus.github.io/iverilog/usage/getting_started.html" target="_blank" rel="noopener">Icarus 官方运行指南 ↗</a><a href="https://steveicarus.github.io/iverilog/usage/installation.html" target="_blank" rel="noopener">安装文档 ↗</a><a href="https://fpga.mit.edu/6205/_static/F24/lectures/L03.pdf" target="_blank" rel="noopener">MIT · SystemVerilog 讲义 ↗</a></div></details></div>'+
 '<aside class="lesson-rail"><div class="reading-tools" aria-label="阅读设置"><button id="reading-size" aria-pressed="false">大字阅读</button><button id="reading-focus" aria-pressed="false">专注阅读</button></div><nav aria-label="本课导航"><h2>本课内容</h2>'+sections.map(([id,title])=>'<button data-jump="'+id+'">'+e(title)+'</button>').join('')+'</nav><details class="lesson-terms" open><summary>本课词条</summary><dl>'+l.terms.map(([t,v])=>'<dt>'+e(t)+'</dt><dd>'+e(v)+'</dd>').join('')+'</dl></details><a class="rail-map" href="#hdl">查看完整学习路线 ↗</a></aside></div>';
 if(['capstone','memory','fifo-project','uart-project','integration'].includes(l.id)){const kit=document.createElement('p');kit.className='project-kit-link';kit.innerHTML='<a class="secondary-button" href="/rtl-lab/rtl-projects.zip" download>下载工程：RTL、完整自检TB与运行说明 ↓</a><br><a href="/rtl-lab/README.md" target="_blank" rel="noopener">查看规格、验证范围与验收条件</a>';host.querySelector('#study-code').append(kit);}
 const draft=host.querySelector('#hdl-draft');draft.value=st.draft;window.IC_EDITING?.bind(draft);
 const focus=host.querySelector('#reading-focus'),size=host.querySelector('#reading-size');
 function settings(){
  const big=document.body.classList.contains('reading-large'),focused=document.body.classList.contains('reading-focus');
  size.setAttribute('aria-pressed',String(big));size.textContent=big?'恢复字号':'大字阅读';
  focus.setAttribute('aria-pressed',String(focused));focus.textContent=focused?'退出专注':'专注阅读';
 }
 try{document.body.classList.toggle('reading-large',localStorage.getItem('ic.reading-large')==='1')}catch{}
 settings();size.onclick=()=>{document.body.classList.toggle('reading-large');try{localStorage.setItem('ic.reading-large',document.body.classList.contains('reading-large')?'1':'0')}catch{}settings()};
 focus.onclick=()=>{document.body.classList.toggle('reading-focus');settings()};
 function syncCount(){
  refreshNav();
  const a=document.querySelector('#course-nav a[href="'+href(l.id)+'"]');if(a){a.classList.add('active');a.setAttribute('aria-current','page');a.closest('details').open=true;}
 }
 function status(){
  const ms=window.IC_TEXTBOOK_MODEL.milestones(l,st);let levels=host.querySelector('.learning-milestones');if(!levels){levels=document.createElement('details');levels.className='learning-milestones';host.querySelector('#hdl-completion').after(levels);}
  levels.innerHTML='<summary>区分学习与验证记录</summary><ul>'+[['started','已开始阅读'],['understood','基础理解题通过'],['practiced','练习已作答/自查'],['automatic','封闭题自动检查通过'],['simulation','真实仿真通过（未接入运行器）'],['board','实际板级验证（未由本站验证）']].map(([k,t])=>'<li>'+(ms[k]?'✓ ':'○ ')+t+'</li>').join('')+'</ul>'+(ms.legacy?'<p>旧版完成记录保留为自评，不升级为仿真或板级记录。</p>':'');
  const b=host.querySelector('#hdl-complete');b.textContent=st.done?'已完成 · 标为待复习':'记录练习完成（自评）';
  b.disabled=!st.done&&(!st.passed||!st.draft.trim()||!window.IC_TEXTBOOK?.canComplete(l,st));
  host.querySelector('#hdl-completion').textContent=st.done?'已保存。可以继续下一课，或回看巩固。':!st.passed?'先回答这个问题，再把推导过程写下来。':!st.draft.trim()?'检查已通过；现在写下你的解答。':window.IC_TEXTBOOK?.canComplete(l,st)?'已满足记录条件；可记录练习完成；封闭题通过不代表RTL功能已验证。':'继续完成本课练习阶梯，再记录掌握状态。';
 }
 draft.oninput=()=>{const old=st.done;st.draft=draft.value;st.done=false;persist();host.querySelector('#hdl-save-note').textContent='解答已写入本机；登录后的云端同步状态见左侧目录。';if(old)syncCount();status()};
 host.querySelector('#hdl-quiz').onchange=()=>{const old=st.done;st.choice=Number(host.querySelector('[name="hdl-answer"]:checked').value);st.passed=false;st.done=false;persist();host.querySelector('#hdl-feedback').textContent='答案已改变，再检查一次。';if(old)syncCount();status()};
 host.querySelector('#hdl-quiz').onsubmit=ev=>{ev.preventDefault();const feedback=host.querySelector('#hdl-feedback');if(st.choice===null){feedback.textContent='先选择一个答案。';return;}st.quizRevision=l.quizRevision||1;st.passed=st.choice===l.correct;feedback.textContent=(st.passed?'答对了。':'还需要想一下。')+l.answer;feedback.dataset.passed=String(st.passed);persist();status()};
 host.querySelector('#hdl-complete').onclick=()=>{st.done=!st.done;persist();syncCount();status()};
 host.querySelector('#hdl-copy').onclick=async()=>{try{await navigator.clipboard.writeText(l.code);api.toast('代码已复制')}catch{api.toast('复制受限，请选中代码手动复制')}};
 host.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const target=document.getElementById(b.dataset.jump);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true})});
 if(typeof IntersectionObserver!=='undefined'){
  readingObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){host.querySelectorAll('[data-jump]').forEach(b=>{const on=b.dataset.jump===entry.target.id;b.classList.toggle('current',on);if(on)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')})}},{rootMargin:'-80px 0px -55% 0px',threshold:0});
  sections.forEach(([id])=>readingObserver.observe(document.getElementById(id)));
 }
 attachExperiments(host,l);
 window.IC_TEXTBOOK?.enhance({...api,refreshStatus:status},l);
 status();
}
function attachExperiments(host,l){
 const demo=host.querySelector('#hdl-demo');
 if(demo){
  let d=1,a=0,b=0,en=1,rst=1,n=0,history=[];const counter=l.diagram==='counter',pipeline=l.diagram==='pipeline',reset=l.diagram==='reset';
  let asyncMode=false;
  demo.innerHTML='<div class="experiment-heading"><h3>动手观察 · 一次只推进一个边沿</h3>'+(reset?'<label>复位类型 <select id="hd-mode"><option value="sync">同步低有效</option><option value="async">异步低有效</option></select></label>':'')+'</div><div class="experiment-values"><span id="hd-input"></span><span id="hd-output"></span></div><div class="lab-controls"><button id="hd-d" class="lab-button">切换 '+(counter?'en':'D')+'</button><button id="hd-r" class="lab-button">拉低复位</button><button id="hd-step" class="primary-button">下一上升沿 ↑</button><button id="hd-reset" class="quiet-button">重新开始</button></div><p id="hd-state" role="status"></p><div class="teaching-table"><table><caption>沿后状态记录 · 最近8次</caption><thead><tr><th>沿</th><th>'+(counter?'en':'D')+'</th><th>rst_n</th><th>'+(pipeline?'a / b':'Q')+'</th></tr></thead><tbody id="hd-history"></tbody></table></div><p class="figure-caption">起点假定已复位。除“复位”课的异步选项外，模型按同步复位采样；真实电路延迟、亚稳态和复位释放约束不在此模型中。</p>';
  const $=s=>demo.querySelector(s);
  function update(message){
   $('#hd-input').textContent=(counter?'en='+en:'D='+d)+' · rst_n='+rst;
   $('#hd-output').textContent=pipeline?'a='+a+'，b='+b:'Q='+a;
   $('#hd-r').textContent=rst?'拉低复位':'释放复位';
   $('#hd-state').textContent=message||'输入已准备好。先预测沿后值，再给一个上升沿。';
   $('#hd-history').innerHTML=history.length?history.slice(-8).map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="4">尚未推进时钟；起点Q=0。</td></tr>';
  }
  $('#hd-d').onclick=()=>{if(counter)en^=1;else d^=1;update('输入已变化，未产生时钟沿；输出保持。')};
  $('#hd-r').onclick=()=>{rst^=1;if(asyncMode&&!rst){a=0;b=0;update('异步复位拉低：不用等时钟，Q立即清零（理想模型）。')}else update(rst?'复位已释放；等待下一个有效沿采样数据。':'同步复位拉低：还没有时钟沿，Q保持。')};
  $('#hd-step').onclick=()=>{const old=a;n++;if(!rst){a=0;b=0}else{a=counter?(en?(a+1)&15:a):d;b=old}history.push([n,counter?en:d,rst,pipeline?a+' / '+b:a]);update(!rst?'第'+n+'沿：复位优先，状态清零。':pipeline?'第'+n+'沿：a采D='+d+'，b采旧a='+old+'。':counter?'第'+n+'沿：'+(en?'Q加1并保留4位。':'使能为0，Q保持。'):'第'+n+'沿：Q采到D='+d+'。')};
  function restart(){d=1;en=1;rst=1;a=0;b=0;n=0;history=[];update('回到已复位起点；还没有推进时钟。')}
  $('#hd-reset').onclick=restart;
  if(reset)$('#hd-mode').onchange=ev=>{asyncMode=ev.target.value==='async';restart()};
  update();
 }
 const w=host.querySelector('#hdl-window');
 if(w){
  w.innerHTML='<h3>试一试：把数据变化放到哪里？</h3><label for="hd-change">D变化时刻 <output id="hd-time">7.0 ns</output></label><input id="hd-change" type="range" min="5" max="14" step="0.1" value="7"><div class="window-scale"><span>5ns</span><span>8ns · setup开始</span><span>10ns ↑</span><span>11ns · hold结束</span><span>14ns</span></div><div class="window-indicator" aria-hidden="true"><span class="window-band"></span><span id="hd-marker"></span><span class="window-clock"></span></div><p id="hd-result" role="status"></p>';
  const update=()=>{const t=+w.querySelector('input').value,risk=t>=8&&t<=11;w.querySelector('output').textContent=t.toFixed(1)+' ns';w.querySelector('#hd-marker').style.left=((t-5)/9*100)+'%';w.querySelector('#hd-result').textContent=risk?'变化落入示例稳定窗口：存在采样风险，不表示一定采错；边界按实际库要求判定。':'这次变化在窗口外；仍需保证8～11ns没有其他数据变化。';w.querySelector('#hd-result').dataset.risk=String(risk)};
  w.querySelector('input').oninput=update;update();
 }
}
window.IC_HDL={isRoute,render,nav,normalize,lessons:L,resume};
})();
