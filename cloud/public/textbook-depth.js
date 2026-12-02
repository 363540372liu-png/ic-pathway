(()=>{const data={
  "orientation": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "输入 a",
        "左边开关",
        "1 表示打开，0 表示关上"
      ],
      [
        "输入 b",
        "右边开关",
        "两只开关各自可以改变"
      ],
      [
        "输出 y",
        "可观察的灯",
        "由两个输入和点灯规则决定"
      ]
    ],
    "bug": {
      "wrong": "a=1，b=0，因此 y=1",
      "why": "这种判断只看了左边的开关。题目里的“都”要求两只同时打开。",
      "fix": "a=1，b=0，右边仍关着，因此 y=0。",
      "test": "固定 a=1，只改变 b，比较两次灯的结果。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "两个开关都打开灯才亮。a=1、b=0时，灯的输出？",
        "options": [
          "0",
          "1",
          "无法确定"
        ],
        "correct": 0,
        "explain": "b没有打开，“两个都打开”的条件不成立。",
        "kind": "choice",
        "revision": 2,
        "objective": "知道输入、规则、输出是什么",
        "reviewSection": "study-concept",
        "hint": "用手指分别指向两个开关：有没有一只仍然关着？",
        "objectiveId": "orientation-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "按 a/b = 00、01、10、11 的顺序，写出对应的 4 个灯状态（可用逗号、空格或换行分隔，例如 0,0,0,1）。",
        "accepted": [
          "0,0,0,1"
        ],
        "explain": "规则要求“两个开关都打开灯才亮”，所以前三种（00、01、10）灯都是 0，只有 11 时灯为 1。",
        "objective": "知道每课怎样学，核心主线在哪里结束",
        "reviewSection": "study-concept",
        "hint": "逐组检查有没有开关还关着：00 都没开，01 左边关着，10 右边关着，只有 11 两个都开了。",
        "objectiveId": "orientation-task-2"
      }
    ],
    "lines": {
      "2": "a和b是两个可以分别改变的开关；先列00、01、10、11四种输入，避免只试灯亮的情况。",
      "3": "“都”要求a=1且b=1。只打开a时仍不满足，输出必须为0。",
      "4": "y记录灯的逻辑状态，0/1是本题约定，不要求先理解LED引脚电压。"
    },
    "lineSources": {
      "2": "// 输入：开关 a、开关 b",
      "3": "// 规则：两个开关都打开，灯才亮",
      "4": "// 输出：灯 y（0=灭，1=亮）"
    }
  },
  "numbers": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "4'b1010",
        "4位二进制",
        "值10"
      ],
      [
        "8'hA5",
        "8位十六进制",
        "值165"
      ],
      [
        "4'hA",
        "A表示十进制10",
        "一位十六进制对应四个二进制位"
      ],
      [
        "1 byte",
        "8 bit",
        "不是8种值"
      ]
    ],
    "bug": {
      "wrong": "4'd16",
      "why": "16写成二进制10000要5位。4位只能保留0000；问题在位数不够，不在十进制写法。",
      "fix": "5'd16",
      "test": "写出15和16的二进制，再数需要几位。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "8位无符号最大值是多少？",
        "options": [
          "256",
          "8",
          "255"
        ],
        "correct": 2,
        "explain": "8 位共有 2⁸ = 256 种组合，因为 0000_0000 占掉了 0，所以最大值是 256 - 1 = 255。",
        "kind": "choice",
        "revision": 2,
        "objective": "读懂定宽二/十/十六进制常量",
        "reviewSection": "study-concept",
        "hint": "先算 2⁸ = 256 种组合，别忘了 0 占了第一个编号，最大值要减 1。",
        "objectiveId": "numbers-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "把十进制 13 写成 4 位二进制（直接填 4 个 0/1，不加 4'b 前缀）。",
        "accepted": [
          "1101"
        ],
        "explain": "按 8、4、2、1 凑数：13 = 8 + 4 + 0 + 1，所以 4 位二进制是 1101。",
        "objective": "手算位权、最大值与截断",
        "reviewSection": "study-concept",
        "hint": "从左到右按位权 8、4、2、1 凑 13：先拿 8 剩 5，再拿 4 剩 1，2 放不下写 0，最后拿 1。",
        "objectiveId": "numbers-task-2"
      }
    ],
    "lines": {
      "1": "最高位代表8，随后是4、2、1；位的位置决定权重，不是每个1都只算一。",
      "2": "1010中只有8和2的位为1，因此相加为10；中间的0占位但不增加数值。",
      "3": "4表示保留4位，b/d/h分别选择二、十、十六进制。A代表十进制10，不是变量名。",
      "4": "4位最大为8+4+2+1=15。16的二进制10000需要第5位；丢掉高位会留下0000。"
    },
    "lineSources": {
      "1": "// 4位数的位权，从左到右：8、4、2、1",
      "2": "// 1010 = 8 + 0 + 2 + 0 = 10",
      "3": "// 4'b1010、4'd10、4'hA 表示同一个4位数",
      "4": "// 1111 = 15；10000需要5位才能保留"
    }
  },
  "logic-gates": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "a & b",
        "逐位与",
        "每位分别计算"
      ],
      [
        "a | b",
        "逐位或",
        "任一为1"
      ],
      [
        "a ^ b",
        "逐位异或",
        "不同为1"
      ],
      [
        "~a",
        "逐位非",
        "不是逻辑!"
      ]
    ],
    "bug": {
      "wrong": "a=1、b=1 → 异或输出1",
      "why": "这里把或门与异或门混淆了。或门允许两输入同为1；异或只在两者不同时输出1。",
      "fix": "a=1、b=1 → 异或输出0",
      "test": "把00、01、10、11全部列出，对比或门与异或门。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "1 与 0 的异或（XOR）结果是多少？",
        "options": [
          "X",
          "1",
          "0"
        ],
        "correct": 1,
        "explain": "异或门专门“找不同”：1 和 0 不一样，所以输出 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "列全两个输入的四种组合",
        "reviewSection": "study-concept",
        "hint": "想想异或门的口诀：“不同为 1，相同为 0”。1 和 0 相同还是不同？",
        "objectiveId": "logic-gates-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "依次输入 00、01、10、11，填写异或门（XOR）的四个输出（可用逗号或空格分隔）。",
        "accepted": [
          "0,1,1,0"
        ],
        "explain": "00 和 11 两个输入相同，输出 0；01 和 10 两个输入不同，输出 1。",
        "objective": "区分与、或、非和异或",
        "reviewSection": "study-concept",
        "hint": "逐组判断两位一不一样：00 一样→0，01 不一样→1，10 不一样→1，11 一样→0。",
        "objectiveId": "logic-gates-task-2"
      }
    ],
    "hardware": "gates",
    "lines": {
      "2": "两个输入都是0：没有任何条件成立，与、或、异或都输出0。",
      "3": "只有b为1：与要求两者都为1所以为0；或与异或都为1。",
      "5": "两个输入都是1：与、或为1，但异或要求两者不同，所以为0。"
    },
    "lineSources": {
      "2": "// 0 0 |   0    |  0    |    0",
      "3": "// 0 1 |   0    |  1    |    1",
      "5": "// 1 1 |   1    |  1    |    0"
    }
  },
  "boolean-decoder": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "2→4",
        "2位地址",
        "4条选择输出"
      ],
      [
        "独热",
        "最多一位为1",
        "en=0允许全0"
      ],
      [
        "德摩根",
        "先交换与/或再各自取反",
        "括号不能省"
      ],
      [
        "译码与MUX",
        "产生选择/选择数据",
        "功能不同"
      ]
    ],
    "bug": {
      "wrong": "y[2] = a[1] & ~a[0];",
      "why": "漏掉en，地址10时即使en=0仍点亮输出2。这里先读逻辑式，不要求尚未讲解的移位或条件运算符。",
      "fix": "y[2] = en & a[1] & ~a[0];",
      "test": "分别取a=10且en=0/1，输出2应依次为0/1。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "当总开关 en=1、两位地址 a=10 时，4 位译码输出 y[3:0] 是哪一个？",
        "options": [
          "4'b0100",
          "4'b0010",
          "4'b1010"
        ],
        "correct": 0,
        "explain": "二进制 10 等于十进制 2；四盏灯从左到右按 3、2、1、0 排列，点亮 2 号灯就是 4'b0100。",
        "kind": "choice",
        "revision": 2,
        "objective": "从真值表写出译码器",
        "reviewSection": "study-concept",
        "hint": "先把二进制地址 10 换算成十进制编号（2），再从右往左数第 0、1、2、3 位，把第 2 位置 1。",
        "objectiveId": "boolean-decoder-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "en=1，地址依次为 00、01、10、11 时，填写对应的 4 组 4 位译码输出（可用逗号或空格分隔）。",
        "accepted": [
          "0001,0010,0100,1000"
        ],
        "explain": "地址 0、1、2、3 分别只点亮第 0、1、2、3 盏灯，也就是 0001、0010、0100、1000（独热码）。",
        "objective": "用德摩根律验证等价表达式",
        "reviewSection": "study-concept",
        "hint": "四盏灯从左到右编号为 3、2、1、0：地址 00 点亮最右边的 0 号灯（0001），随后依次左移一格。",
        "objectiveId": "boolean-decoder-task-2"
      }
    ],
    "hardware": "gates",
    "lines": {
      "1": "a1是两位地址中的高位，a0是低位；二进制10选编号2，不是编号10。",
      "2": "使能关闭时，任何地址都不应点亮输出。四个0覆盖四根输出线。",
      "4": "地址10时只有y2为1，地址11时只有y3为1；输出不是地址值本身。",
      "5": "选中00要同时满足en为1、a1为0、a0为0。把三个条件相与得到y0。"
    },
    "lineSources": {
      "1": "// 输入：使能en，以及两位地址a1、a0",
      "2": "// en=0：y3 y2 y1 y0 = 0000",
      "4": "// en=1，地址10：0100；11：1000",
      "5": "// y0 = en 与 非a1 与 非a0"
    }
  },
  "mindset": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "y = a 与 b",
        "第一盏灯",
        "两输入都闭合才亮"
      ],
      [
        "z = a 或 b",
        "第二盏灯",
        "只要至少一只闭合就亮"
      ]
    ],
    "bug": {
      "wrong": "// 认为y先算完z才开始",
      "why": "并行电路没有这种源代码行间时间保证。",
      "fix": "// 分别写y(a,b)和z(a,b)的真值表",
      "test": "同一输入变化下检查两路输出。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "把两条互不依赖的电路关系写成相反顺序，物理功能怎样？",
        "options": [
          "输出晚一拍",
          "电路停止",
          "组合功能不变"
        ],
        "correct": 2,
        "explain": "它们描述同时通电的两份门电路，不是按代码顺序排队运行的程序。",
        "kind": "choice",
        "revision": 2,
        "objective": "把两条assign理解成并行电路",
        "reviewSection": "study-concept",
        "hint": "想象在白纸上画两块独立的电路图：先画上面的还是先画下面的，焊出来的电路有区别吗？",
        "objectiveId": "mindset-task-1"
      },
      {
        "kind": "fill",
        "type": "逻辑式补全",
        "revision": 3,
        "prompt": "不用写模块：两个一位开关必须同时为 1 才亮，填入表示“与”的运算符。",
        "template": "y = a ___ b   // 与门逻辑式",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "&"
            ]
          }
        ],
        "explain": "Verilog 里用 & 表示逐位与（AND）；这里先熟悉运算符，还不需要写完整模块。",
        "objective": "区分组合关系和保存状态",
        "reviewSection": "study-code",
        "hint": "回忆第 3 课的符号对照：与（AND）对应 &，或（OR）对应 |，异或（XOR）对应 ^。",
        "objectiveId": "mindset-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "画出 y=a&b、z=a|b 的两路电路，并写出四组输入对应的 (y,z)。",
        "starter": "00→\n01→\n10→\n11→",
        "solution": "00→00；01→01；10→01；11→11。",
        "kind": "analysis",
        "revision": 2,
        "interface": "00→\n01→\n10→\n11→",
        "tests": [
          "按00、01、10、11枚举；(与,或)分别为(0,0)、(0,1)、(0,1)、(1,1)。"
        ],
        "objective": "区分组合关系和保存状态",
        "reviewSection": "study-concept",
        "hint": "每一行分别算两件事：第一位写 a&b（两个都 1 才 1），第二位写 a|b（至少一个 1 就 1）。",
        "objectiveId": "mindset-task-3"
      },
      {
        "type": "情境分析",
        "prompt": "保持 a=1，把 b 从 0 拨到 1，两路输出 (y, z) 从什么变成什么？",
        "options": [
          "必须等时钟",
          "(0,1)到(1,1)",
          "(1,0)到(1,1)"
        ],
        "correct": 1,
        "explain": "与门和或门都是组合电路，不需要时钟：a=1,b=0 时 (y,z)=(0,1)；b 变 1 后立刻变成 (1,1)。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分组合关系和保存状态",
        "reviewSection": "study-concept",
        "hint": "先算 a=1,b=0 时的 (y,z)，再算 a=1,b=1 时的 (y,z)；组合逻辑不需要等时钟。",
        "objectiveId": "mindset-task-4"
      }
    ],
    "hardware": "gates",
    "lines": {
      "2": "y只要求两个输入都为1，不读取z。两条关系不存在软件变量更新的先后依赖。",
      "3": "z在任意一个输入为1时为1，它和y使用同一组输入，但走不同的逻辑门。",
      "4": "a=1,b=0时两条电路关系同时成立：y灭、z亮。写在下面的z不需要等y算完。"
    },
    "lineSources": {
      "2": "// y = a 与 b",
      "3": "// z = a 或 b",
      "4": "// a=1、b=0：y=0，同时z=1"
    }
  },
  "storage": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "组合",
        "任何输入变化求值",
        "不保存旧输出"
      ],
      [
        "锁存",
        "有效电平期间跟随",
        "关闭时保持"
      ],
      [
        "DFF",
        "有效边沿采样",
        "沿间保持"
      ],
      [
        "寄存器组",
        "多位DFF共享时钟",
        "每位仍独立采样和保存"
      ]
    ],
    "bug": {
      "wrong": "只要clk是高电平，DFF的Q就一直跟随D",
      "why": "把有效电平与有效边沿混为一谈了。高有效透明锁存器才在打开期间跟随输入。",
      "fix": "上升沿DFF只在0→1时采D；之后clk保持高电平，Q保持已采到的值",
      "test": "先给一个D=1的上升沿，再保持clk=1把D改0；DFF的Q仍为1。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "当使能 gate=1 期间输入 D 发生变化，高有效透明锁存器的输出 Q 会怎样？",
        "options": [
          "必须等待上升沿",
          "始终0",
          "跟随D"
        ],
        "correct": 2,
        "explain": "高有效锁存器在 gate=1 期间像拉开帘子的窗户，输出 Q 会实时跟随输入 D 变化。",
        "kind": "choice",
        "revision": 2,
        "objective": "比较锁存器与DFF采样的时间条件。",
        "reviewSection": "study-concept",
        "hint": "回忆“带帘子的窗户”比喻：gate=1 时帘子一直拉着，外面 D 变了里面 Q 会跟着变吗？",
        "objectiveId": "storage-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "假设上升沿 DFF 初始 Q=0。第 2 列时钟从 0 升到 1，第 3 列时钟保持 1 但 D 变为 0。分别推算第 2、3 列的 Q（可用逗号或空格分隔）。",
        "accepted": [
          "1,1"
        ],
        "explain": "第 2 列出现上升沿，DFF 拍下 D=1 所以 Q=1；第 3 列时钟一直为 1 没有新上升沿，快门没按，Q 稳稳保持 1。",
        "wave": {
          "signals": [
            [
              "clk",
              [
                0,
                1,
                1
              ]
            ],
            [
              "D",
              [
                1,
                1,
                0
              ]
            ],
            [
              "Q",
              [
                0,
                1,
                1
              ]
            ]
          ],
          "caption": "D 为输入，clk 为时钟；每列从左向右表示一个观察点。",
          "predictSignal": "Q"
        },
        "objective": "先判断有没有“保持过去”的要求。",
        "reviewSection": "study-concept",
        "hint": "逐列看 clk：第 1→2 列是 0→1（上升沿，拍下 D）；第 2→3 列是 1→1（不是上升沿，保持旧值）。",
        "objectiveId": "storage-task-2"
      }
    ],
    "hardware": "dff",
    "lines": {
      "2": "en=0时MUX仍有明确输入0可选择；它不必记忆之前的d。",
      "3": "en=1的整个区间内d变化会影响q；en变0后，q才保留关闭前的值。",
      "4": "clk从0到1的那一瞬间采d，时钟持续为1时不继续跟随。这正是触发器与锁存器的区别。"
    },
    "lineSources": {
      "2": "// 组合MUX：en=1选d，否则选固定0",
      "3": "// 锁存器：en=1跟随d，否则保存上次值",
      "4": "// DFF：仅在clk上升沿保存d"
    }
  },
  "module": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "module / endmodule",
        "圈定一份电路定义",
        "定义名可被多个实例复用"
      ],
      [
        "input / output wire",
        "从本模块视角规定方向，并命名信号连接",
        "wire不自行产生值"
      ],
      [
        "assign y = a & b;",
        "用两个一位输入的与持续驱动输出",
        "无时钟、无存储"
      ],
      [
        "and2 u_pair(.a(x))",
        "and2是模块类型；u_pair是实例；a接父层x",
        "命名映射的次序不影响连线"
      ]
    ],
    "bug": {
      "wrong": "and2 u_and(x,z);",
      "why": "漏接输出且位置端口易混淆。",
      "fix": "and2 u_and(.a(x),.b(z),.y(result));",
      "test": "编译顶层并枚举x,z四种组合。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在顶层模块的实例化语句 and2 u_pair(.a(x), .b(z), .y(pair)); 中，前面的 and2 和紧跟其后的 u_pair 分别代表什么？",
        "options": [
          "电路定义类型与这份实例的名字",
          "两个输入端口",
          "两个顺序执行的函数"
        ],
        "correct": 0,
        "explain": "and2 是已经定义好的模块类型（电路图纸），可以在不同地方重复调用；u_pair 则是父模块中这一份具体实例的名字，用来区分同一个父模块里放下的多个 and2 电路。硬件模块实例化不是按顺序调用函数，而是在电路中真正摆放并连接一份物理硬件。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分模块类型与实例名",
        "reviewSection": "study-concept",
        "hint": "可以把 module 想成一张电路图纸，把实例化语句想成“按图纸造出一份实体电路并给它起个编号”。对比一下哪一个是图纸名，哪一个是这份电路的编号。",
        "objectiveId": "module-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "请补全下面这个 2 输入与门模块：输入信号为 a、b，输出信号为 y。需要依次填入模块定义的开头关键字、持续驱动输出的连续赋值关键字，以及模块定义的结束关键字，让 00/01/10/11 四组输入中只有 11 能点亮输出 y。",
        "template": "___ and2(input wire a,b,output wire y);\n  ___ y = a & b;\n___",
        "blanks": [
          {
            "label": "定义开始",
            "accepted": [
              "module"
            ]
          },
          {
            "label": "持续驱动",
            "accepted": [
              "assign"
            ]
          },
          {
            "label": "定义结束",
            "accepted": [
              "endmodule"
            ]
          }
        ],
        "explain": "module 与 endmodule 成对划定一个硬件模块的边界，assign 表示连续赋值，用组合逻辑把 a & b 持续驱动到线网 y 上。三处补齐后就是一个完整可编译的与门，只有在 a=1 且 b=1 时 y 才输出 1。",
        "objective": "独立补齐与门的定义与连续赋值",
        "reviewSection": "study-code",
        "hint": "回忆 Verilog 模块的基本框架：开头用什么关键字声明模块名和端口？结尾用什么关键字配对？中间驱动 wire 型输出 y 持续等于 a & b 要用哪一个关键字？",
        "objectiveId": "module-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "父模块里已经声明了两个开关输入 p、q 和一盏指示灯输出 lamp，并沿用正文的 and2 与门模块。需求是只有当 p 和 q 同时为 1 时 lamp 才亮灯，但下面的实例连接语句有错。请只修改这一行实例语句来修复连线错误。",
        "starter": "and2 u_lamp(.a(p),.b(p),.y(lamp));",
        "accepted": [
          "and2 u_lamp(.a(p),.b(q),.y(lamp));"
        ],
        "solution": "and2 u_lamp(.a(p),.b(q),.y(lamp));",
        "explain": "错误代码把 .a 和 .b 都接到了父信号 p 上，相当于算的是 p & p，导致 p=1、q=0 时灯也会误亮。把 .b(p) 改为 .b(q) 后，灯的输出才是 p & q，符合双开关同时闭合才亮灯的规格。",
        "hint": "逐个核对括号里的端口映射：子模块的 .a 和 .b 分别连到了父模块的哪条线？如果 p=1、q=0，当前代码会让 lamp 输出什么？",
        "context": "父模块已声明input wire p,q和output wire lamp；and2定义与正文相同。只修改下面的实例语句。",
        "requireReason": true,
        "objective": "按命名端口修复父子信号连接",
        "reviewSection": "study-code",
        "objectiveId": "module-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请在不看参考答案的情况下独立完成两个模块：首先写出一个 2 输入或门 or2（输入 a、b，输出 y）；然后补全下面的顶层模块 top（输入 x、z、enable，输出 result），在其中声明内部连线 wire pair，并调用两个 and2 实例级联实现 result = x & z & enable（第一级算 pair = x & z，第二级算 result = pair & enable）。",
        "starter": "module top(input wire x,z,enable,output wire result);\nendmodule",
        "solution": "module or2(input wire a,b,output wire y);\n assign y=a|b;\nendmodule\nmodule top(input wire x,z,enable,output wire result);\n wire pair;\n and2 first(.a(x),.b(z),.y(pair));\n and2 second(.a(pair),.b(enable),.y(result));\nendmodule",
        "kind": "implementation",
        "revision": 3,
        "interface": "// or2: input wire a,b; output wire y\nmodule top(input wire x,z,enable,output wire result);\nendmodule",
        "tests": [
          "or2枚举00/01/10/11，预期0/1/1/1",
          "top枚举000..111，仅111输出1",
          "x=z=1时只改变enable，应观察pair保持1而result跟随enable"
        ],
        "objective": "独立编写逻辑并连接多个实例",
        "reviewSection": "study-code",
        "hint": "先写独立的 or2 模块（assign y = a | b;），再在 top 里声明一条 1 位 wire pair 作为中间节点。实例化两个 and2 时记得起不同的实例名，并使用 .端口名(父信号) 的命名连接方式避免接反。",
        "objectiveId": "module-task-4",
        "explain": "把复杂逻辑拆成小模块再通过内部 wire 级联，是数字电路层次化设计的核心方法。第一级 and2 把 x 和 z 合成中间信号 pair，第二级 and2 再把 pair 和总开关 enable 相与得到 result，因此只有三者全为 1 时 result 才为 1。"
      },
      {
        "type": "情境分析",
        "prompt": "观察本课顶层模块 top（其中 pair = x & z，result = pair & enable）：当输入 x 和 z 都保持为 1，而总开关 enable 依次变化为 0、1、0 时，最终输出 result 会依次输出什么？",
        "options": [
          "1,1,0",
          "等时钟",
          "0,1,0"
        ],
        "correct": 2,
        "explain": "因为 x=1 且 z=1，中间信号 pair 恒为 1。第二级与门 u_mask 实时计算 1 & enable，不需要等待任何时钟沿，因此当 enable 依次为 0、1、0 时，result 会直接跟随输出 0、1、0。",
        "kind": "choice",
        "revision": 2,
        "objective": "逐输入推导多级组合输出",
        "reviewSection": "study-concept",
        "hint": "先算出第一级与门的输出 pair = 1 & 1 是多少，再把 enable 的三个取值 0、1、0 分别代入第二级与门 result = pair & enable。注意这是纯组合逻辑，没有时钟。",
        "objectiveId": "module-task-5"
      }
    ],
    "lines": {
      "1": "and2给这份电路定义命名。a、b从外面进入，y向外输出；每个wire是一位连接。括号后分号结束接口声明。",
      "2": "&把a、b做按位与；本例都是一位。assign持续驱动y，所以a从0变1时就会重新求值，不必等时钟。",
      "3": "endmodule结束and2的定义。后面的top是另一个模块，不是and2内部的顺序程序。",
      "4": "top是父模块，enable是第三个输入。我们要把两份and2放入其中，得到三输入与关系。",
      "5": "pair是父模块内部连接，不是外部端口。第一份子模块驱动它，第二份读取它；不要再用另一个assign重复驱动。",
      "6": "and2是类型，u_pair是实例名称。.a(x)把子模块a接父层x；.y(pair)把输出引到内部线。命名连接顺序可以改变。",
      "7": "u_mask是另一份and2实例。它读取pair和enable，驱动result。enable=0时即便pair=1，result仍为0。"
    },
    "sequence": [
      {
        "title": "先遮住答案：写出一个与门",
        "text": "输入a、b都是一位，输出y为一位。先写模块边界，再写端口，最后把已经会的与关系放到assign中。",
        "code": "module and2(input wire a, b, output wire y);\n  assign y = a & b;\nendmodule"
      },
      {
        "title": "只改规则，不改接口",
        "text": "把模块名改成or2，&改成|；再写xor2，使用^。两种新电路在a=b=1时分别输出1和0。端口方向、wire和分号都沿用刚才的结构。",
        "code": "module xor2(input wire a, b, output wire y);\n  assign y = a ^ b;\nendmodule"
      },
      {
        "title": "只放一个实例",
        "text": "top输入x、z，输出result；它不需要再写assign。子模块输出本身就是result的驱动源。先画a接x、b接z、y接result三根线，再写实例。",
        "code": "module one_gate(input wire x,z,output wire result);\n  and2 u1(.a(x), .b(z), .y(result));\nendmodule"
      }
    ],
    "prediction": {
      "question": "x=1、z=0、enable=1，不先点按钮，预测pair与result。",
      "answer": "pair=0、result=0。第一份与门已经把pair置0，第二份再与1仍是0。"
    },
    "lineSources": {
      "1": "module and2(input wire a, input wire b, output wire y);",
      "2": "  assign y = a & b;",
      "3": "endmodule",
      "4": "module top(input wire x, z, enable, output wire result);",
      "5": "  wire pair;",
      "6": "  and2 u_pair(.a(x), .b(z), .y(pair));",
      "7": "  and2 u_mask(.a(pair), .b(enable), .y(result));"
    }
  },
  "tool-start": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "iverilog",
        "编译器",
        "须安装"
      ],
      [
        "-g2012",
        "SV模式",
        "不是输出文件"
      ],
      [
        "-s tb",
        "顶层tb",
        "名字须存在"
      ],
      [
        "vvp sim",
        "运行已编译仿真",
        "与编译分开"
      ]
    ],
    "bug": {
      "wrong": "iverilog and2.sv # 依赖默认语言模式",
      "why": "SV特性可能按旧模式被拒绝。",
      "fix": "iverilog -g2012 -s and2 -tnull and2.sv",
      "test": "先编译正确文件，再故意删分号确认退出失败。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在命令行运行 iverilog 的语法检查命令并加上 -tnull 参数后，如果编译顺利通过（没有报错），这能证明什么？",
        "options": [
          "所有测试通过",
          "板卡已工作",
          "语法和展开通过，非功能保证"
        ],
        "correct": 2,
        "explain": "加上 -tnull 参数时，iverilog 只会做词法语法解析和模块层次展开，不生成可执行仿真文件，也不会运行任何输入激励。因此编译通过只说明代码写得合乎语法、端口连接无误，不能保证电路真值表或硬件功能一定正确。",
        "kind": "choice",
        "revision": 2,
        "objective": "找到工具版本信息",
        "reviewSection": "study-concept",
        "hint": "想一想 -tnull 阶段有没有给电路加输入激励（比如 00/01/10/11），也没有把电路下载到真实开发板上。编译器此时只检查了什么？",
        "objectiveId": "tool-start-task-1"
      },
      {
        "kind": "fill",
        "type": "命令补全",
        "revision": 3,
        "prompt": "现在只想用 iverilog 检查 and2.v 文件中以 and2 为顶层模块的语法，并且不生成仿真可执行文件。下面这条命令缺少了用来指定顶层模块名的参数，请补全空缺。",
        "template": "iverilog -g2005 ___ and2 -tnull and2.v",
        "blanks": [
          {
            "label": "顶层选择参数",
            "accepted": [
              "-s"
            ]
          }
        ],
        "explain": "在 iverilog 中，-s 后面紧跟顶层模块名（这里是 and2），用来明确告诉编译器从哪个模块开始展开层次；搭配 -tnull 即可完成快速语法与展开检查，而不产生多余的仿真输出文件。",
        "objective": "完成一次语法编译并区分功能验证",
        "reviewSection": "study-code",
        "hint": "回顾 iverilog 常用选项：-g2005 指定标准版本，-tnull 表示只检查不生成输出文件，而指定顶层模块（top-level module）用的是哪一个短参数？",
        "objectiveId": "tool-start-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "请在你自己的命令行环境中完成一次真实演练并按模板记录：查看 iverilog 版本号，先正常编译一次 and2.v，再故意制造一个语法错误（例如删掉分号或拼错关键字）重新编译，记录退出码、第一条报错信息以及你的修复过程。如果当前环境尚未安装工具，请如实注明“未运行”，切勿编造成功日志。",
        "starter": "版本：\n命令：\n退出码：\n错误与修复：",
        "solution": "实际运行后填写；工具不可用时注明未运行，不编造成功日志。",
        "kind": "analysis",
        "revision": 2,
        "interface": "版本：\n命令：\n退出码：\n错误与修复：",
        "tests": [
          "保存实际工具版本及命令；错误版应返回编译错误，修正后应成功。编译成功不替代功能真值表。"
        ],
        "objective": "完成一次语法编译并区分功能验证",
        "reviewSection": "study-concept",
        "hint": "可以先运行 iverilog -V 查看版本，再运行 iverilog -g2005 -s and2 -tnull and2.v 观察正常退出码（通常为 0），接着故意改错一行看编译器报出的第一条错误定位在哪个文件、第几行。",
        "objectiveId": "tool-start-task-3",
        "explain": "工程验证讲究可复现的真实证据：先确认工具版本，再通过“故意引入错误并观察报错”来熟悉编译器的行号提示习惯，最后修正并再次确认退出码归零。同时要牢记，编译通过只是第一步，功能正确仍需仿真测试台验证。"
      },
      {
        "type": "情境分析",
        "prompt": "假设你的 and2 模块已经顺利通过 iverilog 编译检查（0 错误 0 警告），但在核对输出时发现亮灯真值表和需求不符。此时最应该做什么？",
        "options": [
          "直接标验收完成",
          "运行带预期的测试",
          "重复安装编译器"
        ],
        "correct": 1,
        "explain": "语法编译通过与电路功能正确是两件完全不同的事。遇到真值表错误时，应该编写并运行带有预期输出比对的仿真测试（Testbench），逐组检查 00/01/10/11 的输入输出，定位逻辑写法或连线错误并修正，而不是盲目通过验收或重装编译器。",
        "kind": "choice",
        "revision": 2,
        "objective": "完成一次语法编译并区分功能验证",
        "reviewSection": "study-concept",
        "hint": "既然代码已经能顺利编译，问题出在“逻辑功能”而不是“编译器坏了”。要定位并确认逻辑对不对，下一步该靠什么手段？",
        "objectiveId": "tool-start-task-4"
      }
    ],
    "lines": {
      "2": "-V询问已安装的Icarus版本。它不读取and2.v，也不证明电路功能。",
      "3": "-g2005指定Verilog语言，-s and2选择本次展开的顶层，-tnull只检查，不产生可运行的仿真程序。",
      "5": "选择顶层要写module后的定义名and2，不是文件名and2.v，也不是内部实例名u_pair。"
    },
    "sequence": [
      {
        "title": "保存为tb_and2.v：先把它当四次实验来读",
        "text": "reg保存由实验人员改变的输入；wire y接收and2输出。initial把这一组实验执行一次。每个#1在1ns时间单位下等待1ns，让组合关系求值后再检查；!==要求输出确定等于预期，出错由$fatal结束。这里先理解每组“给输入、等更新、查结果”，更复杂的测试台在验证阶段展开。",
        "code": "`timescale 1ns/1ps\nmodule tb_and2;\n  reg a,b;\n  wire y;\n  and2 dut(.a(a),.b(b),.y(y));\n  initial begin\n    a=0; b=0; #1; if(y !== 1'b0) $fatal(1,\"00\");\n    a=0; b=1; #1; if(y !== 1'b0) $fatal(1,\"01\");\n    a=1; b=0; #1; if(y !== 1'b0) $fatal(1,\"10\");\n    a=1; b=1; #1; if(y !== 1'b1) $fatal(1,\"11\");\n    $display(\"PASS: four AND inputs\");\n    $finish;\n  end\nendmodule"
      },
      {
        "title": "从检查语法到实际运行",
        "text": "and2.v使用上一课的单个与门定义；仿真顶层改选tb_and2。第一条命令生成gate_sim，第二条才执行。把与门故意改成或门，再运行应该在01处失败；如果没有失败，先查是否重新编译了修改后的文件。网页未执行这些终端命令。",
        "code": "iverilog -g2012 -s tb_and2 -o gate_sim and2.v tb_and2.v\nvvp gate_sim"
      }
    ],
    "lineSources": {
      "2": "iverilog -V",
      "3": "iverilog -g2005 -s and2 -tnull and2.v",
      "5": "# -s and2：选择顶层模块"
    }
  },
  "net-var": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "wire",
        "网络",
        "持续驱动"
      ],
      [
        "reg",
        "过程变量",
        "always/initial赋值"
      ],
      [
        "assign",
        "持续赋值",
        "源变化触发"
      ],
      [
        "@(*)",
        "组合敏感",
        "仍需完整赋值"
      ]
    ],
    "bug": {
      "wrong": "wire y; always @(*) y=a&b;",
      "why": "Verilog过程不能给wire赋值。",
      "fix": "reg y; always @(*) y=a&b;",
      "test": "编译后再检查所有a,b组合y1==y2。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的 gate_styles 示例中，输出 y2 虽然声明为 output reg y2，但写在组合块 always @(*) begin y2 = a & b; end 里。综合工具会把 y2 推导出什么硬件电路？",
        "options": [
          "因为reg所以是DFF",
          "RAM",
          "组合与门"
        ],
        "correct": 2,
        "explain": "在 Verilog 中，reg 只是“允许在 always 等过程块里被赋值”的语法类型，并不等同于物理寄存器（DFF）。这里 always @(*) 是纯组合过程，且每次输入变化都会无条件完整计算 a & b，不需要记住历史值，因此综合结果就是一个普通的组合与门。",
        "kind": "choice",
        "revision": 2,
        "objective": "知道连续赋值和过程赋值用在哪里",
        "reviewSection": "study-concept",
        "hint": "判断硬件有没有存储单元，不能只看关键字是不是 reg，而要看赋值发生在什么条件下：这里有没有时钟沿 posedge clk，或者有没有漏掉某些分支？",
        "objectiveId": "net-var-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在传统 Verilog-2005 中，输出端口 y 由下方的连续赋值语句 assign y = a & b; 持续驱动。请在端口声明的空缺处填上正确的信号类型（线网类型，而非过程变量类型）。",
        "template": "output ___ y;\nassign y = a & b;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "wire"
            ]
          }
        ],
        "explain": "在传统 Verilog-2005 中，assign 连续赋值代表一条持续由逻辑门驱动的物理连线，其左侧必须是 wire（线网）类型，不能是 reg。",
        "objective": "解释reg不一定产生寄存器",
        "reviewSection": "study-code",
        "hint": "回忆规则：assign 连续赋值语句的左侧只能驱动哪一种信号类型？它是用来表示物理连线的关键字。",
        "objectiveId": "net-var-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面的代码想在 Verilog-2005 中实现一个 2 输入异或门（输入 a、b 为 input wire），输出 y 放在组合过程块 always @(*) 中赋值。但当前输出类型声明会导致编译报错。请保留原有逻辑不变，只修复输出 y 的声明。",
        "starter": "output wire y;\nalways @(*) y=a^b;",
        "accepted": [
          "output reg y;\nalways @(*) y=a^b;"
        ],
        "solution": "output reg y;\nalways @(*) y=a^b;",
        "explain": "因为 y 在 always @(*) 过程块内被过程赋值，Verilog-2005 语法要求它必须声明为 output reg y。虽然写了 reg，但由于每次输入变化都会完整给 y 赋新值，最终综合出来的仍是纯组合异或门，不会产生寄存器。",
        "hint": "先看 y = a ^ b; 这句赋值是写在 assign 里还是 always 块里？在 Verilog-2005 中，过程块内被赋值的信号必须声明为什么类型？",
        "context": "在Verilog-2005中写一个异或门。a、b为input wire，y应由一个组合过程驱动；修复输出声明，保留逻辑。",
        "requireReason": true,
        "objective": "根据赋值过程选择输出变量类型",
        "reviewSection": "study-code",
        "objectiveId": "net-var-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请补全下面的 two_xor 模块（输入 a、b，输出 y1 为 wire、y2 为 reg），分别用 assign 连续赋值驱动 y1，用 always @(*) 过程赋值驱动 y2，让两个输出各自独立实现一位异或门（a ^ b）。注意不要使用尚未学习的 if 语句或多位总线。",
        "starter": "module two_xor(input wire a,b,output wire y1,output reg y2);\nendmodule",
        "solution": "module two_xor(input wire a,b,output wire y1,output reg y2);\n assign y1=a^b;\n always @(*) y2=a^b;\nendmodule",
        "kind": "implementation",
        "revision": 3,
        "interface": "module two_xor(input wire a,b,output wire y1,output reg y2);\nendmodule",
        "tests": [
          "00/01/10/11时y1、y2都应为0/1/1/0",
          "a不变只改变b，两输出都更新"
        ],
        "objective": "解释reg不一定产生寄存器",
        "reviewSection": "study-code",
        "hint": "对照模块端口列表：y1 是 output wire，适合用 assign 语句；y2 是 output reg，适合放在 always @(*) 后面。两者的逻辑表达式都是 a ^ b。",
        "objectiveId": "net-var-task-4",
        "explain": "assign y1 = a ^ b; 与 always @(*) y2 = a ^ b; 虽然语法风格和端口声明类型不同，但在硬件上描述的是完全等价的组合异或门：只要 a 或 b 任一输入变化，y1 和 y2 都会按真值表 00->0、01->1、10->1、11->0 同步更新。"
      },
      {
        "type": "情境分析",
        "prompt": "在没有时钟信号的纯组合电路中，分别用 assign y1 = a & b; 和 always @(*) y2 = a & b; 写出两个与门。当输入 a 突然翻转时，在理想仿真模型下，y1 和 y2 的输出会如何响应？",
        "options": [
          "都要等沿",
          "都按新输入重算",
          "仅assign变化"
        ],
        "correct": 1,
        "explain": "assign 连续赋值和敏感列表为 @(*) 的组合 always 块都描述纯组合逻辑，两者对输入变化实时敏感，都不需要等待时钟沿。因此输入 a 一变化，y1 和 y2 都会立即按新的输入值重新计算输出。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释reg不一定产生寄存器",
        "reviewSection": "study-concept",
        "hint": "检查这两种写法里有没有出现时钟信号 clk 或边沿触发关键词。对于组合逻辑来说，输出何时重新计算？",
        "objectiveId": "net-var-task-5"
      }
    ],
    "lines": {
      "2": "y1由assign驱动，声明wire；y2在always过程里被赋值，传统Verilog声明reg。两者在这个例子中都不保存历史。",
      "3": "连续与关系直接驱动y1，a或b改变就重新计算，不能再在always里给y1赋值。",
      "4": "@(*)等待此过程读取的a、b变化；begin/end把本次要算的语句放进一组，不产生时钟。",
      "5": "每次进入过程都用当前a、b覆盖y2。所有输入情况下都有赋值，所以不需要锁存旧值。"
    },
    "lineSources": {
      "2": " output wire y1, output reg y2);",
      "3": " assign y1 = a & b;",
      "4": " always @(*) begin",
      "5": "  y2 = a & b;"
    }
  },
  "vectors": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "bus[0]",
        "1位",
        "最低位"
      ],
      [
        "bus[7:4]",
        "4位",
        "高半字节"
      ],
      [
        "{a,b}",
        "宽度相加",
        "a在高位"
      ],
      [
        "{N{x}}",
        "N次复制",
        "N展开时常量"
      ]
    ],
    "bug": {
      "wrong": "assign y=bus[7:0:4];",
      "why": "Verilog没有这种三段切片语法。",
      "fix": "assign y=bus[7:4];",
      "test": "bus=A5时检查y=A、low=1、swap=5A。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "已知 8 位总线 wire [7:0] bus 当前的值为十六进制 8'hA5，切片表达式 bus[7:4] 取出的 4 位结果（十六进制）是多少？",
        "options": [
          "5",
          "A5",
          "A"
        ],
        "correct": 2,
        "explain": "8'hA5 展开为二进制是 8'b1010_0101。其中高位切片 bus[7:4] 包含第 7、6、5、4 共 4 位，即 4'b1010，对应十六进制的 A；而 5 则是低 4 位 bus[3:0]。",
        "kind": "choice",
        "revision": 2,
        "objective": "计算位宽并做位选/切片",
        "reviewSection": "study-concept",
        "hint": "在十六进制表示中，每 1 位十六进制数正好对应 4 位二进制数。8'hA5 的高 4 位（位 7 到位 4）和低 4 位（位 3 到位 0）分别是哪一个字符？",
        "objectiveId": "vectors-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "已知 bus 是 8 位总线（如 8'hA5），现在想把它的高 4 位和低 4 位互换位置（让 8'hA5 变成 8'h5A）后赋给 swap。拼接大括号 {} 中左侧的切片会放在结果的高 4 位，请补全左侧应该取出的原总线位段范围。",
        "template": "assign swap = {bus[___], bus[7:4]};",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "3:0"
            ]
          }
        ],
        "explain": "拼接运算符 {} 按从左到右的顺序把各个片段从高位到低位拼在一起。把原低半字节 bus[3:0] 写在左边、原高半字节 bus[7:4] 写在右边，就能实现高低 4 位互换，8'hA5 变为 8'h5A。",
        "objective": "用拼接和复制构造新向量",
        "reviewSection": "study-code",
        "hint": "要想把原数据的低 4 位搬到新结果的高 4 位，大括号左侧应该选中 bus 的哪几位？注意高位索引在前、低位索引在后，中间用冒号分隔。",
        "objectiveId": "vectors-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 8 位输入 data 和 8 位输出 rotated，需求是将 data 的高 4 位与低 4 位互换后输出（例如 data 为 8'h3C 时，rotated 应输出 8'hC3）。但下面的拼接代码写反了，请修改这一行代码使其满足需求。",
        "starter": "assign rotated={data[7:4],data[3:0]};",
        "accepted": [
          "assign rotated={data[3:0],data[7:4]};"
        ],
        "solution": "assign rotated={data[3:0],data[7:4]};",
        "explain": "在 Verilog 拼接 {高部, 低部} 中，写在左侧的表达式占据结果的高位。原代码 {data[7:4], data[3:0]} 只是按原样拼了回去；调换为 {data[3:0], data[7:4]} 后，低半字节 C 移到高 4 位，高半字节 3 移到低 4 位，输出 8'hC3。",
        "hint": "先代入 data = 8'h3C 追踪当前代码：大括号左边是 data[7:4]（即 3），右边是 data[3:0]（即 C），拼出来还是 3C。要让 C 跑去高 4 位、3 跑去低 4 位，应该怎么调换顺序？",
        "context": "input wire [7:0] data；output wire [7:0] rotated。要求高低半字节交换，data=3C时输出C3。",
        "requireReason": true,
        "objective": "调整拼接顺序完成半字节交换",
        "reviewSection": "study-code",
        "objectiveId": "vectors-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请补全下面的 16 位字节交换模块 swap16：输入为 16 位总线 a，要求输出 y 为 a 的高字节（高 8 位）与低字节（低 8 位）互换后的 16 位结果，同时用 4 位输出 nib 提取 a 的第 11 到第 8 位（a[11:8]）。请在注释或回答中顺便给出 a = 16'h1234 时 y 和 nib 的预期值。",
        "starter": "module swap16(input wire [15:0] a,output wire [15:0] y,output wire [3:0] nib);\nendmodule",
        "solution": "assign y={a[7:0],a[15:8]}; assign nib=a[11:8]; 1234→3412，nib=2。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module swap16(input wire [15:0] a,output wire [15:0] y,output wire [3:0] nib);\nendmodule",
        "tests": [
          "a=16'h1234时，交换字节为3412，a[11:8]=2；再检查0000与FFFF。"
        ],
        "objective": "用拼接和复制构造新向量",
        "reviewSection": "study-code",
        "hint": "16 位总线的高字节是 a[15:8]，低字节是 a[7:0]，用拼接符 {低字节, 高字节} 即可完成字节交换；nib 直接用切片 a[11:8] 驱动。对 16'h1234，从左到右每 1 个十六进制字符各占 4 位。",
        "objectiveId": "vectors-task-4",
        "explain": "assign y = {a[7:0], a[15:8]}; 将低 8 位放到高 8 位、高 8 位放到低 8 位；assign nib = a[11:8]; 取出次高半字节。当 a = 16'h1234 时，高字节 12 与低字节 34 互换得到 y = 16'h3412，第 11..8 位正好是字符 2（4'h2）。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的 slices 模块中，1 位输出 low 定义为 bus[0]（取 8 位总线 bus 的最低位）。如果 bus 的值先是 8'hA5，随后变为 8'h3C，那么输出 low 会依次得到哪两个值？",
        "options": [
          "5,C",
          "1,0",
          "0,1"
        ],
        "correct": 1,
        "explain": "8'hA5 的低 4 位是 5（4'b0101），其最低位 bus[0] 为 1；8'h3C 的低 4 位是 C（4'b1100），其最低位 bus[0] 为 0。因此 low 依次输出 1 和 0。选项 5,C 混淆了 1 位位选 bus[0] 与 4 位切片 bus[3:0]。",
        "kind": "choice",
        "revision": 2,
        "objective": "用拼接和复制构造新向量",
        "reviewSection": "study-concept",
        "hint": "只需要看每个十六进制数最右边那一位对应的 4 位二进制数，再取它的最右端（第 0 位，即奇偶位）：5 和 C（12）分别是奇数还是偶数？",
        "objectiveId": "vectors-task-5"
      }
    ],
    "lines": {
      "3": "[7:0]有8位，bus[7]是最高位、bus[0]是最低位。两端都计入，所以是7-0+1位。",
      "5": "A5是10100101，bus[0]取最右边的1；不是取整个数的第0个字节。",
      "6": "bus[7:4]取左四位1010，宽度4位，数值A。",
      "7": "拼接左项成为结果高位：低半字节5放到高位，高半字节A放到低位，得到5A。",
      "8": "{4{1'b1}}把一位1复制四次，得到1111；外层大括号表示复制，不是乘法。"
    },
    "lineSources": {
      "3": " wire [7:0] bus;",
      "5": " assign low = bus[0];",
      "6": " assign hi = bus[7:4];",
      "7": " assign swap = {bus[3:0],bus[7:4]};",
      "8": " assign ones = {4{1'b1}};"
    }
  },
  "four-state": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "X",
        "未知/冲突",
        "不是随机数"
      ],
      [
        "Z",
        "高阻",
        "不是逻辑0"
      ],
      [
        "== / !=",
        "逻辑相等",
        "结果可能X"
      ],
      [
        "=== / !==",
        "四态相等",
        "TB常用"
      ]
    ],
    "bug": {
      "wrong": "if(q != expected) $fatal;",
      "why": "未知比较结果可能是X，if不会按确定真进入。",
      "fix": "if(q !== expected) $fatal(1,\"mismatch or X/Z\");",
      "test": "复位前后分别检查q；断开一个驱动观察Z。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在 Verilog 四态逻辑仿真中，1 位确定值 0 与未知值 X 进行按位与运算（0 & X），运算结果是什么？",
        "options": [
          "X",
          "Z",
          "0"
        ],
        "correct": 2,
        "explain": "与门的支配值（控制值）是 0：无论另一个输入 X 实际上是 0 还是 1，0 与任何值相与的结果必然都是 0。因此 0 & X 可以确定地输出 0，不会传播未知态。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释X和Z的常见来源",
        "reviewSection": "study-concept",
        "hint": "试着把未知值 X 分别想象成 0 和 1：0 & 0 等于几？0 & 1 又等于几？如果两种可能的结果完全一样，输出还需要是未知吗？",
        "objectiveId": "four-state-task-1"
      },
      {
        "kind": "answer",
        "type": "四态推导",
        "revision": 3,
        "prompt": "请根据四态逻辑真值表，依次计算下面三个表达式的结果：0 & X、1 & X、1 | X。请按顺序填写 0、1 或 X，并用逗号分隔（例如 0,X,1）。",
        "accepted": [
          "0,X,1",
          "0,x,1"
        ],
        "explain": "0 & X 无论 X 是 0 还是 1 结果都为 0；1 & X 在 X=0 时为 0、X=1 时为 1，结果无法确定所以为 X；1 | X 中因为已有确定的 1，无论 X 是什么结果都必然为 1。所以依次为 0,X,1。",
        "objective": "知道未知值不能随意当作0",
        "reviewSection": "study-concept",
        "hint": "对每个表达式都用“穷举代入法”：假设 X 分别是 0 和 1，看看算出的两个结果是否一致。一致就填那个确定值，不一致就只能是 X。",
        "objectiveId": "four-state-task-2"
      },
      {
        "kind": "answer",
        "type": "未知比较",
        "revision": 2,
        "prompt": "仿真中某信号 q 当前为未知态 X，期望值 expected 为确定值 0。请依次写出普通逻辑不等比较 (q != expected) 和四态全等不等比较 (q !== expected) 的结果（填 0、1 或 X，用逗号分隔）。",
        "accepted": [
          "X,1"
        ],
        "explain": "q != 0 是普通逻辑比较，因为 q 未知（可能是 0 也可能是 1），无法确定它是否不等于 0，所以返回 X；而 q !== 0 是四态精确比较，X 状态与 0 状态确实不同，因此确定返回 1。",
        "objective": "知道未知值不能随意当作0",
        "reviewSection": "study-concept",
        "hint": "对比 != 和 !== 的区别：!= 遇到 X 时会认为“不确定相不相等”，而 !== 会把 X 当作一种明确的状态逐位比对，结果永远只可能是 0 或 1。",
        "objectiveId": "four-state-task-3"
      },
      {
        "type": "真值推导",
        "prompt": "请按模板列出四个四态逻辑表达式 0 & X、1 & X、1 | X、0 | X 的推导表：对每一项分别代入 X=0 和 X=1 算出结果，再据此判断最终输出能否确定（写明最终值是 0、1 还是 X）。只需完成表格与说明，不需要写测试台代码。",
        "starter": "表达式 | X取0 | X取1 | 是否确定\n",
        "solution": "0&X=0，1&X=X，1|X=1，0|X=X。输出不随未知位的具体值改变时才可确定。",
        "kind": "analysis",
        "revision": 2,
        "interface": "只需填写逻辑值表，不要求尚未讲解的测试台或断言语法。",
        "tests": [
          "输出依次0、X、1、X；对不能确定的项，必须指出未知位取0与1时结果不同。"
        ],
        "objective": "知道未知值不能随意当作0",
        "reviewSection": "study-concept",
        "hint": "逐行填写四列：表达式、X取0时的结果、X取1时的结果、能否确定。记住判据：只有当“X取0”和“X取1”算出的结果相同时，输出才是确定的；一旦不同，最终结果就必须是 X。",
        "objectiveId": "four-state-task-4",
        "explain": "0 & X 在 X=0/1 时均为 0，故确定为 0；1 & X 分别得 0 和 1，不能确定故为 X；1 | X 均为 1，故确定为 1；0 | X 分别得 0 和 1，不能确定故为 X。这说明仿真中的 X 不是“随便取 0 或 1 都行”，只有被支配值挡住时才不会继续传播。"
      },
      {
        "type": "情境分析",
        "prompt": "某寄存器输出 q 在复位前处于未知态 X，复位完成后变为确定值 0。在这两个时刻分别执行四态全等比较 q === 0，会依次得到哪两个结果？",
        "options": [
          "1,1",
          "0,1",
          "X,1"
        ],
        "correct": 1,
        "explain": "=== 会把 0、1、X、Z 当作四种明确状态严格比对，始终返回确定的 0（假）或 1（真）。复位前 q 为 X，与 0 不全等，返回 0；复位后 q 为 0，与 0 全等，返回 1。如果错写成 q == 0，复位前才会返回 X。",
        "kind": "choice",
        "revision": 2,
        "objective": "知道未知值不能随意当作0",
        "reviewSection": "study-concept",
        "hint": "注意这里用的是三个等号 ===（四态全等比较），它不会返回 X。先判断“X 状态和 0 状态一不一样”，再判断“0 状态和 0 状态一不一样”。",
        "objectiveId": "four-state-task-5"
      }
    ],
    "lines": {
      "1": "undriven声明为wire输出却没有驱动源，四态模型显示Z。把名字叫输出并不能产生有效电平。",
      "2": "q是尚未赋值的reg，仿真初始为X；没有初值不等于自动得到0。",
      "4": "X是无法确定0/1的仿真状态，真实上电值要看器件和复位；不能拿X作实际逻辑电平设计。"
    },
    "lineSources": {
      "1": "module unknown_demo(output wire undriven);",
      "2": " reg q; // 尚未给初值的过程变量",
      "4": " // q尚未赋值，四态仿真通常为X"
    }
  },
  "operators": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "&a",
        "归约与",
        "结果1位"
      ],
      [
        "a&&b",
        "逻辑与",
        "结果1位"
      ],
      [
        "a>>n",
        "逻辑右移",
        "左侧补0"
      ],
      [
        "s>>>n",
        "算术右移",
        "左操作数须signed"
      ]
    ],
    "bug": {
      "wrong": "assign zero=a&b==0;",
      "why": "运算符优先级可能导致错误分组。",
      "fix": "assign zero=((a & b)==4'd0);",
      "test": "a=1010,b=0101时zero应1。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "已知两个 4 位输入分别为 4'b1010 和 4'b0101，如果用逻辑与运算符 && 计算 (4'b1010 && 4'b0101)，最终会输出什么？",
        "options": [
          "1",
          "0000",
          "1111"
        ],
        "correct": 0,
        "explain": "逻辑与 && 先判断两个操作数是否为非零：4'b1010 非零（真），4'b0101 也非零（真），“真 && 真”的结果是 1 位逻辑真 1。若误当成按位与 &，才会算出 4'b0000。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分按位、逻辑与归约",
        "reviewSection": "study-concept",
        "hint": "注意区分按位与 & 和逻辑与 &&：& 是逐位相与得到 4 位结果，而 && 是把整个操作数当成真（非零）或假（全零）来判断，最终只输出 1 位真假值。",
        "objectiveId": "operators-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "已知 a 是 4 位请求掩码信号，要求 1 位输出 all_ones 只有在 a 的全部 4 位都为 1（即 4'b1111）时才输出 1，其余情况都输出 0。请使用单目归约运算符补全下面的赋值表达式。",
        "template": "assign all_ones = ___;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "&a"
            ]
          }
        ],
        "explain": "单目归约与 &a 等价于 a[3] & a[2] & a[1] & a[0]，把 4 位向量压缩成 1 位输出。只有当 4 位全部为 1 时，结果才为 1，写起来既简洁又能随位宽自动适配。",
        "objective": "根据类型解释比较和移位",
        "reviewSection": "study-code",
        "hint": "回忆把一个多位向量的所有位合并成 1 位结果的“归约运算符”：放在变量 a 前面，且只有各位全为 1 才输出 1 的是哪一个符号？",
        "objectiveId": "operators-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 4 位请求输入 req 和 1 位输出 any_req。需求是只要 4 位中有至少 1 位为 1（哪怕只有 1 位），any_req 就输出 1；只有 4 位全为 0 时才输出 0。下面的代码把运算符用错了，请修复这一行语句。",
        "starter": "assign any_req=&req;",
        "accepted": [
          "assign any_req=|req;"
        ],
        "solution": "assign any_req=|req;",
        "explain": "&req 是归约与，只有 req = 4'b1111 时才输出 1，面对 4'b0001 会错误输出 0。改为归约或 |req（等价于 req[3]|req[2]|req[1]|req[0]）后，只要任意一位为 1，输出即为 1。",
        "hint": "代入反例 req = 4'b0001 试一试：当前代码 &req 算出来是 0 还是 1？要把“全为 1 才出 1”改成“任一位为 1 就出 1”，应该换用哪一个归约运算符？",
        "context": "input wire [3:0] req；output wire any_req。要求至少一个请求位为1时输出1，不能只检测四位全为1。",
        "requireReason": true,
        "objective": "用归约或判断任意请求有效",
        "reviewSection": "study-code",
        "objectiveId": "operators-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "已知 4 位无符号输入 a，请分别写出三个信号的组合表达式：1 位零检测信号 zero（a 全为 0 时为 1）、1 位奇偶校验信号 parity（a 中有奇数个 1 时为 1）、以及 4 位左移乘 2 低位结果 twice（a 左移 1 位并只保留低 4 位）。完成后请代入 a = 4'h9（即 4'b1001）写出三个信号的预期值。",
        "starter": "zero=\nparity=\ntwice=",
        "solution": "zero=(a==0); parity=^a; twice=a<<1; 9时0、0、2。",
        "kind": "implementation",
        "revision": 2,
        "interface": "zero=\nparity=\ntwice=",
        "tests": [
          "a=4'h9时零检测0、奇偶0、左移低4位2；a=0时零检测1。"
        ],
        "objective": "根据类型解释比较和移位",
        "reviewSection": "study-code",
        "hint": "零检测可以用相等比较 (a == 4'd0) 或逻辑非 !a；奇偶校验正好对应归约异或 ^a；乘 2 可用左移 a << 1。代入 4'b1001 时注意数清 1 的个数，以及左移后最高位被移出。",
        "objectiveId": "operators-task-4",
        "explain": "zero = (a == 4'd0) 判断是否全零；parity = ^a 通过异或归约在奇数个 1 时输出 1；twice = a << 1 将各位左移 1 位并截断高位。当 a = 4'b1001（十进制 9）时，非零故 zero=0，共有两个 1（偶数）故 parity=0，左移 1 位低 4 位变为 4'b0010（即 2）。"
      },
      {
        "type": "情境分析",
        "prompt": "把 4 位二进制数 a = 4'b1001 向左逻辑移位 1 位（a << 1），并且把结果存回一个 4 位信号中（只保留低 4 位），最终得到的结果是什么？",
        "options": [
          "10010",
          "1100",
          "0010"
        ],
        "correct": 2,
        "explain": "4'b1001 左移 1 位后最低位补 0，若不限位宽是 5'b10010；但赋给 4 位信号时，移出的最高位 1 会被截断丢弃，最终只保留低 4 位 4'b0010。",
        "kind": "choice",
        "revision": 2,
        "objective": "根据类型解释比较和移位",
        "reviewSection": "study-concept",
        "hint": "在纸上把 1001 整体向左挪一格，右边空出来的最低位补 0，而最左边超出 4 位宽度的那一位会被截断丢弃。",
        "objectiveId": "operators-task-5"
      }
    ],
    "lines": {
      "1": "a和b各4位。按位运算逐个位置配对；逻辑运算先看整个向量是否非零。",
      "4": "1010与0101逐位没有共同的1，所以a&b=0000；两个数都非零，所以a&&b=1。&a把a自身所有位相与，有0则为0。",
      "5": "先比较a>b，再由?选择a或b。例如a=10,b=5选a=10。括号把比较整体写清，避免误读运算分组。"
    },
    "lineSources": {
      "1": "module choose_max(input wire [3:0] a,b,",
      "4": " // a&b=0000，a&&b=1，&a=0",
      "5": " assign y = (a > b) ? a : b;"
    }
  },
  "width-sign": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "[3:0] unsigned",
        "0..15",
        "4位"
      ],
      [
        "signed [3:0]",
        "-8..7",
        "补码"
      ],
      [
        "{1'b0,a}",
        "零扩展",
        "保持无符号值"
      ],
      [
        "{{4{s[3]}},s}",
        "符号扩展",
        "保持补码值"
      ]
    ],
    "bug": {
      "wrong": "wire [3:0] sum=a+b;",
      "why": "输出只有4位，进位无法保存。",
      "fix": "wire [4:0] sum={1'b0,a}+{1'b0,b};",
      "test": "测试15+1和15+15，应16、30。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在 4 位有符号数（signed，采用二进制补码表示）中，位串 4'b1000 代表的十进制数值是多少？",
        "options": [
          "8",
          "-0",
          "-8"
        ],
        "correct": 2,
        "explain": "4 位二进制补码的最高位是负权位（-2^3 = -8），其余三位权重为 4、2、1。因此 4'b1000 = -8 + 0 + 0 + 0 = -8。补码表示中没有“-0”，4 位有符号数的范围是 -8 到 +7。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分无符号与补码范围",
        "reviewSection": "study-concept",
        "hint": "回忆 4 位二进制补码每一位的权重：从高到低依次是 -8、+4、+2、+1。把 1000 各位乘以对应权重再相加即可。",
        "objectiveId": "width-sign-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "已知 a 和 b 都是 4 位无符号数，输出 sum 是 5 位无符号数，要求完整保留进位（例如 15 + 15 能正确算出 30，而不是截断成 14）。下面代码已经把 a 显式补零扩成了 5 位，请补全 b 运算前的扩展位。",
        "template": "assign sum = {1'b0,a} + {___,b};",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "1'b0"
            ]
          }
        ],
        "explain": "把 4 位无符号数 a 和 b 都在高位拼上 1'b0 显式扩展成 5 位后再相加，可以明确让加法器工作在 5 位宽度，完整保留最高位进位，避免因位宽规则不清造成隐式截断。",
        "objective": "显式扩展并保留进位",
        "reviewSection": "study-code",
        "hint": "为了保证加法在 5 位宽度下进行且不改变无符号数 b 的大小，应该在 b 的最高位左侧拼上几位什么值？参考前面 {1'b0, a} 的写法。",
        "objectiveId": "width-sign-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 4 位有符号输入 sample（例如 4'b1001 表示 -7），需要将其扩展为 8 位有符号输出 wide，且扩展后必须保持原有的补码数值不变（1001 扩展后仍代表 -7）。下面的代码直接在高位补了 4 个 0，导致负数变成了正数，请修复这一行语句。",
        "starter": "assign wide={4'b0000,sample};",
        "accepted": [
          "assign wide={{4{sample[3]}},sample};"
        ],
        "solution": "assign wide={{4{sample[3]}},sample};",
        "explain": "有符号补码扩展必须做符号扩展（复制最高符号位 sample[3]），而不能补零。使用 {{4{sample[3]}}, sample} 时，正数（符号位为 0）高位补 4 个 0，负数（如 1001 符号位为 1）高位补 4 个 1 得到 11111001，数值依然是 -7。",
        "hint": "对 4 位补码 1001，如果高位补 0000 会变成 00001001（+9），数值错了。要想在扩位后保持负数数值不变，新增的高 4 位应该复制原数的哪一位？可以用复制拼接语法 {4{...}}。",
        "context": "input wire signed [3:0] sample；output wire signed [7:0] wide。要求扩位后保留补码数值，1001仍表示-7。",
        "requireReason": true,
        "objective": "复制符号位保留补码数值",
        "reviewSection": "study-code",
        "objectiveId": "width-sign-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请独立写出两段组合赋值逻辑（并明确标注每条信号的位宽与 signed/unsigned 属性）：1）将两个 4 位无符号数 a、b 相加，输出 5 位无符号和 sum；2）将 4 位有符号数 s 符号扩展为 8 位有符号数 ext。最后写出 15 + 15 和 s = -8（4'b1000）的预期二进制结果。",
        "starter": "// 明确每条线宽度与signed",
        "solution": "sum={1'b0,a}+{1'b0,b}; ext={{4{s[3]}},s}; 30=11110，-8扩为11111000。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 明确每条线宽度与signed",
        "tests": [
          "15+15=5'b11110；4位signed -8扩成8位为11111000；同时检查0和+7。"
        ],
        "objective": "显式扩展并保留进位",
        "reviewSection": "study-code",
        "hint": "无符号加法要避免溢出截断，可以在相加前把两个操作数都用 {1'b0, ...} 扩成 5 位；有符号扩位则用 {4{s[3]}} 复制符号位再和 s 拼接。",
        "objectiveId": "width-sign-task-4",
        "explain": "sum = {1'b0, a} + {1'b0, b}; 当 a=b=4'd15 时，sum = 5'b11110（十进制 30），完整保留了进位。ext = {{4{s[3]}}, s}; 当 s = 4'b1000（-8）时，符号位 1 被复制 4 次，得到 8'b1111_1000，按 8 位补码计算仍为 -8。"
      },
      {
        "type": "情境分析",
        "prompt": "假设一个 4 位无符号计数器 Q 当前值为 14（4'b1110），接下来连续执行两次加 1 操作，并且每次结果都只截断保留低 4 位。这两次操作后的 Q 值依次是多少？",
        "options": [
          "0,1",
          "15,0",
          "15,16"
        ],
        "correct": 1,
        "explain": "4 位无符号数的范围是 0 到 15。14 + 1 = 15（4'b1111），没有溢出；再加 1 得到 5'b10000（16），但只保留低 4 位时最高进位被截断，结果回绕为 4'b0000（0）。因此依次为 15、0。",
        "kind": "choice",
        "revision": 2,
        "objective": "显式扩展并保留进位",
        "reviewSection": "study-concept",
        "hint": "4 位无符号数能表示的最大值是多少（4'b1111）？14 加 1 是多少？在这个最大值的基础上再加 1，会产生进位，只留低 4 位会回绕到多少？",
        "objectiveId": "width-sign-task-5"
      }
    ],
    "lines": {
      "2": "s被声明为4位signed，最高位s[3]是符号位；1000解释为-8而非无符号8。",
      "5": "两个4位输入各前补0变5位，再相加。15+1得到10000，sum[4]保留进位，不在4位输出中截掉。",
      "6": "s[3]复制4次再拼上原4位。s=1000时得到11111000，8位补码仍是-8；补0会变成+8。"
    },
    "lineSources": {
      "2": " input wire signed [3:0] s,",
      "5": " assign sum = {1'b0,a} + {1'b0,b};",
      "6": " assign extended = {{4{s[3]}},s};"
    }
  },
  "casts": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "$signed(raw)",
        "宽度不变",
        "符号解释改变"
      ],
      [
        "$unsigned(raw)",
        "宽度不变",
        "按无符号解释"
      ],
      [
        "符号扩展",
        "复制最高位",
        "由类型决定"
      ],
      [
        "截断",
        "只留低位",
        "转换不能恢复已丢进位"
      ]
    ],
    "bug": {
      "wrong": "assign negative=(raw<0);",
      "why": "raw为unsigned，不能按4位负数比较。",
      "fix": "assign negative=($signed(raw)<4'sd0);",
      "test": "用7、8、F分别检查非负/负。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "表达式 $signed(4'hF) 代表的十进制数值是多少？",
        "options": [
          "255",
          "-1",
          "15"
        ],
        "correct": 1,
        "explain": "$signed(4'hF) 保持 4 位宽和位串 4'b1111 不变，将其解释为 4 位二进制补码：-8 + 4 + 2 + 1 = -1。若按无符号解释才是 15，而 255 则是 8 位无符号数 8'hFF 的值。",
        "kind": "choice",
        "revision": 2,
        "objective": "给raw=1000写出sx和zx的十进制。",
        "reviewSection": "study-concept",
        "hint": "先写出 4'hF 的 4 位二进制位串 4'b1111。$signed() 不会改变位串和位宽，只是告诉工具按 4 位有符号补码来解释这 4 个 1。",
        "objectiveId": "casts-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "已知 raw 是 4 位无符号输入（例如 4'b1000），输出 sx 是 8 位有符号信号（output wire signed [7:0] sx）。要求把 raw 按 4 位补码解释并扩展到 8 位，使 4'b1000 赋给 sx 后仍代表 -8。请补全右侧的符号转换系统函数。",
        "template": "assign sx = ___(raw);",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "$signed"
            ]
          }
        ],
        "explain": "使用 $signed(raw) 后，右侧变成一个 4 位有符号表达式；当它赋给更宽的 8 位 signed 左值 sx 时，Verilog 会自动执行符号扩展，将 4'b1000 扩展为 8'b1111_1000（-8）。",
        "objective": "$signed(raw)仍是4位表达式，赋给8位signed输出时符号扩展。",
        "reviewSection": "study-code",
        "hint": "如果直接写 assign sx = raw;，因为右侧 raw 是无符号数，赋值时会做零扩展变成 +8。应该用哪个系统函数先改变右侧表达式的有符号属性？",
        "objectiveId": "casts-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 4 位输入 raw 和 8 位无符号输出 magnitude。需求是对 raw 做无符号零扩展（例如 raw = 4'hF 时，magnitude 应输出 8'h0F，代表无符号数 15，而不是 8'hFF）。下面的代码错用了符号转换，请修复这一行语句。",
        "starter": "assign magnitude=$signed(raw);",
        "accepted": [
          "assign magnitude=$unsigned(raw);"
        ],
        "solution": "assign magnitude=$unsigned(raw);",
        "explain": "$signed(raw) 会把 4'hF 当作有符号数 -1，在赋给 8 位目标时符号扩展成 8'hFF。改用 $unsigned(raw) 后，raw 按无符号数 15 解释，赋给 8 位输出时执行零扩展，得到 8'h0F。",
        "hint": "先确认需求中 4'hF 代表的是正数 15 还是负数 -1：如果要高位补 0 得到 8'h0F，应该把 $signed 换成对应的哪一个无符号转换函数？",
        "context": "input wire [3:0] raw；output wire [7:0] magnitude。规格是无符号扩位，raw=F应得到0F而非FF。",
        "requireReason": true,
        "objective": "选择无符号解释进行零扩展",
        "reviewSection": "study-code",
        "objectiveId": "casts-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "参照本课 cast_demo 模块（sx = $signed(raw) 为 8 位有符号输出，zx = $unsigned(raw) 为 8 位无符号输出，negative = ($signed(raw) < 4'sd0) 为 1 位负数标志），请按模板列出当 4 位输入 raw 依次取 4'h7、4'h8、4'hF 时，sx、zx（可用 2 位十六进制表示）和 negative 各自的值，并简要说明各自的位宽变化。",
        "starter": "raw | sx | zx | negative",
        "solution": "7→07/07/0；8→F8/08/1；F→FF/0F/1。",
        "kind": "implementation",
        "revision": 2,
        "interface": "raw | sx | zx | negative",
        "tests": [
          "raw=7：sx=07,zx=07,negative=0；8：sx=F8,zx=08,negative=1；F：sx=FF,zx=0F,negative=1。"
        ],
        "objective": "$signed(raw)仍是4位表达式，赋给8位signed输出时符号扩展。",
        "reviewSection": "study-code",
        "hint": "分别看 raw 的最高位（bit 3）：7 是 0111（最高位 0），8 是 1000（最高位 1），F 是 1111（最高位 1）。sx 会按最高位做符号扩展到 8 位，zx 永远高位补 0 到 8 位，negative 只看有符号解释是否小于 0。",
        "objectiveId": "casts-task-4",
        "explain": "raw=4'h7（+7）符号位为 0，所以 sx=8'h07、zx=8'h07、negative=0；raw=4'h8（-8）符号位为 1，sx 符号扩展为 8'hF8，zx 零扩展为 8'h08，negative=1；raw=4'hF（-1）符号位为 1，sx=8'hFF、zx=8'h0F、negative=1。同一个 4 位位串，解释方式不同，扩位结果和大小判断完全不同。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的 cast_demo 模块中，负数标志定义为 assign negative = ($signed(raw) < 4'sd0);。当 4 位输入 raw 从 4'h7 变化为 4'h8 时，negative 会从什么值变为什么值？",
        "options": [
          "0到1",
          "1到0",
          "始终0"
        ],
        "correct": 0,
        "explain": "4'h7 的二进制是 4'b0111，按 4 位补码是 +7（不小于 0），故 negative=0；4'h8 的二进制是 4'b1000，符号位变为 1，按 4 位补码是 -8（小于 0），故 negative=1。因此 negative 从 0 变为 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "$signed(raw)仍是4位表达式，赋给8位signed输出时符号扩展。",
        "reviewSection": "study-concept",
        "hint": "把 4'h7（4'b0111）和 4'h8（4'b1000）都按 4 位有符号补码读出来：它们分别是正数还是负数？",
        "objectiveId": "casts-task-5"
      }
    ],
    "lines": {
      "5": "$signed(raw)保留raw的4个位但赋予有符号解释；赋给8位sx时按符号扩展。raw=1000时sx=11111000。",
      "6": "$unsigned同样不先改变4个位；赋给8位zx时补零，得到00001000。",
      "7": "比较的两侧都明确为有符号4位，因此1000小于4'sd0。不要与不明确位宽和符号的常量随意混算。"
    },
    "lineSources": {
      "5": " assign sx=$signed(raw);",
      "6": " assign zx=$unsigned(raw);",
      "7": " assign negative=($signed(raw) < 4'sd0);"
    }
  },
  "case-latch": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "case(sel)",
        "精确匹配",
        "不是switch穿透"
      ],
      [
        "endcase",
        "关闭case",
        "不同于end"
      ],
      [
        "default",
        "所有未匹配情况",
        "不应随意输出X"
      ],
      [
        "漏赋值",
        "保持历史",
        "可能锁存"
      ]
    ],
    "bug": {
      "wrong": "case(sel) 0:y=a; 1:y=b; endcase",
      "why": "sel其他值时y保留旧结果。",
      "fix": "y=0; case(sel) 0:y=a; 1:y=b; default:y=0; endcase",
      "test": "从已选b切换sel=3，检查不是保留b。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "观察本课的 3 选 1 电路 select3：在 case(sel) 中，2'b00 选 a、2'b01 选 b、2'b10 选 c，且写了 default: y = 4'b0000;。当选择信号 sel 为 2'b11 时，输出 y 会是什么？",
        "options": [
          "c",
          "保持",
          "0"
        ],
        "correct": 2,
        "explain": "2'b11 没有匹配 00、01、10 中任何一个分支，因此会执行 default 分支，明确输出 4'b0000（即 0）。正是因为有了这个 default 分支，电路才不会在 sel=11 时去保持旧值（产生意外锁存器）。",
        "kind": "choice",
        "revision": 2,
        "objective": "用case写选择规则",
        "reviewSection": "study-concept",
        "hint": "核对 2'b11 有没有命中前三个分支；如果没有命中，程序会落入哪一个兜底分支？",
        "objectiveId": "case-latch-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面的 case 语句用于根据 2 位选择信号 sel 输出数据：00/01/10 分别选 a/b/c，其余未列出的情况（如 11）统一输出 0，以防综合出意外锁存器。请补全最后一行用于兜底未匹配情况的 Verilog 关键字。",
        "template": "case(sel)\n 2'b00:y=a;\n 2'b01:y=b;\n 2'b10:y=c;\n ___:y=4'b0;\nendcase",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "default"
            ]
          }
        ],
        "explain": "default 分支用于覆盖所有未显式列出的取值（包括 2'b11 以及仿真中可能出现的 X/Z），保证组合逻辑在任何输入下都有确定的输出值，从而彻底避免综合出意外锁存器（Latch）。",
        "objective": "发现漏赋值导致的意外存储",
        "reviewSection": "study-code",
        "hint": "在 Verilog 的 case 语句中，用来匹配“上面所有分支都没命中时”的兜底标签叫什么关键字？",
        "objectiveId": "case-latch-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 2 位模式输入 mode 和两盏指示灯输出 red、green。规格要求：mode=00 时两灯全灭，01 时仅 red 亮，10 时仅 green 亮，其余情况两灯全灭。下面的 always 块虽然没有锁存器风险，但存在功能 Bug，请直接修改下面的 always 块来修复问题。",
        "starter": "always @(*) begin\n red=0; green=0;\n case(mode)\n  2'b01: red=1;\n  2'b10: begin green=1; red=1; end\n  default: begin red=0; green=0; end\n endcase\nend",
        "accepted": [
          "always @(*) begin\n red=0; green=0;\n case(mode)\n  2'b01: red=1;\n  2'b10: green=1;\n  default: begin red=0; green=0; end\n endcase\nend"
        ],
        "solution": "always @(*) begin\n red=0; green=0;\n case(mode)\n  2'b01: red=1;\n  2'b10: green=1;\n  default: begin red=0; green=0; end\n endcase\nend",
        "explain": "这道题的陷阱不是漏写 default（块开头已给 red=0、green=0 默认值），而是 2'b10 分支错误地写了 begin green=1; red=1; end，导致 10 模式下红绿灯同时亮起。删除多余的 red=1;，只保留 green=1; 即可符合规格。",
        "hint": "逐个模式核对两盏灯的亮灭状态：00、01、10、11 分别对应哪些灯亮？重点检查 mode = 2'b10 这一行是不是多点亮了一盏灯。",
        "context": "input wire [1:0] mode；output reg red,green。00全灭，01仅red亮，10仅green亮，其余全灭。",
        "requireReason": true,
        "objective": "按选择规格校正两个输出",
        "reviewSection": "study-code",
        "objectiveId": "case-latch-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请补全下面的 4 选 1 八位多路选择器 mux4：输入为 4 路 8 位数据 a、b、c、d 和 2 位选择信号 s，输出为 8 位 y。要求在 always @(*) 中用 case(s) 实现 00->a、01->b、10->c、11->d，并显式写出 default: y = 8'd0; 以覆盖未知选择值。请在注释或说明中列出 s 的四种正常选择预期。",
        "starter": "module mux4(input wire [7:0] a,b,c,d,input wire [1:0] s,output reg [7:0] y);\nendmodule",
        "solution": "always @(*) case(s) 0:y=a;1:y=b;2:y=c;3:y=d;default:y=0;endcase",
        "kind": "implementation",
        "revision": 2,
        "interface": "module mux4(input wire [7:0] a,b,c,d,input wire [1:0] s,output reg [7:0] y);\nendmodule",
        "tests": [
          "令四个数据互不相同，sel=00/01/10/11逐项选择；定义未知选择时default为0，并在TB中使用四态比较。测试台写法可在后续仿真课补做。"
        ],
        "objective": "发现漏赋值导致的意外存储",
        "reviewSection": "study-code",
        "hint": "在 always @(*) 中写 case(s)，依次列出 2'b00、2'b01、2'b10、2'b11 四个分支分别赋值为 a、b、c、d，最后补上 default: y = 8'd0;。",
        "objectiveId": "case-latch-task-4",
        "explain": "虽然 2 位信号 s 的二态取值 00/01/10/11 已全部列出，但加上 default: y = 8'd0; 仍是良好的可综合编码习惯，既能防止编码疏漏引入锁存器，也能在仿真遇到未初始化的 X/Z 选择信号时给出明确兜底行为。"
      },
      {
        "type": "情境分析",
        "prompt": "回到本课的 select3 示例（sel=00 选 a，01 选 b，10 选 c，default 输出 0）。已知 a = 4'd2，b = 4'd7，当 sel 依次输入 0（2'b00）、1（2'b01）、3（2'b11）时，输出 y 会依次得到哪三个数？",
        "options": [
          "0,1,3",
          "2,7,0",
          "2,7,7"
        ],
        "correct": 1,
        "explain": "sel=0 时选 a 得到 2；sel=1 时选 b 得到 7；sel=3（2'b11）未匹配前三个分支，进入 default 分支输出 0。如果误以为会保持上一步的 7，就会错选 2,7,7（那是漏写 default 产生锁存器时的错误行为）。",
        "kind": "choice",
        "revision": 2,
        "objective": "发现漏赋值导致的意外存储",
        "reviewSection": "study-concept",
        "hint": "把 sel 的三个取值依次对照 case 分支：0 命中 a，1 命中 b，3（即 2'b11）有没有对应分支？没有的话会走哪一行？",
        "objectiveId": "case-latch-task-5"
      }
    ],
    "lines": {
      "4": "case按sel的完整位串逐项匹配，普通case不会把X自动当0或任意位。",
      "7": "sel=10时给y=c。若这里漏掉赋值，从01切到10就可能保持旧b而不是选择c。",
      "8": "未匹配前三项就给0000，包含sel=11。default必须真的给输出赋值；只写空default不能防锁存。"
    },
    "lineSources": {
      "4": "  case(sel)",
      "7": "   2'b10: y = c;",
      "8": "   default: y = 4'b0000;"
    }
  },
  "casez": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "?",
        "casez项通配",
        "不是任意运行时随机值"
      ],
      [
        "casez",
        "忽略Z/?",
        "X仍有意义"
      ],
      [
        "valid",
        "有请求",
        "不能只看index"
      ],
      [
        "优先级",
        "首个匹配项",
        "重叠需设计"
      ]
    ],
    "bug": {
      "wrong": "casex(req) 4'b1xxx:index=3; endcase",
      "why": "忽略X可能把未知请求判成有效。",
      "fix": "casez(req) 4'b1???:index=3; default:valid=0; endcase",
      "test": "注入X/Z并确认检查器报告未知，不能只看编号。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的高位优先 4 路优先级编码器 priority4 中（bit 3 优先级最高，依次到 bit 0 最低），当 4 位请求信号 req = 4'b0101 时，胜出的最高优先级编号 index 是多少？",
        "options": [
          "1",
          "2",
          "0"
        ],
        "correct": 1,
        "explain": "req = 4'b0101 中 bit 2 和 bit 0 同时发出请求（都为 1）。由于该编码器采用高位优先规则，编号更高的 bit 2 优先胜出，因此 index 输出 2。",
        "kind": "choice",
        "revision": 2,
        "objective": "给req=0000写出valid和index。",
        "reviewSection": "study-concept",
        "hint": "从左到右数出 req = 4'b0101 的各位编号：bit 3 是 0，bit 2 是 1，bit 1 是 0，bit 0 是 1。哪一个为 1 的位编号最大？",
        "objectiveId": "casez-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面的 casez 语句用于实现高位优先的 4 路编码器（req 为 4 位，bit 3 优先级最高）。请补全第一条分支的匹配模式，使其匹配“bit 3 为 1，且忽略低 3 位取值”的所有情况。",
        "template": "casez(req)\n ___: index=2'd3;\n 4'b01??: index=2'd2;\nendcase",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "4'b1???"
            ]
          }
        ],
        "explain": "在 casez 模式中，?（等价于 z）代表通配位。4'b1??? 表示只要 req[3] 为 1，无论低三位是 0 还是 1 都会立即命中该分支，输出最高优先级编号 index = 2'd3。",
        "objective": "?只在casez模式中表示通配。",
        "reviewSection": "study-code",
        "hint": "观察下一行 4'b01?? 的写法：在 casez 中，用问号 ? 表示“该位不关心（通配）”。要让最高位必须是 1、其余 3 位全部通配，应该写成什么？",
        "objectiveId": "casez-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 4 位请求信号 req 和 2 位输出 idx。规格要求高位优先：只要 bit 3 为 1，idx 必须输出 3；仅当 bit 3 为 0 且 bit 2 为 1 时，idx 才输出 2；其余情况输出 0。下面的 casez 代码顺序有误，请直接修改下面的 always 块来修复优先级错误。",
        "starter": "always @(*) begin\n idx=0;\n casez(req)\n  4'b?1??: idx=2;\n  4'b1???: idx=3;\n  default: idx=0;\n endcase\nend",
        "accepted": [
          "always @(*) begin\n idx=0;\n casez(req)\n  4'b1???: idx=3;\n  4'b?1??: idx=2;\n  default: idx=0;\n endcase\nend"
        ],
        "solution": "always @(*) begin\n idx=0;\n casez(req)\n  4'b1???: idx=3;\n  4'b?1??: idx=2;\n  default: idx=0;\n endcase\nend",
        "explain": "当 req = 4'b1100 时，它同时满足 4'b?1?? 和 4'b1???。因为 casez 严格按从上到下的顺序执行首个匹配项，错误代码把 4'b?1?? 写在前面，导致 1100 被错判为 idx=2。将 4'b1???: idx=3; 调到前面即可恢复正确的高位优先顺序。",
        "hint": "代入 req = 4'b1100 逐行追踪 casez：它会先匹配到哪一行？记住 casez 是按书写顺序从上往下“命中第一条就结束”的。",
        "context": "input wire [3:0] req；output reg [1:0] idx。至少最高位为1时必须选3，其次bit2选2；其余暂定0。",
        "requireReason": true,
        "objective": "按casez首个匹配规则安排优先级",
        "reviewSection": "study-code",
        "objectiveId": "casez-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请独立实现一个低位优先（优先级顺序为 bit 0 > bit 1 > bit 2 > bit 3）的 4 路优先级编码器：输入为 4 位请求 req，输出为 1 位有效标志 valid 和 2 位编号 index。要求无任何请求（req=4'b0000）时 valid=0，有请求时 valid=1 且输出编号最低的置位索引。",
        "starter": "// 按bit0、1、2、3优先顺序",
        "solution": "casez(req) 4'b???1:index=0;4'b??10:index=1;4'b?100:index=2;4'b1000:index=3;default:valid=0;endcase；组合默认valid=1,index=0。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 按bit0、1、2、3优先顺序",
        "tests": [
          "低位优先：0000应valid=0；0001、0101、1001都选index0；1010选index1。"
        ],
        "objective": "?只在casez模式中表示通配。",
        "reviewSection": "study-code",
        "hint": "可以先在 always @(*) 开头默认赋 valid=1'b1; index=2'd0;，再在 casez(req) 中按优先级从高到低依次写 4'b???1（选 0）、4'b??10（选 1）、4'b?100（选 2）、4'b1000（选 3），最后在 default 中设 valid=1'b0。",
        "objectiveId": "casez-task-4",
        "explain": "低位优先只需把最低位匹配模式 4'b???1 放在 casez 的最前面，依次向高位推进，并用 default 处理 4'b0000 无请求情况将 valid 清零。这样 0001、0101、1001 都会优先命中 4'b???1 得到 index=0，1010 命中 4'b??10 得到 index=1。"
      },
      {
        "type": "情境分析",
        "prompt": "回到本课的高位优先编码器 priority4（bit 3 优先级最高，无请求时 valid=0、index=0）。当输入 req 依次为 4'b0000、4'b0001、4'b1001 时，输出的 valid/index 组合会依次是什么？",
        "options": [
          "0/0,1/0,1/3",
          "1/0,1/0,1/0",
          "0/0,1/1,1/2"
        ],
        "correct": 0,
        "explain": "req=4'b0000 时无请求，走 default 输出 valid=0、index=0；req=4'b0001 只有 bit 0 为 1，输出 valid=1、index=0；req=4'b1001 同时有 bit 3 和 bit 0 为 1，按高位优先胜出 bit 3，输出 valid=1、index=3。因此序列为 0/0, 1/0, 1/3。",
        "kind": "choice",
        "revision": 2,
        "objective": "?只在casez模式中表示通配。",
        "reviewSection": "study-concept",
        "hint": "逐个检查三次输入：第一次有没有任何位为 1？第二次哪一位为 1？第三次有两位为 1，按高位优先应该选哪一位的编号？",
        "objectiveId": "casez-task-5"
      }
    ],
    "lines": {
      "4": "本次先假定有请求且编号0；后续分支可以覆盖编号，default负责撤销valid。",
      "6": "1???匹配最高位为1的请求，低三位不参与这一项比较。1001仍选3。输入Z也会被casez当通配，需另查未知。",
      "7": "01??把最高位限定为0，再选第2位。写成?1??会与上一项重叠，结果将依赖谁写在前面。"
    },
    "lineSources": {
      "4": "  valid=1'b1; index=2'd0;",
      "6": "   4'b1???: index=2'd3;",
      "7": "   4'b01??: index=2'd2;"
    }
  },
  "loops": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "for",
        "初值;条件;步进",
        "固定次数"
      ],
      [
        "integer i",
        "循环索引",
        "不自带时钟"
      ],
      [
        "parity=0",
        "本次计算初值",
        "防反馈"
      ],
      [
        "generate for",
        "展开硬件实例",
        "展开阶段"
      ]
    ],
    "bug": {
      "wrong": "always @(*) for(i=0;i<4;i=i+1) parity=parity^data[i];",
      "why": "缺初始值，计算依赖旧parity。",
      "fix": "always @(*) begin parity=0; for(i=0;i<4;i=i+1) parity=parity^data[i]; end",
      "test": "同输入重复求值应输出同值。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在一个纯组合逻辑块 always @(*) 中写了一个循环 4 次的 for 循环（例如依次异或 4 位数据的每一位）。在综合后的硬件电路中，这 4 次循环迭代代表几个时钟周期（拍）？",
        "options": [
          "必定1ns",
          "不代表时钟拍数",
          "4拍"
        ],
        "correct": 1,
        "explain": "可综合的组合 for 循环在综合阶段会被直接“展开”为重复的硬件逻辑门（这里是 4 级异或门树/链），它没有时钟信号参与，因此完全不代表时钟拍数，也不是固定 1ns，而是在同一组合路径上完成计算。",
        "kind": "choice",
        "revision": 2,
        "objective": "手工展开固定for循环",
        "reviewSection": "study-concept",
        "hint": "想一想组合逻辑块 always @(*) 里有没有时钟信号 clk？综合工具处理固定次数的 for 循环时，是让电路分 4 拍去算，还是直接把它展开成 4 级并联/串联的硬件门？",
        "objectiveId": "loops-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面的组合逻辑用 for 循环计算 4 位输入 data 的奇偶校验位 parity（各位异或）。为了保证每次计算只依赖当前的 data（且 data = 4'b0000 时 parity = 0），需要在进入循环前给 parity 赋一个初始值，请补全空缺处的初始化语句。",
        "template": "always @(*) begin\n ___;\n for(i=0;i<4;i=i+1) parity=parity^data[i];\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "parity=1'b0",
              "parity=0"
            ]
          }
        ],
        "explain": "任何位与 0 异或都等于它自身，所以 0 是异或归约的中性初值。在循环前写 parity = 1'b0;（或 parity = 0;），既能保证 data=4'b0000 时结果为 0，又能确保每次触发 always @(*) 都从干净的初值重新计算，避免读取旧值。",
        "objective": "分清循环次数与时钟拍数",
        "reviewSection": "study-code",
        "hint": "异或运算的“零元/中性值”是什么（0 ^ x = x，还是 1 ^ x = x）？如果不先清零，parity 会带着上一次的旧值参与运算，不仅算错，还会形成组合环路或锁存。",
        "objectiveId": "loops-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已知 4 位标志输入 flags、1 位输出 any_set，且循环变量 integer i 已声明。下面的组合块想用 for 循环计算四位或归约（只要 flags 中任意一位为 1，any_set 就为 1；全 0 时为 0），但循环前的初值设错了。请直接修改下面的 always 块来修复问题。",
        "starter": "always @(*) begin\n any_set=1'b1;\n for(i=0;i<4;i=i+1) any_set=any_set|flags[i];\nend",
        "accepted": [
          "always @(*) begin\n any_set=1'b0;\n for(i=0;i<4;i=i+1) any_set=any_set|flags[i];\nend"
        ],
        "solution": "always @(*) begin\n any_set=1'b0;\n for(i=0;i<4;i=i+1) any_set=any_set|flags[i];\nend",
        "explain": "或运算中只要有一个 1，结果就永远是 1。错误代码把初值设为 1'b1，导致无论 flags 是什么（包括 4'b0000），any_set 恒为 1。把初值改为 any_set = 1'b0; 后，4'b0000 才会输出 0，有任意一位为 1 时才会变为 1。",
        "hint": "把 flags = 4'b0000 代入当前代码走一遍循环：初值是 1'b1，1 | 0 等于几？循环结束时 any_set 会变成什么？思考“或运算”的中性初值应该是 0 还是 1。",
        "context": "input wire [3:0] flags；output reg any_set；integer i已声明。用循环计算四位或归约。",
        "requireReason": true,
        "objective": "选择组合归约的正确初值",
        "reviewSection": "study-code",
        "objectiveId": "loops-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请使用固定次数的 for 循环在 always @(*) 中实现 8 位输入 data 的奇偶校验计算（输出 p），并同时用单目归约异或写出参考输出 p_ref = ^data 进行对照。完成后请手算验证 data 为 8'h00、8'h01、8'h03、8'hFF 时的奇偶结果。",
        "starter": "// 固定8次循环，与归约异或对照",
        "solution": "初始化0后for(i=0;i<8;i=i+1) p=p^data[i]; 参考p_ref=^data；所有256组应一致。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 固定8次循环，与归约异或对照",
        "tests": [
          "对data=00、01、03、FF手算奇偶0、1、0、0；完整256值自动比对在后面的TB课补做。"
        ],
        "objective": "分清循环次数与时钟拍数",
        "reviewSection": "study-code",
        "hint": "仿照 4 位奇偶校验的写法：先在循环前把 p 初始化为 1'b0，再写 for (i = 0; i < 8; i = i + 1) p = p ^ data[i];。手算时只需数清每个数二进制里有几个 1：奇数个 1 得 1，偶数个 1 得 0。",
        "objectiveId": "loops-task-4",
        "explain": "固定边界循环 for (i = 0; i < 8; i = i + 1) 展开后与归约异或 ^data 在功能上完全等价，对 8 位数据的全部 256 种取值输出都一致。其中 8'h00 有 0 个 1（得 0），8'h01 有 1 个 1（得 1），8'h03 有 2 个 1（得 0），8'hFF 有 8 个 1（得 0）。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的 4 位奇偶校验电路 parity4（将 data 的 4 位全部异或）中，当输入 data 依次为 4'b0001、4'b0011、4'b0111 时，输出 parity 会依次是什么？",
        "options": [
          "1,0,1",
          "1,1,1",
          "0,1,0"
        ],
        "correct": 0,
        "explain": "4'b0001 有 1 个 1（奇数），异或结果为 1；4'b0011 有 2 个 1（偶数），异或结果为 0；4'b0111 有 3 个 1（奇数），异或结果为 1。因此输出序列为 1, 0, 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "分清循环次数与时钟拍数",
        "reviewSection": "study-concept",
        "hint": "逐个数一数这三个二进制数里分别包含几个 1：异或运算满足“奇数个 1 结果为 1，偶数个 1 结果为 0”。",
        "objectiveId": "loops-task-5"
      }
    ],
    "lines": {
      "2": "i是展开时索引的整数描述，不是一个每拍自动加一的硬件计数器。",
      "4": "本轮先把parity置0，让结果只取决于本次data。漏掉它会把旧结果带回计算。",
      "5": "循环四次组合计算，不等待四个时钟。固定上界允许工具形成四位异或关系。",
      "6": "每次把一位并入当前parity。data=1011时依次得到1、0、0、1，最终奇数个1使输出1。"
    },
    "lineSources": {
      "2": " integer i;",
      "4": "  parity = 1'b0;",
      "5": "  for(i=0; i<4; i=i+1) begin",
      "6": "   parity = parity ^ data[i];"
    }
  },
  "parameters": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "parameter W=8",
        "外部可覆盖",
        "编译展开常量"
      ],
      [
        "localparam",
        "内部派生",
        "禁止父层覆盖"
      ],
      [
        "genvar",
        "生成索引",
        "不是运行时变量"
      ],
      [
        "begin:g",
        "命名生成块",
        "便于层次定位"
      ]
    ],
    "bug": {
      "wrong": "localparam W=8; // 父层想覆盖",
      "why": "localparam不是可配置参数。",
      "fix": "parameter W=8; localparam LAST=W-1;",
      "test": "分别展开W=1、4、8，检查位宽与功能。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在硬件仿真或芯片真正跑起来之后，能不能像普通变量那样在运行过程中动态修改 parameter W 的值？",
        "options": [
          "能，每拍改变",
          "只有initial能",
          "不能"
        ],
        "correct": 2,
        "explain": "不能。parameter 是编译和展开（elaboration）阶段的常量，用来在生成电路结构时确定位宽和硬件规模。一旦电路展开完成并进入运行阶段，硬件结构就固定了，因此运行时（包括 initial 块或每个时钟周期）都不能再给 parameter 赋值。",
        "kind": "choice",
        "revision": 2,
        "objective": "用参数配置硬件位宽",
        "reviewSection": "study-concept",
        "hint": "想一想 parameter W 在 invert 模块里决定了什么——它决定了连线位宽和 generate 复制出来的反相器个数。电路造好并上电之后，硬件连线数量还能凭空增减吗？",
        "objectiveId": "parameters-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "已有参数化按位取反模块 invert（默认位宽参数 W=8）。现在父模块里有两个 4 位总线信号 a 和 y，请你补全下面例化语句中的参数 W，让这次例化恰好生成 4 个反相器。",
        "template": "invert #(.W(___)) u_inv(.a(a),.y(y));",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "4"
            ]
          }
        ],
        "explain": "在例化时通过 #(.W(4)) 将参数 W 覆盖为 4，综合与仿真工具就会在展开阶段把输入输出端口和 generate 循环次数都固定为 4，恰好生成 4 位反相器电路。",
        "objective": "解释generate在展开时复制硬件",
        "reviewSection": "study-code",
        "hint": "看清父模块传入的总线宽度：a 和 y 都是 4 位。括号里的 .W(___) 就是在例化时把模块参数 W 覆盖成当前需要的位宽数值。",
        "objectiveId": "parameters-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "模块中有一个可由父层覆盖的参数 WIDTH，用来表示地址宽度；内部局部常量 LIMIT 表示最大索引值（应始终等于 WIDTH - 1），必须随 WIDTH 变化而自动更新。下面的代码把位宽写死了，请直接修改这行局部常量声明。",
        "starter": "localparam LIMIT=8-1;",
        "accepted": [
          "localparam LIMIT=WIDTH-1;"
        ],
        "solution": "localparam LIMIT=WIDTH-1;",
        "explain": "原代码把 8 写死了，导致父层把 WIDTH 改为 4 时 LIMIT 仍然是 7，可能引发位宽不匹配或越界访问。用 localparam LIMIT = WIDTH - 1; 从可配置参数推导出派生常量，才能保证无论 WIDTH 怎么改，边界都始终正确。",
        "hint": "试着假设父模块在例化时把 WIDTH 改成了 4：原来的写法 8-1 算出来的 LIMIT 还是 7，就会越界。把写死的数字 8 换成哪个参数名，才能跟着配置自动变化？",
        "context": "WIDTH是可由父层覆盖的模块参数，LIMIT表示最大地址，必须随WIDTH变化。修改局部常量声明。",
        "requireReason": true,
        "objective": "从配置参数推导内部边界",
        "reviewSection": "study-code",
        "objectiveId": "parameters-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请你设计一个参数化的 W 位按位异或模块 xor_bus：接收两个 W 位输入总线 a、b，输出它们的逐位异或结果 y（默认 W=8）。请在给定的模块框架内补全逻辑，并说明如何用 W=1 和 W=8 两组参数测试，同时注明 W>=1 的有效范围限制。",
        "starter": "module xor_bus #(parameter W=8)(input wire [W-1:0] a,b,output wire [W-1:0] y);\nendmodule",
        "solution": "assign y=a^b; 用两组参数展开并检查0^1、AA^55=FF。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module xor_bus #(parameter W=8)(input wire [W-1:0] a,b,output wire [W-1:0] y);\nendmodule",
        "tests": [
          "W=1取0/1输入；W=8取00/FF/AA；逐位异或结果与^两个输入的对应位一致；W=0不在规格内。"
        ],
        "objective": "解释generate在展开时复制硬件",
        "reviewSection": "study-code",
        "hint": "先在模块内部用一条 assign 语句实现 a 和 b 的按位异或（运算符为 ^）。再分别想好 W=1（例如 0^1）和 W=8（例如 8'hAA ^ 8'h55）的预期输出，以及为什么 W=0 不在合法规格内。",
        "objectiveId": "parameters-task-4",
        "explain": "模块核心逻辑只需 assign y = a ^ b;，因为端口声明 [W-1:0] 已经把位宽参数化了。验证时分别例化 W=1（检查 0^1=1、1^1=0）和 W=8（检查 8'hAA ^ 8'h55 = 8'hFF、8'h00 ^ 8'hFF = 8'hFF）；若 W=0 会出现 [-1:0] 的非法位宽范围，因此必须在规格中限定 W>=1。"
      },
      {
        "type": "情境分析",
        "prompt": "回到本课的 invert 模块（内部用 generate for 循环按位生成反相器）。如果在例化时把参数 W 从 4 改成 8，最终展开出来的硬件里会包含多少个反相器？",
        "options": [
          "每拍变动",
          "8",
          "4"
        ],
        "correct": 1,
        "explain": "会生成 8 个反相器。generate for 在编译展开阶段把 assign y[i] = ~a[i]; 复制了 W 份并行的硬件逻辑。把 W 从 4 改成 8，就是把并行生成的反相位从 4 份增加到 8 份，硬件规模在构建时就已确定，不会每拍变动。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释generate在展开时复制硬件",
        "reviewSection": "study-concept",
        "hint": "回忆 generate for(i=0; i<W; i=i+1) 的作用：它不是按时钟周期循环执行的程序，而是在编译展开时把循环体里的硬件语句复制 W 份。",
        "objectiveId": "parameters-task-5"
      }
    ],
    "lines": {
      "1": "W默认8，是建立电路时确定的宽度配置；输入a变化不会改变W。",
      "3": "genvar仅用于generate展开索引，不是运行时寄存器i。",
      "4": "W=4时生成g[0]到g[3]四份连接结构，它们并行工作，不轮流占用一个反相器。",
      "5": "每个生成项将a对应位取反接到y对应位；位之间没有状态传递。"
    },
    "lineSources": {
      "1": "module invert #(parameter W=8)(",
      "3": " genvar i;",
      "4": " generate for(i=0;i<W;i=i+1) begin: g",
      "5": "   assign y[i] = ~a[i];"
    }
  },
  "functions": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "function [3:0] inc",
        "返回4位",
        "Verilog写法"
      ],
      [
        "inc=表达式",
        "设置返回值",
        "不写return"
      ],
      [
        "task",
        "可多输出",
        "时间控制只放TB"
      ],
      [
        "automatic",
        "自动局部存储",
        "非物理动态分配"
      ]
    ],
    "bug": {
      "wrong": "function [3:0] inc; input [3:0] x; #5 inc=x+1; endfunction",
      "why": "函数中不可加入时间等待。",
      "fix": "function [3:0] inc; input [3:0] x; begin inc=x+4'd1; end endfunction",
      "test": "测试0、14、15，得到1、15、0。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "本课的 4 位加一函数 inc(x) 接收一个 4 位输入 x，返回 4 位结果 x + 4'd1。如果调用 inc(15)，它返回的 4 位结果是多少？",
        "options": [
          "0",
          "16",
          "X必然"
        ],
        "correct": 0,
        "explain": "返回 0。4 位无符号数的表示范围是 0 到 15（4'b0000 到 4'b1111）。15 + 1 得到 16（二进制 10000），由于函数返回类型固定为 [3:0] 共 4 位，最高位的进位 1 被截断，结果回绕为 4'b0000（即 0），并不会自动扩宽成 16，也不会变成 X。",
        "kind": "choice",
        "revision": 2,
        "objective": "声明函数的输入与返回值",
        "reviewSection": "study-concept",
        "hint": "把 15 写成 4 位二进制是 4'b1111，加上 1 之后变成 5 位的 5'b10000。但函数返回值只有 4 位，多出来的最高位会被丢弃，剩下的低 4 位是多少？",
        "objectiveId": "functions-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面的传统 Verilog 函数 inc 用于计算 4 位输入 x 加 1 的结果（15 加 1 会回绕为 0）。请按传统 Verilog 的返回值规则，补全函数体中赋值号左边的目标名称。",
        "template": "function [3:0] inc;\n input [3:0] x;\n begin ___ = x + 4'd1; end\nendfunction",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "inc"
            ]
          }
        ],
        "explain": "在传统 Verilog 语法中，function 内部隐含了一个与函数同名的返回值变量，把表达式赋给 inc（即 inc = x + 4'd1;），就表示该函数最终返回这个 4 位计算结果。",
        "objective": "解释函数调用的位宽和硬件含义",
        "reviewSection": "study-code",
        "hint": "传统 Verilog 的 function 里通常不用 return 关键字，而是把计算结果直接赋给一个与当前函数同名的隐含变量。",
        "objectiveId": "functions-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "我们需要一个 4 位减一函数 dec4：输入 4 位无符号数 x，按模 16 规则返回 x - 1（例如输入 5 返回 4，输入 0 回绕为 15）。下面的函数体写错了运算符号，请直接修改整个函数定义。",
        "starter": "function [3:0] dec4;\n input [3:0] x;\n begin dec4=x+4'd1; end\nendfunction",
        "accepted": [
          "function [3:0] dec4;\n input [3:0] x;\n begin dec4=x-4'd1; end\nendfunction"
        ],
        "solution": "function [3:0] dec4;\n input [3:0] x;\n begin dec4=x-4'd1; end\nendfunction",
        "explain": "原代码误写成了加一（x + 4'd1）。把加号改成减号（dec4 = x - 4'd1;）后，输入 5 时返回 4；输入 0 时 4 位无符号减一借位回绕为 4'b1111（即 15），完全符合模 16 减一规格。",
        "hint": "对照题目要求的“减一”，仔细检查函数体里 x 和 4'd1 之间的运算符。改完后可以代入 x=5 和 x=0 心算验证一下结果。",
        "context": "需要4位减一函数dec4，输入x，按模16返回x-1。修改整个函数定义。",
        "requireReason": true,
        "objective": "定义并测试返回减一结果的函数",
        "reviewSection": "study-code",
        "objectiveId": "functions-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请你实现一个 8 位饱和加 1 函数 sat_inc：接收 8 位无符号输入 x，当 x 已经达到最大值 255（8'hff）时保持输出 255 不变，其余情况输出 x + 1。请在给定的函数框架内补全函数体，并考虑如何用 0、254、255 三个边界值验证。",
        "starter": "function [7:0] sat_inc; input [7:0] x;\nendfunction",
        "solution": "begin if(x==8'hff) sat_inc=x; else sat_inc=x+8'd1; end；测0、254、255。",
        "kind": "implementation",
        "revision": 2,
        "interface": "function [7:0] sat_inc; input [7:0] x;\nendfunction",
        "tests": [
          "输入0→1，254→255，255→255；返回8位，不在255回绕。"
        ],
        "objective": "解释函数调用的位宽和硬件含义",
        "reviewSection": "study-code",
        "hint": "先用 if 判断输入 x 是否等于 8 位最大值 8'hff（或 8'd255）：如果是，直接把 sat_inc 赋值为 x（或 8'hff）；否则在 else 分支里赋值为 x + 8'd1。",
        "objectiveId": "functions-task-4",
        "explain": "饱和运算与普通回绕的区别在于到达上限后“顶住不回绕”。通过 begin if(x == 8'hff) sat_inc = x; else sat_inc = x + 8'd1; end 可以把组合逻辑清楚地表达出来：输入 0 得 1，输入 254 得 255，输入 255 仍保持 255。"
      },
      {
        "type": "情境分析",
        "prompt": "如果连续把 14、15、0 作为输入传给本课的 4 位加一函数 inc(x)，它对应的三个输出结果依次是什么？",
        "options": [
          "15,16,1",
          "14,15,0",
          "15,0,1"
        ],
        "correct": 2,
        "explain": "输出依次是 15、0、1。每次调用 inc(x) 都是独立的 4 位组合加法：14+1=15；15+1 在 4 位宽度下回绕为 0（不会输出 16）；0+1=1。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释函数调用的位宽和硬件含义",
        "reviewSection": "study-concept",
        "hint": "function 描述的是纯组合计算，每次调用只看当前输入，不记忆上一次的结果。把 14、15、0 分别加 1，再注意 4 位宽度的回绕规则即可。",
        "objectiveId": "functions-task-5"
      }
    ],
    "lines": {
      "3": "inc声明返回4位的组合函数，调用时输入x会用调用实参替代；没有等待事件。",
      "5": "传统Verilog用函数名inc接收返回值。15+1最终只保留4位，返回0。",
      "7": "a作为实参交给inc，结果持续驱动y；不是在时钟到来时才调用一次的软件流程。"
    },
    "lineSources": {
      "3": " function [3:0] inc;",
      "5": "  begin inc = x + 4'd1; end",
      "7": " assign y = inc(a);"
    }
  },
  "directives": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "`include \"defs.vh\"",
        "文本插入",
        "路径要可找到"
      ],
      [
        "`ifdef INVERT",
        "编译条件",
        "不是输入信号"
      ],
      [
        "`undef WIDTH",
        "清除宏",
        "控制作用范围"
      ],
      [
        "-f files.f",
        "文件列表",
        "包先于使用者"
      ]
    ],
    "bug": {
      "wrong": "`include \"child.v\" // 同时又编译child.v",
      "why": "同一模块可能定义两次。",
      "fix": "// 在files.f各列一次child.v和top.v",
      "test": "两套宏配置分别编译，核对y=a或~a。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的 macro_demo 示例中，代码通过 `ifdef INVERT 来决定输出 y 是 ~a 还是 a。如果编译时没有定义宏 INVERT，那么最终生成的电路输出 y 等于什么？",
        "options": [
          "~a",
          "X",
          "a"
        ],
        "correct": 2,
        "explain": "输出等于 a。`ifdef / `else / `endif 是在编译预处理阶段做文本筛选：未定义 INVERT 时，预处理器会忽略 assign y = ~a;，只把 `else 分支里的 assign y = a; 交给编译器，因此电路直接把输入 a 连到输出 y。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释include与实例化的区别。",
        "reviewSection": "study-concept",
        "hint": "顺着代码里的条件编译结构往下看：`ifdef INVERT 为假时，编译器会跳过 `ifdef 紧跟着的那一行，转而保留哪个分支的文本？",
        "objectiveId": "directives-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "同一个头文件 defs.vh 可能会被工程里的多个文件重复 `include。为了让第二次包含时自动跳过里面的内容，第一次进入 `ifndef DEFS_VH 分支后必须立刻定义保护宏 DEFS_VH。请补全空缺的编译指令（注意保留反引号）。",
        "template": "`ifndef DEFS_VH\n___ DEFS_VH\n// 共享声明\n`endif",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "`define"
            ]
          }
        ],
        "explain": "应填写 `define。这是经典的头文件防重复包含保护（include guard）：第一次包含时 DEFS_VH 尚未定义，于是进入分支并执行 `define DEFS_VH；之后再次包含同一头文件时，`ifndef DEFS_VH 条件不再成立，整段内容就会被安全跳过。",
        "objective": "宏是文本替换，使用时同样有反引号。",
        "reviewSection": "study-code",
        "hint": "想一想 Verilog 里用来“定义一个宏”的预处理指令叫什么，并且记住所有编译指令前面都要带一个反引号 `。",
        "objectiveId": "directives-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "在多文件工程中，有人既在 top.v 里写了 `include \"child.v\"，又把 child.v 加进了编译文件列表一起编译。请分析这种写法会引发什么问题，并写出具体的修改办法与核对步骤。",
        "starter": "`include \"child.v\" // 同时又编译child.v",
        "solution": "// 在files.f各列一次child.v和top.v",
        "explain": "`include 是纯文本粘贴，而不是硬件例化。既 `include \"child.v\" 又编译 child.v，会导致同一个模块在工程里被定义两次而报重复定义错误。正确做法是删掉对 .v 模块文件的 `include，在文件列表 files.f 中将 child.v 和 top.v 各列一次（共享宏则放进带保护宏的 .vh 头文件）；修改后可用两套宏配置分别编译，核对模块无重定义且 y=a 或 y=~a 行为符合预期。",
        "tests": [
          "同一个头文件include两次仍只保留一份定义；源文件列表中每个模块定义只出现一次。"
        ],
        "objective": "宏是文本替换，使用时同样有反引号。",
        "reviewSection": "study-concept",
        "hint": "想一想 `include 的本质是把文件内容原样粘贴到当前文件里。如果 child.v 既被粘贴进 top.v，又被当作独立源文件编译一次，编译器会看到几份 child 模块的定义？",
        "objectiveId": "directives-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请补全一个带防重复包含保护的头文件 defs.vh（保护宏名为 DEFS_VH），并说明如何编写编译文件列表 files.f，确保 top.v 和 child.v 各被编译一次且共享宏只通过头文件引入。",
        "starter": "`ifndef DEFS_VH\n// 补全\n`endif",
        "solution": "`define DEFS_VH置于保护内；files.f列child.v、top.v各一次；共享宏仅include头文件。",
        "kind": "implementation",
        "revision": 2,
        "interface": "`ifndef DEFS_VH\n// 补全\n`endif",
        "tests": [
          "同一个头文件include两次仍只保留一份定义；源文件列表中每个模块定义只出现一次。"
        ],
        "objective": "宏是文本替换，使用时同样有反引号。",
        "reviewSection": "study-code",
        "hint": "在 `ifndef DEFS_VH 与 `endif 之间，第一行先用 `define DEFS_VH 立好“已包含”标记，再放共享宏定义；而 .v 源文件应该统一列在 files.f 里，不要互相 `include。",
        "objectiveId": "directives-task-4",
        "explain": "标准写法是在 `ifndef DEFS_VH 后紧跟 `define DEFS_VH，再写共享宏定义，最后用 `endif 结束。在 files.f 中把 child.v 和 top.v 各列一行，每个模块定义只出现一次；即使多个文件都 `include \"defs.vh\"，头文件保护也能保证宏声明只生效一份。"
      },
      {
        "type": "情境分析",
        "prompt": "针对本课的 macro_demo（4 位输入 a = 4'b1010），先在不定义 INVERT 的情况下编译运行一次，再在定义 INVERT 的情况下重新编译运行一次。这两次构建得到的输出 y 依次是什么？",
        "options": [
          "0101,0101",
          "1010,0101",
          "1010,1010"
        ],
        "correct": 1,
        "explain": "依次是 1010 和 0101。未定义 INVERT 时展开的是 assign y = a;，输出保持 1010；定义 INVERT 后展开的是 assign y = ~a;，1010 逐位取反得到 0101。宏配置改变的是编译生成的电路结构本身，因此两种配置对应两个不同的电路。",
        "kind": "choice",
        "revision": 2,
        "objective": "宏是文本替换，使用时同样有反引号。",
        "reviewSection": "study-concept",
        "hint": "两次编译选择了不同的条件编译分支：第一次走 `else 分支直接输出 a，第二次走 `ifdef INVERT 分支输出按位取反 ~a。把 1010 按位取反看看。",
        "objectiveId": "directives-task-5"
      }
    ],
    "lines": {
      "1": "预处理器把后续`WIDTH文本展开为4；它不是电路输入，不能运行时改变。",
      "4": "编译时定义了INVERT才保留下面的取反assign；未定义时选`else那条，不会综合成可选MUX。",
      "7": "未定义INVERT时，a直接驱动y；与取反关系只会保留其一。",
      "10": "撤销WIDTH宏，避免之后文件意外沿用4这一文本定义；跨文件作用域仍应核对编译顺序。"
    },
    "lineSources": {
      "1": "`define WIDTH 4",
      "4": "`ifdef INVERT",
      "7": " assign y=a;",
      "10": "`undef WIDTH"
    }
  },
  "hierarchy": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "pair_add",
        "顶层",
        "8位输入分成两组"
      ],
      [
        "lo / hi",
        "两份实例",
        "并行"
      ],
      [
        "dut.lo.sum",
        "层次观察",
        "用于TB调试"
      ],
      [
        "task output",
        "多返回接口",
        "RTL task不加延时"
      ]
    ],
    "bug": {
      "wrong": "// 把sums直接当a+b",
      "why": "两个半字节独立求和，没有跨半字节进位。",
      "fix": "// 要完整8位加法则明确连接carry或直接扩位相加",
      "test": "a=0F,b=01时sums低组16，高组0，而a+b=10。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "本课的顶层模块 pair_add 例化了两个 4 位加法器 nibble_add：lo 处理 a[3:0] 与 b[3:0]，hi 处理 a[7:4] 与 b[7:4]，两者各自输出 5 位和拼成 10 位的 sums。请问 pair_add 实现的是一个完整的 8 位加法器吗？",
        "options": [
          "不是，两路独立4位和",
          "是，自动传进位",
          "取决于文件顺序"
        ],
        "correct": 0,
        "explain": "不是，它只是两路独立的 4 位加法。因为 lo 的进位并没有连线传给 hi，低半字节产生的进位只会留在 sums[4] 里，不会加到高半字节上。在硬件中，进位不会自动传递，必须由显式连线决定。",
        "kind": "choice",
        "revision": 2,
        "objective": "正确连接多模块工程",
        "reviewSection": "study-concept",
        "hint": "仔细看 pair_add 里的端口连接：低 4 位加法器 lo 算出来的进位（最高位 sums[4]），有没有连到高 4 位加法器 hi 的输入端？",
        "objectiveId": "hierarchy-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "现在我们想真正实现一个完整的 8 位无符号加法：输入两个 8 位数 a 和 b，输出 9 位完整和 y（保留最高位进位，不能像 pair_add 那样丢掉跨半字节进位）。请补全下面代码中第二个操作数 b 前面的 1 位零扩展。",
        "template": "assign y = {1'b0,a} + {___,b};",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "1'b0"
            ]
          }
        ],
        "explain": "应填写 1'b0。把两个 8 位无符号数都高位补 0 扩展成 9 位（{1'b0, a} + {1'b0, b}），加法器就会执行完整的 9 位运算，既保证低 4 位向高 4 位正常进位，也把第 8 位产生的总进位完整保存在 y[8] 中。",
        "objective": "区分实例、层次与任务",
        "reviewSection": "study-code",
        "hint": "为了让 Verilog 按 9 位来计算加法并保留进位，两个 8 位操作数都需要在高位各补 1 位 0。参照前面 {1'b0, a} 的写法补全 {___, b}。",
        "objectiveId": "hierarchy-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "有同学直接把本课 pair_add 模块输出的 10 位 sums 当作完整 8 位加法 a + b 的结果来用。请指出这种做法错在哪里，并写出具体的修改方案与验证用例。",
        "starter": "// 把sums直接当a+b",
        "solution": "// 要完整8位加法则明确连接carry或直接扩位相加",
        "explain": "pair_add 中高低两个 4 位加法器之间没有进位连线，属于两路独立求和。以 a=8'h0F、b=8'h01 为例，lo 算出 5'h10（十进制 16），hi 算出 5'h00，并没有把进位传给高半字节，而真正的 a+b 应为 9'h010。若需要完整 8 位加法，应显式把低半字节的进位连入高半字节加法器，或直接写 assign y = {1'b0, a} + {1'b0, b};，并用 0F+01=010、FF+01=100、FF+FF=1FE 核对。",
        "tests": [
          "a=0F,b=01应9位010；a=FF,b=01应100；a=b=FF应1FE。"
        ],
        "objective": "区分实例、层次与任务",
        "reviewSection": "study-concept",
        "hint": "代入一对会产生跨半字节进位的 16 进制数试试，比如 a = 8'h0F、b = 8'h01：看看低 4 位 F+1 算出的进位有没有加到高 4 位上去。",
        "objectiveId": "hierarchy-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请把前面分离的两路半字节加法改写为一个完整的 8 位加法模块 add8（输入 8 位 a、b，输出 9 位 y），在给定模块框架内写出实现代码，并列出 8'h0F + 8'h01 和 8'hFF + 8'h01 的 9 位十六进制预期输出。",
        "starter": "module add8(input wire [7:0] a,b,output wire [8:0] y);\nendmodule",
        "solution": "assign y={1'b0,a}+{1'b0,b}; 两测试为010、100。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module add8(input wire [7:0] a,b,output wire [8:0] y);\nendmodule",
        "tests": [
          "a=0F,b=01应9位010；a=FF,b=01应100；a=b=FF应1FE。"
        ],
        "objective": "区分实例、层次与任务",
        "reviewSection": "study-code",
        "hint": "用拼接运算符把 a 和 b 都在最高位补 1'b0 后直接相加，赋给 9 位输出 y。计算预期值时注意 9 位结果可以表示到 9'h1FE。",
        "objectiveId": "hierarchy-task-4",
        "explain": "在模块内写 assign y = {1'b0, a} + {1'b0, b}; 即可完成 8 位全加并保留进位。验证边界：8'h0F + 8'h01 = 9'h010（验证跨半字节进位），8'hFF + 8'h01 = 9'h100（验证最高位进位），8'hFF + 8'hFF = 9'h1FE。"
      },
      {
        "type": "情境分析",
        "prompt": "在原本的 pair_add 模块中，输入十六进制数 a = 8'h11、b = 8'h22（即高低半字节分别是 1 和 2）。请问高半字节加法器 hi 和低半字节加法器 lo 算出的两组和分别是多少？",
        "options": [
          "高1、低2",
          "高0、低33",
          "高3、低3"
        ],
        "correct": 2,
        "explain": "高组为 3、低组为 3。lo 计算 a[3:0] + b[3:0] = 1 + 2 = 3，hi 计算 a[7:4] + b[7:4] = 1 + 2 = 3，两路都没有产生进位，因此两组独立输出都是 3。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分实例、层次与任务",
        "reviewSection": "study-concept",
        "hint": "把 a = 8'h11 拆成高 4 位 4'h1 和低 4 位 4'h1，把 b = 8'h22 拆成高 4 位 4'h2 和低 4 位 4'h2，再分别把对应半字节相加。",
        "objectiveId": "hierarchy-task-5"
      }
    ],
    "lines": {
      "2": "两个半字节先各补0，再相加得到5位，保留各自的进位。",
      "5": "lo只计算低半字节和，sums[4:0]接收其完整5位结果，不会自动把进位送入hi。",
      "6": "hi独立计算高半字节和。因此0F+01得到低组10000、高组00000，这不是完整8位加法的010。"
    },
    "lineSources": {
      "2": " assign sum={1'b0,a}+{1'b0,b};",
      "5": " nibble_add lo(.a(a[3:0]),.b(b[3:0]),.sum(sums[4:0]));",
      "6": " nibble_add hi(.a(a[7:4]),.b(b[7:4]),.sum(sums[9:5]));"
    }
  },
  "reset": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "!rst_n",
        "低有效复位",
        "先判断"
      ],
      [
        "else if(en)",
        "次优先",
        "未使能保持"
      ],
      [
        "negedge rst_n",
        "异步断言",
        "不同于同步复位"
      ],
      [
        "释放复位",
        "域内同步",
        "仍需时序检查"
      ]
    ],
    "bug": {
      "wrong": "always @(posedge clk) if(en) q<=d; else if(!rst_n) q<=0;",
      "why": "en=1时复位可能被忽略。",
      "fix": "always @(posedge clk) if(!rst_n) q<=0; else if(en) q<=d;",
      "test": "复位与使能同时有效，沿后必须0。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的同步低有效复位寄存器 enabled_reg 中，如果复位信号 rst_n 刚刚拉低变成 0，但此时还没有遇到时钟上升沿，寄存器的输出 Q 会怎么变化？",
        "options": [
          "变Z",
          "先保持到有效沿",
          "立即清零"
        ],
        "correct": 1,
        "explain": "先保持原值，直到下一个时钟有效沿（上升沿）才清零。同步复位只在时钟上升沿时刻去采样 rst_n 的电平；在两个时钟沿之间即使 rst_n 变低，触发器也不会立刻响应，只有异步复位才会在无时钟沿时立即清零。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分同步与异步复位",
        "reviewSection": "study-concept",
        "hint": "看清敏感列表 always @(posedge clk)：在没有时钟上升沿到来的这段时间里，这个 always 块会被触发执行吗？",
        "objectiveId": "reset-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面是一个带同步低有效复位（rst_n）和加载使能（en）的 4 位寄存器。规格要求：当 rst_n=0 时必须优先清零，压过 en=1 的加载请求；只有在非复位状态且 en=1 时才把输入 d 写入 q。请补全第二条分支前的连接关键字。",
        "template": "always @(posedge clk) begin\n if(!rst_n) q<=4'd0;\n ___(en) q<=d;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "else if"
            ]
          }
        ],
        "explain": "应填写 else if。用 if(!rst_n) ... else if(en) ... 构成互斥的优先级链，确保复位条件永远排在最前面；只要 rst_n=0，无论 en 是 0 还是 1，都只会执行清零分支，不会被加载分支覆盖。",
        "objective": "解释复位、使能、保持的优先级",
        "reviewSection": "study-code",
        "hint": "如果这里只写 if(en)，当 rst_n=0 且 en=1 同时出现时，后面的赋值会覆盖前面的清零。用什么关键字才能让加载分支与复位分支互斥？",
        "objectiveId": "reset-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "某单比特寄存器有输入时钟 clk、低有效复位 rst_n、使能 en、数据 d 以及输出 q。规格明确要求实现“同步低有效复位 + en 使能”，也就是绝对不能在两个时钟沿之间因为 rst_n 变化而立刻改变 q。下面的 always 块存在复位类型错误，请直接修改（不必补写外层 module）。",
        "starter": "always @(posedge clk or negedge rst_n) begin\n if(!rst_n) q<=0;\n else if(en) q<=d;\nend",
        "accepted": [
          "always @(posedge clk) begin\n if(!rst_n) q<=0;\n else if(en) q<=d;\nend"
        ],
        "solution": "always @(posedge clk) begin\n if(!rst_n) q<=0;\n else if(en) q<=d;\nend",
        "explain": "原代码把 negedge rst_n 写进了敏感列表，实现成了异步复位，导致在时钟沿之间拉低 rst_n 时 q 会立刻变 0。删去 or negedge rst_n，改为 always @(posedge clk)，就能让复位和使能一样严格在时钟上升沿采样生效。",
        "hint": "先看 always 括号里的敏感列表：or negedge rst_n 会让电路在 rst_n 一下降时就不管时钟立刻触发。要把异步复位改成同步复位，敏感列表里应该只留什么？",
        "context": "input wire clk,rst_n,en,d；output reg q。规格是同步低有效复位、en使能。不能在两沿间因rst_n变化立刻改q。",
        "requireReason": true,
        "objective": "按同步复位规格选择事件列表",
        "reviewSection": "study-code",
        "objectiveId": "reset-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请你实现一个 8 位同步低有效复位、带使能的寄存器模块 reg8（时钟 clk，低有效复位 rst_n，使能 en，8 位输入 d，8 位输出 q）。请在给定框架内补全代码，并列出覆盖复位、保持、加载、复位优先四种场景的测试用例。",
        "starter": "module reg8(input wire clk,rst_n,en,input wire [7:0] d,output reg [7:0] q);\nendmodule",
        "solution": "always @(posedge clk) if(!rst_n) q<=0; else if(en) q<=d; 测d=AA,en=0保持及rst_n=0,en=1清零。",
        "kind": "implementation",
        "revision": 2,
        "interface": "module reg8(input wire clk,rst_n,en,input wire [7:0] d,output reg [7:0] q);\nendmodule",
        "tests": [
          "rst_n=0时不论en为何值，采样沿后Q=0；rst_n=1,en=0保持；rst_n=1,en=1加载d。"
        ],
        "objective": "解释复位、使能、保持的优先级",
        "reviewSection": "study-code",
        "hint": "使用 always @(posedge clk) 和非阻塞赋值 <=。分支顺序先判断 if(!rst_n) 清零，再判断 else if(en) 加载 d；都不满足时自然保持原值。测试时记得特意安排一组 rst_n=0 且 en=1 的冲突场景。",
        "objectiveId": "reset-task-4",
        "explain": "核心代码为 always @(posedge clk) begin if(!rst_n) q <= 8'd0; else if(en) q <= d; end。完整验证需要四组场景：1）rst_n=0, en=0 时沿后清零；2）rst_n=1, en=1, d=8'hAA 时沿后加载 AA；3）rst_n=1, en=0 时改变 d，沿后仍保持 AA；4）rst_n=0, en=1 同时有效时，沿后仍优先清零为 0。"
      },
      {
        "type": "波形分析",
        "prompt": "观察下面的同步复位寄存器波形：初始输出 Q = 5，第一列 clk=0、rst_n=1；第二列 rst_n 拉低为 0，但 clk 仍为 0；第三列 clk 上升为 1（出现上升沿），此时 rst_n 仍为 0。请依次填写第二列和第三列的 Q 值，用英文逗号分隔。",
        "explain": "答案是 5,0。第二列虽然 rst_n 已经变低，但 clk 没有上升沿，同步复位寄存器保持原值 5；到了第三列 clk 出现上升沿，寄存器采样到 rst_n=0，于是把 Q 清零为 0。",
        "kind": "answer",
        "revision": 2,
        "wave": {
          "signals": [
            [
              "clk",
              [
                0,
                0,
                1
              ]
            ],
            [
              "rst_n",
              [
                1,
                0,
                0
              ]
            ],
            [
              "Q",
              [
                5,
                5,
                0
              ]
            ]
          ],
          "caption": "rst_n 为低时请求同步清零。",
          "answer": [
            "5,0"
          ],
          "predictSignal": "Q"
        },
        "accepted": [
          "5,0"
        ],
        "objective": "解释复位、使能、保持的优先级",
        "reviewSection": "study-concept",
        "hint": "同步复位只在 clk 出现上升沿（0 变 1）的那一列才采样 rst_n。分别检查第二列和第三列有没有出现时钟上升沿，再决定 Q 是保持 5 还是清零为 0。",
        "objectiveId": "reset-task-5"
      }
    ],
    "kind": "enabled",
    "hardware": "dff",
    "lines": {
      "3": "敏感事件只有posedge clk，所以rst_n拉低本身不会立即改q。这是同步复位。",
      "4": "!rst_n为真说明低有效复位被请求，q安排清零；即便en同时为1也不执行else。",
      "5": "非复位且en为1才装入d；en为0没有赋值，寄存器保持旧q。保持在时序过程里是正确需求。",
      "8": "把negedge rst_n加入事件列表后才成为异步置零。释放仍需核对恢复/移除时序，不能只换名字。"
    },
    "lineSources": {
      "3": " always @(posedge clk) begin",
      "4": "  if(!rst_n) q <= 4'd0;",
      "5": "  else if(en) q <= d;",
      "8": " // @(posedge clk or negedge rst_n)"
    }
  },
  "shift-pulse": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "prev<=sig",
        "记录本次供下拍",
        "读旧值"
      ],
      [
        "sig & ~prev",
        "上升检测",
        "结果寄存"
      ],
      [
        "history[2:0]",
        "保留旧低3位",
        "最高位丢弃"
      ],
      [
        "pulse",
        "一个周期有效",
        "不是固定ns脉宽"
      ]
    ],
    "bug": {
      "wrong": "prev=sig; pulse=sig & ~prev;",
      "why": "阻塞先改prev使检测恒0。",
      "fix": "prev<=sig; pulse<=sig & ~prev;",
      "test": "初0时连续采0,1,1,0,1，脉冲应0,1,0,0,1。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的上升沿单周期脉冲检测模块 rise_pulse 中，如果输入信号 sig 从 0 变成 1 之后一直保持为 1，那么输出脉冲 pulse 会一直保持为 1 吗？",
        "options": [
          "每拍交替",
          "不会，仅首次上升一个周期",
          "会"
        ],
        "correct": 1,
        "explain": "不会，pulse 只会在 sig 首次从 0 变为 1 后的那一个时钟周期内拉高为 1。因为同一拍里 prev<=sig 会把 prev 更新为 1，下一拍再计算 sig & ~prev 时，虽然 sig 仍为 1，但 ~prev 已经变成 0，所以 pulse 会立刻回到 0。",
        "kind": "choice",
        "revision": 2,
        "objective": "画出sig依次0、1、1、0时pulse序列。",
        "reviewSection": "study-concept",
        "hint": "追踪一下连续两拍里 prev 的变化：第一拍 sig=1 时旧 prev=0，所以 pulse=1，同时 prev 被更新成 1；到了第二拍 sig 还是 1，但此时 prev 已经变成几了？",
        "objectiveId": "shift-pulse-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "输入 sig 已经同步到本时钟域，寄存器 prev 保存上一拍采样到的 sig 值。现在要在同一个时钟上升沿里更新 prev，并仅在 sig 发生 0→1 上升变化的那一拍产生单周期高脉冲 pulse。请补全下面非阻塞赋值右侧的逻辑表达式。",
        "template": "prev<=sig;\npulse<=___;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "sig&~prev"
            ]
          }
        ],
        "explain": "应填写 sig & ~prev。由于两条语句都用非阻塞赋值，pulse<=sig & ~prev 在时钟沿读取的是刚采到的新 sig 与尚未更新的旧 prev，因此恰好只在 0→1 跳变的那一拍为 1，其余情况（0→0、1→1、1→0）都为 0。",
        "objective": "非阻塞赋值让pulse读到旧prev，而不是刚安排的新值。",
        "reviewSection": "study-code",
        "hint": "因为使用了非阻塞赋值 <=，本拍计算 pulse 时读到的 prev 仍然是上一拍的旧值。想想“这一拍 sig 是 1，且上一拍 prev 是 0”用位运算符怎么写。",
        "objectiveId": "shift-pulse-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "有一个同域输入信号 sig，配合时钟 clk 和低有效同步复位 rst_n，内部寄存器 prev 保存上一拍值，输出 pulse 为单周期检测脉冲。规格要求检测 1→0 的下降沿变化，复位时 prev 和 pulse 全清 0。下面的 always 块错写成了上升沿检测，请直接修改（不必补写外层 module）。",
        "starter": "always @(posedge clk) begin\n if(!rst_n) begin prev<=0; pulse<=0; end\n else begin prev<=sig; pulse<=sig & ~prev; end\nend",
        "accepted": [
          "always @(posedge clk) begin\n if(!rst_n) begin prev<=0; pulse<=0; end\n else begin prev<=sig; pulse<=~sig & prev; end\nend"
        ],
        "solution": "always @(posedge clk) begin\n if(!rst_n) begin prev<=0; pulse<=0; end\n else begin prev<=sig; pulse<=~sig & prev; end\nend",
        "explain": "原代码的 sig & ~prev 检测的是上升沿（旧 0 新 1）。要改成下降沿检测，需要满足“上一拍 prev=1 且这一拍 sig=0”，因此应把 pulse 的赋值改为 pulse <= ~sig & prev;。",
        "hint": "分别把 0→1（旧 prev=0、新 sig=1）和 1→0（旧 prev=1、新 sig=0）代入 sig & ~prev 试试。要让 1→0 时结果为 1，取反符号应该放在哪个信号前面？",
        "context": "同域sig；clk,rst_n输入，prev和pulse为reg。要求检测1→0下降变化，复位全0。",
        "requireReason": true,
        "objective": "将变化检测迁移为下降沿检测",
        "reviewSection": "study-code",
        "objectiveId": "shift-pulse-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请你设计一个同域下降沿脉冲检测与 8 位采样历史记录模块：时钟上升沿记录最近 8 拍的 sig 历史（history），并在 sig 发生 1→0 跳变时输出一个周期的 pulse。请说明复位策略并写出核心时序逻辑，同时给出初始 prev=1 时、sig 依次采样为 1, 1, 0, 0, 1 五拍对应的 pulse 序列预期。",
        "starter": "// 初始prev=0，明确复位策略",
        "solution": "pulse<=~sig & prev; history<={history[6:0],sig}; 预期0,0,1,0,0。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 初始prev=0，明确复位策略",
        "tests": [
          "初prev=1，sig按沿1、1、0、0、1，下降沿脉冲应0、0、1、0、0；输入必须已在本时钟域同步。"
        ],
        "objective": "非阻塞赋值让pulse读到旧prev，而不是刚安排的新值。",
        "reviewSection": "study-code",
        "hint": "下降沿检测用 ~sig & prev，8 位移位历史可以用拼接 {history[6:0], sig} 左移存入新采样值。逐拍列出（旧 prev, 当前 sig）对：(1,1)、(1,1)、(1,0)、(0,0)、(0,1)，就能一眼看出哪一拍出脉冲。",
        "objectiveId": "shift-pulse-task-4",
        "explain": "核心逻辑为 prev <= sig; pulse <= ~sig & prev; history <= {history[6:0], sig};（复位时按规格将 prev、pulse、history 清零，或在测试中明确初始 prev=1）。当初始 prev=1 且 sig 依次为 1, 1, 0, 0, 1 时，只有第 3 拍满足旧 prev=1、新 sig=0，因此 pulse 序列预期为 0, 0, 1, 0, 0。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的上升沿脉冲检测模块 rise_pulse 中，假设初始状态 prev = 0，随后连续 4 个时钟上升沿依次采样到 sig = 1, 1, 0, 1。请问这 4 拍输出的 pulse 序列依次是什么？",
        "options": [
          "1,0,0,1",
          "1,1,0,1",
          "0,1,1,0"
        ],
        "correct": 0,
        "explain": "pulse 序列为 1, 0, 0, 1。第 1 拍旧 prev=0、新 sig=1，检测到上升沿输出 1；第 2 拍旧 prev=1、新 sig=1，保持高电平输出 0；第 3 拍旧 prev=1、新 sig=0，下降沿输出 0；第 4 拍旧 prev=0、新 sig=1，再次检测到上升沿输出 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "非阻塞赋值让pulse读到旧prev，而不是刚安排的新值。",
        "reviewSection": "study-concept",
        "hint": "逐拍核对（旧 prev → 当前 sig）：第 1 拍 0→1，第 2 拍 1→1，第 3 拍 1→0，第 4 拍 0→1。记住只有 0→1 时 pulse 才为 1。",
        "objectiveId": "shift-pulse-task-5"
      }
    ],
    "lines": {
      "8": "prev安排保存本沿sig，但这行没有立刻改变后面的prev读取值。",
      "9": "pulse比较本沿sig与上一沿保存的prev；从0到1的第一个采样沿输出1，连续高电平只输出一次。sig应已属于本时钟域。",
      "10": "旧history低3位左移，最新sig接最低位。history=1010,sig=1后为0101，最高旧位被丢弃。"
    },
    "lineSources": {
      "8": "   prev<=sig;",
      "9": "   pulse<=sig & ~prev;",
      "10": "   history<={history[2:0],sig};"
    }
  },
  "alu": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "sum[4]",
        "无符号进位",
        "不等于signed溢出"
      ],
      [
        "sum[3:0]",
        "低4位结果",
        "截断明确"
      ],
      [
        "op",
        "操作码",
        "规格固定"
      ],
      [
        "default",
        "非法码行为",
        "本例清0"
      ]
    ],
    "bug": {
      "wrong": "case(op) 0:{carry,y}=a+b; 1:y=a&b; endcase",
      "why": "逻辑分支没有给carry赋值。",
      "fix": "y=0; carry=0; case(op) 0:{carry,y}={1'b0,a}+{1'b0,b}; 1:y=a&b; default:y=0; endcase",
      "test": "先15+1，再切AND，carry必须清0。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的 4 位无符号 ALU（alu4）中，当选择加法运算（op=2'd0）且输入 a = 15（4'b1111）、b = 1（4'b0001）时，输出的进位标志 carry 和 4 位结果 y 分别是多少？",
        "options": [
          "1/0",
          "0/0",
          "0/16"
        ],
        "correct": 0,
        "explain": "carry = 1，y = 0（即 1/0）。alu4 先把 4 位输入高位补 0 扩成 5 位相加，15 + 1 得到 5 位和 5'b10000；最高位 1 作为无符号进位输出到 carry，低 4 位 0000 作为结果输出到 y，4 位宽度的 y 不可能装下 16。",
        "kind": "choice",
        "revision": 2,
        "objective": "给每个op至少设计一组测试，并加上全0和最大值边界。",
        "reviewSection": "study-concept",
        "hint": "先算出 15 + 1 的 5 位二进制完整和 5'b10000：最高位第 5 位（sum[4]）送给 carry，低 4 位（sum[3:0]）送给 y。",
        "objectiveId": "alu-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在 4 位无符号加法中，我们已经先把 a 和 b 高位补 0 扩展后相加，得到了 5 位结果 sum，并把低 4 位 sum[3:0] 赋给了输出 y。请填写空缺的位号，从 sum 中取出无符号进位 carry，使 15 + 1 能正确产生 carry = 1。",
        "template": "sum={1'b0,a}+{1'b0,b};\ny=sum[3:0]; carry=sum[___];",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "4"
            ]
          }
        ],
        "explain": "应填写 4。5 位信号 sum[4:0] 中，sum[3:0] 是低 4 位和，最高位 sum[4] 就是两个 4 位无符号数相加产生的进位位。",
        "objective": "先扩展输入再加，保留第5位。",
        "reviewSection": "study-code",
        "hint": "Verilog 的位号从 0 开始数：5 位向量 sum 的声明是 [4:0]，低 4 位是 3、2、1、0，那么最高位（第 5 位）的下标是几？",
        "objectiveId": "alu-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "有一个简易组合运算单元：输入两个 4 位总线 a、b 和 1 位操作选择信号 op，输出 4 位结果 y。规格要求：op=0 时做按位与运算，op=1 时做按位异或运算。下面的 always 块把其中一个运算符写错了，请直接修改（不必补写外层 module）。",
        "starter": "always @(*) begin\n if(op) y=a|b;\n else y=a&b;\nend",
        "accepted": [
          "always @(*) begin\n if(op) y=a^b;\n else y=a&b;\nend"
        ],
        "solution": "always @(*) begin\n if(op) y=a^b;\n else y=a&b;\nend",
        "explain": "原代码在 if(op) 分支里误用了按位或运算符 |，而不是按位异或运算符 ^。当 a=b=4'b1111 且 op=1 时，按位或会得到 4'b1111，而按位异或应为 4'b0000。把 y = a | b; 改为 y = a ^ b; 即可修复。",
        "hint": "找一组能让“按位或 |”和“按位异或 ^”结果不一样的测试数据，比如 a = 4'b1111、b = 4'b1111：按位异或应该得 4'b0000，而原代码在 op=1 时算出来是多少？",
        "context": "input wire [3:0] a,b；input wire op；output reg [3:0] y。op=0与运算，op=1异或运算。",
        "requireReason": true,
        "objective": "用反例区分异或与或",
        "reviewSection": "study-code",
        "objectiveId": "alu-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请把本课的 4 位 ALU 扩展，加入按位或（OR）和无符号减法（SUB）运算：先设计好操作码 op 的位宽与编码表，明确减法标志（例如借位 borrow）的定义且不要与加法 carry 混为一谈，再写出核心组合逻辑并列出各操作的典型边界测试预期（如 a=F,b=1 及 a=0,b=1）。",
        "starter": "// 先写操作码表与标志规格",
        "solution": "扩大op宽度；每分支赋y和标志。减法标志可定义borrow=(a<b)，不可与加法carry混称。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 先写操作码表与标志规格",
        "tests": [
          "a=F,b=1：加法进位1、结果0；OR结果F；减法E且无借位；a=0,b=1减法借位1、低4位F。先在规格中约定借位含义。"
        ],
        "objective": "先扩展输入再加，保留第5位。",
        "reviewSection": "study-code",
        "hint": "原本 2 位 op 只有 4 个编码（0~3），加上 OR 和 SUB 后先确认是否需要把 op 扩宽到 3 位。记得在 always @(*) 开头给 y 和标志位赋默认值以防锁存器，并把减法借位清晰定义为 borrow = (a < b)。",
        "objectiveId": "alu-task-4",
        "explain": "扩展 ALU 时应先写清规格表：扩宽 op（如 3 位）为 ADD、AND、XOR、OR、SUB 分配唯一编码，并在 always @(*) 顶部先赋默认 y=4'd0、carry=1'b0（以及 borrow=1'b0）。减法用无符号借位 borrow = (a < b) 单独表示，不与加法进位混称。测试 a=4'hF, b=4'h1 时：加法 y=0, carry=1；OR 得 F；减法 y=E, borrow=0；测试 a=4'h0, b=4'h1 时：减法 y=F, borrow=1。"
      },
      {
        "type": "情境分析",
        "prompt": "回到本课的 alu4 模块，固定输入 a = 4'hF（15）、b = 4'h1（1），先把操作码 op 设为加法（2'd0），随后立刻把 op 切换为按位异或（2'd2）。请问这两步对应的 carry 输出依次是什么？",
        "options": [
          "1,1",
          "0,1",
          "1,0"
        ],
        "correct": 2,
        "explain": "依次是 1 和 0（即 1,0）。op 为加法时，15+1 产生进位，carry=sum[4]=1；切换到 XOR 分支时，该分支不修改 carry，沿用 always @(*) 开头设定的默认值 carry=1'b0，既避免了意外锁存器，也防止上一条指令的进位残留。",
        "kind": "choice",
        "revision": 2,
        "objective": "先扩展输入再加，保留第5位。",
        "reviewSection": "study-concept",
        "hint": "查看 alu4 里 always @(*) 的开头两行：每次组合块重新计算时，carry 都会先被默认清零为 1'b0，只有在加法分支里才会被赋值为 sum[4]。",
        "objectiveId": "alu-task-5"
      }
    ],
    "lines": {
      "5": "sum宽5位，保存两个4位数之和及进位；使用阻塞赋值让下面case读本次sum。",
      "6": "每次重算都先清y、carry，所以切换到AND/XOR操作不会留住加法的旧进位。",
      "8": "op=0取sum低4位为y，第4位为无符号进位。例如F+1得到y=0,carry=1。",
      "10": "op=2每位异或，不能用逻辑||替换；carry沿用本次默认0。"
    },
    "lineSources": {
      "5": "  sum={1'b0,a}+{1'b0,b};",
      "6": "  y=4'd0; carry=1'b0;",
      "8": "   2'd0: begin y=sum[3:0]; carry=sum[4]; end",
      "10": "   2'd2: y=a ^ b;"
    }
  },
  "moore-mealy": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "当前状态",
        "prev",
        "历史信息"
      ],
      [
        "Mealy",
        "状态和当前输入",
        "沿间可变"
      ],
      [
        "Moore",
        "状态/寄存输出",
        "沿后更新"
      ],
      [
        "延迟",
        "以接收事件定义",
        "不能只看图形位置"
      ]
    ],
    "bug": {
      "wrong": "assign done=next_state==DONE; // 声称严格Moore",
      "why": "next_state含当前输入，输出可能沿前变化。",
      "fix": "assign done=state==DONE;",
      "test": "改变start但不给时钟，检查输出是否按规格保持。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的“连续两个 1”检测器 detect11 中，mealy 输出由组合语句 assign mealy = prev & bit_in; 驱动。假设当前寄存器 prev 已经是 1，在两个时钟上升沿之间，输入 bit_in 突然从 0 变成 1，此时 mealy 输出会怎么变化？",
        "options": [
          "保持0",
          "立即逻辑变1",
          "必须下一沿"
        ],
        "correct": 1,
        "explain": "会立即在组合逻辑上变成 1。Mealy 型输出直接依赖当前状态（prev）和当前输入（bit_in），因此只要 prev=1 且 bit_in 在沿间变为 1，mealy 就会在下一个时钟沿到来之前立刻响应为 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分沿间与沿后输出",
        "reviewSection": "study-concept",
        "hint": "注意 mealy 是由 assign 连续赋值驱动的纯组合逻辑，它的值直接取决于当前的 prev 和当前的 bit_in，不需要等待时钟沿。",
        "objectiveId": "moore-mealy-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在连续“11”检测器中，寄存器 prev 保存了上一拍采样到的输入位，bit_in 表示当前输入位。我们需要一个 Mealy 型组合输出 mealy，只要上一位和当前位都是 1 就在沿间立刻拉高。请补全下面 assign 语句右侧的逻辑表达式。",
        "template": "assign mealy = ___;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "prev&bit_in"
            ]
          }
        ],
        "explain": "应填写 prev & bit_in。Mealy 输出直接把当前状态 prev 和当前输入 bit_in 做按位与，从而在第二个 1 刚出现时就能在时钟沿前立刻给出检测结果。",
        "objective": "说明寄存输出的延迟代价",
        "reviewSection": "study-code",
        "hint": "“上一位 prev 为 1，并且当前位 bit_in 也为 1”，用哪个按位逻辑运算符可以把两个条件同时满足的要求连接起来？",
        "objectiveId": "moore-mealy-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "现有一个连续“11”的 Mealy 组合检测电路：输入 prev 代表上一拍的位值，bit_in 代表当前输入位，输出 detect 要求仅在两者同时为 1 时拉高并在沿间立即响应。下面的代码逻辑门用错了，请直接修改这一行 assign 语句。",
        "starter": "assign detect=prev | bit_in;",
        "accepted": [
          "assign detect=prev & bit_in;"
        ],
        "solution": "assign detect=prev & bit_in;",
        "explain": "原代码用了按位或 |，导致只有一位是 1（01 或 10）时也会误报检测成功。改为 assign detect = prev & bit_in; 后，只有上一位和当前位同时为 1 时 detect 才为 1，符合连续 11 的 Mealy 组合检测规格。",
        "hint": "把 (prev, bit_in) 的四种组合 00、01、10、11 分别代入原代码 prev | bit_in，你会发现 01 和 10 也会输出 1。换成哪个运算符才能只让 11 输出 1？",
        "context": "input wire prev,bit_in；output wire detect。prev是上一位，要求检测连续11，并在沿间组合响应。",
        "requireReason": true,
        "objective": "用上一位和当前位共同检测11",
        "reviewSection": "study-code",
        "objectiveId": "moore-mealy-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "在 detect11 检测器中，初始状态 prev=0、moore=0，随后在连续 4 个时钟周期里依次输入 bit_in 序列 1, 1, 0, 1。请你分别写出每个时钟沿之前（沿前）观察到的 mealy 序列，以及每个时钟沿之后（沿后）观察到的 moore 序列，并说明为什么观察 Mealy 输出必须注明相位。",
        "starter": "初始prev=0、moore=0",
        "solution": "每个沿前mealy按旧prev和输入为0,1,0,0；沿后moore同序列。沿后mealy还可能因prev提交而改变，因此须标相位。",
        "kind": "implementation",
        "revision": 2,
        "interface": "初始prev=0、moore=0",
        "tests": [
          "给定初prev=0、moore=0，输入1、1、0、1：Mealy各沿前结果0、1、0、0，Moore各沿后结果0、1、0、0；另在prev=1时沿间改bit_in，比较是否立即响应。"
        ],
        "objective": "说明寄存输出的延迟代价",
        "reviewSection": "study-code",
        "hint": "逐拍推导：第 1 拍沿前 prev=0, bit_in=1，沿后 prev 更新为 1、moore 更新为 0&1=0；第 2 拍沿前 prev=1, bit_in=1，沿后 prev=1、moore=1&1=1……继续推完第 3、4 拍，并想想沿后 prev 变了之后如果 bit_in 还没变，mealy 会发生什么。",
        "objectiveId": "moore-mealy-task-4",
        "explain": "4 拍中，每个时钟沿之前观察到的 mealy 序列为 0, 1, 0, 0；每个时钟沿之后观察到的寄存输出 moore 序列同样为 0, 1, 0, 0（比沿前 mealy 晚半拍/到沿后才稳定）。之所以必须标明观察相位，是因为时钟沿一过，prev 就会更新为新值，如果此时 bit_in 还没切换到下一拍的数据，沿后的 mealy 可能会短暂跳变（例如第 1 拍沿后 prev 刚变 1 而 bit_in 仍为 1 时，mealy 会立刻变 1）。"
      },
      {
        "type": "情境分析",
        "prompt": "在 detect11 模块的运行过程中，某时刻寄存器 prev=1、moore=0，此时在时钟沿到来之前输入 bit_in 刚变成 1（还没有遇到新的时钟上升沿）。请问此刻 mealy 和 moore 的值分别是多少？",
        "options": [
          "mealy=1,moore=0",
          "都1",
          "都0"
        ],
        "correct": 0,
        "explain": "mealy=1，moore=0。因为 mealy 是组合输出，prev=1 且 bit_in=1 时它不等时钟沿就会立刻变为 1；而 moore 是寄存输出，必须等到下一个时钟上升沿采样后才会把 1 锁存进去，因此沿前仍保持 0。",
        "kind": "choice",
        "revision": 2,
        "objective": "说明寄存输出的延迟代价",
        "reviewSection": "study-concept",
        "hint": "分别看两个输出的驱动方式：mealy 是 assign 组合逻辑，立刻看 prev & bit_in；而 moore 是在 always @(posedge clk) 里赋值的寄存器，没到上升沿它会更新吗？",
        "objectiveId": "moore-mealy-task-5"
      }
    ],
    "lines": {
      "2": "prev保存上一采样位，表示检测器的历史状态。它不是当前输入的另一名字。",
      "3": "prev与当前bit_in相与，只要这两个条件在沿间成立，mealy就可立刻变化。",
      "6": "两条<=都读旧prev。moore把当前检测结果保存到输出寄存器，沿后变化；这是把输出纳入扩展状态的实现。"
    },
    "lineSources": {
      "2": " reg prev;",
      "3": " assign mealy=prev & bit_in;",
      "6": "  else begin prev<=bit_in; moore<=prev & bit_in; end"
    }
  },
  "sv-logic": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "logic",
        "四态类型",
        "常见单驱动"
      ],
      [
        "bit",
        "两态类型",
        "未知可能丢失"
      ],
      [
        "wire logic",
        "网络+四态",
        "解析网络场景"
      ],
      [
        "logic输出",
        "不决定门/DFF",
        "看驱动行为"
      ]
    ],
    "bug": {
      "wrong": "logic y; assign y=a; always_comb y=b;",
      "why": "两个驱动源冲突。",
      "fix": "logic y; assign y=sel?b:a;",
      "test": "lint/编译检查多驱动，枚举选择。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在 SystemVerilog 中，把一个信号声明为 logic 类型，综合工具会自动把它变成一个触发器（DFF）吗？",
        "options": [
          "自动生成RAM",
          "不，取决于赋值行为",
          "会"
        ],
        "correct": 1,
        "explain": "不会，最终生成组合逻辑还是触发器取决于驱动它的赋值行为（例如 assign / always_comb 生成组合逻辑，always_ff @(posedge clk) 生成触发器）。logic 只是统一了 Verilog 中 wire 和 reg 的四态数据类型，本身并不代表任何特定硬件元件。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分四态logic和二态bit",
        "reviewSection": "study-concept",
        "hint": "回忆一下 Verilog 里的 reg：类型关键字本身决定硬件结构，还是它所在的 assign / always_comb / always_ff 赋值方式决定硬件结构？",
        "objectiveId": "sv-logic-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "把传统的二选一多路器迁移到 SystemVerilog：输出 y 由下面一条 assign 语句单独驱动，并且我们仍希望它保留四态值（0、1、X、Z）以便仿真时发现未初始化问题。请补全输出端口的数据类型关键字。",
        "template": "output ___ y;\nassign y=sel?b:a;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "logic"
            ]
          }
        ],
        "explain": "应填写 logic。在 SystemVerilog 中，logic 是四态数据类型（可表示 0、1、X、Z），既可以用于连续赋值 assign 的左端，也可以用于过程块赋值，只要满足单驱动源规则即可替代传统 Verilog 中令人困惑的 wire/reg 区分。",
        "objective": "启用SV模式，保持单驱动规则",
        "reviewSection": "study-code",
        "hint": "本课介绍了两种 SystemVerilog 常用类型：四态的 logic 和二态的 bit。题目要求“保留四态信息”，该选哪一个？",
        "objectiveId": "sv-logic-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "在 SystemVerilog 模块中，内部 1 位信号 saved 用来保存采样值，设计要求它必须保留未知态 X，以便在仿真阶段及时暴露忘记复位或未初始化的 Bug。下面的声明选错了数据类型，请保持 1 位宽度不变并修改声明。",
        "starter": "bit saved;",
        "accepted": [
          "logic saved;"
        ],
        "solution": "logic saved;",
        "explain": "bit 是二态数据类型，只能表示 0 和 1，仿真开始时默认初始化为 0，会把原本应该暴露出来的未初始化未知态 X 掩盖掉。改为 logic saved; 后既保持 1 位宽度，又能保留四态 X 信息帮助定位设计缺陷。",
        "hint": "想一想 bit 是几态类型、上电默认是什么值？它会把未知态 X 变成什么？换成哪种类型才能保留 0、1、X、Z 四态？",
        "context": "SystemVerilog模块内部采样值saved必须保留X以暴露未初始化；保持1位并修改类型。",
        "requireReason": true,
        "objective": "保留未知值而非隐藏为两态",
        "reviewSection": "study-code",
        "objectiveId": "sv-logic-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请把原本同时包含连续赋值和过程赋值的与门对比模块 gate_styles 迁移到 SystemVerilog：两个输出 y1、y2 都使用 logic 类型，其中 y1 用 assign 实现，y2 用 always_comb 实现，确保每个输出各自只有一个驱动源，实现相同的与门功能。",
        "starter": "// 分别保留连续与过程写法",
        "solution": "y1用assign，y2用always_comb；均logic且驱动各自独立，功能同与门。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 分别保留连续与过程写法",
        "tests": [
          "每个输出只保留一个驱动源；组合MUX遍历sel0/1及a=b、a!=b；DFF沿间保持。"
        ],
        "objective": "启用SV模式，保持单驱动规则",
        "reviewSection": "study-code",
        "hint": "在 SystemVerilog 里，y1 和 y2 的端口类型都可以直接声明为 output logic。分别用 assign y1 = a & b; 和 always_comb y2 = a & b; 驱动，切记不要把两条语句都写到同一个输出信号上。",
        "objectiveId": "sv-logic-task-4",
        "explain": "迁移后的核心要点是：端口全部使用 output logic，y1 仅由 assign y1 = a & b; 驱动，y2 仅由 always_comb y2 = a & b; 驱动。logic 允许连续赋值或过程赋值，但要求每个信号最多只有一个驱动源，这样可以防止多驱动冲突并让组合意图更清晰。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的 SystemVerilog 二选一多路器 mux_sv 中，输出 y 是单驱动的 logic 类型，由 assign y = sel ? b : a; 驱动。当选择信号 sel 从 0 变为 1 时，输出 y 会怎样变化？",
        "options": [
          "从a切b，不等时钟",
          "始终a",
          "等posedge"
        ],
        "correct": 0,
        "explain": "y 会立刻从 a 切换到 b，不需要等待时钟。虽然端口类型改成了 logic，但 assign 语句描述的依然是纯组合逻辑电路，输入 sel 一变化，输出就会立刻随之更新。",
        "kind": "choice",
        "revision": 2,
        "objective": "启用SV模式，保持单驱动规则",
        "reviewSection": "study-concept",
        "hint": "不要被 logic 这个新名字迷惑，看它后面的驱动语句 assign y = sel ? b : a;——里面有时钟参与吗？",
        "objectiveId": "sv-logic-task-5"
      }
    ],
    "lines": {
      "1": "logic仍是四态类型，可保留X/Z帮助调试；bit为两态，不能用它“修好”未知值。",
      "2": "y是变量型输出，下面只由一条连续赋值驱动。这里不再按传统Verilog要求写output wire。",
      "3": "sel选择b或a，y不会因为类型名logic就存储旧值；若同时再让always_comb写y会违反单驱动意图。"
    },
    "lineSources": {
      "1": "module mux_sv(input logic a,b,sel,",
      "2": " output logic y);",
      "3": " assign y = sel ? b : a;"
    }
  },
  "sv-latch": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "always_latch",
        "电平敏感存储意图",
        "不是时钟沿"
      ],
      [
        "if(gate)",
        "透明条件",
        "gate=1"
      ],
      [
        "无else",
        "刻意保持",
        "须写在规格里"
      ],
      [
        "always_ff",
        "沿触发",
        "不能互换"
      ]
    ],
    "bug": {
      "wrong": "always_comb if(gate) q=d;",
      "why": "要求保持的行为违背组合意图。",
      "fix": "always_latch if(gate) q<=d; // 仅当规格确实需要锁存",
      "test": "gate高时切d应跟随，gate低切d应保持。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的高有效透明锁存器 latch_example 中（gate=1 时透明，gate=0 时锁存），当门控信号 gate=0 时，输入数据 d 从 0 变成 1，输出 q 会怎样变化？",
        "options": [
          "必清0",
          "保持",
          "随d变1"
        ],
        "correct": 1,
        "explain": "q 会保持原来的值不变。当 gate=0 时锁存器处于关闭（锁存）状态，输出与输入隔离，保存关门前那一刻的数值，既不会随 d 变成 1，也不会被清 0。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释锁存器的透明区间",
        "reviewSection": "study-concept",
        "hint": "把透明锁存器想象成一扇门：gate=1 表示门打开，q 直接跟着 d 变；gate=0 表示门关上，此时门外的 d 怎么变，门里的 q 看得见吗？",
        "objectiveId": "sv-latch-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "某个硬件规格明确要求设计一个电平敏感锁存器：当门控信号 gate=1 时透明传输 d，当 gate=0 时保持 q 不变。请在下面补全 SystemVerilog 中专门用来声明“有意锁存”的过程块关键字。",
        "template": "___ begin\n if(gate) q<=d;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "always_latch"
            ]
          }
        ],
        "explain": "应填写 always_latch。使用 always_latch 可以明确告诉仿真器和综合工具：这里缺少 else 分支不是写漏了组合赋值，而是设计规格有意需要电平敏感的存储（锁存器），便于工具做专门的意图检查。",
        "objective": "区分有意存储与组合漏赋值",
        "reviewSection": "study-code",
        "hint": "SystemVerilog 把 always 细分为三种表达明确设计意图的关键字：组合用 always_comb，触发器用 always_ff，那有意锁存器用什么？",
        "objectiveId": "sv-latch-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "现有一个低有效透明锁存器：输入门控 gate_n、数据 d，输出 q。规格要求：当 gate_n = 0 时透明传输 d，当 gate_n = 1 时保持 q 不变。下面的代码把门控极性写反了，请直接修改这一行语句。",
        "starter": "always_latch if(gate_n) q<=d;",
        "accepted": [
          "always_latch if(!gate_n) q<=d;"
        ],
        "solution": "always_latch if(!gate_n) q<=d;",
        "explain": "工具并不会因为信号名带 _n 就自动按低有效处理，if 条件只在表达式为真时才执行赋值。把 if(gate_n) 改为 if(!gate_n)（即 always_latch if(!gate_n) q <= d;），才能实现 gate_n=0 时透明、gate_n=1 时保持的规格。",
        "hint": "把 gate_n = 0 代入原来的 if(gate_n) 看看条件是真还是假：结果是假，反而保持不动了！要让 gate_n 为 0 时条件为真，应该怎么改？",
        "context": "input logic gate_n,d；output logic q。规格是gate_n=0时透明、=1时保持。",
        "requireReason": true,
        "objective": "按低有效规格实现透明锁存",
        "reviewSection": "study-code",
        "objectiveId": "sv-latch-task-3"
      },
      {
        "type": "透明窗口推导",
        "prompt": "请针对高有效透明锁存器（gate=1 透明，gate=0 保持）写出行为规格，并推导出下面两段输入变化下输出 Q 的完整变化过程：第一段 gate=1 期间，D 从 0 变 1 再变 0（或 0→1）；第二段 gate=0 期间，D 从 1 变 0。",
        "starter": "gate=1: D0→1\ngate=0: D1→0",
        "solution": "开门Q随0→1；关门后Q保持1，D变0也不改变。",
        "kind": "analysis",
        "revision": 2,
        "interface": "gate=1: D0→1\ngate=0: D1→0",
        "tests": [
          "gate=1时D=0→1→0，Q跟随；gate关闭后D再变化，Q保持关闭前的值；不要按posedge模型解释。"
        ],
        "objective": "区分有意存储与组合漏赋值",
        "reviewSection": "study-concept",
        "hint": "千万不要用触发器 posedge 的思维去套锁存器：gate=1 的整个高电平窗口内 Q 都实时跟着 D 走；gate 一变成 0，Q 就定格在关门前的值，之后 D 怎么切都不影响 Q。",
        "objectiveId": "sv-latch-task-4",
        "explain": "在 gate=1 的透明窗口内，锁存器像一根直通导线，D 从 0 变 1 时 Q 立刻随 D 从 0 变 1（若 D 再变 0，Q 也跟着变 0）；一旦 gate 变为 0 关门，Q 锁定在关门前的数值（例如 1），此后即使 D 从 1 变 0，Q 依然保持为 1 不变。"
      },
      {
        "type": "情境分析",
        "prompt": "对本课的高有效透明锁存器依次施加两组输入：第一步令 gate=1、d=1；第二步令 gate=0、d=0。请问这两步对应的输出 Q 依次是多少？",
        "options": [
          "1,1",
          "1,0",
          "0,0"
        ],
        "correct": 0,
        "explain": "依次是 1 和 1（即 1,1）。第一步 gate=1 时锁存器透明，Q 跟随 d 变为 1；第二步 gate=0 时锁存器关门保持，把刚才的 1 锁在内部，因此即使 d 变成 0，Q 依然输出 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分有意存储与组合漏赋值",
        "reviewSection": "study-concept",
        "hint": "第一步门开着，Q 跟着 d 走；第二步门关了，虽然 d 变成了 0，但锁存器会记住关门前存下的值。",
        "objectiveId": "sv-latch-task-5"
      }
    ],
    "lines": {
      "1": "gate是电平开关，不是边沿时钟。规格确实要求透明区间才选锁存器。",
      "2": "always_latch表达有意的电平存储；工具可检查行为是否像锁存，但不自动纠正条件极性。",
      "3": "gate=1时q跟随d，gate=0时不写q所以保持。这与always_ff在posedge采一次不同。"
    },
    "lineSources": {
      "1": "module latch_example(input logic gate,d,output logic q);",
      "2": " always_latch begin",
      "3": "  if(gate) q<=d;"
    }
  },
  "sv-arrays": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "[7:0] mem[0:3]",
        "4元素×8位",
        "32bit"
      ],
      [
        "mem[index]",
        "选元素",
        "8位结果"
      ],
      [
        "mem[2][0]",
        "元素2最低位",
        "1位"
      ],
      [
        "queue[$]",
        "动态队列",
        "验证用"
      ]
    ],
    "bug": {
      "wrong": "logic mem[0:3]; // 想存4个字节",
      "why": "每个元素只有1位。",
      "fix": "logic [7:0] mem[0:3];",
      "test": "写入AA/55/F0/0F逐元素读回。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "一个 SystemVerilog 定长数组 mem[0:3] 共有 4 个元素，每个元素的位宽都是 8 位。请问这个数组总共包含多少个二进制位（bit）？",
        "options": [
          "32",
          "12",
          "4"
        ],
        "correct": 0,
        "explain": "总共 32 位。下标 0 到 3 一共 4 个元素，每个元素宽 8 位，总存储容量为 4 × 8 = 32 bit（不要把元素个数 4 和元素位宽 8 相加得到 12）。",
        "kind": "choice",
        "revision": 2,
        "objective": "分清元素数量与每个元素位宽",
        "reviewSection": "study-concept",
        "hint": "先数清数组一共有几个元素（下标 0、1、2、3），再乘以每个元素占用的位数。",
        "objectiveId": "sv-arrays-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "我们要声明一个包含 4 个字节的数组 mem，元素地址范围是 0 到 3，每个元素 mem[i] 必须恰好是 8 位宽。请补全下面声明中数组名左边的位宽范围。",
        "template": "logic [___] mem [0:3];",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "7:0"
            ]
          }
        ],
        "explain": "应填写 7:0。logic [7:0] mem [0:3]; 中，左侧的 [7:0]（打包维度）规定每个元素宽 8 位，右侧的 [0:3]（非打包维度）规定共有 4 个元素，访问 mem[i] 时取出的就是一个完整的 8 位字节。",
        "objective": "正确访问数组元素和某一位",
        "reviewSection": "study-code",
        "hint": "在 SystemVerilog 数组声明中，名字左边的中括号表示“每个元素有几位”，右边的 [0:3] 表示“一共有几个元素”。8 位无符号向量通常写作 [高位:低位] 形式。",
        "objectiveId": "sv-arrays-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "现在需要声明一个存储器数组 words，要求包含 8 个元素（地址 0 到 7），并且每个元素都是 16 位宽的字。下面的声明把“元素位宽”和“元素个数”写反了，请直接修改这行声明。",
        "starter": "logic [7:0] words [0:15];",
        "accepted": [
          "logic [15:0] words [0:7];"
        ],
        "solution": "logic [15:0] words [0:7];",
        "explain": "原代码 logic [7:0] words [0:15]; 声明的是 16 个 8 位元素，虽然总位数都是 128 bit，但元素宽度和寻址范围完全相反。正确写法是 logic [15:0] words [0:7];，左边 [15:0] 表示每元素 16 位，右边 [0:7] 表示共 8 个元素。",
        "hint": "先问自己两个问题：words[0] 应该有几位（写在名字左边）？总共有几个元素、最后一个地址是几（写在名字右边）？",
        "context": "需要8个16位字，地址0..7；请只修改存储声明，不把元素维写成位维。",
        "requireReason": true,
        "objective": "同时确定元素宽度和元素个数",
        "reviewSection": "study-code",
        "objectiveId": "sv-arrays-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请声明一个包含 8 个元素、每个元素 16 位宽的固定数组 mem，计算它的总位数（bit）以及寻址这 8 个元素所需的地址线位数，并清晰说明“元素层”和“位层”两个访问层次的区别。",
        "starter": "声明：\n总位：\n地址：",
        "solution": "logic [15:0] mem[0:7]; 共128bit，3位地址。",
        "kind": "implementation",
        "revision": 2,
        "interface": "声明：\n总位：\n地址：",
        "tests": [
          "8个元素，每个16位，总128bit；元素地址需要3位；[15:0]放在名字前，[0:7]放在名字后。"
        ],
        "objective": "正确访问数组元素和某一位",
        "reviewSection": "study-code",
        "hint": "按“左边写位宽 [15:0]、右边写个数 [0:7]”写出声明；总位数等于元素数 × 单元素位宽；8 个地址（0~7）需要 2 的几次方来表示？",
        "objectiveId": "sv-arrays-task-4",
        "explain": "数组声明为 logic [15:0] mem [0:7];。总位数为 8 × 16 = 128 bit；因为有 8 个元素（2^3 = 8），所以需要 3 位地址线来索引。访问层次上，第一层 mem[addr] 按 3 位地址选出一个完整的 16 位元素，第二层 mem[addr][bit_idx] 则进一步选出该元素内部的某 1 位。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的 4 项查找表模块 table4 中，数组初始化为 mem[0]=10、mem[1]=20、mem[2]=30、mem[3]=40，输出为 data = mem[index]。如果输入索引 index 依次取 0、3、1，输出 data 依次是多少？",
        "options": [
          "0,3,1",
          "10,30,40",
          "10,40,20"
        ],
        "correct": 2,
        "explain": "输出依次是 10、40、20（即 10,40,20）。查找表按元素下标直接索引：index=0 取出 mem[0]=10，index=3 取出 mem[3]=40，index=1 取出 mem[1]=20。",
        "kind": "choice",
        "revision": 2,
        "objective": "正确访问数组元素和某一位",
        "reviewSection": "study-concept",
        "hint": "把 index 分别代入 mem[0]、mem[3]、mem[1] 查表即可，注意第三个索引是 1 而不是 2。",
        "objectiveId": "sv-arrays-task-5"
      }
    ],
    "lines": {
      "3": "名字左边[7:0]规定每个元素8位，右边[0:3]规定4个元素，总容量32位。",
      "7": "mem[2]被固定驱动为30，这是查找常量，不是时钟沿写RAM。",
      "9": "index为2位，选择0到3的一个8位元素。mem[index][0]才是该元素最低位。"
    },
    "lineSources": {
      "3": " logic [7:0] mem [0:3];",
      "7": " assign mem[2] = 8'd30;",
      "9": " assign data = mem[index];"
    }
  },
  "sv-types": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "typedef",
        "类型别名",
        "不是实例"
      ],
      [
        "state_t state",
        "声明变量",
        "枚举类型"
      ],
      [
        "beat.data",
        "字段访问",
        "8位"
      ],
      [
        "struct packed",
        "连续位串",
        "本例9位"
      ]
    ],
    "bug": {
      "wrong": "beat_t beat; assign beat=8'hff;",
      "why": "结构宽9位，valid字段意图不清。",
      "fix": "assign beat={1'b1,8'hff};",
      "test": "核对beat.valid=1且data=FF。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "本课示例定义了打包结构体 beat_t，里面包含 1 位的有效标志 valid（logic valid）和 8 位的数据字段 data（logic [7:0] data）。这个 beat_t 结构体在硬件中总共占多少位宽？",
        "options": [
          "2",
          "9",
          "8"
        ],
        "correct": 1,
        "explain": "打包结构体按位紧邻排列，beat_t 由 1 位 valid 和 8 位 data 组成，总位宽为 1 + 8 = 9 位。选项 2 是成员个数，选项 8 则漏算了 valid 位。",
        "kind": "choice",
        "revision": 2,
        "objective": "用typedef与enum表达状态类型",
        "reviewSection": "study-concept",
        "hint": "打包结构体（packed struct）会把所有成员紧凑地拼成一条连续的位向量，总位宽等于各成员位宽之和，别把“成员个数”当成总位宽。",
        "objectiveId": "sv-types-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "假设已经实例化了一个 beat_t 类型的结构体信号 beat，现在需要把其中 8 位的数据字段提取出来赋给输出 out_data（不含有效标志 valid）。请在横线处填入正确的结构体成员访问表达式。",
        "template": "typedef struct packed {\n logic valid;\n logic [7:0] data;\n} beat_t;\nassign out_data = ___;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "beat.data"
            ]
          }
        ],
        "explain": "使用点号运算符 beat.data 可以直接按名称取出结构体中的 8 位数据字段，既不需要手算位切片下标，也避免因后续调整结构体顺序而引出位宽错位错误。",
        "objective": "计算packed struct总位数",
        "reviewSection": "study-code",
        "hint": "在 SystemVerilog 中，访问结构体实例里的某个字段使用“实例名.字段名”的点号语法，注意这里实例名是 beat，目标字段名是 data。",
        "objectiveId": "sv-types-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "已定义打包结构体 item_t，按声明顺序先是 4 位标签 tag（logic [3:0] tag），后是 8 位数值 value（logic [7:0] value），且声明了 wire item_t item。现在需要给 item 赋值，使 tag 为十六进制 A、value 为十六进制 35。下方代码把拼接顺序写反了，请直接修复这行 assign 语句。",
        "starter": "assign item={8'h35,4'hA};",
        "accepted": [
          "assign item={4'hA,8'h35};"
        ],
        "solution": "assign item={4'hA,8'h35};",
        "explain": "packed struct 按声明顺序从高位到低位紧密拼接，因此高 4 位是 tag，低 8 位是 value，正确写法为 assign item={4'hA,8'h35};。原代码虽然总宽度也是 12 位，但把高 4 位和低 8 位的边界完全错位，导致 tag 和 value 都拿到错误的值。",
        "hint": "在打包结构体（packed struct）中，先声明的成员占据高位（左侧），后声明的成员占据低位（右侧）。对照 tag 和 value 的声明顺序，调整花括号内两个常量的左右位置。",
        "context": "已定义typedef struct packed {logic [3:0] tag; logic [7:0] value;} item_t；item为wire item_t。要求tag=A,value=35。",
        "requireReason": true,
        "objective": "按声明顺序拼接结构字段",
        "reviewSection": "study-code",
        "objectiveId": "sv-types-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请定义名为 packet_t 的打包结构体（packed struct），按顺序包含三个成员：1 位的有效标志 valid、2 位的类型编码 kind、16 位的数据负载 data；并在注释或说明中列出结构体的总位宽，以及每个成员在整体位向量中对应的位区间（从高位到低位）。",
        "starter": "typedef struct packed {\n} packet_t;",
        "solution": "共19位；valid在18，kind在17:16，data在15:0。",
        "kind": "implementation",
        "revision": 2,
        "interface": "typedef struct packed {\n} packet_t;",
        "tests": [
          "结构总宽1+2+16=19；valid位18，kind位17:16，data位15:0；按字段赋值后再核对整体位串。"
        ],
        "objective": "计算packed struct总位数",
        "reviewSection": "study-code",
        "hint": "先依次写出 logic valid;、logic [1:0] kind; 和 logic [15:0] data;，再从最低位 0 开始往上累加每个字段占用的位范围，最后核对总宽度是否等于 1 + 2 + 16。",
        "objectiveId": "sv-types-task-4",
        "explain": "packet_t 三个成员的总位宽为 1 + 2 + 16 = 19 位（即 [18:0]）。因为打包结构体按声明顺序从高位往低位排列，所以最先声明的 valid 位于最高位第 18 位，中间的 kind 位于 [17:16]，最后声明的 data 位于低 16 位 [15:0]。"
      },
      {
        "type": "情境分析",
        "prompt": "对于本课的打包结构体 beat_t（先声明 1 位 valid，后声明 8 位 data），当 valid 等于 1、data 等于 8 位全 0（十六进制 00）时，整个 beat_t 对应的 9 位二进制位串是什么？",
        "options": [
          "1_00000000",
          "0_11111111",
          "00000001"
        ],
        "correct": 0,
        "explain": "packed struct 按成员声明顺序从高位到低位拼接：最高位 valid 为 1，低 8 位 data 为 00000000，合起来就是 9 位二进制串 1_00000000。选项 00000001 不仅顺序反了，总宽度也少了 1 位。",
        "kind": "choice",
        "revision": 2,
        "objective": "计算packed struct总位数",
        "reviewSection": "study-concept",
        "hint": "先声明的 valid 放在最高位（最左边），后声明的 8 位 data 放在低 8 位（右边），把 1 位和 8 位按顺序拼起来即可。",
        "objectiveId": "sv-types-task-5"
      }
    ],
    "lines": {
      "3": "IDLE/RUN/DONE分别具有显式2位编码；enum把状态的允许名称和类型放在一起。",
      "5": "state是state_t类型的变量，不是新定义的类型。typedef只造类型名，不自动创建存储实例。",
      "7": "packed按声明顺序排列字段，valid放在整个9位结构的最高位[8]，data占[7:0]。",
      "10": "beat创建一个9位结构对象，beat.data访问低8位，beat.valid访问状态位。"
    },
    "lineSources": {
      "3": "  IDLE=2'd0, RUN=2'd1, DONE=2'd2",
      "5": " state_t state;",
      "7": "  logic valid;",
      "10": " beat_t beat;"
    }
  },
  "sv-package": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "types_pkg::byte_t",
        "包内的8位共享类型",
        "先定义包"
      ],
      [
        "sample_if wires()",
        "创建一份实际信号集合",
        "对象不是类型名"
      ],
      [
        "modport producer",
        "允许连接模块驱动value",
        "observer读取同一份value"
      ]
    ],
    "bug": {
      "wrong": "modport observer(output value);",
      "fix": "modport observer(input value);",
      "why": "观察者应读取已有value，不能和生产者共同驱动。",
      "test": "x=A5时确认wires.value和y均为A5，且只有source驱动value。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的接口 sample_if 中，modport producer 把数据信号 value 声明为 output。这里的“output（输出）”方向是从谁的视角来定义的？",
        "options": [
          "使用producer视图的模块",
          "外部电脑",
          "package本身"
        ],
        "correct": 0,
        "explain": "modport 中的 input/output 方向始终站在“使用该 modport 视图的模块”的视角来定义。source 模块采用了 producer 视图，所以由 source 驱动 bus.value；sink 模块采用 observer 视图，把 value 看作 input 只读不写。package 只负责存放共享类型，并不驱动信号。",
        "kind": "choice",
        "revision": 3,
        "objective": "从使用模块视角判断modport方向",
        "reviewSection": "study-concept",
        "hint": "想一想在示例顶层里，是哪个模块端口声明了 sample_if.producer bus，又是谁在内部写了 assign bus.value = x;。",
        "objectiveId": "sv-package-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "数据类型 byte_t 定义在包 types_pkg 内部（它属于包级命名空间，而不是某个硬件模块实例里的信号成员）。请在下方代码的横线处填入正确的包作用域解析符号，以声明一个 byte_t 类型的信号 payload。",
        "template": "types_pkg___byte_t payload;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "::"
            ]
          }
        ],
        "explain": "SystemVerilog 使用作用域解析运算符 :: 来引用 package 中的定义，例如 types_pkg::byte_t。点号（.）用于访问结构体成员或模块/接口实例的层次化信号，不能用于包作用域。",
        "objective": "引用包内共享类型",
        "reviewSection": "study-code",
        "hint": "访问模块实例内部的信号用的是点号，而访问 package 内部的类型、常量或函数用的是双冒号。",
        "objectiveId": "sv-package-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 3,
        "prompt": "一个用于传输 16 位采样值 sample 的接口被发送端 writer 和接收端 reader 共同连接，但下方代码把两个 modport 中的 sample 都写成了 output。请指出这样写会导致什么硬件冲突，并给出修正后的 modport 方向声明。",
        "starter": "modport writer(output sample);\nmodport reader(output sample);",
        "solution": "writer(output sample)，reader(input sample)；仅writer驱动同一个接口对象。",
        "explain": "接口中的 sample 是同一根共享信号线，只能由数据源 writer 作为 output 唯一驱动；接收端 reader 必须改为 modport reader(input sample);，以只读方式获取数据。若两端都声明为 output，会造成多驱动冲突，仿真时出现未知态 X，综合也会报错。",
        "tests": [
          "writer驱动sample；reader只读sample，二者连接同一份接口对象"
        ],
        "objective": "识别接口中的多驱动",
        "reviewSection": "study-concept",
        "hint": "接口实例里只有同一条物理连线 sample。如果 writer 和 reader 同时把它当成 output 去驱动，在电路里相当于两路输出短接在一起。",
        "objectiveId": "sv-package-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请独立完成名为 sample16_if 的接口定义：在内部声明一条 16 位宽的信号 sample，并分别定义 writer（只负责输出 sample）和 reader（只负责读取 sample）两个 modport 视图；然后写出在顶层模块中实例化一份该接口对象的语句，并说明由谁驱动 sample。",
        "starter": "interface sample16_if;\nendinterface",
        "solution": "interface sample16_if; logic [15:0] sample; modport writer(output sample); modport reader(input sample); endinterface\n// 在顶层声明：sample16_if wires();",
        "kind": "implementation",
        "revision": 3,
        "interface": "interface sample16_if; // 16位sample与两个视图\nendinterface",
        "tests": [
          "x=1234时读回1234",
          "只有writer驱动sample"
        ],
        "objective": "定义接口并创建一份对象",
        "reviewSection": "study-code",
        "hint": "在 interface 和 endinterface 之间先声明 logic [15:0] sample;，再用 modport 分别规定 writer 的 output 和 reader 的 input；顶层实例化接口时语法类似模块实例化，例如 sample16_if wires();。",
        "objectiveId": "sv-package-task-4",
        "explain": "接口把共享的 16 位总线 logic [15:0] sample 和两种访问方向封装在一起：writer(output sample) 负责唯一驱动，reader(input sample) 负责读取。顶层通过 sample16_if wires(); 创建唯一一份物理连线对象，再把同一个 wires 分别连给发送端和接收端。"
      },
      {
        "type": "情境分析",
        "prompt": "在顶层模块中写下 sample_if wires(); 并把 wires 同时连接到使用 producer 视图的 source 和使用 observer 视图的 sink。此时硬件中实际创建了几份 value 信号？producer 和 observer 对应两份独立数据吗？",
        "options": [
          "一份信号的两种访问视图",
          "两份独立数据",
          "没有信号只有类型"
        ],
        "correct": 0,
        "explain": "sample_if wires(); 只实例化了一份物理信号 value。producer 和 observer 只是对这同一份信号施加的两种读写方向约束（访问视图），不会复制出两份数据，也不是空类型。",
        "kind": "choice",
        "revision": 3,
        "objective": "区分接口对象与访问视图",
        "reviewSection": "study-concept",
        "hint": "把 interface 想象成一捆真实的线束，把 modport 想象成插在线束两端的“只许发”和“只许收”的插头标签。",
        "objectiveId": "sv-package-task-5"
      }
    ],
    "lines": {
      "2": "byte_t是types_pkg共享的8位类型，使用types_pkg::byte_t引用它。包没有输入输出信号。",
      "6": "producer视图允许连接它的模块驱动value，与observer访问的是同一个接口对象。",
      "10": "source把输入x持续接到接口成员bus.value。这里没有valid/ready传输规则。",
      "16": "wires创建一份sample_if接口对象。两个子模块的bus都连它，不能误写成两份不同接口。",
      "18": "u_sink只读wires.value并驱动父层y。沿x到y追线即可解释组合关系。"
    },
    "lineSources": {
      "2": "  typedef logic [7:0] byte_t;",
      "6": "  modport producer(output value);",
      "10": "  assign bus.value=x;",
      "16": "  sample_if wires();",
      "18": "  sink u_sink(.bus(wires),.y(y));"
    }
  },
  "testbench": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "initial",
        "启动一次过程",
        "TB常用"
      ],
      [
        "always #5",
        "每5ns翻转",
        "10ns周期"
      ],
      [
        "@(negedge clk)",
        "等待下降沿",
        "不是延迟5个周期"
      ],
      [
        "$finish",
        "结束仿真",
        "要防无限运行"
      ]
    ],
    "bug": {
      "wrong": "@(posedge clk); en=1; // 和DUT同沿驱动",
      "why": "活动区执行顺序可能竞争。",
      "fix": "@(negedge clk); en=1;",
      "test": "打印每个有效沿前后值，确认没有多计/少计。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在时间单位为 1ns（`timescale 1ns/1ps）的测试台中，时钟信号 clk 初值为 0，使用语句 always #5 clk = ~clk; 生成时钟。这个时钟的完整周期是多少？",
        "options": [
          "10ns",
          "5ns",
          "2ns"
        ],
        "correct": 0,
        "explain": "每次 #5 只是半个周期：0 到 5ns 为低电平，5ns 到 10ns 为高电平，10ns 时回到低电平完成一个完整周期，因此周期为 5 + 5 = 10ns。把半周期直接当成整周期是最常见的初学者误区。",
        "kind": "choice",
        "revision": 2,
        "objective": "识别DUT与测试台的职责",
        "reviewSection": "study-concept",
        "hint": "#5 表示每隔 5ns 翻转一次电平（0 变 1，再过 5ns 从 1 变 0）。想一想一个完整周期包含高电平和低电平两段。",
        "objectiveId": "testbench-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "当前测试台的时间尺度设置为 `timescale 1ns/1ps，时钟信号 clk 初值为 0。为了生成周期为 10ns 的对称方波时钟，请在横线处填入每次翻转前的延迟数值（只填数字，不带单位）。",
        "template": "always #___ clk=~clk;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "5"
            ]
          }
        ],
        "explain": "在 1ns 时间单位下，#5 表示延迟 5ns 翻转一次，高电平 5ns 加上低电平 5ns 恰好构成 10ns 的完整时钟周期。",
        "objective": "避免激励与采样在同一沿竞争",
        "reviewSection": "study-code",
        "hint": "对称时钟的高电平和低电平各占半个周期，总周期 10ns 除以 2 即可得到每次翻转的间隔。",
        "objectiveId": "testbench-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "测试台中已声明 reg clk = 0;，时间尺度为 `timescale 1ns/1ps，目标是产生周期为 20ns 的时钟。但下面这行时钟生成代码实际产生的周期变成了 40ns，请直接修改这行代码。",
        "starter": "always #20 clk=~clk;",
        "accepted": [
          "always #10 clk=~clk;"
        ],
        "solution": "always #10 clk=~clk;",
        "explain": "always #T clk = ~clk; 中的延迟值是半周期。原代码写 #20 会让低电平持续 20ns、高电平持续 20ns，总周期变成 40ns；改为 always #10 clk=~clk; 后，高低各 10ns，正好得到 20ns 周期。",
        "hint": "在时间轴上画一下 0 -> 1 -> 0 的过程：要让完整周期等于 20ns，相邻两次翻转之间应该相隔多少 ns？",
        "context": "TB已定义reg clk=0；需要20ns周期且timescale为1ns/1ps。只修时钟生成。",
        "requireReason": true,
        "objective": "从半周期推导测试台时钟延迟",
        "reviewSection": "study-code",
        "objectiveId": "testbench-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请为一个上升沿触发的计数器编写测试台（TB）激励与检查代码：先保持低有效复位两拍，再解除复位并拉高使能 en 计数三拍，最后拉低 en 保持两拍。要求在时钟下降沿驱动激励和核对结果，写明每阶段的预期计数值 q，并加入独立的超时保护以防仿真死等。",
        "starter": "// 在下降沿驱动，在下降沿核对",
        "solution": "先复位q=0，三个使能沿后q=3，再保持仍3；独立initial #1000 $fatal(1,\"timeout\");",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 在下降沿驱动，在下降沿核对",
        "tests": [
          "先完成有效复位，再使能3个上升沿应q=3；保持2沿仍3；在下降沿观察，设置超时并对错误退出。"
        ],
        "objective": "避免激励与采样在同一沿竞争",
        "reviewSection": "study-code",
        "hint": "按时间顺序拆成三段：复位阶段预期 q 为 0；en=1 经过 3 个上升沿后预期 q 为 3；en=0 保持 2 拍后 q 应维持为 3。另外单独写一个 initial 块用固定延迟加 $fatal 做超时兜底。",
        "objectiveId": "testbench-task-4",
        "explain": "在下降沿改变激励（rst_n、en）并采样输出 q，可以避开上升沿处 DUT 采样与 TB 驱动之间的竞争冒险。复位两拍确保 q 清零为 0，使能三拍后 q 递增至 3，保持两拍仍为 3；再配合独立的 initial #1000 $fatal(1, \"timeout\");，能防止测试台因条件未满足而无限挂起。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的计数器测试台中，计数器在时钟上升沿工作。解除复位后，测试台在下降沿将使能信号 en 设为 1，然后让时钟经过 3 个完整的上升沿。在下一次时钟下降沿读取输出 q 时，q 的值应该是多少？",
        "options": [
          "2",
          "0",
          "3"
        ],
        "correct": 2,
        "explain": "复位完成后 q 为 0，在 en=1 的条件下经过 3 个时钟上升沿，每个上升沿都会让 q 加 1，依次变为 1、2、3。因此在第 3 个上升沿之后的下降沿读取时，q 已经稳定为 3。",
        "kind": "choice",
        "revision": 2,
        "objective": "避免激励与采样在同一沿竞争",
        "reviewSection": "study-concept",
        "hint": "复位后 q 的初值是 0，每经过一个 en=1 的时钟上升沿，计数器加 1。数一数一共经历了几个有效上升沿。",
        "objectiveId": "testbench-task-5"
      }
    ],
    "lines": {
      "1": "延迟单位为1ns，精度1ps。因此#5是5ns，不是5个时钟周期。",
      "3": "把clk初始化为0，翻转才会产生确定边沿；若初始X，~X仍为X。",
      "5": "dut是counter的一份实例，测试台驱动clk/rst_n/en，wire q接收计数结果。综合顶层应选counter，仿真选tb。",
      "6": "always重复执行；#5先等5个时间单位；~翻转clk；=更新仿真变量。本文件每5ns翻转，周期10ns。仅用于测试台，不是可综合时钟发生器。",
      "8": "等两个下降沿，即10ns与20ns，再解除复位；此前5ns与15ns的上升沿已经把同步计数器清零。",
      "10": "释放后再等30/40/50ns三个下降沿，之前25/35/45ns三个上升沿使q=3。",
      "12": "$finish结束仿真，否则生成时钟的always会一直运行。"
    },
    "lineSources": {
      "1": "`timescale 1ns/1ps",
      "3": " reg clk=0, rst_n=0, en=0;",
      "5": " counter dut(.clk(clk),.rst_n(rst_n),.en(en),.q(q));",
      "6": " always #5 clk=~clk;",
      "8": "  repeat(2) @(negedge clk);",
      "10": "  repeat(3) @(negedge clk);",
      "12": "  $finish;"
    }
  },
  "scheduling": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "Active",
        "执行过程与阻塞赋值",
        "可读旧q"
      ],
      [
        "NBA",
        "提交非阻塞更新",
        "同一时间槽"
      ],
      [
        "$display",
        "调用时打印",
        "不等待NBA"
      ],
      [
        "$strobe",
        "时间槽末观察",
        "TB诊断"
      ]
    ],
    "bug": {
      "wrong": "q<=d; #0; if(q!=d) $fatal;",
      "why": "#0不保证等待NBA提交。",
      "fix": "// 在后续安全采样相位检查，或用SV clocking block",
      "test": "对照本例display与strobe输出0和1。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的调度示例中，初始时寄存器 q=0、输入 d=1。时钟上升沿到来时，always 块内依次执行 q <= d; 和 $display(\"active q=%b\", q);。紧跟在非阻塞赋值后面的这条 $display 语句会打印出什么值？",
        "options": [
          "1",
          "随机一定",
          "0"
        ],
        "correct": 2,
        "explain": "在同一个上升沿的 Active 区域中，q <= d 只会把“将 q 更新为 1”排进 NBA 队列，并不会立刻改写 q。紧接着执行的 $display 仍在 Active 区域运行，读到的是尚未更新的旧值 0。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释为什么在同沿立刻用if检查q可能误报。",
        "reviewSection": "study-concept",
        "hint": "非阻塞赋值 <= 分为“先计算右端并登记计划”和“在时间槽稍后统一更新左端”两步。$display 执行时，更新那一步完成了吗？",
        "objectiveId": "scheduling-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在执行非阻塞赋值 q <= d; 之后，我们希望在不推进仿真时间的前提下，在当前时间槽的末尾打印出 NBA 提交后的最新 q 值。请在横线处填入合适的 Verilog 系统任务名。",
        "template": "q<=d;\n$display(\"active=%b\",q);\n___(\"end-slot=%b\",q);",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "$strobe"
            ]
          }
        ],
        "explain": "$strobe 会在当前仿真时刻的最后阶段（Postponed 区域）执行，此时 NBA 区域的非阻塞赋值已经全部提交，因此可以稳定观察到更新后的新值 q，且仿真时间保持不变。",
        "objective": "5ns沿处q<=d先读取d=1，q仍是旧0。",
        "reviewSection": "study-code",
        "hint": "$display 会在当前 Active 区域立刻打印，而另一个常用打印任务会等到本时间槽所有赋值都稳定后（Postponed 区域）再输出。",
        "objectiveId": "scheduling-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "有人为了检查非阻塞赋值 q <= d; 是否生效，在同一时钟沿后加了一个零延迟 #0 再做判断：q<=d; #0; if(q!=d) $fatal;。请说明为什么这种依赖 #0 的写法不可靠，并写出正确的修改办法和验证核对步骤。",
        "starter": "q<=d; #0; if(q!=d) $fatal;",
        "solution": "// 在后续安全采样相位检查，或用SV clocking block",
        "explain": "#0 只是把后续语句推迟到 Inactive 区域，但 Inactive 区域仍在 NBA 区域之前执行，因此 #0 并不保证 q <= d 已经完成提交，仍然可能读到旧值而误报失败。正确做法是改在后续安全的采样相位（如下一个时钟下降沿）进行检查，或使用 $strobe 观察、在 SystemVerilog 中使用 clocking block；核对时可对照本课示例，确认同沿 $display 输出旧值 0、$strobe 输出新值 1。",
        "tests": [
          "并发阻塞读写在同一沿不应依赖Active执行顺序；NBA版在Active读旧q，末尾观察新q；#0不等同等待NBA。"
        ],
        "objective": "5ns沿处q<=d先读取d=1，q仍是旧0。",
        "reviewSection": "study-concept",
        "hint": "回想一下仿真事件队列的顺序：#0 会把代码放到 Inactive 区域，而非阻塞赋值的更新发生在 NBA 区域。哪个区域在前，哪个区域在后？",
        "objectiveId": "scheduling-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请写两个共享同一个时钟上升沿的并发 always 块：先展示当一个块用阻塞赋值写寄存器、另一个块同时读该寄存器时为什么会产生仿真竞争（结果依赖调度顺序）；再将其改为非阻塞赋值（<=），并明确说明测试台的激励驱动与结果采样相位。",
        "starter": "// 不依赖两个always谁先执行",
        "solution": "共享沿用非阻塞更新状态；TB在下降沿驱动/检查。记录初值和预期，不声称delta是物理延迟。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// 不依赖两个always谁先执行",
        "tests": [
          "并发阻塞读写在同一沿不应依赖Active执行顺序；NBA版在Active读旧q，末尾观察新q；#0不等同等待NBA。"
        ],
        "objective": "5ns沿处q<=d先读取d=1，q仍是旧0。",
        "reviewSection": "study-code",
        "hint": "比如设计两级移位寄存 q1 和 q2：如果两个 always @(posedge clk) 都用阻塞赋值 =，谁先执行就会决定 q2 拿到旧 q1 还是新 q1。改成 <= 后，两个块都在 Active 读旧值、在 NBA 统一更新。",
        "objectiveId": "scheduling-task-4",
        "explain": "两个并发 always 块在同一时钟沿用阻塞赋值（=）读写共享变量时，Verilog 标准不规定它们的执行先后，因此会产生竞争冒险。将状态更新全部改为非阻塞赋值（<=）后，所有右端在 Active 区域同时读取旧值，统一在 NBA 区域提交，结果与块书写顺序无关；测试台则在时钟下降沿驱动输入并核对输出，且要明确 delta 周期只是仿真调度次序，不代表真实硬件的物理延迟。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课示例中，初值 q=0、d=1，时钟上升沿处依次写了 q <= d;、$display(\"active q=%b\", q); 和 $strobe(\"end-slot q=%b\", q);。在同一个上升沿时刻，$display 和 $strobe 分别会打印出什么值？",
        "options": [
          "0/0",
          "0/1",
          "1/1"
        ],
        "correct": 1,
        "explain": "在同一时间槽内，$display 先于 NBA 更新执行，读到旧值 q=0；随后 NBA 区域把 q 更新为 1；最后 $strobe 在时间槽末尾执行，读到新值 q=1。因此两者依次输出 0 和 1（即 0/1）。",
        "kind": "choice",
        "revision": 2,
        "objective": "5ns沿处q<=d先读取d=1，q仍是旧0。",
        "reviewSection": "study-concept",
        "hint": "分别判断两个系统任务所在的事件区域：$display 在 Active 区域立刻执行，$strobe 在 NBA 提交之后的本时间槽末尾执行。",
        "objectiveId": "scheduling-task-5"
      }
    ],
    "lines": {
      "4": "1ns时间单位下每5ns翻转clk，首个上升沿5ns，initial在6ns结束，所以本例只观察一个上升沿。",
      "6": "在5ns计算d=1并安排NBA写q，下面display暂时仍能看到初始q=0。",
      "7": "$display在调用时读取q，打印active q=0；同一时间戳不代表NBA已完成。",
      "8": "$strobe在当前时间槽末报告q，NBA已提交，打印end-slot q=1。#0仍在NBA前，不能当等待提交。"
    },
    "lineSources": {
      "4": " always #5 clk=~clk;",
      "6": "  q<=d;",
      "7": "  $display(\"active q=%b\",q);",
      "8": "  $strobe(\"end-slot q=%b\",q);"
    }
  },
  "checking": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "$fatal(1,...)",
        "失败退出",
        "自动化可识别"
      ],
      [
        "$dumpfile",
        "VCD文件名",
        "TB输出"
      ],
      [
        "$dumpvars",
        "波形范围",
        "可控层次"
      ],
      [
        "!==",
        "捕获未知",
        "失败条件明确"
      ]
    ],
    "bug": {
      "wrong": "if(q==expected) $display(\"PASS\"); // 无失败分支",
      "why": "错误时仿真仍可能正常退出。",
      "fix": "if(q !== expected) $fatal(1,\"mismatch\");",
      "test": "把DUT加1故意改成加2，回归应非0退出。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "仿真失败并打开波形调试时，面对成百上千拍的信号变化，最应该优先定位和排查的起点是哪里？",
        "options": [
          "文件最长行",
          "第一次预期与实际分歧",
          "最后一张截图"
        ],
        "correct": 1,
        "explain": "调试波形的核心原则是“找第一现场”——即实际输出与预期值第一次出现分歧的时刻。从首个分歧点向前反推输入和内部状态，才能快速找到真正的根因，而不是被后续连锁反应干扰。",
        "kind": "choice",
        "revision": 2,
        "objective": "写主动失败的输出检查",
        "reviewSection": "study-concept",
        "hint": "后面的错误往往是前面第一个错误一路传递、滚雪球造成的。定位根因应该从最早出错的那一刻开始看。",
        "objectiveId": "checking-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在自检测试台中，被测模块的实际输出 q 在仿真时可能包含未知态 X（例如未复位），而 expected 是确定的预期值。请在横线处填入四态不等运算符，确保即使 q 含有 X 也能立刻判定为不匹配并触发 $fatal 报错。",
        "template": "if(q ___ expected) $fatal(1,\"mismatch\");",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "!=="
            ]
          }
        ],
        "explain": "四态不等运算符 !== 会逐位严格比对 0、1、X、Z。当 q 为 X 而 expected 为确定值时，q !== expected 返回确定的逻辑 1（真），从而可靠地触发 $fatal 报错，杜绝“含 X 却悄悄通过”的漏检。",
        "objective": "运行仿真、看波形并故意注入错误",
        "reviewSection": "study-code",
        "hint": "普通的两态不等运算符 != 遇到 X 时，比较结果本身会变成 X，if 条件会把 X 当作假而跳过报错。需要用三字符的严格四态不等号。",
        "objectiveId": "checking-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下方是测试台中的一条自检语句（已声明 wire [3:0] actual 和 reg [3:0] expected）。目前使用 != 做比较，如果实际输出 actual 为未知态 4'bxxxx，这条检查会意外漏报而不触发报错。请直接修复其中的比较运算符。",
        "starter": "if(actual != expected) $fatal(1,\"bad result\");",
        "accepted": [
          "if(actual !== expected) $fatal(1,\"bad result\");"
        ],
        "solution": "if(actual !== expected) $fatal(1,\"bad result\");",
        "explain": "在 Verilog 中，!= 遇到 X 会返回未知态 X，而 if(X) 被视为条件不成立，导致 $fatal 不会执行。改为四态不等号 !== 后，4'bxxxx !== expected 会明确返回 1，确保任何未知态都能被捕获。",
        "hint": "把 actual 代入 4'bxxxx 试想一下：actual != expected 的计算结果是什么？要让结果明确为真（1），应该把 != 换成哪个四态运算符？",
        "context": "仅测试台片段，已声明wire [3:0] actual与reg [3:0] expected。actual为X时也必须失败，修复比较运算符。",
        "requireReason": true,
        "objective": "用四态比较捕获未知输出",
        "reviewSection": "study-code",
        "objectiveId": "checking-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请为一个 3 位计数器设计至少四类关键边界测试用例（包含测试名、输入条件、预期值与实际核对方式），并说明如何通过“故意把加 1 改成加 2”的错误注入实验，来证明你的自检测试台真的能抓住 Bug。",
        "starter": "测试名 | 输入 | 预期 | 实际",
        "solution": "复位、保持、7→0、复位优先；实际运行后记录错误注入首次失败。",
        "kind": "implementation",
        "revision": 2,
        "interface": "测试名 | 输入 | 预期 | 实际",
        "tests": [
          "覆盖复位、保持、回绕及连续使能；把DUT加1改为加2后，应出现第一次明确比较失败并非正常通过。"
        ],
        "objective": "运行仿真、看波形并故意注入错误",
        "reviewSection": "study-code",
        "hint": "3 位计数器的取值范围是 0 到 7。想一想除了正常递增，还有哪些容易出 Bug 的边界情况：复位清零、使能关闭时保持不变、从最大值 7 回绕到 0、以及复位和使能同时有效时的优先级。",
        "objectiveId": "checking-task-4",
        "explain": "完整的自检计划应至少覆盖复位清零、en=0 保持、最大值 7 回绕到 0、以及复位与使能同时有效时复位优先四类场景。通过故意将 DUT 中的 +1 改为 +2（错误注入），如果测试台在首次计数偏差处立即报 mismatch 并失败退出，就证明检查器确实有效，而非“无论怎么改都通过”的假通过。"
      },
      {
        "type": "情境分析",
        "prompt": "自检测试台使用四态不等运算符 !== 检查计数器输出：if (q !== expected) $fatal(1, \"mismatch\");。当预期值 expected 为 0，但实际信号 q 为未知态 X 时，这项检查的结果是什么？",
        "options": [
          "失败",
          "通过",
          "自动忽略"
        ],
        "correct": 0,
        "explain": "四态比较 !== 将 X 与 0 视为明确不相等，条件求值为 1（真），因此会执行 $fatal 并判定测试失败。这也是自检测试台坚持使用 !== 而不是 != 的原因。",
        "kind": "choice",
        "revision": 2,
        "objective": "运行仿真、看波形并故意注入错误",
        "reviewSection": "study-concept",
        "hint": "!== 是严格的四态比较，只要两边有一位不完全相同（包括 0 和 X），就会判定为不相等。",
        "objectiveId": "checking-task-5"
      }
    ],
    "lines": {
      "2": "!==把X/Z也纳入确定比较。q不是确定0011时触发$fatal，进程失败退出；普通!=可能得到X漏过if。",
      "5": "选择要写出的VCD文件名；仅声明记录还没产生结果，必须运行仿真。",
      "6": "0表示向下记录所有层级；tb要与实际测试顶层名一致。",
      "9": "先编译counter.v和tb.v，选择tb顶层，生成sim；找不到模块应检查文件表，不是改预期。",
      "10": "vvp执行刚生成的sim；改代码之后必须重编译，否则会看见旧程序结果。"
    },
    "lineSources": {
      "2": "if (q !== 4'd3) $fatal(1, \"count mismatch\");",
      "5": " $dumpfile(\"counter.vcd\");",
      "6": " $dumpvars(0,tb);",
      "9": "// iverilog -g2012 -s tb -o sim counter.v tb.v",
      "10": "// vvp sim"
    }
  },
  "setup-hold": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "setup",
        "沿前稳定",
        "限制最大路径"
      ],
      [
        "hold",
        "沿后稳定",
        "限制最小路径"
      ],
      [
        "tCQ",
        "时钟到Q",
        "分min/max"
      ],
      [
        "T=10ns",
        "f=100MHz",
        "单位换算"
      ]
    ],
    "bug": {
      "wrong": "always @(posedge clk) #2 q<=d; // 想修setup",
      "why": "RTL仿真延时不修复物理路径。",
      "fix": "// 在实现中优化路径/流水线并正确约束",
      "test": "用库参数和STA看max/min slack，非仅看RTL波形。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "一个触发器的时钟采样上升沿在 10ns 到达，该触发器的建立时间（setup time）要求为 2ns。为了满足建立时间要求，输入数据 D 最晚必须在什么时刻之前就达到稳定？",
        "options": [
          "10ns",
          "12ns",
          "8ns"
        ],
        "correct": 2,
        "explain": "建立时间是从采样沿向前倒推的稳定区间：10ns - 2ns = 8ns。也就是说，数据最晚必须在 8ns 之前稳定下来，并一直维持到时钟沿到来。",
        "kind": "choice",
        "revision": 2,
        "objective": "标出采样前后的稳定窗口",
        "reviewSection": "study-concept",
        "hint": "建立时间要求数据在时钟有效沿“到来之前”就提前稳住一段固定时间，用采样沿时刻减去 setup 时间即可。",
        "objectiveId": "setup-hold-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "触发器的时钟捕获沿位于 10ns，已知建立时间 setup = 2ns，保持时间 hold = 1ns。在这段“禁止数据变化”的稳定窗口内，窗口的起始时刻和结束时刻分别是多少（单位 ns）？请只填两个数字，用英文逗号分隔，例如 5,12。",
        "accepted": [
          "8,11"
        ],
        "explain": "建立时间要求数据在 10 - 2 = 8ns 之前就稳定，保持时间要求数据在 10 + 1 = 11ns 之后才能变化，因此禁止数据变化的窗口是 8ns 到 11ns（即 8,11，边界处裕量为 0）。",
        "objective": "解释降频通常不能直接解决保持违例",
        "reviewSection": "study-concept",
        "hint": "窗口起点是“捕获沿减去 setup”，窗口终点是“捕获沿加上 hold”。",
        "objectiveId": "setup-hold-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "已知触发器在 10ns 处采样，建立时间 setup = 2ns，保持时间 hold = 1ns。请先确定数据必须保持稳定的时间窗口，再逐一判断输入数据 D 分别在 7ns、9ns、10.5ns 和 12ns 发生变化时，是否违例以及违反了哪种时序检查。",
        "starter": "变化时刻 | 判断",
        "solution": "7在窗口前；9违setup；10.5违hold；12在窗口后。边界精度由真实库与分析决定。",
        "kind": "analysis",
        "revision": 2,
        "interface": "变化时刻 | 判断",
        "tests": [
          "捕获10ns，稳定窗口8～11ns；7和12在窗口外，9影响setup，10.5影响hold。零裕量边界按本页简化约定判断。"
        ],
        "objective": "解释降频通常不能直接解决保持违例",
        "reviewSection": "study-concept",
        "hint": "先算出 8ns 到 11ns 这个禁止变化窗口，再把 10ns 作为分界线：落在 8ns 到 10ns 之间会破坏 setup，落在 10ns 到 11ns 之间会破坏 hold，落在窗口外则不违例。",
        "objectiveId": "setup-hold-task-3",
        "explain": "该触发器的稳定窗口为 8ns 至 11ns。7ns 在窗口之前，数据提前稳定，满足要求；9ns 落在采样沿前 2ns 内，违反 setup；10.5ns 落在采样沿后 1ns 内，违反 hold；12ns 在窗口之后，数据变化足够晚，满足要求（真实芯片的边界精度由单元库与静态时序分析工具决定）。"
      },
      {
        "type": "情境分析",
        "prompt": "触发器在 10ns 处迎来时钟捕获沿，要求建立时间 setup = 2ns。如果输入数据 D 直到 9ns 才发生变化并稳定，这次采样应该判定为什么结果？",
        "options": [
          "满足",
          "setup违例",
          "hold违例"
        ],
        "correct": 1,
        "explain": "数据在 9ns 才变化，距离 10ns 的采样沿只剩 1ns 的稳定时间，小于建立时间要求的 2ns，因此发生 setup 违例（建立时间违例）。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释降频通常不能直接解决保持违例",
        "reviewSection": "study-concept",
        "hint": "算一下从 9ns 数据变化到 10ns 时钟采样之间，数据一共提前稳定了多少 ns，再和 setup = 2ns 对比。",
        "objectiveId": "setup-hold-task-4"
      }
    ],
    "timing": "window",
    "lines": {
      "1": "这个RTL接口只包括理想clk、d、q，建立保持参数并未由端口声明给出。",
      "3": "理想模型在上升沿读d并更新q，不模拟采样窗口内的模拟不稳定。",
      "4": "真实tsetup、thold来自器件或库，工具结合数据与时钟路径检查；RTL功能通过不能证明物理时序通过。"
    },
    "lineSources": {
      "1": "module sampled_data(input wire clk,d,",
      "3": " always @(posedge clk) q <= d;",
      "4": " // RTL只表达逻辑行为；setup/hold由库和STA检查"
    }
  },
  "timing-path": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "延迟",
        "一笔数据经过多少拍",
        "可能增加"
      ],
      [
        "吞吐",
        "每拍可接受几笔",
        "流水线可每拍一笔"
      ],
      [
        "critical path",
        "最紧约束路径",
        "由报告决定"
      ],
      [
        "控制对齐",
        "valid与数据同级",
        "避免错配"
      ]
    ],
    "bug": {
      "wrong": "s1=in+1; out=s1^8'h55;",
      "why": "阻塞读新s1失去寄存器逐级语义。",
      "fix": "s1<=in+1; out<=s1^8'h55;",
      "test": "初s1=0，输入1，首沿out=55而非57。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "一条寄存器到寄存器的同步路径中，时钟周期 T = 10ns，发射寄存器的时钟到输出延迟 tCQ = 1ns，中间组合逻辑延迟 comb = 6ns，捕获寄存器的建立时间 setup = 2ns，忽略时钟偏斜和不确定度。这条路径的建立时间裕量（setup slack）是多少？",
        "options": [
          "-1ns",
          "1ns",
          "3ns"
        ],
        "correct": 1,
        "explain": "Setup slack = T - tCQ - comb - setup = 10 - 1 - 6 - 2 = 1ns。正裕量表示数据比建立时间截止点提前 1ns 到达，满足当前频率下的时序要求。",
        "kind": "choice",
        "revision": 2,
        "objective": "算一条简化路径的建立裕量",
        "reviewSection": "study-concept",
        "hint": "数据实际到达时间 = tCQ + comb，最晚允许到达时间 = T - setup，两者相减（允许到达时间减去实际到达时间）就是 slack。",
        "objectiveId": "timing-path-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "一条同步路径的时钟周期为 10ns，发射寄存器 tCQ = 1ns，组合逻辑延迟为 6ns，捕获寄存器建立时间 setup = 1ns，忽略时钟偏斜和不确定度。请计算这条路径的建立时间裕量（setup slack），只填写数字（单位为 ns，不带单位）。",
        "accepted": [
          "2"
        ],
        "explain": "Setup slack = 10 - 1 - 6 - 1 = 2ns。数据总延迟为 1 + 6 = 7ns，而捕获沿减去建立时间允许最晚在 9ns 到达，因此还富余 2ns 的建立裕量。",
        "objective": "区分流水线延迟与吞吐率",
        "reviewSection": "study-concept",
        "hint": "用公式 T - tCQ - comb - setup 依次代入 10、1、6、1 计算即可。",
        "objectiveId": "timing-path-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "原电路中两级寄存器之间有一段 9ns 的组合逻辑，现准备在中间插入一级流水线寄存器，把 9ns 组合逻辑拆成 4ns 和 5ns 两级。假设寄存器 tCQ = 1ns、setup = 1ns（忽略偏斜），请分别计算拆分前后的最小允许时钟周期，并说明数据插入一级流水线后，配套的控制信号（如 valid）需要做怎样的同步处理。",
        "starter": "原周期：\n新周期：\n对齐信号：",
        "solution": "原至少11ns；新至少max(4,5)+2=7ns；多一级寄存，valid也延迟一级。",
        "kind": "analysis",
        "revision": 2,
        "interface": "原周期：\n新周期：\n对齐信号：",
        "tests": [
          "原9ns逻辑周期至少1+9+1=11ns；拆成4/5ns后至少1+5+1=7ns，同时数据多等一级寄存器。"
        ],
        "objective": "区分流水线延迟与吞吐率",
        "reviewSection": "study-concept",
        "hint": "最小周期由最慢的那一级路径决定，公式为 tCQ + 最长组合延迟 + setup。别忘了插入一级寄存器会让数据晚 1 拍输出，旁路控制信号如果不跟着打一拍就会错位。",
        "objectiveId": "timing-path-task-3",
        "explain": "拆分前最小周期至少为 1 + 9 + 1 = 11ns；拆成 4ns 和 5ns 两级后，关键路径由较慢的 5ns 级决定，最小周期降为 1 + max(4, 5) + 1 = 7ns，时钟频率和吞吐率得以提高。但代价是数据延迟增加 1 拍，对应的 valid 等控制信号也必须同步延迟 1 级寄存器，才能与数据拍数保持对齐。"
      },
      {
        "type": "情境分析",
        "prompt": "本课的两级流水线示例 math_pipeline 在时钟上升沿并行执行：s1 <= in_data + 8'd1; 和 out_data <= s1 ^ 8'h55;。假设初始时第一级寄存器 s1 为 0，第一个上升沿到来时输入 in_data 为 1。这个上升沿过去之后，s1 和 out_data 的值分别是多少（十六进制表示）？",
        "options": [
          "2/55(hex)",
          "2/57(hex)",
          "0/55(hex)"
        ],
        "correct": 0,
        "explain": "在第一个上升沿，s1 根据当前输入 in_data = 1 更新为 1 + 1 = 2；与此同时，out_data 读取的是沿前旧值 s1 = 0，计算 0 ^ 8'h55 得到 8'h55。因此沿后 s1 为 2、out_data 为 55(hex)。这正体现了流水线“同一拍内各阶段并行处理不同拍数据”的特点。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分流水线延迟与吞吐率",
        "reviewSection": "study-concept",
        "hint": "两条语句都是非阻塞赋值，在同一个上升沿读取的是“沿到来之前”的旧值。out_data 异或用的是更新前的 s1，而不是刚刚算出来的新 s1。",
        "objectiveId": "timing-path-task-4"
      }
    ],
    "timing": "path",
    "lines": {
      "4": "s1保存第一段加法的结果，是新插入的一级寄存器，切开组合路径。",
      "6": "第一沿in_data=1时，s1安排变2；它的后续逻辑本沿仍读旧s1。",
      "7": "out_data使用旧s1再异或55。初s1=0时首沿out=55，下一沿才处理上一拍输入对应的s1=2，得到57。"
    },
    "lineSources": {
      "4": " reg [7:0] s1;",
      "6": "  s1 <= in_data + 8'd1;",
      "7": "  out_data <= s1 ^ 8'h55;"
    }
  },
  "clock-skew": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "s=capture-launch",
        "正为捕获晚到",
        "单位ns"
      ],
      [
        "setup slack",
        "T+s-CQmax-combmax-setup-U",
        "≥0通过"
      ],
      [
        "hold slack",
        "CQmin+combmin-s-hold-U",
        "≥0通过"
      ],
      [
        "min/max",
        "分别取边界",
        "非典型值"
      ]
    ],
    "bug": {
      "wrong": "hold_slack=T+CQmin+combmin-hold;",
      "why": "同沿hold检查不加周期T。",
      "fix": "hold_slack=CQmin+combmin-skew-hold-Uhold;",
      "test": "保持其余参数，改变T，hold slack应不变。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "定义时钟偏斜 s = 捕获时钟到达时刻 - 发射时钟到达时刻。当正偏斜（捕获时钟比发射时钟更晚到达）增大，而其他路径参数保持不变时，保持时间（hold）约束会怎样变化？",
        "options": [
          "变松",
          "完全不变",
          "变紧"
        ],
        "correct": 2,
        "explain": "正偏斜（s > 0）把捕获沿向后推，虽然给建立时间（setup）多争取了时间，却要求旧数据必须保持更久才能避免被同一沿发射的新数据覆盖，从公式 Hold slack = tCQmin + combmin - s - thold - Uhold 也能看出 s 增大会让 hold 裕量减小，因此 hold 变紧。",
        "kind": "choice",
        "revision": 2,
        "objective": "分别计算Setup与Hold裕量",
        "reviewSection": "study-concept",
        "hint": "正偏斜让捕获时钟的同一有效沿向后推迟了。发射端已经在前面发出新数据，如果捕获沿来得更晚，新数据就更容易在捕获沿还没采稳旧数据前“追上来”冲掉旧数据。",
        "objectiveId": "clock-skew-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "一条同步路径的时钟周期 T = 10ns，时钟偏斜 s = +0.5ns（捕获时钟晚到 0.5ns）；最大 tCQ = 1ns，最大组合逻辑延迟为 6ns，建立时间 tsetup = 1ns，时钟不确定度 Usetup = 0.2ns。请计算该路径的建立时间裕量（setup slack），只填写数字（单位 ns，不带单位）。",
        "accepted": [
          "2.3"
        ],
        "explain": "代入公式得 Setup slack = 10 + 0.5 - 1 - 6 - 1 - 0.2 = 2.3ns。正偏斜 +0.5ns 推迟了捕获沿，为建立时间增加了 0.5ns 预算，而时钟不确定度 0.2ns 需要从预算中扣除。",
        "objective": "解释正偏斜的两种作用",
        "reviewSection": "study-concept",
        "hint": "使用本课给出的建立时间裕量公式：Setup slack = T + s - tCQmax - combmax - tsetup - Usetup，逐项代入即可。",
        "objectiveId": "clock-skew-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "已知一条路径时钟周期 T = 10ns，捕获时钟比发射时钟晚到 0.5ns（即偏斜 s = +0.5ns）。建立检查参数：最大 tCQ = 1ns、最大组合延迟 = 6ns、tsetup = 1ns、Usetup = 0.2ns；保持检查参数：最小 tCQ = 0.2ns、最小组合延迟 = 0.4ns、thold = 0.2ns、Uhold = 0.1ns。请分别计算 setup 裕量和 hold 裕量，并说明如果存在违例能否靠降低时钟频率来修复。",
        "starter": "setup：\nhold：",
        "solution": "setup=2.3ns；hold=-0.2ns，需要处理最短路径或时钟关系，不能只降频。",
        "kind": "analysis",
        "revision": 2,
        "interface": "setup：\nhold：",
        "tests": [
          "setup=10+0.5-1-6-1-0.2=2.3ns；hold=0.2+0.4-0.5-0.2-0.1=-0.2ns；只改变T不能修复同沿hold。"
        ],
        "objective": "解释正偏斜的两种作用",
        "reviewSection": "study-concept",
        "hint": "建立检查用最大延迟并包含周期 T（T + s - tCQmax - combmax - tsetup - Usetup）；保持检查是同一沿竞争，用最小延迟且不含周期 T（tCQmin + combmin - s - thold - Uhold）。",
        "objectiveId": "clock-skew-task-3",
        "explain": "Setup slack = 10 + 0.5 - 1 - 6 - 1 - 0.2 = 2.3ns（满足）；Hold slack = 0.2 + 0.4 - 0.5 - 0.2 - 0.1 = -0.2ns（存在 0.2ns 保持违例）。因为同沿保持检查与时钟周期 T 无关，单纯降频（增大 T）无法消除保持违例，必须通过增加最短路径延迟（如插缓冲器）或调整时钟偏斜来修复。"
      },
      {
        "type": "情境分析",
        "prompt": "对于一条普通的单周期同步路径，如果只把时钟周期 T 从 10ns 放宽到 20ns（即降频一半），其余延迟和时钟偏斜都保持不变，这条路径的保持时间裕量（hold slack）会如何变化？",
        "options": [
          "减少10",
          "不变",
          "增加10"
        ],
        "correct": 1,
        "explain": "同沿保持检查比较的是“同一拍时钟沿发射的新数据”与“同一拍捕获沿需要稳住的旧数据”，整个过程不跨越时钟周期，公式中不含周期 T。因此把 T 从 10ns 改为 20ns 时，hold slack 完全不变。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释正偏斜的两种作用",
        "reviewSection": "study-concept",
        "hint": "回顾同沿保持时间公式 tCQmin + combmin - s - thold - Uhold，看看里面有没有出现时钟周期 T。",
        "objectiveId": "clock-skew-task-4"
      }
    ],
    "timing": "budget",
    "lines": {
      "2": "T+s是下一捕获沿相对发射沿的时间预算，再减最长CQ、组合、setup及不确定度。s为正时捕获更晚，setup裕量增加。",
      "3": "保持比较同一对边沿：最短CQ+组合必须抵住捕获晚到s及hold要求。正s让hold更难，增加周期T不能修好它。",
      "4": "偏斜符号固定为捕获到达减发射到达。换符号定义会改变公式，不能只记正偏斜“有利”这一半结论。"
    },
    "prediction": {
      "question": "其他参数不变，捕获时钟晚到0.5ns。setup和hold裕量各如何改变？",
      "answer": "setup增加0.5ns，hold减少0.5ns。前者得到更晚的下个捕获沿，后者更难挡住本沿最早的新数据。"
    },
    "lineSources": {
      "2": "// Setup: T + s - tCQmax - combmax - tsetup - Usetup",
      "3": "// Hold: tCQmin + combmin - s - thold - Uhold",
      "4": "// s = 捕获时钟到达 - 发射时钟到达"
    }
  },
  "multicycle": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "setup N",
        "选择更晚捕获沿",
        "须功能许可"
      ],
      [
        "hold N-1",
        "常见同频配对",
        "不适用所有相位"
      ],
      [
        "-from/-to",
        "精确限定路径",
        "别全局放宽"
      ],
      [
        "false_path",
        "移除检查",
        "必须有理由"
      ]
    ],
    "bug": {
      "wrong": "set_multicycle_path 3 -setup -from [all_registers] -to [all_registers]",
      "why": "把普通单周期路径也隐藏。",
      "fix": "// 只约束经过验证的具体源/目的寄存器并核对hold关系",
      "test": "检查源在三拍窗口稳定、目的仅第三拍接收。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "如果我们在静态时序分析（STA）工具中为一条路径添加了 3 周期的多周期约束例外（multicycle path），但没有修改任何 RTL 代码。这条时序约束能改变实际电路的硬件功能吗？",
        "options": [
          "能自动等三拍",
          "能自动保持源",
          "不能"
        ],
        "correct": 2,
        "explain": "不能。时序约束只是告诉 STA 工具“按照什么周期窗口去检查电路”，它既不会自动生成状态机，也不会替你插入使能信号或保持源端数据。如果 RTL 本身每拍都在采样，硬加多周期约束只会掩盖真实的时序违例，导致芯片流片后出错。",
        "kind": "choice",
        "revision": 2,
        "objective": "证明多周期的功能前提",
        "reviewSection": "study-concept",
        "hint": "区分“电路实际怎么工作（由 RTL 综合出的门级网表决定）”和“STA 工具怎么检查它（由时序约束文件决定）”。",
        "objectiveId": "multicycle-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "设计了一条 3 周期路径：源端在第 0 拍发射数据并保持稳定，目的端寄存器仅在第 3 个上升沿通过使能信号 en3 接收该数据。那么在第 1 拍和第 2 拍，目的端的使能信号 en3 应该分别是什么值？请用英文逗号分隔，例如 1,0。",
        "accepted": [
          "0,0"
        ],
        "explain": "在 3 周期窗口的前两拍，组合逻辑可能尚未稳定，目的端使能 en3 必须保持为 0（即 0,0），屏蔽无效采样；直到第 3 拍再将 en3 拉高为 1 捕获稳定数据，同时源端在这期间也必须按协议保持数据不变。",
        "objective": "核对捕获边沿与Hold关系",
        "reviewSection": "study-concept",
        "hint": "既然目的端“仅在第三拍接收”，那么在前两拍（第 1 拍、第 2 拍）它不应该把尚未算完的数据锁存进去，使能信号应处于关闭状态。",
        "objectiveId": "multicycle-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "请按时钟沿 0、1、2、3 的顺序列出一条 3 周期路径在每一拍的“源端数据稳定性”和“目的端捕获使能 en3”状态；并说明如果源端在第 2 拍中途改变了数据，为什么原 3 周期约束会失效甚至引发功能错误。",
        "starter": "沿0发射：\n沿1：\n沿2：\n沿3捕获：",
        "solution": "0发射后保持数据；1/2目的禁用；3接收。源中途变化需重新核对稳定与最大路径，不能仅靠例外。",
        "kind": "analysis",
        "revision": 2,
        "interface": "沿0发射：\n沿1：\n沿2：\n沿3捕获：",
        "tests": [
          "前两拍目的使能0，第三拍1；源在所需窗口内稳定；第二拍改变源可能使第三拍捕获另一笔数据，时序例外不修复功能协议。"
        ],
        "objective": "核对捕获边沿与Hold关系",
        "reviewSection": "study-concept",
        "hint": "按时间轴写清楚：沿 0 发射后源端该做什么？沿 1、沿 2 目的端 en3 是 0 还是 1？如果沿 2 源端换了新数据，到沿 3 捕获时留给新数据的传播时间还有 3 拍吗？",
        "objectiveId": "multicycle-task-3",
        "explain": "正确的 3 周期协议是：沿 0 发射新数据并在沿 1、沿 2 期间保持源端不变；沿 1 和沿 2 目的端 en3=0 禁止捕获；沿 3 目的端 en3=1 完成捕获。如果源端在第 2 拍突然改写数据，一方面目的端在第 3 拍可能采到错误的新数据，另一方面从沿 2 到沿 3 只剩 1 个时钟周期的传播时间，远不足 3 周期，而时序例外掩盖了这段单周期路径检查，导致硬件失效。"
      },
      {
        "type": "情境分析",
        "prompt": "在本课的 slow_capture 模块中，目的寄存器 q 仅在复位无效且使能信号 en3 为 1 时更新（else if (en3) q <= d;）。若 en3 在第 1 拍和第 2 拍均为 0，仅在第 3 拍为 1，那么寄存器 q 在哪一拍才会真正接收输入数据 d？",
        "options": [
          "每拍",
          "第3拍",
          "第1拍"
        ],
        "correct": 1,
        "explain": "真实硬件是否采样完全由 RTL 中的使能逻辑决定。第 1、2 拍 en3=0，寄存器保持旧值；直到第 3 拍 en3=1 时，寄存器 q 才会在该上升沿接收输入 d。",
        "kind": "choice",
        "revision": 2,
        "objective": "核对捕获边沿与Hold关系",
        "reviewSection": "study-concept",
        "hint": "看懂 else if (en3) q <= d; 的硬件含义：当 en3 为 0 时，寄存器保持原值不更新；只有 en3 为 1 的上升沿才会锁存新数据。",
        "objectiveId": "multicycle-task-4"
      }
    ],
    "timing": "multicycle",
    "lines": {
      "3": "每个上升沿都会进入过程，多周期例外不会让这个always自动跳过边沿。",
      "4": "同步复位仍在每个有效沿优先清零，不受en3控制。",
      "5": "只有en3=1才真正捕获d。允许三周期的前提需要源数据稳定和捕获使能配合，不是给路径写个数字3。"
    },
    "lineSources": {
      "3": " always @(posedge clk) begin",
      "4": "  if(!rst_n) q<=0;",
      "5": "  else if(en3) q<=d;"
    }
  },
  "cdc": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "单比特电平",
        "两级/多级同步链",
        "降低风险不归零"
      ],
      [
        "窄脉冲",
        "可能漏采",
        "需协议"
      ],
      [
        "多位总线",
        "逐位同步不保证一致",
        "握手/FIFO"
      ],
      [
        "复位释放",
        "每目的域同步",
        "不共用未同步释放"
      ]
    ],
    "bug": {
      "wrong": "assign use_data=meta;",
      "why": "第一级可能亚稳，不能扇出给功能逻辑。",
      "fix": "assign use_data=stable;",
      "test": "CDC工具检查链结构，并测试不同相位下事件是否会丢。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "对于跨时钟域传输的多位总线信号（例如一个多比特计数器或数据字），直接给每一位各自加一个双触发器同步器（2-FF synchronizer），能保证多位数据在同一拍内整体一致地同步过去吗？",
        "options": [
          "不能",
          "能",
          "只需每位各2级"
        ],
        "correct": 0,
        "explain": "不能。每位信号经过各自的双触发器同步器时，因布线偏斜和亚稳态判决差异，各位可能相差 1 个目的时钟周期才稳定下来，导致重组出从未存在过的中间错误值（数据撕裂）。双触发器只适合单比特慢变化电平，多位总线应使用格雷码（仅限连续计数值）、握手协议或异步 FIFO。",
        "kind": "choice",
        "revision": 2,
        "objective": "判断双FF的适用边界",
        "reviewSection": "study-concept",
        "hint": "想象一个 4 位信号从 4'b0111 跳变到 4'b1000，跨过异步边界时，每一位连线延迟略有差异且亚稳态恢复时间不同，可能会出现部分位在当前拍采到新值、另一部分位下一拍才采到新值。",
        "objectiveId": "cdc-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "目的时钟域的采样上升沿分别在 0ns 和 100ns 出现，而源时钟域发来一个高电平窄脉冲，仅在 20ns 到 30ns 之间为 1（其余时间均为 0）。请写出目的时钟域在 0ns 和 100ns 这两个沿分别采样到的电平值（用英文逗号分隔，例如 1,0）。",
        "accepted": [
          "0,0"
        ],
        "explain": "在 0ns 处脉冲尚未到达，电平为 0；20ns 到 30ns 脉冲高电平完全落在两次采样沿的空隙中；到了 100ns 处脉冲早已恢复为 0。因此两个采样沿读到的都是 0（即 0,0），这个窄脉冲被彻底漏掉了。",
        "objective": "为脉冲与多位数据选择协议",
        "reviewSection": "study-concept",
        "hint": "把时间点对应起来看：0ns 时脉冲还没开始，100ns 时脉冲已经结束，这两个时刻输入信号分别是高电平 1 还是低电平 0？",
        "objectiveId": "cdc-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "请说明如何为“跨时钟域的慢变化单比特电平信号”设计双触发器同步链（写明结构要求和前提假设），并解释为什么一个持续 10ns 的窄脉冲在进入周期为 100ns 的目的时钟域时，直接用双触发器同步可能会完全漏掉。",
        "starter": "结构：\n假设：\n不适用：",
        "solution": "两级目的域DFF，首级不扇出；若脉冲在两个目的沿之间完整出现并消失，可完全漏采。",
        "kind": "analysis",
        "revision": 2,
        "interface": "结构：\n假设：\n不适用：",
        "tests": [
          "目的沿0/100ns，20～30ns脉冲两次均采0；慢电平两级同步有延迟且只降低风险；窄脉冲需另设计事件传递协议。"
        ],
        "objective": "为脉冲与多位数据选择协议",
        "reviewSection": "study-concept",
        "hint": "结构上要强调两级触发器都用目的时钟驱动，且第一级输出只能连给第二级而不能直接扇出给其他逻辑；分析漏采时，对比脉冲宽度 10ns 与目的时钟周期 100ns 的大小关系。",
        "objectiveId": "cdc-task-3",
        "explain": "双触发器同步链由两级目的时钟域 DFF 串联而成，第一级输出可能处于亚稳态，严禁扇出给功能逻辑，必须等待一个目的时钟周期让第二级采稳；其前提假设是输入为单比特且电平保持时间足够长（远大于目的时钟周期）。若仅持续 10ns 的窄脉冲进入 100ns 周期的目的域，它可能完整出现在两个相邻目的沿之间，没有任何采样沿落在高电平内，从而被完全漏采，这类事件必须改用脉冲展宽、翻转（toggle）同步或握手协议。"
      },
      {
        "type": "情境分析",
        "prompt": "目的时钟域的采样上升沿出现在 0ns 和 100ns，而来自源时钟域的一个高电平脉冲只出现在 20ns 到 30ns 之间。即使不考虑亚稳态，理想采样器能保证捕获到这个脉冲吗？",
        "options": [
          "必看到一次",
          "必看到两次",
          "可能完全看不到"
        ],
        "correct": 2,
        "explain": "0ns 在脉冲到来之前，100ns 在脉冲结束之后，没有任何一个目的时钟上升沿落在 20ns 到 30ns 的高电平期间，因此目的时钟域可能完全看不到这个脉冲。快时钟域向慢时钟域传递窄脉冲时，不能直接打两拍了事。",
        "kind": "choice",
        "revision": 2,
        "objective": "为脉冲与多位数据选择协议",
        "reviewSection": "study-concept",
        "hint": "检查 0ns 和 100ns 这两个采样时刻，有没有任何一个时刻落在 20ns 到 30ns 的高电平区间里？",
        "objectiveId": "cdc-task-4"
      }
    ],
    "hardware": "synchronizer",
    "timing": "cdc",
    "lines": {
      "2": "ASYNC_REG是AMD工具常见属性，用于标识同步链；其他厂商识别方式要查适配说明。它不改变RTL逻辑或保证零失效率。",
      "5": "meta采异步电平，stable采旧meta，给首级更长恢复时间。RTL模型只显示0/1延迟，无法显示模拟亚稳态概率。",
      "7": "只输出第二级stable。窄脉冲若未碰到目的沿，两个寄存器都不会帮它延长；多位数据也不能各位独立这样同步。"
    },
    "lineSources": {
      "2": " (* ASYNC_REG=\"TRUE\" *) reg meta,stable;",
      "5": "  else begin meta<=async_level;stable<=meta;end",
      "7": " assign synced=stable;"
    }
  },
  "capstone": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "W>=1",
        "配置前提",
        "防复制负次数"
      ],
      [
        "'0",
        "按上下文全0",
        "SV写法"
      ],
      [
        "files.f",
        "可复现文件列表",
        "顶层明确"
      ],
      [
        "验收",
        "功能/结构/工具证据",
        "分别记录"
      ]
    ],
    "bug": {
      "wrong": "// 只运行W=4的连续加1",
      "why": "未验证参数边界、保持与复位优先。",
      "fix": "// 多宽度、多边界，另做错误注入",
      "test": "将+1改+2，测试必须失败。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在本课的参数化计数器 counter_sv 中，位宽参数为 W（输出 q 的宽度为 W 位，无符号递增计数）。当实例化时设置参数 W = 1，这个计数器能表示的最大计数值 Q 是多少？",
        "options": [
          "0",
          "1",
          "2"
        ],
        "correct": 1,
        "explain": "当 W = 1 时，q 只有 1 位，只能表示 0 和 1 两个状态，因此最大计数值为 1（加 1 后即回绕到 0）。测试参数化模块时，专门检查 W = 1 这类极小位宽边界非常重要。",
        "kind": "choice",
        "revision": 2,
        "objective": "独立完成可复用计数器与自检",
        "reviewSection": "study-concept",
        "hint": "W 位无符号二进制数能表示的最大值是 2 的 W 次方减 1。当 W = 1 时，计数器只有 1 个比特位。",
        "objectiveId": "capstone-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "参数化计数器的输出 q 位宽由参数 W 决定，无论 W 取 1、3 还是 8，复位时都希望把 q 的所有位自动清零，而不用手写固定位宽（如 4'd0）。请在横线处填入 SystemVerilog 的上下文自适应全零字面量。",
        "template": "always_ff @(posedge clk) begin\n if(!rst_n) q<=___;\n else if(en) q<=q+1'b1;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "'0"
            ]
          }
        ],
        "explain": "'0 是 SystemVerilog 的全零填充字面量，编译器会根据左值 q 的实际位宽 W 自动将所有位都置 0，既简洁又不会在修改参数 W 时引发位宽不匹配警告。",
        "objective": "让故意错误触发检查失败",
        "reviewSection": "study-code",
        "hint": "SystemVerilog 提供了一种单引号加数字的简洁写法，能自动把每一位都填充为 0，并适配左侧信号的任意位宽。",
        "objectiveId": "capstone-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "在“贯穿练习：写、预测、仿真、再迁移”中，有同学验证参数化计数器时只跑了一个测试：固定位宽 W = 4，仅检查连续加 1 是否递增。请指出这套验证方案的漏洞，并写出具体的补充修改办法和错误注入核对步骤。",
        "starter": "// 只运行W=4的连续加1",
        "solution": "// 多宽度、多边界，另做错误注入",
        "explain": "只测 W = 4 的连续加 1 存在严重漏测：既没有验证参数化在不同宽度（如 W = 1、W = 3、W = 4）下的正确性，也漏掉了复位清零、en=0 保持、最大值回绕、以及复位优先等关键边界。修改办法是针对多种位宽分别构造覆盖上述四类边界的自检用例；最后故意把 DUT 中的 +1 改成 +2 做错误注入，确认测试台必然在首次偏差处报错失败，从而证明验证有效。",
        "tests": [
          "W=1与W=4分别检查复位、保持、最大值回绕和复位优先；注入加2错误后检测器必须失败。"
        ],
        "objective": "让故意错误触发检查失败",
        "reviewSection": "study-concept",
        "hint": "想想一个参数化计数器除了“默认位宽正常加 1”，还可能在哪里出 Bug：比如换个位宽（W=1、W=3）会不会综合或仿真异常？不使能时能保持吗？到最大值能正确回绕吗？如果测试台本身写松了怎么发现？",
        "objectiveId": "capstone-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请整理一份完整的参数化计数器贯穿实践清单：包括模块规格说明、RTL 与测试台文件划分、需要覆盖的边界测试项（含多组参数 W）、以及仿真/检查命令与预期实际结果记录（如某工具暂未本地运行，需如实标注未运行而非编造结果）。",
        "starter": "规格：\n文件：\n边界：\n实际工具：",
        "solution": "复位/保持/回绕/优先级均检查，W=1/3/4分别展开；保存失败和修复记录。",
        "kind": "implementation",
        "revision": 2,
        "interface": "规格：\n文件：\n边界：\n实际工具：",
        "tests": [
          "W=1与W=4分别检查复位、保持、最大值回绕和复位优先；注入加2错误后检测器必须失败。"
        ],
        "objective": "让故意错误触发检查失败",
        "reviewSection": "study-code",
        "hint": "按照 starter 给出的四个栏目逐项填实：规格写清端口与优先级，文件列出 RTL 与 TB，边界覆盖复位/保持/回绕/复位优先及 W=1/3/4，实际工具栏注明执行命令、注入错误后的失败日志与修复后通过记录。",
        "objectiveId": "capstone-task-4",
        "explain": "完整的工程交付不仅要写出参数化 RTL，更要形成“规格 -> 多位宽边界自检 -> 故意注入错误验证检测器 -> 修复并留存真实运行日志”的闭环；未在本地执行的工具步骤应诚实标注，切忌用综合通过代替功能验证。"
      },
      {
        "type": "情境分析",
        "prompt": "参数化计数器实例化为位宽 W = 3（3 位无符号计数器）。当前计数值 Q = 7，使能 en = 1 且复位无效（rst_n = 1），在下一个时钟上升沿到来之后，计数值 Q 会变成多少？",
        "options": [
          "0",
          "8",
          "7"
        ],
        "correct": 0,
        "explain": "3 位无符号计数器的模为 8（取值 0 到 7）。当 Q = 7（3'b111）再加 1 时，结果为 4'b1000，截断保留低 3 位即 3'b000（0），发生模 8 回绕。",
        "kind": "choice",
        "revision": 2,
        "objective": "让故意错误触发检查失败",
        "reviewSection": "study-concept",
        "hint": "3 位二进制数最大只能表示 3'b111（十进制 7），再加 1 会发生高位溢出，只保留低 3 位结果。",
        "objectiveId": "capstone-task-5"
      }
    ],
    "lines": {
      "2": "W默认4，工程验收还要展开W=1、3、8，不能只看默认参数。",
      "6": "'0按q的上下文宽度填满零，所以W变化时不必写死4位。它仍是同步复位，在上升沿生效。",
      "7": "把W-1个零与最低位1拼成W位步长。W=1时复制0次，整体仍有最后那一位1；最高值加一会回绕。"
    },
    "lineSources": {
      "2": "module counter_sv #(parameter int W=4)(",
      "6": "  if(!rst_n) q <= '0;",
      "7": "  else if(en) q <= q + {{(W-1){1'b0}},1'b1};"
    }
  },
  "synthesis-lab": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "仿真",
        "行为检查",
        "TB不综合"
      ],
      [
        "通用综合",
        "抽象单元",
        "非工艺面积"
      ],
      [
        "映射",
        "库/器件相关",
        "报告才是证据"
      ],
      [
        "PPA",
        "同条件比较",
        "面积/功耗/性能"
      ]
    ],
    "bug": {
      "wrong": "// 把#10当时序修复，再综合",
      "why": "延时语句不能代表可实现的路径优化。",
      "fix": "// 优化组合结构或加流水，再更新接口延迟",
      "test": "相同约束下比较前后功能与报告。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在未加载具体晶圆厂工艺库（Standard Cell Library）时，综合工具会先生成一份“通用逻辑单元（Generic Cell）”统计报告。这份报告里的单元数量，能直接等同于芯片流片后的实际物理面积吗？",
        "options": [
          "能",
          "单位就是平方微米",
          "不能"
        ],
        "correct": 2,
        "explain": "不能。通用单元数量只是工艺无关的初步逻辑估算，还没经过目标工艺库的技术映射（Technology Mapping），也没有计入不同单元的尺寸差异、驱动强度、时序优化缓冲器以及布局布线带来的面积开销，最终物理面积必须由工艺映射和后端实现结果决定。",
        "kind": "choice",
        "revision": 2,
        "objective": "从RTL推断资源并检查报告",
        "reviewSection": "study-concept",
        "hint": "想一想：同样一个 2 输入与门和一个复杂的多位加法器，在不同工艺节点和不同驱动强度的标准单元库下，占用的硅片面积以及布线开销一样吗？",
        "objectiveId": "synthesis-lab-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "为了节省硬件资源，我们要把“当选择信号 sel 为 1 时计算 a+b，sel 为 0 时计算 a+c”改写成“共享同一个加法器”的结构：先用多路选择器选出第二个操作数 chosen，再统一与 a 相加。请补全下面三目运算符中 sel 为 1 时的分支。",
        "template": "wire [7:0] chosen = sel ? ___ : c;\nassign y={1'b0,a}+{1'b0,chosen};",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "b"
            ]
          }
        ],
        "explain": "填写 b 后，sel=1 时 chosen=b，输出 y=a+b；sel=0 时 chosen=c，输出 y=a+c。通过先用 MUX 选择操作数，综合工具可以清晰地识别出两个分支共享同一个 8 位加法器，而不是生成两个加法器再选结果。",
        "objective": "完成Lint到综合的回归闭环",
        "reviewSection": "study-code",
        "hint": "对照需求检查三目运算符 sel ? 真分支 : 假分支：当 sel=0 时已经选出了 c，那么当 sel=1 时，chosen 应该取哪个操作数才能让最终的 a+chosen 等于 a+b？",
        "objectiveId": "synthesis-lab-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "代码评审时发现一位同学为了“修复时序违例”，直接在 RTL 代码里加了 #10 延时语句，然后拿去跑综合（见下方错误方案）。请说明为什么这种做法在综合流程中无效，并写出正确的硬件时序优化思路与修改后的核对步骤。",
        "starter": "// 把#10当时序修复，再综合",
        "solution": "// 优化组合结构或加流水，再更新接口延迟",
        "explain": "综合工具会忽略不可综合的 #10 延时语句，它只影响仿真波形，不能改变真实硬件的组合逻辑延迟。正确做法是优化组合逻辑结构（如减少逻辑级数、拆分复杂表达式）或插入流水线寄存器（同时同步更新接口延迟规格），然后在相同的时钟与端口约束下重新仿真验证功能一致，并对比修改前后的时序与资源报告。",
        "tests": [
          "功能输入相同且位宽相同；分别保存网表与通用资源统计；报告需注明工具与目标，不把通用单元数当工艺面积。"
        ],
        "objective": "完成Lint到综合的回归闭环",
        "reviewSection": "study-concept",
        "hint": "先想清楚综合工具遇到 #10 延时语句会怎么处理；真正缩短关键路径需要改动硬件结构（例如精简组合逻辑或插入流水线寄存器），修改后又该怎样在相同约束下做前后对比？",
        "objectiveId": "synthesis-lab-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请设计一个对比实验方案，分别对“版本A：先选操作数再共享单加法器”和“版本B：先算两路加法再用 MUX 选结果”进行综合对比。请按下方模板整理两个版本的实现要点、统一的约束条件以及资源/时序报告记录方式；如果本地未安装综合工具，请如实写明“待工具验证”及预期观察项，切勿编造日志数据。",
        "starter": "版本A：\n版本B：\n约束：\n实际报告：",
        "solution": "比较同功能同约束，记录加法单元和MUX以及关键路径；未运行注明待验证。",
        "kind": "implementation",
        "revision": 2,
        "interface": "版本A：\n版本B：\n约束：\n实际报告：",
        "tests": [
          "功能输入相同且位宽相同；分别保存网表与通用资源统计；报告需注明工具与目标，不把通用单元数当工艺面积。"
        ],
        "objective": "完成Lint到综合的回归闭环",
        "reviewSection": "study-code",
        "hint": "对比实验最怕“变量不唯一”：先保证版本A和版本B的输入位宽、功能完全一致且施加同一套约束，再明确你要重点对比哪些单元数量（加法器、MUX）和关键路径指标，最后注明工具名与目标库。",
        "objectiveId": "synthesis-lab-task-4",
        "explain": "规范的综合对比实验必须保证功能等价、位宽与约束完全一致，分别保存网表与资源统计报告，重点比较加法器单元数、MUX 开销以及关键路径延迟的权衡。同时报告中应注明所用工具与目标库（不可把通用单元数当实际工艺面积），未实际运行工具时应明确标注“待验证”。"
      },
      {
        "type": "情境分析",
        "prompt": "前面编写的共享加法模块 shared_add 完全由连续赋值（wire 与 assign）构成，内部没有触发器。如果在仿真中切换选择信号 sel，且此时没有任何时钟沿到来，输出 y 会如何变化？",
        "options": [
          "保持上次",
          "按新选择组合计算",
          "等下一沿"
        ],
        "correct": 1,
        "explain": "shared_add 是纯组合逻辑模块，内部没有寄存器，不需要等待时钟边沿。只要输入 sel（或 a、b、c）发生变化，输出 y 就会立即按新的选择结果重新计算。",
        "kind": "choice",
        "revision": 2,
        "objective": "完成Lint到综合的回归闭环",
        "reviewSection": "study-concept",
        "hint": "先判断 shared_add 是组合逻辑还是时序逻辑：它的输出依赖时钟边沿采样吗？",
        "objectiveId": "synthesis-lab-task-5"
      }
    ],
    "lines": {
      "1": "y是9位，可保留两个8位数相加的进位；综合顶层选择shared_add。",
      "2": "sel先从b/c选8位操作数chosen，表达MUX在加法器之前的结构意图。",
      "3": "a与chosen各补0后做一次9位加法。实际资源还受优化与器件映射影响，要看综合网表而不是仅数源代码加号。"
    },
    "lineSources": {
      "1": "module shared_add(input wire [7:0] a,b,c,input wire sel,output wire [8:0] y);",
      "2": " wire [7:0] chosen=sel?b:c;",
      "3": " assign y={1'b0,a}+{1'b0,chosen};"
    }
  },
  "memory": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "we=1",
        "本沿写入",
        "数据提交NBA"
      ],
      [
        "rdata<=mem[addr]",
        "同步读",
        "沿后更新输出"
      ],
      [
        "同址冲突",
        "本例读旧值",
        "器件模式需核对"
      ],
      [
        "未初始化",
        "可能X",
        "先写后读"
      ]
    ],
    "bug": {
      "wrong": "// 同址写后当沿期待新值",
      "why": "本例读取旧mem值。",
      "fix": "// 按read-first检查；需write-first则显式旁路并核对推断",
      "test": "先写地址2=5A，后同址写A5，rdata先5A再A5。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "某同步单端口 RAM 采用非阻塞赋值（<=）实现：同一时钟上升沿中先写 if(we) mem[addr] <= wdata;，紧接着写 rdata <= mem[addr];。假设上升沿前 mem[2] 里存的是 5A，本沿在地址 2 同时拉高写使能 we=1 写入 A5 并读取该地址，上升沿之后 rdata 的值是多少？",
        "options": [
          "5A",
          "A5",
          "固定0"
        ],
        "correct": 0,
        "explain": "在同一个 always_ff @(posedge clk) 块中，非阻塞赋值 rdata <= mem[addr] 的右值是在时钟上升沿采样、更新发生前求值的，因此它读到的是沿前存入的旧值 5A，而新值 A5 会在本沿提交到 mem[2] 中（这就是典型的 read-first 读优先行为）。",
        "kind": "choice",
        "revision": 2,
        "objective": "预测同步读与同址冲突",
        "reviewSection": "study-concept",
        "hint": "回忆非阻塞赋值（<=）的求值时机：同一个时钟沿里，所有 <= 右侧的表达式都会先读取“上升沿之前”的旧值，最后才统一更新左侧。",
        "objectiveId": "memory-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "我们要实现一个同步读优先（read-first）的 RAM：当上升沿前 mem[addr] 为 5A、本沿 we=1 写入新数据 A5 时，上升沿后 rdata 应读出旧值 5A。请补全下面代码中的读取右值表达式。",
        "template": "always_ff @(posedge clk) begin\n if(we) mem[addr]<=wdata;\n rdata<=___;\nend",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "mem[addr]"
            ]
          }
        ],
        "explain": "填入 mem[addr] 后，由于两条语句都使用非阻塞赋值 <=，rdata 会采样时钟沿前 mem[addr] 中的旧值 5A，同时 mem[addr] 在本沿结束后更新为 wdata（A5），自然实现同步 read-first 行为。",
        "objective": "核对RAM推断的工具边界",
        "reviewSection": "study-code",
        "hint": "非阻塞赋值会在同一时钟沿读取数组在沿前的旧内容，只需要直接索引存储数组 mem 的当前地址 addr 即可。",
        "objectiveId": "memory-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "调试同步 RAM 测试台时，发现一个常见错误假设：“在同一个时钟沿对同一地址既写又读，上升沿后立刻期待 rdata 变成刚写入的新值”（见下方错误方案）。请说明为什么在默认的 read-first 代码下这个期待会失败，写出正确的修改方向（按 read-first 校验，或如何显式实现 write-first）以及核对步骤。",
        "starter": "// 同址写后当沿期待新值",
        "solution": "// 按read-first检查；需write-first则显式旁路并核对推断",
        "explain": "使用标准非阻塞赋值实现的同步 RAM 默认是 read-first，同一沿写读同址会输出旧值。若规格为 read-first，应修改测试预期：先向地址 2 写 5A，再在下一沿同址写 A5，确认该沿后 rdata 为 5A、再下一只读沿后 rdata 为 A5；若规格确实要求 write-first（当沿输出新值），则应显式编写写旁路（we 为 1 时直接将 wdata 送给 rdata），并检查综合工具是否仍能正确推断为目标 BRAM。",
        "tests": [
          "两地址写不同值后读回，检查地址隔离；同址旧5A写A5时，首个沿后读5A、下一只读沿后读A5；未初始化地址不假设0。"
        ],
        "objective": "核对RAM推断的工具边界",
        "reviewSection": "study-concept",
        "hint": "先区分“测试预期写错”还是“硬件需要 write-first”：如果硬件本身是 read-first，同址写后哪一拍才能读到新值？如果规格真的要求当沿看到新值，需要增加什么旁路逻辑并注意什么综合风险？",
        "objectiveId": "memory-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请为同步 read-first RAM 设计一份“先写后读”测试台（Testbench）验证方案，按下方提示列出测试序列与预期结果：需覆盖两个不同地址的数据隔离测试、同一地址的读写冲突测试，并说明为什么不能对未初始化的地址假设其读出值为 0。",
        "starter": "地址/写入/读出预期：",
        "solution": "地址2写5A、3写A5，再分别读；同址写验证read-first，不把X当0。",
        "kind": "implementation",
        "revision": 2,
        "interface": "地址/写入/读出预期：",
        "tests": [
          "两地址写不同值后读回，检查地址隔离；同址旧5A写A5时，首个沿后读5A、下一只读沿后读A5；未初始化地址不假设0。"
        ],
        "objective": "核对RAM推断的工具边界",
        "reviewSection": "study-code",
        "hint": "可以分三步设计用例：1）往两个不同地址（如地址 2 和地址 3）写入不同数据再分别读回，证明不会互相覆盖；2）对已有数据的地址执行同沿读写，写出两拍 rdata 的变化；3）想一想仿真中未写入的存储单元初始值是什么（X 还是 0）。",
        "objectiveId": "memory-task-4",
        "explain": "完备的 RAM 基础验证应包含：先向地址 2 写 5A、地址 3 写 A5 再分别读回，确认地址译码隔离正常；再对存有 5A 的地址 2 同沿写 A5 并读，验证首个沿后读出旧值 5A、下一只读沿读出新值 A5（read-first）；同时，硬件 RAM 上电或仿真初始状态内容未知（仿真中为 X），不能盲目把未初始化地址当成 0 来断言。"
      },
      {
        "type": "波形分析",
        "prompt": "观察下方波形：读/写地址 addr 始终保持为 2，初始时 mem[2] 中存有十六进制 5A，写数据 wdata 为 A5。第 1 个时钟上升沿时写使能 we=1，第 2 个上升沿时 we=0。已知该 RAM 采用同步读优先（read-first），请按顺序填写这两个上升沿之后 rdata 的十六进制值（两个值之间用英文逗号分隔，例如 12,34）。",
        "explain": "第 1 个上升沿时 we=1，由于采用 read-first，rdata 采样沿前旧值 5A，同时 A5 在该沿后写入 mem[2]；第 2 个上升沿时 we=0，rdata 读取已提交的新值 A5。因此两个上升沿后的结果依次为 5A,A5。",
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
              "we",
              [
                1,
                1,
                0,
                0
              ]
            ],
            [
              "rdata",
              [
                "X",
                "5A",
                "5A",
                "A5"
              ]
            ]
          ],
          "caption": "we=1 时写入；每个上升沿都读取地址 2。",
          "answer": [
            "5A,A5"
          ],
          "predictSignal": "rdata"
        },
        "accepted": [
          "5A,A5"
        ],
        "objective": "核对RAM推断的工具边界",
        "reviewSection": "study-concept",
        "hint": "逐沿追踪：第 1 个上升沿时 we=1，mem[2] 正在被改写为 A5，但 read-first 会在更新前读出沿前的旧值；到了第 2 个上升沿时 we=0，此时 mem[2] 里已经存着什么值？",
        "objectiveId": "memory-task-5"
      }
    ],
    "hardware": "memory",
    "lines": {
      "3": "16个8位元素，容量128位。声明本身没有把所有元素初始化成0。",
      "5": "we=1时，沿后把wdata写入沿前addr选中的位置；本过程下一行仍读取写入前的mem。",
      "6": "rdata无论we为何都安排读旧mem[addr]。同址5A写A5时此沿输出5A，下一个只读沿才输出A5。"
    },
    "prediction": {
      "question": "mem[2]原5A，本沿向2写A5并读取2。这个沿后rdata是多少？",
      "answer": "5A。两个非阻塞右值都在写提交之前读取；A5要到后续读沿输出。"
    },
    "lineSources": {
      "3": " logic [7:0] mem[0:15];",
      "5": "  if(we) mem[addr]<=wdata;",
      "6": "  rdata<=mem[addr];"
    }
  },
  "fifo-project": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "count=0/4",
        "empty/full",
        "沿前判定"
      ],
      [
        "wr/rd",
        "真正接受",
        "非原始请求"
      ],
      [
        "dout",
        "首字直通",
        "空时无效"
      ],
      [
        "同时读写",
        "数量保持",
        "边界策略固定"
      ]
    ],
    "bug": {
      "wrong": "if(push) count<=count+1; if(pop) count<=count-1;",
      "why": "忽略满空，且两个NBA更新可覆盖。",
      "fix": "case({wr,rd}) 2'b10:count<=count+1;2'b01:count<=count-1;default:count<=count;endcase",
      "test": "填满再同时push/pop，只出队并降至3。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在一个标准的同步 FIFO 中，写接受条件定义为 wr = push && !full，读接受条件定义为 rd = pop && !empty。当 FIFO 已经处于满状态（full=1，empty=0）时，外部同时发起了 push=1 和 pop=1，这一拍 FIFO 会实际接受哪种操作？",
        "options": [
          "只读",
          "同时读写",
          "只写"
        ],
        "correct": 0,
        "explain": "由于本例根据时钟沿前的标志位判断是否接受请求，满状态时 full=1，导致 wr = push && !full = 0（写请求被拒绝）；同时 empty=0，所以 rd = pop && !empty = 1（读请求被接受）。因此这一拍只执行读操作，避免覆盖尚未读出的数据。",
        "kind": "choice",
        "revision": 2,
        "objective": "按规格实现深度4同步FIFO",
        "reviewSection": "study-concept",
        "hint": "把 full=1、empty=0、push=1、pop=1 分别代入 wr = push && !full 和 rd = pop && !empty，看看哪一个结果为 1，哪一个为 0。",
        "objectiveId": "fifo-project-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在同步 FIFO 设计中，外部输入的 pop 只是“读请求”，当 FIFO 为空（empty=1）时绝不能响应 pop 去推进读指针，否则会读出无效数据或导致计数下溢。请补全下面真正接受读操作（rd）的门控条件。",
        "template": "wire rd = pop && ___;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "!empty"
            ]
          }
        ],
        "explain": "填入 !empty 后，只有当外部发出 pop=1 且时钟沿前 FIFO 非空（empty=0）时，rd 才为 1，从而安全地推进读指针并更新数据计数。",
        "objective": "验证满空、并发与回绕",
        "reviewSection": "study-code",
        "hint": "只有在收到读请求 pop，且 FIFO 当前“不为空”时，rd 才应该为 1。怎样用逻辑非运算符表示“不为空”？",
        "objectiveId": "fifo-project-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一段深度为 4 的首字直通（FWFT）同步 FIFO 的写入逻辑：wp 为 2 位写指针，mem 为 8 位宽存储数组，din 为输入数据，wr 为已通过满状态检查的写有效信号。复位后读写指针 wp=rp=0，但当前代码把第一个字节写偏了一个位置，导致读指针 rp=0 读不到首个写入的数据。请直接修复下面这段 if 语句，使数据写入当前 wp 指向的位置后再推进指针。",
        "starter": "if(wr) begin mem[wp+2'd1]<=din; wp<=wp+2'd1; end",
        "accepted": [
          "if(wr) begin mem[wp]<=din; wp<=wp+2'd1; end"
        ],
        "solution": "if(wr) begin mem[wp]<=din; wp<=wp+2'd1; end",
        "explain": "原代码把数据写到了 mem[wp+2'd1]，导致初始 wp=rp=0 时第一个字节落在了 mem[1] 而不是 mem[0]，队首完全错位。改为 mem[wp] <= din; 后，由于两条非阻塞赋值都读取沿前的旧 wp，数据会准确存入当前空位 wp，同时 wp 推进到下一格 wp+2'd1。",
        "hint": "假设复位后 wp=0、rp=0，现在写入第 1 个字节：当前代码把它写进了 mem[1]，而队首读指针 rp 还在 0！注意两条 <= 语句都会读取沿前的旧 wp，不需要提前加 1。",
        "context": "深度4的FWFT FIFO，wp为2位，mem每项8位，din输入，wr为已接受的写；要求顺序写入旧wp再推进。",
        "requireReason": true,
        "objective": "在写指针的旧地址保存队列数据",
        "reviewSection": "study-code",
        "objectiveId": "fifo-project-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请为深度 4 的 FWFT 同步 FIFO 编写一份基于参考队列（Golden Queue）的自检测试台（Testbench）设计说明。请按下方模板依次写清：FIFO 的握手与读写规格、参考队列如何同步压入与比对队首、需要覆盖的边界场景（空读、满写、同时读写、指针回绕），以及如何通过“失败注入”确认测试台真的能抓出 Bug。",
        "starter": "规格：\n队列参考：\n边界：\n失败注入：",
        "solution": "先算wr/rd；rd时沿前比较队首；wr时追加；count应等于模型大小，复位清队列。",
        "kind": "implementation",
        "revision": 2,
        "interface": "规格：\n队列参考：\n边界：\n失败注入：",
        "tests": [
          "空时pop拒绝，满时push拒绝；同时push/pop按沿前标志决定是否接受；回绕后逐笔核对顺序；FWFT在消费沿前比较队头。"
        ],
        "objective": "验证满空、并发与回绕",
        "reviewSection": "study-code",
        "hint": "注意 FWFT 模式的比对时机：读数据在消费沿之前就已经出现在输出端，所以当 rd 有效时，应该在时钟沿前把 DUT 输出和参考队列队首比对；同时每次事务只根据 wr/rd（而非原始 push/pop）更新参考队列。",
        "objectiveId": "fifo-project-task-4",
        "explain": "可靠的 FIFO 测试台需要独立维护一个软件参考队列：每拍先按沿前满/空标志算出实际接受的 wr 与 rd，rd 有效时在消费沿前比对 DUT 输出与队首并弹出，wr 有效时将数据追加到队尾，并持续核对 FIFO 内部 count 与参考队列长度一致、复位时清空队列；同时覆盖空时拒绝 pop、满时拒绝 push、同时读写及指针回绕，并故意改错一处数据或指针验证测试台能准确报错。"
      },
      {
        "type": "情境分析",
        "prompt": "某同步 FIFO 深度为 4，当前内部数据计数 count=1（既非空也非满）。如果在这个时钟上升沿同时有合法的 push=1 和 pop=1（即读写同时被接受），上升沿之后 count 的值是多少？",
        "options": [
          "0",
          "2",
          "1"
        ],
        "correct": 2,
        "explain": "count=1 时 FIFO 既不满也不空，push 和 pop 都会被接受（wr=1 且 rd=1）。同一时钟沿一进一出相互抵消，因此上升沿之后 count 保持为 1。",
        "kind": "choice",
        "revision": 2,
        "objective": "验证满空、并发与回绕",
        "reviewSection": "study-concept",
        "hint": "此时 FIFO 既不空也不满，因此写入和读出都会在同一拍生效：存入 1 个新数据，同时取出 1 个旧数据，总数量净变化是多少？",
        "objectiveId": "fifo-project-task-5"
      }
    ],
    "hardware": "fifo",
    "lines": {
      "5": "count需要表示0..4共5个值，必须3位；两位只能到3，无法表示满。",
      "6": "wr/rd是沿前真正被接受的操作，不等于裸请求push/pop。满时push不接受，即便同沿也请求pop。",
      "9": "非空时dout在读沿前已是队首。这是首字直通；empty=1时其值不表示有效字节。",
      "13": "接受写入才把din存到旧wp并推进wp；指针写回截断到2位，3后回0。",
      "14": "接受读取才推进rp；测试台要在沿前取得被消费的dout，不是沿后再看新队首。",
      "18": "没有操作或同时接受一进一出，count保持，但指针仍可各自推进。"
    },
    "lineSources": {
      "5": " logic [2:0] count;",
      "6": " wire wr=push && !full, rd=pop && !empty;",
      "9": " assign dout=mem[rp];",
      "13": "   if(wr) begin mem[wp]<=din;wp<=wp+2'd1;end",
      "14": "   if(rd) rp<=rp+2'd1;",
      "18": "    default: count<=count;"
    }
  },
  "async-fifo": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "地址",
        "低A位",
        "深度2^A"
      ],
      [
        "指针",
        "A+1位",
        "多一位回绕"
      ],
      [
        "Gray",
        "(b>>1)^b",
        "相邻仅一位变"
      ],
      [
        "标志",
        "本域计算",
        "远端有同步延迟"
      ]
    ],
    "bug": {
      "wrong": "// 逐位双FF同步8位数据作为FIFO",
      "why": "各位可能在不同拍完成，无法保证字一致。",
      "fix": "// 使用双时钟存储和Gray指针同步的验证实现",
      "test": "核对写读序列、回绕、满空及不同频率复位。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "设计一个深度为 8 的异步 FIFO（可存放 8 个数据，存储阵列的寻址范围是 0 到 7）。为了仅通过比较读写指针就能区分“空”和“满”两种状态，读写指针通常需要扩展到多少位宽？",
        "options": [
          "3",
          "8",
          "4"
        ],
        "correct": 2,
        "explain": "寻址深度 8 需要 3 位地址位，在此基础上额外增加 1 位最高位（绕圈位）用于区分指针是否相差一整圈（空时全部位相同，满时高两位不同或二进制最高位不同其余相同），因此常见指针总位宽为 3 + 1 = 4 位。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释数据与指针跨域路径",
        "reviewSection": "study-concept",
        "hint": "寻址 8 个存储单元需要 3 位地址（2^3 = 8），但如果只用 3 位指针，空和满时读写指针会完全相等，所以还需要额外增加几位“绕圈标志位（MSB）”？",
        "objectiveId": "async-fifo-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "异步 FIFO 在跨时钟域同步指针前，需要先将二进制指针转为格雷码（Gray Code）。请利用公式 Gray = (binary >> 1) ^ binary，分别计算 4 位二进制数 0011 和 0100 对应的 4 位格雷码，并按顺序填写（两个结果之间用英文逗号分隔，例如 0000,0001）。",
        "accepted": [
          "0010,0110"
        ],
        "explain": "按公式 Gray = (binary >> 1) ^ binary：0011 右移一位是 0001，异或得 0010；0100 右移一位是 0010，异或得 0110。可以看到二进制从 3 变到 4 翻转了 3 位，但格雷码 0010 到 0110 仅翻转了第 2 位这 1 位，避免了多位同时跳变带来的跨时钟域采样错乱。",
        "objective": "计算Gray并说明约束边界",
        "reviewSection": "study-concept",
        "hint": "逐个计算：对 0011，右移 1 位得到 0001，再与 0011 按位异或；对 0100，右移 1 位得到 0010，再与 0100 按位异或。算完后可以顺便检查这两个格雷码是否只相差 1 位。",
        "objectiveId": "async-fifo-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "请按下方表头依次列出 3 位二进制数 000 到 111（0 到 7）及其对应的 3 位格雷码，并用简洁的工程语言解释：为什么异步 FIFO 只把格雷码指针做跨时钟域同步，而不直接把多位数据总线逐位打两拍同步？",
        "starter": "binary | gray",
        "solution": "000,001,011,010,110,111,101,100；数据靠受控存储转移，指针用于安全判定可读写。",
        "kind": "analysis",
        "revision": 2,
        "interface": "binary | gray",
        "tests": [
          "binary0..7的Gray依次000、001、011、010、110、111、101、100；相邻差一位；同步控制指针不等于逐位同步数据总线。"
        ],
        "objective": "计算Gray并说明约束边界",
        "reviewSection": "study-concept",
        "hint": "先用 (binary >> 1) ^ binary 写出 0 到 7 的格雷码表并验证相邻项只差 1 位；再思考：如果把任意变化的 8 位数据总线直接打两拍跨时钟域，各位延迟不同会导致什么后果？数据在异步 FIFO 中究竟靠什么保证读出时稳定？",
        "objectiveId": "async-fifo-task-3",
        "explain": "0 到 7 对应的 3 位格雷码依次为 000、001、011、010、110、111、101、100，任意相邻两项仅相差 1 位。异步 FIFO 不逐位同步数据总线，是因为数据各位可能同时翻转，直接打两拍会因各位在不同时钟拍稳定而拼出错误数据（字不一致）；正确的架构是让数据停留在双端口 RAM 中保持稳定，仅将每次只变 1 位的格雷码指针跨时钟域同步，用来安全判定何时可读、何时可写。"
      },
      {
        "type": "情境分析",
        "prompt": "当 3 位二进制计数器从 3（011）递增到 4（100）时，三位二进制比特全部发生翻转。在此瞬间，对应的 3 位格雷码是从哪个值跳变到哪个值？",
        "options": [
          "001到010",
          "010到110",
          "011到100"
        ],
        "correct": 1,
        "explain": "3（011）对应的格雷码是 (001)^011 = 010；4（100）对应的格雷码是 (010)^100 = 110。因此格雷码从 010 跳变到 110，只有最高位发生翻转，极大降低了跨时钟域采样出现多比特偏斜的风险。",
        "kind": "choice",
        "revision": 2,
        "objective": "计算Gray并说明约束边界",
        "reviewSection": "study-concept",
        "hint": "分别用 (binary >> 1) ^ binary 算出 011 和 100 的 3 位格雷码，然后核对选项中哪一对只翻转了 1 位。",
        "objectiveId": "async-fifo-task-4"
      }
    ],
    "hardware": "fifo",
    "timing": "gray",
    "lines": {
      "1": "深度2的A次方时，地址A位，binary含额外一位绕回信息，所以本例[A:0]总共A+1位。",
      "2": "Gray等于右移一位的binary逐位异或原binary。3=0011得到0010，4=0100得到0110，只一位变化。",
      "3": "此模块只结束Gray编码器，完全没有实现存储、同步链、满空比较和复位。不要把它当可交付的异步FIFO。"
    },
    "lineSources": {
      "1": "module gray_step #(parameter A=3)(input wire [A:0] binary,output wire [A:0] gray);",
      "2": " assign gray=(binary>>1)^binary;",
      "3": "endmodule"
    }
  },
  "uart-project": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "8N1",
        "8数据/无校验/1停止",
        "LSB先发"
      ],
      [
        "frame[0]",
        "起始0",
        "立即输出"
      ],
      [
        "busy",
        "正在发送",
        "拒绝新start"
      ],
      [
        "CLKS_PER_BIT",
        "正整数",
        "fclk/baud近似"
      ]
    ],
    "bug": {
      "wrong": "tx<=data[bitno]; // 发送中读外部data",
      "why": "外部data改变会撕裂当前帧。",
      "fix": "// start时先锁存frame，后续从frame取位",
      "test": "接受A5后立刻改data为00，输出仍应A5。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "串口通信中最常见的 8N1 格式表示：8 位数据位、无校验位（None）、1 位停止位，再加上每帧开头固定的 1 位起始位。发送一个字节时，完整的 UART 8N1 一帧总共包含多少位？",
        "options": [
          "10",
          "8",
          "9"
        ],
        "correct": 0,
        "explain": "UART 8N1 格式包含 1 位低电平起始位、8 位数据位（低位先发）、0 位校验位和 1 位高电平停止位，合计 1 + 8 + 1 = 10 位。",
        "kind": "choice",
        "revision": 2,
        "objective": "实现8N1低位先发发送器",
        "reviewSection": "study-concept",
        "hint": "把一帧里的所有组成部分加起来：起始位（Start）+ 数据位（Data）+ 校验位（Parity，这里为 N 即 0 位）+ 停止位（Stop）。",
        "objectiveId": "uart-project-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在 UART 8N1 发送器中，启动发送时会一次性把完整 10 位帧拼接并锁存进移位寄存器 frame，随后每次右移输出最低位（低位先发）。已知 frame 的最低位放起始位 1'b0，最高位放停止位 1'b1，请填写中间需要锁存的 8 位待发字节信号名。",
        "template": "frame <= {1'b1, ___, 1'b0};",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "data"
            ]
          }
        ],
        "explain": "填入 data 后，frame = {1'b1, data, 1'b0}。发送时从最低位 frame[0] 开始逐拍右移输出，依次发出起始位 0、data[0] 到 data[7]、最后发出停止位 1，且启动后外部 data 再变化也不会撕裂已锁存的当前帧。",
        "objective": "验证帧位序和每位持续周期",
        "reviewSection": "study-code",
        "hint": "观察拼接表达式 {1'b1, ___, 1'b0}：最右边（最低位）是起始位 0，最左边（最高位）是停止位 1，中间要放入本次输入的待发送数据信号 data。",
        "objectiveId": "uart-project-task-2"
      },
      {
        "kind": "analysis",
        "type": "调试推理",
        "revision": 2,
        "prompt": "审查 UART 发送器代码时，发现发送过程直接实时索引外部输入端口 data 来驱动输出线 tx（见下方错误方案）。请说明这种写法在发送中途会引发什么严重问题，并写出正确的修改方法以及在测试台中的核对步骤。",
        "starter": "tx<=data[bitno]; // 发送中读外部data",
        "solution": "// start时先锁存frame，后续从frame取位",
        "explain": "发送过程中直接读取外部 data，一旦上游在发送未完成（busy=1）时修改 data，就会撕裂当前正在发送的帧，导致前半帧是旧字节、后半帧变成新字节。正确做法是在空闲且接受 start 的那一拍，将 {1'b1, data, 1'b0} 一次性锁存到内部寄存器 frame 中，后续每位都从 frame 取值或右移输出；核对时可在接受 A5 启动后立刻将外部 data 改为 00，验证 tx 线上完整输出的仍然是 A5 对应的 10 位帧。",
        "tests": [
          "每帧起始0、D0到D7、停止1；N=1与4时每位持续N拍；busy期间修改外部data/start不撕裂已锁存帧。"
        ],
        "objective": "验证帧位序和每位持续周期",
        "reviewSection": "study-concept",
        "hint": "设想一下：发送器刚发出第 2 位，外部模块就把 data 从 8'hA5 改成了 8'h00，接下来的数据位会发生什么？怎样在启动瞬间把整帧“拍张照”存下来？",
        "objectiveId": "uart-project-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请为 UART 8N1 发送器设计一份逐位自检测试方案：针对待发字节 8'hA5 和 8'h00，按下方模板写出完整的 10 位帧位序预期、波特率分频参数 N=1 和 N=4 时的每位持续时钟周期检查方法，以及在 busy=1 期间篡改 data 和重复拉高 start 的异常干扰场景预期。",
        "starter": "帧预期：\n位时长：\n异常场景：",
        "solution": "A5帧0,1,0,1,0,0,1,0,1,1；每位N周期，忙中忽略start，复位tx=1,busy=0。",
        "kind": "implementation",
        "revision": 2,
        "interface": "帧预期：\n位时长：\n异常场景：",
        "tests": [
          "每帧起始0、D0到D7、停止1；N=1与4时每位持续N拍；busy期间修改外部data/start不撕裂已锁存帧。"
        ],
        "objective": "验证帧位序和每位持续周期",
        "reviewSection": "study-code",
        "hint": "8'hA5 的二进制是 8'b1010_0101，记得 UART 是低位先发（从最低位 D0=1 到最高位 D7=1），再加上开头的起始位 0 和结尾的停止位 1；同时别忘了检查复位后 tx 和 busy 的初始电平。",
        "objectiveId": "uart-project-task-4",
        "explain": "8'hA5（8'b1010_0101）按低位先发拼上起始位 0 与停止位 1，10 位帧预期为 0,1,0,1,0,0,1,0,1,1；8'h00 对应 0,0,0,0,0,0,0,0,0,1。测试需分别在 N=1 与 N=4 下确认每位稳定持续 N 个时钟周期；在 busy=1 期间修改外部 data 或再次拉高 start，发送器应忽略新请求且不破坏当前帧；复位后应保持空闲态 tx=1、busy=0。"
      },
      {
        "type": "情境分析",
        "prompt": "假设 UART 发送器的系统时钟频率 fclk = 40 MHz，每发送 1 位数据需要持续 N = 4 个时钟周期。在理想情况下，每一位（1 bit）持续的时间长度是多少？",
        "options": [
          "10ns",
          "1us",
          "100ns"
        ],
        "correct": 2,
        "explain": "40 MHz 时钟的单个周期为 1 / (40 × 10^6) s = 25 ns。每位持续 N = 4 个时钟周期，因此理想位时长为 4 × 25 ns = 100 ns。",
        "kind": "choice",
        "revision": 2,
        "objective": "验证帧位序和每位持续周期",
        "reviewSection": "study-concept",
        "hint": "先根据 Tclk = 1 / fclk 算出单个 40 MHz 时钟周期是多少纳秒（1 / 40MHz = 25ns），再乘以每位的周期数 N=4。",
        "objectiveId": "uart-project-task-5"
      }
    ],
    "lines": {
      "3": "frame共10位，保存起始、8位数据和停止位；busy期间不再从外部data临时取位。",
      "9": "接受start时一次锁存{停止1,data,起始0}；立即输出最低位起始0，并把tick和bitno置0。",
      "10": "tick到N-1才过完一个位时间；N=4时每位持续4个系统周期，比较N会多一拍。",
      "13": "旧bitno加1选下一位，先data[0]再到data[7]和停止位。外部data改变不会污染已锁存的frame。"
    },
    "lineSources": {
      "3": " logic [9:0] frame;",
      "9": "   if(start) begin frame<={1'b1,data,1'b0};tx<=0;busy<=1;tick<=0;bitno<=0;end",
      "10": "  end else if(tick==CLKS_PER_BIT-1) begin",
      "13": "   else begin bitno<=bitno+1;tx<=frame[bitno+1];end"
    }
  },
  "sv-handshake": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "valid&&ready",
        "同沿接受",
        "一次事务"
      ],
      [
        "背压",
        "valid=1,ready=0",
        "保持数据"
      ],
      [
        "源",
        "主动提出valid",
        "不要互等"
      ],
      [
        "同域",
        "协议前提",
        "非CDC方案"
      ]
    ],
    "bug": {
      "wrong": "if(valid) transfers<=transfers+1;",
      "why": "背压期间被误计为传输。",
      "fix": "if(valid && ready) transfers<=transfers+1;",
      "test": "valid=1,ready连续0,0,1，应只数一次。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在标准的 Ready / Valid 握手机制中，如果在某一个时钟上升沿采样到发送方 valid=1（数据已就绪），但接收方 ready=0（下游正忙、产生背压），这一拍发生了有效数据传输吗？",
        "options": [
          "没有",
          "有",
          "半次"
        ],
        "correct": 0,
        "explain": "没有发生传输。Ready / Valid 协议规定，只有在同一时钟采样沿 valid 和 ready 同时为 1 时，才算完成一次有效握手传输；valid=1 而 ready=0 表示下游背压，当前数据尚未被接收。",
        "kind": "choice",
        "revision": 2,
        "objective": "逐沿判断一次有效传输",
        "reviewSection": "study-concept",
        "hint": "Ready / Valid 握手要求发送方“有数据”且接收方“接得住”同时成立，缺一不可。",
        "objectiveId": "sv-handshake-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "下面是一段统计有效握手传输次数的代码：只有在同一个时钟上升沿，同一时钟域的 valid 和 ready 同时为 1 时，计数器 transfers 才加 1。请填写 if 条件中缺少的逻辑运算符。",
        "template": "if(valid ___ ready) transfers<=transfers+8'd1;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "&&"
            ]
          }
        ],
        "explain": "填入逻辑与运算符 && 后，if(valid && ready) 仅在发送方有效且接收方就绪的同一采样沿成立，保证每完成一次真实握手传输才将 transfers 加 1。",
        "objective": "解释背压时为何必须保持数据",
        "reviewSection": "study-code",
        "hint": "在 SystemVerilog / Verilog 中，表示两个条件“同时成立”的逻辑与运算符是什么？",
        "objectiveId": "sv-handshake-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一段恒有效（假设 valid 恒为 1）的发送端数据保持逻辑：clk 为时钟，rst_n 为低有效同步复位，ready 为下游接收就绪信号，data 为 8 位输出数据。协议要求仅在 ready=1（当前数据被下游收走）时才将 data 加 1；当 ready=0（下游背压）时必须保持 data 不变。请直接修复下面的 always_ff 块（不必补写外层 module）。",
        "starter": "always_ff @(posedge clk) begin\n if(!rst_n) data<=0;\n else data<=data+8'd1;\nend",
        "accepted": [
          "always_ff @(posedge clk) begin\n if(!rst_n) data<=0;\n else if(ready) data<=data+8'd1;\nend"
        ],
        "solution": "always_ff @(posedge clk) begin\n if(!rst_n) data<=0;\n else if(ready) data<=data+8'd1;\nend",
        "explain": "由于本场景中 valid 恒为 1，ready=1 就代表当前字节已被消费，可以更新为下一个字节；而 ready=0 时下游未接收，必须保持 data 稳定。将 else 改为 else if(ready) 后，背压期间 data 会保持原值，不再丢数。",
        "hint": "追踪一下 ready 连续两拍为 0 的情况：当前代码的 else 分支不管 ready 是 0 还是 1 都会把 data 加 1，导致还没被收走的字节被直接跳过！需要给自增语句加上什么条件判断？",
        "context": "同域发送寄存器holding；input logic clk,rst_n,ready；output logic [7:0] data。仅在ready=1时把data加1，ready=0为背压必须保持。",
        "requireReason": true,
        "objective": "在背压时保持待交付字节",
        "reviewSection": "study-code",
        "objectiveId": "sv-handshake-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "假设发送方在第 1 个时钟沿提出数据 data=5A（valid=1），而下游接收方连续三拍的 ready 信号依次为 0、0、1。请按下方表头填写这三拍的状态变化表（标明每拍的 valid、ready、data 与是否发生传输 accepted），并说明发送端在背压期间必须遵守的保持规则及传输计数结果。",
        "starter": "沿 | valid | ready | data | accepted",
        "solution": "前三沿valid保持1，data保持5A；仅第三沿accepted=1。",
        "kind": "implementation",
        "revision": 2,
        "interface": "沿 | valid | ready | data | accepted",
        "tests": [
          "三沿valid=1、ready=0/0/1，数据5A保持，只有第三沿计一次传输；不得在未接收时更换该笔内容。"
        ],
        "objective": "解释背压时为何必须保持数据",
        "reviewSection": "study-code",
        "hint": "第 1、2 拍 ready=0 时，发送方能撤销 valid 或偷偷把 5A 换成别的数据吗？三拍结束后总共算作几次有效传输？",
        "objectiveId": "sv-handshake-task-4",
        "explain": "在三拍中，第 1 拍（valid=1, ready=0, data=5A, accepted=0）和第 2 拍（valid=1, ready=0, data=5A, accepted=0）均处于背压等待，发送方必须严格保持 valid=1 且 data=5A 不变；直到第 3 拍（valid=1, ready=1, data=5A, accepted=1）才真正完成 1 次传输，总计数加 1。"
      },
      {
        "type": "情境分析",
        "prompt": "连续三个时钟上升沿上，采样到的握手信号组合 {valid, ready} 依次为 10（valid=1, ready=0）、11（valid=1, ready=1）、11（valid=1, ready=1）。在这三拍内，总共完成了多少次有效数据传输？",
        "options": [
          "1",
          "3",
          "2"
        ],
        "correct": 2,
        "explain": "第 1 沿 valid=1 但 ready=0，属于背压等待，传输 0 次；第 2 沿和第 3 沿均满足 valid=1 且 ready=1，各自完成 1 次传输。因此三拍共完成 2 次有效传输。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释背压时为何必须保持数据",
        "reviewSection": "study-concept",
        "hint": "逐拍检查每一沿是否同时满足 valid=1 且 ready=1，把满足条件的拍数加起来，不要只看 valid 为 1 的拍数。",
        "objectiveId": "sv-handshake-task-5"
      }
    ],
    "lines": {
      "2": "这个片段在共同clk上升沿观察两方信号，前提是同一时钟域，不是跨域同步协议。",
      "4": "valid和ready同沿都为1才加一。valid连续三拍为1但ready=0,0,1时只发生一次传输。",
      "6": "背压时源必须保留valid=1及同一data，直到一次接受沿。不是每等一拍就换一个新字节。"
    },
    "lineSources": {
      "2": "always_ff @(posedge clk) begin",
      "4": " else if(valid && ready) transfers <= transfers + 8'd1;",
      "6": "// valid=1, ready=0：没有接收，发送方保持data"
    }
  },
  "integration": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "s_ready=!m_valid||m_ready",
        "空或可替换",
        "组合ready"
      ],
      [
        "背压保持",
        "m_valid&&!m_ready",
        "数据和valid都不变"
      ],
      [
        "复位",
        "清有效性",
        "旧事务被取消"
      ],
      [
        "验收",
        "有序不丢不重",
        "端到端scoreboard"
      ]
    ],
    "bug": {
      "wrong": "if(s_valid) m_data<=s_data;",
      "why": "下游不ready时仍覆盖旧有效数据。",
      "fix": "if(s_ready) begin m_valid<=s_valid;if(s_valid)m_data<=s_data;end",
      "test": "阻塞下游五拍，队首不能改变。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "考虑一个带单级寄存缓冲的流水模块：上游侧就绪输出为 s_ready，下游侧有效输出为 m_valid、下游就绪输入为 m_ready。如果本级缓冲里已经存着有效数据（m_valid=1），且下游暂时不接收（m_ready=0），此时向上游反馈的 s_ready 应该是多少？",
        "options": [
          "随data位0",
          "0",
          "1"
        ],
        "correct": 1,
        "explain": "s_ready 必须为 0。本级缓冲已存有有效数据且下游未就绪，如果此时仍拉高 s_ready 接收上游新数据，就会覆盖掉尚未交付给下游的旧数据，造成丢包。",
        "kind": "choice",
        "revision": 2,
        "objective": "实现背压下保持的弹性寄存器",
        "reviewSection": "study-concept",
        "hint": "本级只有 1 个数据槽位：现在槽位已经满了，而且下游还没把里面的旧数据拿走，这时还能答应上游接收新数据吗？",
        "objectiveId": "integration-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "对于上述单级 Ready/Valid 缓冲模块，向上游拉高 s_ready（表示可以接收新数据）的条件有两个，满足其一即可：要么本级缓冲当前为空，要么本级虽有旧数据但下游本拍愿意取走（m_ready=1）。请补全下面代码中表示“本级缓冲为空”的条件。",
        "template": "assign s_ready = ___ || m_ready;",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "!m_valid"
            ]
          }
        ],
        "explain": "填入 !m_valid 后，assign s_ready = !m_valid || m_ready; 准确表达了两种可接收新数据的情况：缓冲当前为空（!m_valid），或者旧数据将在本沿被下游消费腾出位置（m_ready）。",
        "objective": "用事务检查证明集成不丢不重",
        "reviewSection": "study-code",
        "hint": "用哪个输出标志位来记录本级缓冲里有没有有效数据？当这个标志位为 0 时，就表示本级为空位。",
        "objectiveId": "integration-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "下面是一条单级缓冲模块的 s_ready 驱动语句：m_valid 表示本级是否存有有效字节，m_ready 表示下游本拍是否愿意接收。规格要求“只要本级为空，或者本级旧字节会在本沿被下游取走”，都应允许上游同时送入新字节。但当前代码写错了一个逻辑运算符，导致无法同时出旧入新，且下游停顿时连空槽都装不进数据。请直接修复这行 assign 语句。",
        "starter": "assign s_ready=!m_valid && m_ready;",
        "accepted": [
          "assign s_ready=!m_valid || m_ready;"
        ],
        "solution": "assign s_ready=!m_valid || m_ready;",
        "explain": "原代码使用了逻辑与 &&，导致空槽在下游停顿时无法装入数据，且非空时即使下游愿意接收也不能同沿替换，吞吐率直接腰斩甚至死锁。改为逻辑或 || 后，空位（!m_valid）和同沿释放（m_ready）两种情况都能正确拉高 s_ready。",
        "hint": "把两种典型场景代入原代码试试：1）本级为空（m_valid=0）但下游暂停（m_ready=0）；2）本级有数据（m_valid=1）但下游本沿取走（m_ready=1）。原代码算出的 s_ready 都是 0，问题出在 && 上！",
        "context": "单级缓冲；input logic m_valid,m_ready；output logic s_ready。当前字节被本沿取走时，应允许同时接新字节。",
        "requireReason": true,
        "objective": "允许缓冲同时消费和替换",
        "reviewSection": "study-code",
        "objectiveId": "integration-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "我们要完成一个小型子系统集成：上游字节源（Ready/Valid） -> 同步 FIFO -> UART 8N1 发送器。请按下方模板整理各模块的接口握手表（明确每个模块的输入接受条件、输出接受条件与复位行为），并写出集成验证记录要点：包含下游 UART 忙时向上游传导背压的测试，以及端到端不丢不重的顺序检查方案。",
        "starter": "模块 | 输入接受 | 输出接受 | 复位\n测试记录：",
        "solution": "输入只在握手接受；UART start在空闲且队列非空时脉冲；参考队列逐字节比较发送帧，不丢不重。",
        "kind": "implementation",
        "revision": 2,
        "interface": "模块 | 输入接受 | 输出接受 | 复位\n测试记录：",
        "tests": [
          "下游长期ready=0时有效数据保持；允许同时出旧入新；复位清有效标志；队列与串口按接受事务顺序端到端比对。"
        ],
        "objective": "用事务检查证明集成不丢不重",
        "reviewSection": "study-code",
        "hint": "梳理数据流的两个交界处：1）上游到 FIFO 何时算接收（valid && ready 即 push && !full）；2）FIFO 到 UART 何时启动发送（UART 不忙且 FIFO 非空时拉高 start 并弹出 FIFO）；再用一条贯穿全链路的参考队列比对最终发出的串口帧。",
        "objectiveId": "integration-task-4",
        "explain": "完整的子系统集成验收需明确各级握手边界：FIFO 入口仅在 valid && !full 时接收上游字节，出口在 UART 空闲（!busy）且 FIFO 非空时发出 start 脉冲并消费队首，各模块复位后清空有效标志与指针；测试时需验证 UART 长时间 busy 导致 FIFO 满后能正确拉低上游 ready（背压传导），并通过端到端参考队列逐字节比对串口输出帧，证明全链路不丢包、不重复、不乱序。"
      },
      {
        "type": "情境分析",
        "prompt": "单级 Ready/Valid 缓冲模块当前存有有效字节 A（m_valid=1）。在同一个时钟上升沿，下游拉高 m_ready=1 准备收走 A，同时上游也拉高 s_valid=1 送来新字节 B（此时 s_ready=1）。这个上升沿之后，本级缓冲里会保存什么？",
        "options": [
          "保存B且valid=1",
          "清空丢B",
          "仍保存A"
        ],
        "correct": 0,
        "explain": "本沿下游将旧字节 A 消费掉，同时由于 s_ready = !m_valid || m_ready 为 1，上游送来的新字节 B 在同一时钟沿被写入缓冲寄存器，因此沿后本级保存 B 且维持 m_valid=1，实现了满吞吐率无气泡传输。",
        "kind": "choice",
        "revision": 2,
        "objective": "用事务检查证明集成不丢不重",
        "reviewSection": "study-concept",
        "hint": "本拍发生的是“同沿出旧入新”：旧字节 A 被下游成功取走，腾出的寄存器槽位正好在同一沿锁存上游送来的新字节 B。",
        "objectiveId": "integration-task-5"
      }
    ],
    "hardware": "buffer",
    "lines": {
      "3": "本级为空就可收；本级非空但m_ready=1时旧字节会被消费，也可同沿装新字节。",
      "5": "复位清有效位取消未交付字节，m_data清0只是方便观察，不能把0当有效数据。",
      "6": "仅s_ready时更新整个缓冲状态。若旧A本沿被取走且s_valid=1，沿后装B并继续有效；背压时保留A。"
    },
    "lineSources": {
      "3": " assign s_ready=!m_valid || m_ready;",
      "5": "  if(!rst_n) begin m_valid<=0;m_data<=0;end",
      "6": "  else if(s_ready) begin m_valid<=s_valid; if(s_valid) m_data<=s_data;end"
    }
  },
  "sv-tasks": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "task automatic",
        "独立局部变量",
        "并发仍需仲裁"
      ],
      [
        "@(negedge clk)",
        "驱动时刻",
        "TB等待"
      ],
      [
        "expected[$]",
        "动态队列",
        "验证专用"
      ],
      [
        "pop_front",
        "消费最早预期",
        "先检查非空"
      ]
    ],
    "bug": {
      "wrong": "actual=expected.pop_front(); // 未检查队列",
      "why": "空队列或多余输出可能被掩盖。",
      "fix": "if(expected.size()==0) $fatal(1,\"unexpected output\"); else ref_value=expected.pop_front();",
      "test": "故意让DUT多输出一次，应报unexpected。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在 SystemVerilog 测试台中，把一个驱动任务声明为 task automatic 后，每次并发调用都会拥有独立的局部变量副本。那么，加上 automatic 关键字能防止两个并发运行的任务同时去驱动同一个共享信号 en（从而避免驱动冲突）吗？",
        "options": [
          "会自动排队",
          "不能",
          "能"
        ],
        "correct": 1,
        "explain": "不能。automatic 只会为每次任务调用分配独立的局部变量和参数栈帧，避免内部变量互相踩踏；但外部信号 en 是共享资源，两个并发任务同时写它依然会产生多驱动竞争，必须靠单一驱动进程或显式仲裁（如 semaphore）来保证互斥。",
        "kind": "choice",
        "revision": 2,
        "objective": "用task安排测试激励",
        "reviewSection": "study-concept",
        "hint": "区分“任务内部的局部变量”和“模块/接口里大家共用的信号 en”：automatic 隔离的是哪一种？",
        "objectiveId": "sv-tasks-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在基于队列（Queue）的参考模型自检中，每当测试台监测到被测设计（DUT）吐出一个实际输出时，必须先检查期望值队列 expected 里是否还有待比对的数据；如果队列为空说明 DUT 凭空多吐了数据，应立即调用 $fatal 报错。请填写下面返回队列当前元素个数的方法名。",
        "template": "if(expected.___()==0) $fatal(1,\"unexpected output\");",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "size"
            ]
          }
        ],
        "explain": "填入 size 后，expected.size() 返回当前队列中的元素数量。如果 DUT 产生输出时队列长度为 0，说明出现了规格之外的多余输出，测试台会立刻触发 $fatal 终止仿真并定位问题。",
        "objective": "正确操作期望值队列",
        "reviewSection": "study-code",
        "hint": "回忆 SystemVerilog 队列（例如 int expected[$];）的内置方法：获取当前队列长度的方法名是什么？",
        "objectiveId": "sv-tasks-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "测试台已经声明了期望值队列 int expected[$]; 和参考变量 int ref_value;，激励端按顺序用 push_back 将预期结果压入队尾。现在检查端需要取出“最早进入队列”的那一项来做先进先出（FIFO）比对，空时报错。但下方代码取反了方向，把队列用成了后进先出的栈。请直接修复下面的代码片段。",
        "starter": "if(expected.size()==0) $fatal(1,\"empty\");\nelse ref_value=expected.pop_back();",
        "accepted": [
          "if(expected.size()==0) $fatal(1,\"empty\");\nelse ref_value=expected.pop_front();"
        ],
        "solution": "if(expected.size()==0) $fatal(1,\"empty\");\nelse ref_value=expected.pop_front();",
        "explain": "原代码调用了 pop_back()，每次取出的都是最后压入的新数据（后进先出，相当于栈），会导致先入的预期值与输出错位。改为 pop_front() 后，就能从队头取出最早压入的期望项，保持正确的 FIFO 比对顺序。",
        "hint": "数据是用 push_back 从队尾（back）塞进去的，那么最早进去的数据现在停在队列的哪一端（front 还是 back）？应该调用哪个弹出方法？",
        "context": "测试台已声明int expected[$]; int ref_value; 队列保存待检查输出。取最早进入的一项，空时失败。",
        "requireReason": true,
        "objective": "从参考队头提取最早预期项",
        "reviewSection": "study-code",
        "objectiveId": "sv-tasks-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请设计一套用 SystemVerilog task 和队列组织的测试台验证架构：按下方模板分别说明如何编写发送激励的 send_enable 任务、如何用参考队列记录预期并检查多余输出，以及如何规定信号 en 的“唯一驱动者”以避免并发冲突。",
        "starter": "任务：\n队列：\n唯一驱动：",
        "solution": "单一driver调用automatic任务，输入接受后push预期，输出出现先检查size非0再比较pop。",
        "kind": "implementation",
        "revision": 2,
        "interface": "任务：\n队列：\n唯一驱动：",
        "tests": [
          "队列压入3、5后输出应按3、5比对；空队列多余输出必须失败；只有一个驱动进程写en，automatic不提供互斥。"
        ],
        "objective": "正确操作期望值队列",
        "reviewSection": "study-code",
        "hint": "记住三个核心原则：1）用 automatic task 封装按拍驱动激励的细节，但只由唯一的 driver 进程顺序调用它来写 en；2）每接受一笔有效输入就 push_back 进队列；3）每捕获一笔输出前先判断 size()==0 防多余输出，再 pop_front() 比对。",
        "objectiveId": "sv-tasks-task-4",
        "explain": "规范的测试台组织方式是：声明唯一的驱动进程负责驱动 en（不依赖 automatic 提供互斥），通过 automatic task send_enable 封装激励时序；输入被 DUT 接受后将预期值 push_back 进参考队列；监测到输出时先检查 expected.size()==0 捕获多余输出，再 pop_front() 逐笔比对，仿真结束前还应检查队列已清空避免漏输出。"
      },
      {
        "type": "情境分析",
        "prompt": "一个按先进先出（FIFO）方式使用的参考队列，先依次从队尾压入 3 和 5（push_back(3)，再 push_back(5)），随后连续两次从队头弹出数据（pop_front()）。依次得到的两个数是什么？",
        "options": [
          "3,5",
          "5,3",
          "3,3"
        ],
        "correct": 0,
        "explain": "队列采用先进先出（FIFO）顺序：3 最先进入排在队头，5 随后进入排在队尾，因此连续两次 pop_front() 依次取出 3 和 5。",
        "kind": "choice",
        "revision": 2,
        "objective": "正确操作期望值队列",
        "reviewSection": "study-concept",
        "hint": "队尾进、队头出就是日常生活中排队的规则：3 先排队，5 后排队，谁先出队？",
        "objectiveId": "sv-tasks-task-5"
      }
    ],
    "lines": {
      "1": "automatic为每次调用提供独立局部存储，不阻止两个调用同时改共享en。激励仍需唯一驱动者。",
      "2": "调用过程暂停到下降沿，再把en置1；这个等待是测试台时间行为，不是组合表达式。",
      "3": "下一个下降沿才清en，所以覆盖一个上升沿采样机会。",
      "6": "[$]声明可变长度队列，用于测试台参考序列，不是本课可综合FIFO。"
    },
    "lineSources": {
      "1": "task automatic pulse_enable;",
      "2": " @(negedge clk); en = 1'b1;",
      "3": " @(negedge clk); en = 1'b0;",
      "6": "int expected[$];"
    }
  },
  "sv-verification": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "new()",
        "创建对象",
        "句柄须非null"
      ],
      [
        "rand",
        "候选随机字段",
        "不是RTL随机硬件"
      ],
      [
        "inside {[0:9]}",
        "合法闭区间",
        "含两端"
      ],
      [
        "randomize()",
        "有成功返回值",
        "失败要处理"
      ]
    ],
    "bug": {
      "wrong": "void'(t.randomize()); // 忽略失败",
      "why": "约束矛盾时仍可能继续使用旧值。",
      "fix": "if(!t.randomize()) $fatal(1,\"random failed\");",
      "test": "加入矛盾约束验证失败被识别。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在受约束随机验证中，我们对一个取值范围为 0 到 9 的随机变量连续执行 10 次独立随机化（randomize）。这 10 次随机结果能保证把 0 到 9 这十个数值全部覆盖到吗？",
        "options": [
          "不能",
          "能",
          "仅SV能"
        ],
        "correct": 0,
        "explain": "不能。普通的独立随机化允许数值重复出现，10 次随机很可能多次命中某些值而遗漏另一些值（尤其是边界值 0 和 9）。因此不能光靠“随机跑了很多次”就以为覆盖完整，必须配合功能覆盖率统计或定向边界测试。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分类、句柄和对象",
        "reviewSection": "study-concept",
        "hint": "就像连续掷 6 次骰子一样，每次随机都是独立的，可能反复掷出同一个点数而漏掉其他点数。",
        "objectiveId": "sv-verification-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "在 SystemVerilog 面向对象验证中，对事务对象 t 执行约束随机化时，如果约束之间存在冲突导致求解失败，该方法会返回 0 且对象 t 中保留的仍是上一次的旧数据。为了防止把旧事务误当新激励发给 DUT，下面代码在返回 0 时立刻报错退出。请填写调用随机化的方法名。",
        "template": "if(!t.___()) $fatal(1,\"random failed\");",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "randomize"
            ]
          }
        ],
        "explain": "填入 randomize 后，t.randomize() 会尝试在满足所有 constraint 的前提下为 rand 变量生成新值，成功返回 1，求解失败返回 0。养成始终检查 randomize() 返回值的习惯，可以避免约束冲突被静默忽略而重复发送旧事务。",
        "objective": "检查随机化返回值和约束边界",
        "reviewSection": "study-code",
        "hint": "SystemVerilog 类（class）内置的用于根据约束求解随机变量的方法叫什么名字？",
        "objectiveId": "sv-verification-task-2"
      },
      {
        "kind": "repair",
        "type": "Bug修复",
        "revision": 3,
        "prompt": "在验证事务类（class）中，随机字段 rand bit [3:0] value; 需要合法覆盖闭区间 0 到 9（包含边界值 0 和 9）。但下面这段约束代码写成了严格不等号，把 0 和 9 两个关键边界排除在外了。请使用 SystemVerilog 的 inside 闭区间语法直接修复这条 constraint。",
        "starter": "constraint legal { value > 0; value < 9; }",
        "accepted": [
          "constraint legal { value inside {[0:9]}; }"
        ],
        "solution": "constraint legal { value inside {[0:9]}; }",
        "explain": "原约束 value > 0; value < 9; 是开区间，实际只允许 1 到 8，彻底排除了最容易藏 Bug 的边界值 0 和 9。改为 constraint legal { value inside {[0:9]}; } 后即可包含 0 和 9；同时要注意，放开约束后仍建议对 0 和 9 做显式定向测试，因为随机并不保证必然命中。",
        "hint": "把 0 和 9 分别代入原约束的 value > 0 和 value < 9，发现都不成立！在 SystemVerilog 中，怎样用 inside {[下界:上界]} 简洁地表示包含 0 和 9 的闭区间？",
        "context": "事务需允许0..9，包括0和9。修复约束；value已声明rand bit [3:0]，下面片段位于class内。",
        "requireReason": true,
        "objective": "用闭区间允许两个随机边界",
        "reviewSection": "study-code",
        "objectiveId": "sv-verification-task-3"
      },
      {
        "type": "独立实现",
        "prompt": "请为取值 0 到 9 的事务验证编写一份完整的测试计划，按下方模板分别说明：需要显式定向覆盖的边界值、随机种子（Seed）与 randomize() 失败的记录规范、以及 0 到 9 每个数值的命中统计表设计（同时注明若仿真工具不支持 SV 约束随机应如何区分处理）。",
        "starter": "边界：\n种子：\n覆盖表：",
        "solution": "先0和9，记录randomize失败；每值命中计数，遗漏不能算覆盖完成。",
        "kind": "implementation",
        "revision": 2,
        "interface": "边界：\n种子：\n覆盖表：",
        "tests": [
          "显式定向0、9并记录种子；randomize失败立即报错；随机重复命中不能替代覆盖所有0..9，检查结果正确性与命中率分开。"
        ],
        "objective": "检查随机化返回值和约束边界",
        "reviewSection": "study-code",
        "hint": "把三件事分开落到实处：1）哪些极值必须先定向发一遍；2）怎么记录种子才能复现偶发 Bug，以及 randomize() 失败时怎么办；3）如何统计每个值命中了几次，且注意“命中”和“结果比对通过”是两码事。",
        "objectiveId": "sv-verification-task-4",
        "explain": "工程化的随机验证计划应包含：先显式定向发送边界值 0 和 9；运行随机测试时固定并记录随机种子以便复现，且对每次 randomize() 失败立即报错；建立 0 到 9 的逐值命中计数表，任何未命中的值都不可宣称覆盖完成，同时将“场景命中统计”与“输出正确性检查”分开记录；若所用工具不支持 SV class/constraint，需明确注明改用定向或外部脚本生成激励。"
      },
      {
        "type": "情境分析",
        "prompt": "在 0 到 9 的随机测试中，连续 4 次随机化生成的序列依次为 0, 0, 9, 3。从功能覆盖率的角度看，这段序列一共命中了多少个不同的数值？",
        "options": [
          "4",
          "10",
          "3"
        ],
        "correct": 2,
        "explain": "序列 0, 0, 9, 3 中数值 0 重复出现了两次，去重后实际只命中了 0、9、3 这 3 个不同的值。这也直观说明了“随机跑了 4 次”并不等于“覆盖了 4 个场景”。",
        "kind": "choice",
        "revision": 2,
        "objective": "检查随机化返回值和约束边界",
        "reviewSection": "study-concept",
        "hint": "覆盖率关心的是“不重复的有效场景数”，把序列 0, 0, 9, 3 中重复出现的数字去掉再数一数。",
        "objectiveId": "sv-verification-task-5"
      }
    ],
    "lines": {
      "2": "rand允许求解器给4位value选值，bit是两态；这里对象用于测试台事务，不是RTL寄存器定义。",
      "3": "inside约束只允许0..9；它不要求十次调用遍历十个数。",
      "8": "new创建对象实例，t只是句柄，未创建便调用方法会出错。",
      "9": "randomize返回成功/失败。无解时应报告失败，不能拿旧value继续当新随机样本。"
    },
    "lineSources": {
      "2": " rand bit [3:0] value;",
      "3": " constraint small_values { value inside {[0:9]}; }",
      "8": "  t = new();",
      "9": "  if (!t.randomize()) $fatal(1,\"random failed\");"
    }
  },
  "sv-assert": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "|->",
        "同周期蕴含",
        "重叠"
      ],
      [
        "|=>",
        "下一周期蕴含",
        "非重叠"
      ],
      [
        "$past",
        "过去采样值",
        "需初态保护"
      ],
      [
        "cover",
        "发生记录",
        "不是正确性证明"
      ]
    ],
    "bug": {
      "wrong": "assert property(@(posedge clk) !rst_n |-> q==0);",
      "why": "同步复位同沿采样可能读到尚未清零的旧q。",
      "fix": "assert property(@(posedge clk) !rst_n |=> q==0);",
      "test": "初q非0，在某沿复位，下一采样沿检查上次更新结果。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "在 SystemVerilog 并发断言（SVA）中，蕴含运算符分为重叠蕴含 |-> 和非重叠蕴含 |=>。当使用非重叠蕴含“先件 |=> 后件”时，如果先件在当前时钟上升沿成立，后件会在哪个采样周期被检查？",
        "options": [
          "下一周期",
          "同周期",
          "任意未来无限期"
        ],
        "correct": 0,
        "explain": "|=> 是非重叠蕴含运算符，等价于 |-> ##1。当先件（antecedent）在当前采样周期成立时，断言会在紧接着的下一个采样周期检查后件（consequent）是否成立。",
        "kind": "choice",
        "revision": 2,
        "objective": "解释非重叠蕴含的采样点",
        "reviewSection": "study-concept",
        "hint": "对比一下符号外形：|-> 表示同一拍立即检查（重叠），而 |=> 多了一拍延迟（非重叠），它相当于 |-> ##1。",
        "objectiveId": "sv-assert-task-1"
      },
      {
        "kind": "fill",
        "type": "代码补全",
        "revision": 3,
        "prompt": "某同步复位寄存器在时钟上升沿采到低有效复位信号 !rst_n 时，会通过非阻塞赋值把输出 q 清零。由于断言采样的是时钟沿前的值，清零后的新值 q==4'd0 需要等到下一个时钟上升沿才能被采样到。请填写下面断言中表示“下一个采样沿检查”的非重叠蕴含运算符。",
        "template": "@(posedge clk) !rst_n ___ (q==4'd0);",
        "blanks": [
          {
            "label": "空缺内容",
            "accepted": [
              "|=>"
            ]
          }
        ],
        "explain": "填入非重叠蕴含运算符 |=> 后，断言表达的含义是：若本时钟上升沿采样到 !rst_n 为真，则下一个时钟上升沿采样到的 q 必须等于 4'd0，恰好匹配同步复位非阻塞赋值在下一沿可见的采样语义。",
        "objective": "区分性质检查与场景覆盖",
        "reviewSection": "study-code",
        "hint": "我们需要的是“本拍先件成立，则下一拍检查后件”的蕴含符号（由竖线、等号、大于号组成）。",
        "objectiveId": "sv-assert-task-2"
      },
      {
        "type": "独立实现",
        "prompt": "下方给出了一条 Ready / Valid 背压保持性质的核心草案：当本拍 valid=1 且 ready=0（下游背压）时，下一拍 valid 仍须保持为 1 且 data 保持不变。请在此基础上完善该 SVA 性质的设计说明，重点解释：1）如何用 disable iff(!rst_n) 处理复位期间取消事务；2）使用 $stable/$past 在仿真首个时钟沿没有历史样本时该如何保护；3）在工具支持方面需提前确认什么。",
        "starter": "// valid&&!ready |=> valid && $stable(data)",
        "solution": "在协议允许范围使用disable iff(!rst_n)；先定义复位取消事务；$past需有效历史保护，工具支持要确认。",
        "kind": "implementation",
        "revision": 2,
        "interface": "// valid&&!ready |=> valid && $stable(data)",
        "tests": [
          "valid=1且ready=0后下一拍仍需valid有效、data保持；按规格处理复位；首次$past没有前一有效样本时需屏蔽或显式标记。"
        ],
        "objective": "区分性质检查与场景覆盖",
        "reviewSection": "study-code",
        "hint": "想想两个边界坑：如果背压的下一拍刚好拉低了复位 rst_n，协议允许取消当前传输，不加 disable iff 会误报失败；另外，仿真刚开始第 1 拍时还没有“上一拍”的历史值，$past/$stable 可能会采到 X。",
        "objectiveId": "sv-assert-task-3",
        "explain": "完善的背压保持断言应在协议允许复位打断传输的前提下加上 disable iff(!rst_n) 屏蔽复位期间的误报；由于 $stable(data) 依赖前一拍的历史采样（等价于 data == $past(data)），在仿真或复位释放后的首拍没有有效历史值，需通过复位保护或首拍有效标志屏蔽首次比较；同时在工程落地前需确认所用仿真/形式验证工具对 SVA 语法的支持级别。"
      },
      {
        "type": "情境分析",
        "prompt": "已知寄存器 q 在第 1 个时钟上升沿前的值为 7，且该上升沿同步复位生效，通过非阻塞赋值 q <= 4'd0 将其清零。那么在紧接着的第 2 个时钟上升沿，并发断言 !rst_n |=> (q == 4'd0) 的后件采样到的 q 值是多少？",
        "options": [
          "7",
          "必须X",
          "0"
        ],
        "correct": 2,
        "explain": "第 1 个时钟沿触发的非阻塞赋值 q <= 4'd0 会在该沿的 NBA 区域提交，使 q 变为 0。到第 2 个时钟沿采样 |=> 后件时，看到的正是上一沿提交后的新值 0，因此断言顺利通过。",
        "kind": "choice",
        "revision": 2,
        "objective": "区分性质检查与场景覆盖",
        "reviewSection": "study-concept",
        "hint": "第 1 个上升沿结束时，非阻塞赋值已经把 0 提交到了寄存器 q 里；第 2 个上升沿到来前（SVA 的 Preponed 采样区），q 里面存着的新值是什么？",
        "objectiveId": "sv-assert-task-4"
      }
    ],
    "lines": {
      "1": "property为一条时序规则命名，不创建数据寄存器；下面的assert才启用检查。",
      "2": "在采样沿看到!rst_n成立，|=>要求下一个采样沿q为0。采样在NBA更新前，因此不能拿本沿刚清零的新q解释同沿后件。",
      "4": "assert实例化reset_check，前件没发生的通过与真正测试到复位不同，应结合cover观察场景。",
      "5": "cover记录采样到q=15的经历，不比较任何输出规格，命中不能证明功能正确。"
    },
    "lineSources": {
      "1": "property reset_check;",
      "2": " @(posedge clk) !rst_n |=> (q == 4'd0);",
      "4": "assert property(reset_check);",
      "5": "cover property(@(posedge clk) q == 4'd15);"
    }
  },
  "advanced-map": {
    "hook": "",
    "principle": [],
    "syntax": [
      [
        "代码覆盖",
        "执行了哪些分支",
        "非规格完备"
      ],
      [
        "功能覆盖",
        "哪些场景出现",
        "需检查器"
      ],
      [
        "UVM",
        "组织验证组件",
        "不是RTL必修"
      ],
      [
        "PPA",
        "面积/功耗/性能",
        "同条件比较"
      ]
    ],
    "bug": {
      "wrong": "// 100%覆盖率，所以芯片无Bug",
      "why": "覆盖计划可能遗漏规格，检查器也可能错。",
      "fix": "// 规格追踪→激励→检查→覆盖闭环",
      "test": "加入一个未检查输出错误，确认覆盖高也可能漏检。"
    },
    "exercises": [
      {
        "type": "先预测",
        "prompt": "回归测试结束后，仿真工具报告 RTL 代码覆盖率（如行覆盖、分支覆盖）已经达到 100%。这能证明设计完全符合规格书要求、没有任何功能 Bug 吗？",
        "options": [
          "不能",
          "能",
          "只有UVM能保证"
        ],
        "correct": 0,
        "explain": "不能。代码覆盖率 100% 只能说明现有代码里的语句或分支都被仿真执行过，但既无法发现“漏写的功能（规格遗漏）”，也无法保证执行后的输出结果是正确的（还必须依赖完备的检查器和功能覆盖率）。",
        "kind": "choice",
        "revision": 2,
        "objective": "建立规格到覆盖的验证计划",
        "reviewSection": "study-concept",
        "hint": "想一想：如果规格书要求的一个功能你压根忘写了，或者代码虽然执行到了但输出结果算错了、测试台也没检查，代码覆盖率会报警吗？",
        "objectiveId": "advanced-map-task-1"
      },
      {
        "kind": "answer",
        "type": "动笔推导",
        "revision": 2,
        "prompt": "测试台里某条功能覆盖点（例如“FIFO 满状态下发生写请求”）显示已经命中（Hit），但该测试并没有配套的检查器去比对 DUT 的输出是否符合预期。请问这条覆盖点命中只能证明该场景“发生过”，还是能证明设计行为“正确”？（请直接填写 发生过 或 正确）",
        "accepted": [
          "发生过"
        ],
        "explain": "只能证明该场景“发生过”。功能覆盖率只衡量测试激励把设计推到了哪些状态，不能替代记分板（Scoreboard）或断言对输出正确性的检查；只有“场景命中 + 检查器全部通过”合在一起，才构成有效验证闭环。",
        "objective": "说明UVM、ASIC与PPA学习边界",
        "reviewSection": "study-concept",
        "hint": "功能覆盖率只负责统计激励和状态组合有没有出现，它自己会去判断输出数据对不对吗？",
        "objectiveId": "advanced-map-task-2"
      },
      {
        "type": "解释与应用",
        "prompt": "请为同步 FIFO 设计一份功能覆盖验证矩阵，按下方表头填写关键验证场景（至少涵盖空态读、满态写、满/空边界与同时读写、指针回绕以及运行中复位等交叉场景），并为每一行明确对应的激励构造方式、正确性检查器以及覆盖命中证据。",
        "starter": "场景 | 激励 | 检查器 | 命中证据",
        "solution": "每条场景要有预期与比对，未命中保留待办，不能仅计输入次数。",
        "kind": "analysis",
        "revision": 2,
        "interface": "场景 | 激励 | 检查器 | 命中证据",
        "tests": [
          "每个覆盖格对应检查器和输入条件；命中不能证明输出正确；缺失格在计划中标明定向补测。"
        ],
        "objective": "说明UVM、ASIC与PPA学习边界",
        "reviewSection": "study-concept",
        "hint": "切忌只写“发了 100 次 push”这种流水账！每一行场景都要成对绑定“触发条件（激励）”和“怎么判定对了（检查器）”，如果某格尚未命中，应在计划中保留待办并定向补测。",
        "objectiveId": "advanced-map-task-3",
        "explain": "高质量的功能覆盖矩阵必须把“场景定义、激励条件、检查器预期、命中证据”四者绑定：例如空态 pop 需检查 rd=0 且 count 不下溢；满态 push 需检查 wr=0 且数据不被覆盖；同时读写与指针回绕需由参考队列逐笔核对顺序；运行中复位需检查指针与 count 归零。未命中的覆盖格应保留在验证计划中，通过定向测试补齐。"
      },
      {
        "type": "情境分析",
        "prompt": "在数字芯片的 PPA（性能、功耗、面积）评估中，CMOS 电路的动态功耗常用近似公式 P_dyn ≈ α · C · V² · f 来分析趋势（其中 α 为翻转活动率，C 为负载电容，V 为供电电压，f 为时钟频率）。如果保持供电电压及其他条件不变，仅提高时钟频率 f，动态功耗通常会呈现什么趋势？",
        "options": [
          "必然下降",
          "与活动率无关",
          "其他相同下随f增加"
        ],
        "correct": 2,
        "explain": "在其他条件（翻转活动率 α、电容 C、电压 V）不变的前提下，动态功耗与时钟频率 f 近似成正比，因此频率提高时动态功耗通常会随之增加。需要注意的是，αCV²f 是趋势分析模型，实际工程功耗仍需结合静态漏电与工具报告综合评估。",
        "kind": "choice",
        "revision": 2,
        "objective": "说明UVM、ASIC与PPA学习边界",
        "reviewSection": "study-concept",
        "hint": "直接观察公式 P_dyn ≈ α · C · V² · f 中频率 f 所处的位置：它和动态功耗是正比还是反比关系？",
        "objectiveId": "advanced-map-task-4"
      }
    ],
    "lines": {
      "2": "accepted应由具体接口定义，例如valid&&ready；“最终”还要界定复位、取消和超时，否则断言无法清楚表达。",
      "4": "覆盖空、满、回绕和背压说明这些情境出现过；每种情境还需要独立预期值比较。",
      "6": "PPA比较必须固定功能、工艺、约束和活动条件；较少源码不自动意味着较小面积或较低功耗。"
    },
    "lineSources": {
      "2": "// 规格：每个accepted请求最终完成，复位取消未完成事务",
      "4": "// 覆盖：空/满/回绕/背压/复位组合",
      "6": "// PPA：同一功能、约束和工艺下比较面积/功耗/性能"
    }
  }
};window.IC_TEXTBOOK_DEPTH=true;for(const l of window.HDL_LESSONS)if(data[l.id])l.lab=data[l.id];})();
