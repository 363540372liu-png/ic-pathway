(()=>{const data={
  "branches": {
    "hook": "",
    "hardware": "mux",
    "kind": "mux",
    "principle": [],
    "lines": {
      "3": "@(*)监听本过程读到的a、b、sel，任何一个变化都重算y。没有posedge，所以不是寄存器。",
      "4": "先给y=a，使sel=0路径也有值；这次过程不需要引用上一次y。",
      "6": "sel=1时用b覆盖本次默认a。阻塞=使本过程后续语句看见新y，但不引入一个时钟周期。"
    },
    "bug": {
      "wrong": "always @(*) begin\n if(sel) y=b;\nend",
      "why": "sel=0时y没有赋值，需要保存历史，可能推导锁存器。",
      "fix": "always @(*) begin\n y=a;\n if(sel) y=b;\nend",
      "test": "先令sel=1,b=7，再令sel=0,a=2；修正后y应随a变2，而不是保持7。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在一个二选一组合选择器中，默认先将输出 y 设为输入 a，只有当选择信号 sel 为 1 时才改选输入 b。如果此时输入 a=2、b=7、sel=0，组合输出 y 的值是多少？",
        "options": [
          "2",
          "7",
          "保持旧值"
        ],
        "correct": 0,
        "explain": "输出 y 等于 2。因为代码中先默认赋值 y = a，而当前 sel=0 时 if (sel) 条件不成立，不会执行改选 b 的分支，因此输出保持默认选中的 a（即 2）。这并不是“保持旧值”，而是明确把当前输入 a 传递到了输出。",
        "kind": "choice",
        "revision": 2,
        "objective": "读懂begin/end和if/else",
        "reviewSection": "study-concept",
        "hint": "顺着组合逻辑从上往下看：先把 y 设为默认值 a，再检查条件 if (sel) 是否成立。当前 sel=0，后面的改写会不会执行？",
        "objectiveId": "branches-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面是一个 4 位二选一多路选择器（输入 a、b 和输出 y 都是 4 位，选择端 sel 为 1 位）。它要求：默认输出 a，当 sel=1 时改输出 b。请补全下面代码中的空缺部分，写出 sel 为真时的赋值语句，让组合路径完整覆盖。",
        "template": "always @(*) begin\n y = a;\n if(sel) ___;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "y=b"
            ]
          }
        ],
        "explain": "应填写 y=b。在 always @(*) 块开头先写默认值 y = a，就已经覆盖了 sel=0 的路径；当 sel=1 时，if (sel) 分支把 y 改写为 b。这样无论 sel 是 0 还是 1，y 都有明确赋值，不会推导锁存器。",
        "objective": "为组合输出覆盖所有路径",
        "reviewSection": "study-code",
        "hint": "开头已经用 y = a 覆盖了 sel=0 的情况，空缺处位于 if (sel) 之后，只需要写出把输入 b 赋给输出 y 的阻塞赋值语句（注意模板末尾已经有分号）。",
        "objectiveId": "branches-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "这是一个设备过热组合告警模块：输入 en 表示总开关使能，hot 表示过热检测信号；输出 lamp 是运行指示灯，alarm 是过热报警器。设计要求：运行灯 lamp 始终跟随总开关 en；报警器 alarm 只有在总开关 en 和过热信号 hot 同时为 1 时才亮（为 1），其余情况都必须为 0。请直接修改下面的 always 块（不必补写外层 module），修复遗漏赋值导致的锁存器隐患。",
        "starter": "always @(*) begin\n lamp=en;\n if(en) alarm=hot;\nend",
        "accepted": [
          "always @(*) begin\n lamp=en;\n alarm=1'b0;\n if(en) alarm=hot;\nend"
        ],
        "solution": "always @(*) begin\n lamp=en;\n alarm=1'b0;\n if(en) alarm=hot;\nend",
        "explain": "原代码中 lamp 在任何情况下都会被赋值为 en，路径是完整的；但 alarm 只在 en=1 的分支里被赋值，当 en=0 时完全漏掉了赋值，综合工具会为 alarm 推导出锁存器——设备一旦在 en=1、hot=1 时触发过告警，就算把总开关 en 关掉，alarm 仍会错误地保持为 1。在块开头加上默认值 alarm = 1'b0 后，就能覆盖 en=0 的路径，保证纯组合逻辑行为。",
        "hint": "把两个输出拆开逐个检查：当总开关 en=0 时，lamp 会被赋值为 0，但此时 alarm 有没有被赋到任何值？试着在 if (en) 之前给 alarm 补上一个默认值。",
        "context": "组合告警：input wire en,hot；output reg lamp,alarm。lamp=en；alarm只有en与hot都为1才为1。只改过程。",
        "requireReason": true,
        "objective": "分别覆盖组合逻辑的每个输出路径",
        "reviewSection": "study-code",
        "objectiveId": "branches-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请实现一个带输出使能的 4 位二选一选择器：输入数据 a、b 均为 4 位，控制信号 en（总使能）和 sel（选择端）各为 1 位，输出 y 为 4 位。要求：当 en=0 时输出 y 强制为 0；当 en=1 时，sel=0 输出 a，sel=1 输出 b。请在下面模块框架中写出完整的组合 always 块，并在注释中列出 (en, sel) 全部 4 种控制组合对应的预期输出。",
        "starter": "module exercise(input wire [3:0] a,b,input wire sel,en,\n output reg [3:0] y);\n // 写完整组合过程\nendmodule",
        "solution": "always @(*) begin\n y=4'd0;\n if(en) y=sel ? b : a;\nend\n// en/sel=00、01时输出0；10选a；11选b。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module exercise(input wire [3:0] a,b,input wire sel,en,\n output reg [3:0] y);\n // 写完整组合过程\nendmodule",
        "tests": [
          "en/sel=00、01时y均0；10时y=a；11时y=b。再在固定控制下改变所选数据，输出不等待时钟。"
        ],
        "objective": "为组合输出覆盖所有路径",
        "reviewSection": "study-code",
        "hint": "为了确保所有分支都给 y 赋值、不产生锁存器，可以先在 always @(*) 开头写默认赋值 y = 4'd0，再在 if (en) 里根据 sel 选择 b 或 a；然后把 en/sel 等于 00、01、10、11 四种情况逐一核对。",
        "objectiveId": "branches-task-4",
        "explain": "在 always @(*) 开头先写 y = 4'd0，可以一次性覆盖 en=0 时的两种情况（en/sel 为 00 和 01）；当 en=1 时，再根据 sel 选择输出 a（10）或 b（11）。这样 4 种控制组合全部路径完整，且因为是纯组合逻辑，在控制信号固定时只要被选中的数据变化，输出 y 会立即跟随更新，无需等待时钟。"
      },
      {
        "type": "情境分析",
        "prompt": "在这个二选一组合选择器中，假设选择端 sel 一直保持为 1（选中输入 b），此时输入 b 的值突然从 3 变成 4，且整个过程没有时钟信号参与。在理想组合逻辑下，输出 y 会发生什么变化？",
        "options": [
          "跟随变4",
          "必须等上升沿",
          "始终3"
        ],
        "correct": 0,
        "explain": "输出 y 会立即跟随变成 4。组合多路选择器内部没有时钟和存储单元，只要当前被选中的输入端口（这里是 b）发生变化，输出就会直接反映新的输入值，不需要等待任何时钟上升沿。",
        "kind": "choice",
        "revision": 2,
        "objective": "为组合输出覆盖所有路径",
        "reviewSection": "study-concept",
        "hint": "想想这个电路是用 always @(*) 描述的组合多路选择器，还是带时钟边沿的触发器？组合逻辑的输出取决于什么时刻的输入？",
        "objectiveId": "branches-task-5"
      }
    ],
    "syntax": [],
    "lineSources": {
      "3": " always @(*) begin",
      "4": "  y = a;",
      "6": "   y = b;"
    }
  },
  "edges": {
    "hook": "",
    "hardware": "dff",
    "kind": "dff",
    "principle": [],
    "lines": {
      "1": "clk控制何时采样，d是数据，q是在过程里更新的输出reg。端口列表没有自动产生时钟源。",
      "2": "posedge clk只在0→1的有效边沿触发此过程；时钟保持高电平不会重复采样。",
      "3": "<=读取沿前d，安排随后更新q；沿后d再变不影响已采的q，要等下一个有效沿。"
    },
    "bug": {
      "wrong": "always @(*) q=d;",
      "why": "这描述跟随输入的组合关系，没有边沿采样和保存能力。",
      "fix": "always @(posedge clk) q<=d;",
      "test": "沿后令D翻转但不再给边沿；DFF的Q应保持，错误组合写法会跟随。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "对于一个上升沿触发的 D 触发器，如果在两个时钟上升沿之间，输入数据 D 的值发生了变化，但时钟 clk 此时还没有出现新的上升沿，输出 Q 会怎么表现？",
        "options": [
          "保持",
          "跟随",
          "每ns取反"
        ],
        "correct": 0,
        "explain": "输出 Q 会保持原来的值不变。上升沿触发的 D 触发器只在 clk 从 0 跳变到 1 的那一瞬间对输入 D 进行采样并更新 Q；在没有新上升沿的其余时间里，无论 D 怎么变化，Q 都会牢牢记住上一次采样到的结果。",
        "kind": "choice",
        "revision": 2,
        "objective": "指出上升沿与一个完整周期",
        "reviewSection": "study-concept",
        "hint": "区分一下“时钟处于高/低电平期间”和“时钟从 0 跳变到 1 的上升沿瞬间”：D 触发器是在电平期间一直透明，还是只在边沿瞬间采样？",
        "objectiveId": "edges-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "时钟信号 clk 处于高电平的时间可能很长，但 D 触发器的输出 q 只能在 clk 从 0 跳变到 1 的上升沿瞬间采样输入 d。请在下面事件控制列表的空缺处填入表示“上升沿”的 Verilog 关键字。",
        "template": "always @(___ clk) q <= d;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "posedge"
            ]
          }
        ],
        "explain": "应填写 posedge。always @(posedge clk) 明确告诉仿真器和综合工具：只在 clk 从 0 跳到 1 的上升沿时刻触发采样，而不是在 clk 为高电平的整个期间让 q 持续跟随 d（那样会变成电平敏感锁存器）。",
        "objective": "预测D变化后Q何时更新",
        "reviewSection": "study-code",
        "hint": "Verilog 中用两个专门的边沿关键字表示时钟跳变：下降沿是 negedge，那么表示 0 到 1 上升沿的关键字是什么？",
        "objectiveId": "edges-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一个记录按键状态的寄存器：输入 clk 是系统时钟，button 是按键输入信号，输出 saved 用于保存采样到的按键值。设计要求：每当系统时钟 clk 上升沿到来时，把当前的 button 状态存进 saved，在两个时钟上升沿之间保持不变。请直接修改下面的 always 语句，修正写反的信号。",
        "starter": "always @(posedge button) saved<=clk;",
        "accepted": [
          "always @(posedge clk) saved<=button;"
        ],
        "solution": "always @(posedge clk) saved<=button;",
        "explain": "原代码把按键 button 当成了采样时钟、把系统时钟 clk 当成了被采样数据，这样不仅记错内容，还会导致按键每次按下就误触发采样。正确写法是 always @(posedge clk) saved <= button;，由时钟 clk 的上升沿统一决定采样时刻，而被记录的数据是 button。",
        "hint": "先问自己两个问题：哪个信号负责决定“什么时候采样”？哪个信号才是“要被记住的数据”？把它们分别放回敏感列表和赋值右侧。",
        "context": "input wire clk,button；output reg saved。要求在时钟上升沿记住button，其后沿间保持。",
        "requireReason": true,
        "objective": "把采样时钟与被采数据分开",
        "reviewSection": "study-code",
        "objectiveId": "edges-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请实现一个不带复位的 1 位 D 触发器：输入为时钟 clk 和数据 d，输出为寄存器 q，要求在每个 clk 上升沿把 d 的值存入 q。请在下方模块中补全边沿触发过程，并写出预测结果：假设初始 Q=0，在第一个上升沿前 D=1、第二个上升沿前 D=0，这两个上升沿刚过去后 Q 依次是多少？",
        "starter": "module dff(input wire clk,d, output reg q);\n// 写出边沿过程\nendmodule",
        "solution": "always @(posedge clk) q <= d;\n两个沿后q为1、0。复位写法在下一课学习。",
        "kind": "implementation",
        "revision": 2,
        "interface": "clk、d为1位输入，q为1位过程变量输出；初Q=0只用于本题预测，不表示该模块能自行复位。",
        "tests": [
          "给定初Q=0，D按上升沿依次1/0，沿后Q依次1/0；沿间改D不会改变Q。"
        ],
        "objective": "预测D变化后Q何时更新",
        "reviewSection": "study-code",
        "hint": "使用 always @(posedge clk) 配合非阻塞赋值 <= 更新 q；预测输出时，只需看每个上升沿到来前那一刻稳定的 D 值是什么，不用管沿之间 D 的临时波动。",
        "objectiveId": "edges-task-4",
        "explain": "核心代码为 always @(posedge clk) q <= d;。在第一个上升沿采样到 D=1，沿后 Q 变为 1；在第二个上升沿采样到 D=0，沿后 Q 变为 0。注意这里的“初始 Q=0”仅是做题时的假设前提，不带复位的真实硬件上电初态并不保证自动为 0（复位写法会在下一课学习）。"
      },
      {
        "type": "波形分析",
        "prompt": "请观察下方的时序波形图，假设 D 触发器初始输出 Q=0。请先在 clk 波形中找出两次从 0 跳变到 1 的上升沿，再写出每次上升沿刚过去后 Q 的值（两个数字之间用逗号分隔，例如 0,1）。",
        "explain": "答案是 1,0。第 1 个上升沿前输入 D 稳定在 1，所以沿后 Q 更新为 1，并在下一个沿前一直保持为 1；第 2 个上升沿前输入 D 稳定在 0，所以沿后 Q 更新为 0。",
        "kind": "answer",
        "revision": 2,
        "wave": {
          "signals": [
            [
              "clk",
              [
                0,
                1,
                0,
                1
              ]
            ],
            [
              "D",
              [
                1,
                1,
                0,
                0
              ]
            ],
            [
              "Q",
              [
                0,
                1,
                1,
                0
              ]
            ]
          ],
          "caption": "从左向右读时钟和数据两行；D 在每个上升沿前已经稳定。",
          "answer": [
            "1,0"
          ],
          "predictSignal": "Q"
        },
        "accepted": [
          "1,0"
        ],
        "objective": "预测D变化后Q何时更新",
        "reviewSection": "study-concept",
        "hint": "从左往右看 clk：每次由低变高（0→1）就是一次上升沿。分别看看第 1 次和第 2 次上升沿到来前，数据线 D 稳定在什么电平，那就是沿后 Q 会变成的值。",
        "objectiveId": "edges-task-5"
      }
    ],
    "syntax": [],
    "lineSources": {
      "1": "module dff(input wire clk,d, output reg q);",
      "2": " always @(posedge clk) begin",
      "3": "  q <= d;"
    }
  },
  "nba": {
    "hook": "",
    "hardware": "pipeline",
    "kind": "pipeline",
    "principle": [],
    "lines": {
      "3": "a与b共享同一个上升沿，不存在先给a一个沿、再给b一个沿。",
      "4": "此沿计算d并排队给a，尚未让下一条语句读到新a；旧a=0、d=1时安排a变1。",
      "5": "此时a仍是旧0，所以b安排变0。NBA提交后a=1、b=0；下一沿b才取得1。用=先改a会改变后续读取。"
    },
    "compare": "module pipeline_sv(input logic clk,d,output logic a,b);\n always_ff @(posedge clk) begin\n  a<=d;\n  b<=a;\n end\nendmodule",
    "bug": {
      "wrong": "always @(posedge clk) begin\n a=d;\n b=a;\nend",
      "why": "=立即改变a，后面的b=a读到新值；不能再解释为两级寄存器延迟。",
      "fix": "always @(posedge clk) begin\n a<=d;\n b<=a;\nend",
      "test": "初态a=b=0，D=1。第1沿后应a=1,b=0；第2沿后b才为1。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在两级移位寄存器中，第一级 a 采样输入 D（a <= D），第二级 b 采样第一级 a（b <= a），两者使用同一个时钟上升沿。假设第 1 个上升沿到来前，旧值 a=0、输入 D=1，那么在这个上升沿刚过去后，第二级寄存器 b 采到的是哪个值？",
        "options": [
          "旧a=0",
          "新a=1",
          "随机"
        ],
        "correct": 0,
        "explain": "b 采到的是旧值 a=0。因为使用非阻塞赋值 <= 时，所有右侧表达式都在更新发生之前同时求值：a 读到沿前的 D=1，b 同时读到沿前的旧 a=0；随后两者才一起更新，于是沿后 a=1、b=0，实现了正确的一拍延迟，而不会让 D=1 在同一拍里直接穿透到 b。",
        "kind": "choice",
        "revision": 2,
        "objective": "读出同一沿各寄存器采到的旧值",
        "reviewSection": "study-concept",
        "hint": "回忆非阻塞赋值 <= 的两步执行机制：在同一个时钟沿到来时，所有语句会先一起读取右侧的“沿前旧值”，然后再统一更新左侧。此时 b <= a 右侧读到的 a 是哪一个？",
        "objectiveId": "nba-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "这是一个两级串行移位寄存器，初始状态 a=0、b=0。要求当第 1 个时钟上升沿输入 d=1 时，沿后结果必须是 a=1、b=0，等到第 2 个上升沿时 b 才变成 1（不能在同一拍里直接穿透）。请在下面代码的空缺处填入正确的赋值符号。",
        "template": "always @(posedge clk) begin\n a ___ d;\n b <= a;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "<="
            ]
          }
        ],
        "explain": "应填写 <=。时序逻辑中使用非阻塞赋值 <= 时，所有右侧表达式都会先读取沿前的旧值再统一更新左侧：第 1 个沿上 a 拿到 d=1，而 b 拿到的是更新前的旧 a=0；到了第 2 个沿，b 才会拿到上一拍更新好的 a=1，从而构成标准的两级移位寄存器。",
        "objective": "区分=和<=在例子中的结果",
        "reviewSection": "study-code",
        "hint": "如果第一行写成阻塞赋值 =，a 会立刻变成 d，紧接着第二行 b <= a 就会读到刚改过的新 a，导致一拍穿透。要让 b 读到沿前的旧 a，第一行必须用什么赋值符号？",
        "objectiveId": "nba-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一个 3 位移位寄存器：输入 clk 为时钟，d 为 1 位串行输入数据，输出 stages[2:0] 保存三级移位结果。设计要求数据从低位向高位移动：每个上升沿把新输入 d 移入最低位 stages[0]，原来的 stages[0] 移到 stages[1]，原来的 stages[1] 移到最高位 stages[2]。请直接修改下面的 always 语句，修正写反的拼接方向。",
        "starter": "always @(posedge clk) stages<={d,stages[2:1]};",
        "accepted": [
          "always @(posedge clk) stages<={stages[1:0],d};"
        ],
        "solution": "always @(posedge clk) stages<={stages[1:0],d};",
        "explain": "原代码 {d, stages[2:1]} 把新数据 d 放到了最高位 stages[2]，方向正好写反（变成了右移）。改为 {stages[1:0], d} 后，新输入 d 进入最低位 stages[0]，旧的 [1:0] 左移到 [2:1]；从 000 开始连续输入 d=1 时，前三个沿后依次得到 001、011、111，完全符合规格。",
        "hint": "先只追踪第 1 个上升沿：假设 stages 初始为 3'b000，输入 d=1。按规格要求，沿后应该变成 3'b001（d 在最右边最低位）；而当前代码把 d 拼在了大括号最左边，沿后会变成什么？",
        "context": "input wire clk,d；output reg [2:0] stages。移位方向为d进bit0，旧bit0进bit1，旧bit1进bit2。",
        "requireReason": true,
        "objective": "用旧寄存器位实现正确移位方向",
        "reviewSection": "study-code",
        "objectiveId": "nba-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请将两级移位寄存器扩展成三级（输出依次为 a、b、c），三级共用同一个上升沿时钟 clk，不带复位，数据按 d → a → b → c 逐拍传递且不能同沿穿透。请在下面模块中写出完整的 RTL 代码，并在注释中列出预测结果：假定初始 a=b=c=0，输入 d 在首个沿前变为 1 并一直保持，前三个上升沿之后 (a, b, c) 依次是什么？",
        "starter": "module exercise(input wire clk,d,output reg a,b,c);\n// 增加一级，不能让新值同沿穿透\nendmodule",
        "solution": "always @(posedge clk) begin a<=d; b<=a; c<=b; end\n已知初态0且D保持1，前三沿依次100、110、111。无复位时真实初态不由此片段保证。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module exercise(input wire clk,d,output reg a,b,c);\n// 增加一级，不能让新值同沿穿透\nendmodule",
        "tests": [
          "假定a=b=c=0，D保持1；前三个上升沿后a/b/c依次100、110、111；沿间Q保持。初态只是本题预测条件，不代表无复位模块会自行清0。"
        ],
        "objective": "区分=和<=在例子中的结果",
        "reviewSection": "study-code",
        "hint": "在同一个 always @(posedge clk) 块里，对 a、b、c 全部使用非阻塞赋值 <=，确保每一级都只采样前一级在沿前的旧值；再逐拍写出第 1、2、3 个上升沿后 (a, b, c) 的值。",
        "objectiveId": "nba-task-4",
        "explain": "使用 always @(posedge clk) begin a <= d; b <= a; c <= b; end 后，每个沿上三级同时采样沿前旧值：第 1 沿后 (a,b,c) 为 100，第 2 沿后为 110，第 3 沿后为 111。注意“初态全 0”仅是本题预测的已知假设，不带复位端口的电路在实际硬件中无法自动清零。"
      },
      {
        "type": "波形分析",
        "prompt": "请观察下方两级移位寄存器的波形图（a <= D，b <= a），初始状态 a=0、b=0。在每个时钟上升沿，第二级输出 b 会采样沿前那一刻的 a。请按顺序写出图中三个时钟上升沿刚过去后 b 的值（用逗号分隔，例如 0,1,1）。",
        "explain": "答案是 0,1,0。由于采用非阻塞赋值，b 总是比 a 晚一拍更新：第 1 个上升沿前旧 a=0，所以沿后 b=0；第 2 个上升沿前旧 a=1，所以沿后 b=1；第 3 个上升沿前旧 a=0，所以沿后 b=0。",
        "kind": "answer",
        "revision": 2,
        "wave": {
          "signals": [
            [
              "clk",
              [
                0,
                1,
                0,
                1,
                0,
                1
              ]
            ],
            [
              "D",
              [
                1,
                1,
                0,
                0,
                1,
                1
              ]
            ],
            [
              "a",
              [
                0,
                1,
                1,
                0,
                0,
                1
              ]
            ],
            [
              "b",
              [
                0,
                0,
                0,
                1,
                1,
                0
              ]
            ]
          ],
          "caption": "D 是第一级输入，a 是第一级输出，b 是第二级输出。",
          "answer": [
            "0,1,0"
          ],
          "predictSignal": "b"
        },
        "accepted": [
          "0,1,0"
        ],
        "objective": "区分=和<=在例子中的结果",
        "reviewSection": "study-concept",
        "hint": "先找到 clk 的 3 次上升沿位置，每次都看“沿到来前一瞬间”信号 a 的值，而不是沿之后刚刚变成的新 a：第 1 沿前 a=0，第 2 沿前 a=1，第 3 沿前 a 是多少？",
        "objectiveId": "nba-task-5"
      }
    ],
    "syntax": [],
    "prediction": {
      "question": "沿前a=1、b=0、d=0。给一个上升沿后，a和b分别是多少？",
      "answer": "a=0、b=1。a取本沿d=0，b取沿前a=1，不取正在安排的新a。"
    },
    "lineSources": {
      "3": " always @(posedge clk) begin",
      "4": "  a <= d;",
      "5": "  b <= a;"
    }
  },
  "counter": {
    "hook": "",
    "hardware": "counter",
    "kind": "counter",
    "principle": [],
    "lines": {
      "2": "q是4位，能保留0到15。加法若产生第5位，写回q时会截去。",
      "4": "低有效同步复位优先，无论en和旧q为何，在此上升沿后得到0。",
      "5": "右侧q是沿前值；en=1时新q为旧q+1，en=0时保持。旧15加1只留4位成为0，反馈形成计数。"
    },
    "compare": "module counter_sv_demo(input logic clk,rst_n,en,output logic [3:0] q);\n always_ff @(posedge clk) begin\n  if(!rst_n) q<='0;\n  else if(en) q<=q+4'd1;\n end\nendmodule",
    "bug": {
      "wrong": "always @(posedge clk) begin\n if(!rst_n) q<=0;\n if(en) q<=q+1;\nend",
      "why": "两个独立if都可能安排对q的更新。同一过程同一沿多次非阻塞赋值时，最后执行的那次可覆盖前面的复位意图。",
      "fix": "always @(posedge clk) begin\n if(!rst_n) q<=4'd0;\n else if(en) q<=q+4'd1;\nend",
      "test": "复位有效且en=1、沿前q=7，正确结果0。错误写法可能提交8。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在一个带低有效同步复位（rst_n）和计数使能（en）的计数器中，如果某个时钟上升沿到来时，复位无效（rst_n=1）且使能关闭（en=0），那么沿后计数器输出 Q 会发生什么变化？",
        "options": [
          "保持",
          "加1",
          "清0"
        ],
        "correct": 0,
        "explain": "输出 Q 会保持原值不变。此时 rst_n=1 表示不复位，en=0 表示暂停计数，代码没有给寄存器安排新的值；在时钟边沿触发的寄存器中，未进入赋值分支意味着保留当前存储的值（这正是寄存器的“保持”能力，不同于组合逻辑的锁存器隐患）。",
        "kind": "choice",
        "revision": 2,
        "objective": "从自然语言规格写完整RTL",
        "reviewSection": "study-concept",
        "hint": "先检查复位条件 !rst_n 是否成立，再检查使能条件 en 是否成立。如果两个分支都不满足，时序寄存器在时钟沿后会自动清零，还是维持原来的值？",
        "objectiveId": "counter-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面是一个 4 位同步计数器（q 为 4 位寄存器，rst_n 为低有效同步复位，en 为计数使能）。当复位无效且 en=1 时，每个时钟上升沿计数器加 1，计到 15 后自然回绕到 0。请在下面空缺处填入使用沿前旧值 q 计算下一拍计数值的表达式。",
        "template": "always @(posedge clk) begin\n if(!rst_n) q<=4'd0;\n else if(en) q<=___;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "q+4'd1",
              "q+1"
            ]
          }
        ],
        "explain": "应填写 q+4'd1（或 q+1）。在时钟上升沿时，右侧先读取沿前的旧 q 并加 1，再通过非阻塞赋值更新 q；当 q=4'd15 时，15+1 的 4 位截断结果自然就是 4'd0，刚好实现 0 到 15 的循环回绕。",
        "objective": "预测复位、暂停和回绕",
        "reviewSection": "study-code",
        "hint": "4 位无符号数最大是 15（二进制 1111），对它直接加 1 后进位会自动截断回到 0000，无需额外写判断。只需写出“旧值 q 加 1”的表达式即可。",
        "objectiveId": "counter-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一个 3 位模 6 计数器：输入 clk 为时钟，rst_n 为低有效同步复位，en 为计数使能，输出 q[2:0] 为当前计数值。规格要求循环序列为 0→1→2→3→4→5→0（共 6 个状态），且 en=0 时保持不变。请直接修改下面的 always 块，修复计数范围多出一个状态的 Bug。",
        "starter": "always @(posedge clk) begin\n if(!rst_n) q<=0;\n else if(en) begin\n  if(q==3'd6) q<=0;\n  else q<=q+3'd1;\n end\nend",
        "accepted": [
          "always @(posedge clk) begin\n if(!rst_n) q<=0;\n else if(en) begin\n  if(q==3'd5) q<=0;\n  else q<=q+3'd1;\n end\nend"
        ],
        "solution": "always @(posedge clk) begin\n if(!rst_n) q<=0;\n else if(en) begin\n  if(q==3'd5) q<=0;\n  else q<=q+3'd1;\n end\nend",
        "explain": "条件判断比较的是“时钟沿到来前的旧 q”。原代码写成 q == 3'd6 时，当旧 q=5 会走 else 分支变成 6，导致出现 0、1、2、3、4、5、6 共 7 个状态（变成了模 7 计数器）。把判断条件改为 q == 3'd5 后，旧 q=5 的下一拍就会正确回到 0，刚好是 0 到 5 的模 6 计数。",
        "hint": "把沿前旧值 q=5 代入当前代码的 if 判断：5 等于 6 吗？如果不等于，下一拍 q 会变成多少？要让 5 的下一拍直接回到 0，比较的终值应该改成几？",
        "context": "input wire clk,rst_n,en；output reg [2:0] q。模6计数：0→1→…→5→0，en=0保持。",
        "requireReason": true,
        "objective": "在模6终值处回绕且保留使能",
        "reviewSection": "study-code",
        "objectiveId": "counter-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请实现一个 3 位同步计数器（输入 clk 为时钟，rst_n 为低有效同步复位，en 为计数使能，输出 q 为 3 位计数值），要求复位优先级高于使能，en=0 时保持，en=1 时加 1 并在 7 之后回绕到 0。请在下面模块中写出完整的时序过程，并用注释列出 4 种关键测试场景的预期结果：同步复位清零、en=0 保持、7→0 回绕、以及 rst_n=0 与 en=1 同时有效时的行为。",
        "starter": "module exercise(input wire clk,rst_n,en,output reg [2:0] q);\n // 实现并列出测试步骤\nendmodule",
        "solution": "always @(posedge clk) begin\n if(!rst_n) q<=3'd0;\n else if(en) q<=q+3'd1;\nend\n// 复位沿0；en=1计数；en=0保持；7+1截为0；rst_n=0,en=1仍为0。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module exercise(input wire clk,rst_n,en,output reg [2:0] q);\n // 实现并列出测试步骤\nendmodule",
        "tests": [
          "3位Q=7且en=1时下一沿为0；en=0保持；rst_n=0与en=1同时有效时应清0。"
        ],
        "objective": "预测复位、暂停和回绕",
        "reviewSection": "study-code",
        "hint": "所有对 q 的赋值必须放在同一个 always @(posedge clk) 块中，先写 if (!rst_n) 确保复位优先，再写 else if (en) 实现加 1；3 位无符号数 7 加 1 会自动截断回 0。",
        "objectiveId": "counter-task-4",
        "explain": "在同一个 always @(posedge clk) 块中，if (!rst_n) q <= 3'd0 放在最前面，因此即使 rst_n=0 和 en=1 同时出现，也会优先清零；当 rst_n=1 且 en=1 时，q <= q + 3'd1，在 q=3'd7 时加 1 截断为 3'd0 完成回绕；当 en=0 时不赋值，寄存器自然保持原值。切忌另开一个 always 块写复位，否则会造成多驱动冲突。"
      },
      {
        "type": "波形分析",
        "prompt": "请观察下方计数器的波形图：假设初始计数值 Q=0，复位信号始终无效。在每个时钟上升沿，当使能 en=1 时计数器加 1，当 en=0 时保持不变。请按顺序写出图中三个上升沿刚过去后 Q 的值（用逗号分隔，例如 1,2,3）。",
        "explain": "答案是 1,1,2。第 1 个上升沿采样到 en=1，Q 从 0 加 1 变为 1；第 2 个上升沿采样到 en=0，计数暂停，Q 保持为 1；第 3 个上升沿采样到 en=1，Q 在 1 的基础上加 1 变为 2。",
        "kind": "answer",
        "revision": 2,
        "wave": {
          "signals": [
            [
              "clk",
              [
                0,
                1,
                0,
                1,
                0,
                1
              ]
            ],
            [
              "en",
              [
                1,
                1,
                0,
                0,
                1,
                1
              ]
            ],
            [
              "Q",
              [
                0,
                1,
                1,
                1,
                1,
                2
              ]
            ]
          ],
          "caption": "每个上升沿，en=1 时加一，en=0 时保持。",
          "answer": [
            "1,1,2"
          ],
          "predictSignal": "Q"
        },
        "accepted": [
          "1,1,2"
        ],
        "objective": "预测复位、暂停和回绕",
        "reviewSection": "study-concept",
        "hint": "逐拍核对每个时钟上升沿前 en 的电平：第 1 沿前 en=1，Q 从 0 加 1 变成 1；第 2 沿前 en=0，Q 应该怎么变？第 3 沿前 en 又变回 1，在此基础上再加 1 是多少？",
        "objectiveId": "counter-task-5"
      }
    ],
    "syntax": [],
    "prediction": {
      "question": "旧q=15，rst_n=1，en=0。再来一个上升沿，q是0还是15？",
      "answer": "仍是15。自然回绕只有在允许加一时发生，不能跳过en条件。"
    },
    "lineSources": {
      "2": " output reg [3:0] q);",
      "4": "  if (!rst_n) q <= 4'd0;",
      "5": "  else if (en) q <= q + 4'd1;"
    }
  },
  "fsm": {
    "hook": "",
    "hardware": "fsm",
    "kind": "fsm",
    "principle": [],
    "lines": {
      "6": "先令next_state等于当前state。没有转移条件时，下一沿应继续原状态，不需要保存旧next_state。",
      "8": "仅当当前为IDLE且start=1，组合候选值才变RUN；state尚未更新。",
      "9": "RUN必须等finish才返回IDLE。start在RUN中不影响这条转移。",
      "15": "有效沿把已算好的next_state装入state，状态寄存器在沿间保持。",
      "17": "busy只由当前state译码；IDLE中start刚拉高但还没时钟时，busy仍为0。"
    },
    "bug": {
      "wrong": "assign busy=(next_state==RUN);",
      "why": "输出改为依赖组合候选状态，start可能在沿前使busy置1，违反本课Moore规格。",
      "fix": "assign busy=(state==RUN);",
      "test": "在IDLE时把start拉高但不给时钟；busy应仍为0。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在一个两段式有限状态机中，当前状态 state 为 IDLE，转移规则是 IDLE 收到启动信号 start=1 后进入 RUN。如果此时输入 start 刚刚变成 1，但还没有等到下一个时钟上升沿，那么此刻的当前状态 state 是什么？",
        "options": [
          "IDLE",
          "RUN",
          "DONE"
        ],
        "correct": 0,
        "explain": "当前状态 state 仍然是 IDLE。start=1 会让组合逻辑立刻把 next_state 算成 RUN，但 state 是由时钟上升沿触发的寄存器，在新的上升沿到来之前，state 不会提前跳转，依然保持 IDLE。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分state与next_state",
        "reviewSection": "study-concept",
        "hint": "把组合逻辑算出的“下一状态 next_state”和寄存器保存的“当前状态 state”分开看：输入 start=1 会立刻改变哪一个？哪一个必须等时钟上升沿到来才会更新？",
        "objectiveId": "fsm-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面是一个两状态有限状态机的下一状态组合逻辑：在 IDLE 状态等待 start=1 跳转到 RUN，在 RUN 状态等待 finish=1 回到 IDLE；如果当前没有满足转移条件，状态机必须继续停留在当前状态。请在下面代码开头空缺处补上默认赋值语句，既实现未触发时保持当前状态，又避免推导锁存器。",
        "template": "always @(*) begin\n ___;\n case(state)\n IDLE:if(start)next_state=RUN;\n RUN:if(finish)next_state=IDLE;\n default:next_state=IDLE;\n endcase\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "next_state=state"
            ]
          }
        ],
        "explain": "应填写 next_state=state。在组合块开头先默认让 next_state 等于当前 state，就能一次性覆盖所有“转移条件不满足时保持原状态”的路径，既让 case 写法简洁，又保证 next_state 在任何分支下都有明确赋值、不会产生锁存器。",
        "objective": "按转移表预测沿后状态",
        "reviewSection": "study-code",
        "hint": "当 case 中的 if 条件都不成立时，我们希望“下一状态 next_state”等于“当前状态 state”。请在块开头用阻塞赋值写出这个默认规则（模板末尾已有分号）。",
        "objectiveId": "fsm-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一个两状态控制器的下一状态组合块（已声明状态常量 IDLE=0、RUN=1，寄存器 state 与 next_state，以及输入控制信号 start 启动、finish 完成）。设计要求：进入 RUN 状态后，必须一直等到 finish=1 才能返回 IDLE，在 finish=0 期间要继续保持在 RUN。请直接修改下面的 always 块，修复 RUN 状态提前退出的 Bug。",
        "starter": "always @(*) begin\n next_state=state;\n case(state)\n  IDLE: if(start) next_state=RUN;\n  RUN: next_state=IDLE;\n  default: next_state=IDLE;\n endcase\nend",
        "accepted": [
          "always @(*) begin\n next_state=state;\n case(state)\n  IDLE: if(start) next_state=RUN;\n  RUN: if(finish) next_state=IDLE;\n  default: next_state=IDLE;\n endcase\nend"
        ],
        "solution": "always @(*) begin\n next_state=state;\n case(state)\n  IDLE: if(start) next_state=RUN;\n  RUN: if(finish) next_state=IDLE;\n  default: next_state=IDLE;\n endcase\nend",
        "explain": "原代码的 RUN 分支无条件写成了 next_state = IDLE，导致状态机只要进入 RUN，下一拍不管 finish 是否为 1 都会立刻退回 IDLE，只能运行一拍。改为 RUN: if (finish) next_state = IDLE; 后，当 finish=0 时不进入该分支，自动沿用开头的默认值 next_state = state，从而稳稳保持在 RUN 状态直到任务完成。",
        "hint": "看看 case 中的 RUN 分支：假设当前处于 RUN 且 finish=0，原代码会直接把 next_state 改成什么？怎样加上条件判断，让 finish=0 时沿用开头的默认赋值 next_state = state？",
        "context": "已声明IDLE=0,RUN=1，reg state,next_state；input wire start,finish。RUN必须等finish才退出。",
        "requireReason": true,
        "objective": "让运行状态在完成条件前保持",
        "reviewSection": "study-code",
        "objectiveId": "fsm-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请将两状态机扩展为三状态（IDLE、RUN、DONE）：复位后进入 IDLE；在 IDLE 收到 start=1 进入 RUN；在 RUN 收到 finish=1 进入 DONE；进入 DONE 后下一拍无条件回到 IDLE；未满足转移条件时保持当前状态。同时增加完成指示输出 done，仅在处于 DONE 状态时为 1。请先写出状态转移表，再写出完整的两段式 RTL（包含 next_state 组合块、state 时序块以及 done 输出逻辑）。",
        "starter": "// 先列IDLE/RUN/DONE转移表\n// 再写next_state组合块、state时序块和done输出",
        "solution": "IDLE+start→RUN；RUN+finish→DONE；DONE→IDLE；其余保持。组合块给默认值，时序块复位IDLE，assign done=(state==DONE)。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 先列IDLE/RUN/DONE转移表\n// 再写next_state组合块、state时序块和done输出",
        "tests": [
          "复位IDLE；start沿后RUN；finish沿后DONE且done=1；再下一沿IDLE且done=0；未命中条件保持。"
        ],
        "objective": "按转移表预测沿后状态",
        "reviewSection": "study-code",
        "hint": "拆成三小步来写：第一步列清 IDLE、RUN、DONE 三个状态的跳转条件；第二步在组合 always @(*) 块开头写 next_state = state，再用 case 写三个分支；第三步在时序块里复位到 IDLE 并用非阻塞赋值更新 state，最后用连续赋值把 done 与 DONE 状态绑定。",
        "objectiveId": "fsm-task-4",
        "explain": "标准两段式结构将“组合算下一状态”与“时序寄存当前状态”清晰分离：组合块开头设默认 next_state = state，并按 IDLE+start→RUN、RUN+finish→DONE、DONE→IDLE 编写 case；时序块在复位时置为 IDLE，其余时钟沿执行 state <= next_state；输出 done 直接由当前状态译码 assign done = (state == DONE)，确保恰好在 DONE 那一拍拉高为 1。"
      },
      {
        "type": "情境分析",
        "prompt": "对于一个两状态有限状态机（IDLE 遇 start=1 转 RUN，RUN 遇 finish=1 转 IDLE），假设初始当前状态 state 为 IDLE。在第 1 个时钟上升沿到来前 start=1，在第 2 个时钟上升沿到来前 finish=1。请问这两个时钟上升沿刚过去后，state 依次是什么？",
        "options": [
          "RUN,IDLE",
          "IDLE,RUN",
          "RUN,RUN"
        ],
        "correct": 0,
        "explain": "依次是 RUN,IDLE。第 1 个上升沿前 state=IDLE 且 start=1，此时 next_state=RUN，沿后 state 更新为 RUN；第 2 个上升沿前 state=RUN 且 finish=1，此时 next_state=IDLE，沿后 state 更新回 IDLE。每次时钟沿只把当时的 next_state 采样存入 state。",
        "kind": "choice",
        "revision": 2,
        "objective": "按转移表预测沿后状态",
        "reviewSection": "study-concept",
        "hint": "逐拍追踪：第 1 个沿前 state=IDLE 且 start=1，组合逻辑算出的 next_state 是什么？沿后 state 就更新成它；接着以此作为第 2 个沿前的 state，再结合 finish=1 算出第 2 沿后的 state。",
        "objectiveId": "fsm-task-5"
      }
    ],
    "syntax": [],
    "prediction": {
      "question": "当前IDLE，start已变1但还没时钟沿，next与busy分别为何？",
      "answer": "next=RUN，但state仍IDLE，所以busy=0。给时钟后才装入新状态。"
    },
    "lineSources": {
      "6": "  next_state = state;",
      "8": "   IDLE: if(start) next_state = RUN;",
      "9": "   RUN: if(finish) next_state = IDLE;",
      "15": "  else state <= next_state;",
      "17": " assign busy = (state == RUN);"
    }
  },
  "sv-always": {
    "hook": "",
    "hardware": "dff",
    "kind": "enabled",
    "principle": [],
    "lines": {
      "4": "always_comb表达组合意图，并自动处理读取敏感性和初次执行；它不能替你补漏赋值。",
      "5": "en=1候选输入是d，否则是当前q，形成寄存器前的使能MUX，而非next_q自身的锁存。",
      "7": "always_ff声明沿触发存储意图，q不应再由其他过程驱动。",
      "9": "q在非复位沿装入next_q；即使组合next_q沿间改变，q仍等边沿。"
    },
    "compare": "module enabled_ff_v(input wire clk,rst_n,en,d,output reg q);\n reg next_q;\n always @(*) next_q=en ? d : q;\n always @(posedge clk) begin\n  if(!rst_n) q<=1'b0;\n  else q<=next_q;\n end\nendmodule",
    "bug": {
      "wrong": "always_comb if(en) next_q=d;",
      "why": "en=0没有赋值，要求保存next_q，违背纯组合意图；关键字不会自动补全逻辑。",
      "fix": "always_comb next_q=en ? d : q;",
      "test": "en=0时next_q应明确等于q，且lint/综合不应报告意外锁存器。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在 SystemVerilog 中，如果把一个信号声明为 logic next_q，这是否意味着它在硬件中一定会被综合成寄存器（触发器）？",
        "options": [
          "不，取决于赋值行为",
          "是",
          "一定是网络解析器"
        ],
        "correct": 0,
        "explain": "不是，硬件结构取决于它的赋值行为而不是 logic 类型本身。SystemVerilog 引入 logic 是为了统一替代大多数场景下的 wire 和 reg，避免初学者把 reg 误解成“一定是寄存器”；放在 always_comb 或 assign 中被完整赋值的 logic 会综合成纯组合连线，放在 always_ff 中由时钟沿驱动的 logic 才会综合成寄存器。",
        "kind": "choice",
        "revision": 2,
        "objective": "用always_comb/always_ff表达电路意图",
        "reviewSection": "study-concept",
        "hint": "回想 Verilog 里的 reg 关键字和 SystemVerilog 里的 logic 关键字：决定硬件长成“导线（组合逻辑）”还是“触发器（时序逻辑）”的，是变量的类型声明，还是它所在的 always 块写法？",
        "objectiveId": "sv-always-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "假设下一状态信号 next_q 已经由完整的组合逻辑算好，下面这个过程块负责在时钟上升沿把 next_q 存入寄存器 q（低有效同步复位）。请在空缺处填入 SystemVerilog 中专门用于明确表达“边沿触发寄存器”意图的关键字。",
        "template": "___ @(posedge clk) begin\n if(!rst_n) q<=0; else q<=next_q;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "always_ff"
            ]
          }
        ],
        "explain": "应填写 always_ff。SystemVerilog 的 always_ff 明确向综合工具和阅读者声明“这里要生成边沿触发器”，工具还会自动检查块内是否符合触发器规范（例如防止误写成电平敏感或与其他块多驱动同一变量）。",
        "objective": "把熟悉的Verilog迁移到SV",
        "reviewSection": "study-code",
        "hint": "SystemVerilog 把原来的通用 always 细分为表达不同电路意图的关键字：组合逻辑用 always_comb，锁存器用 always_latch，那么专门表示触发器（flip-flop）的关键字是什么？",
        "objectiveId": "sv-always-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一个异或组合逻辑：输入为 logic a 和 b，输出为 logic y，运行时 a 和 b 都可能随时变化。当前代码沿用了旧式 Verilog 的手动敏感列表，存在遗漏输入的仿真 Bug。请直接修改下面这行代码，将其迁移为 SystemVerilog 的组合意图过程块。",
        "starter": "always @(a) y=a^b;",
        "accepted": [
          "always_comb y=a^b;"
        ],
        "solution": "always_comb y=a^b;",
        "explain": "原代码的敏感列表 @(a) 漏掉了输入 b，导致仿真时只要 a 不变、单独改变 b，过程块就不会重新执行，输出 y 会停留在陈旧的错误值上。迁移为 always_comb y = a ^ b; 后，SystemVerilog 会根据块内读取的所有信号自动推导完整敏感列表（包含 a 和 b），同时明确表达组合逻辑意图。",
        "hint": "试想一下：如果输入 a 保持 0 不变，只有输入 b 从 0 变成 1，原来的 always @(a) 会被触发重新计算 y 吗？把整个 always @(a) 换成 SystemVerilog 中自动推导敏感列表的组合过程关键字。",
        "context": "input logic a,b；output logic y。两个输入都可能变化，迁移成SystemVerilog组合意图过程。",
        "requireReason": true,
        "objective": "修复遗漏输入敏感性的组合仿真",
        "reviewSection": "study-code",
        "objectiveId": "sv-always-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请将之前的 4 位同步计数器迁移到 SystemVerilog 写法：端口已改为 logic 类型，要求使用 always_ff 实现低有效同步复位（rst_n）、使能计数（en=1 加 1，en=0 保持）以及 15→0 回绕，且复位优先级高于使能。请在下面模块中写出完整的 always_ff 块，并用注释列出与原版 Verilog 一致的测试检查点（复位清零、使能计数、en=0 保持、末值回绕、复位优先）。",
        "starter": "module exercise(input logic clk,rst_n,en,output logic [3:0] q);\n // 保持原版行为\nendmodule",
        "solution": "always_ff @(posedge clk) begin\n if(!rst_n) q<='0;\n else if(en) q<=q+4'd1;\nend\n// 复位/计数/保持/回绕，另测复位优先。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module exercise(input logic clk,rst_n,en,output logic [3:0] q);\n // 保持原版行为\nendmodule",
        "tests": [
          "与原计数器对照复位优先、en=0保持、末值回绕、连续加1四类行为；代码关键字迁移不应改变观察相位。"
        ],
        "objective": "把熟悉的Verilog迁移到SV",
        "reviewSection": "study-code",
        "hint": "把原来的 always @(posedge clk) 替换成 always_ff @(posedge clk)，清零可以使用 SystemVerilog 便捷的全零字面量 '0（或 4'd0），内部 if (!rst_n) / else if (en) 的优先级和行为保持与原版完全一致。",
        "objectiveId": "sv-always-task-4",
        "explain": "迁移后的核心代码使用 always_ff @(posedge clk) 描述时序行为，用 '0 或 4'd0 清零，并在 en=1 时执行 q <= q + 4'd1。从 Verilog 迁移到 SystemVerilog 的关键字和类型（wire/reg 改为 logic，always 改为 always_ff）只是为了更清晰地表达硬件意图和获得更严格的工具检查，绝不应改变原有电路的任何周期行为或复位优先级。"
      },
      {
        "type": "情境分析",
        "prompt": "在一个带使能的 SystemVerilog 寄存器电路中，组合块根据使能端决定下一拍输入（en=0 时 next_q 选回当前 q，en=1 时选新数据 d），时序块用 always_ff 在时钟上升沿采样 next_q 到 q。假设当前 en=0、q=1，此时输入 d 突然变成 0，且没有新的时钟上升沿到来，那么输出 q 会是什么？",
        "options": [
          "保持1",
          "变0",
          "变Z"
        ],
        "correct": 0,
        "explain": "输出 q 会保持为 1。一方面，en=0 时组合逻辑把当前的 q（1）反馈给了 next_q，并没有选中变成 0 的 d；另一方面，此刻也没有新的时钟上升沿到来，always_ff 寄存器不会发生采样更新，因此 q 稳稳保持为 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "把熟悉的Verilog迁移到SV",
        "reviewSection": "study-concept",
        "hint": "这里有双重“保护”：第一，en=0 时组合逻辑算出的 next_q 是多少？第二，当前有没有时钟上升沿让 always_ff 更新 q？",
        "objectiveId": "sv-always-task-5"
      }
    ],
    "syntax": [],
    "lineSources": {
      "4": " always_comb begin",
      "5": "  next_q = en ? d : q;",
      "7": " always_ff @(posedge clk) begin",
      "9": "  else q <= next_q;"
    }
  }
};for(const l of window.HDL_LESSONS)if(data[l.id])l.lab=data[l.id];})();
