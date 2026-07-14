/* 叙事内容组装：文本 + 图表挂载点 */
const story=document.getElementById("story");
const h=(html)=>{const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstChild;};
function chartCard(id,title,meta,src){
  return `<div class="chart-card reveal">
    <h3>${title}</h3><div class="meta">${meta}</div>
    <div class="legend" id="lg_${id}"></div>
    <div id="${id}"></div>
    <div class="chart-src">${src}</div></div>`;
}

story.innerHTML=`
<!-- HERO -->
<section id="hero">
  <div class="kicker">数据新闻 · 青少年心理健康</div>
  <h1>象牙塔里的<span class="smoke">硝烟</span></h1>
  <div class="sub">教育竞争背后的青春"心"困境</div>
  <div class="byline">撰稿 钟晓菲 邢梓芮 莫光远 ｜ 数据可视化 余凯文 邢梓芮 任佳怡 艾丽霏然·艾力西尔</div>
  <div id="scroll-cue">向下滚动 · 拨云见日<span class="arrow"></span></div>
</section>

<!-- 开篇故事 -->
<section>
  <div class="section-illo reveal">${ILLO.pressed()}</div>
  <div class="panel reveal">
    <p>小张（化名）是某市重点高中的毕业生，在去年的高考中取得了不错的成绩，如愿考入了本省最好的一所211高校。本以为走进自由宽松的大学校园，就能卸下多年紧绷的学业重担，尽情探索人生的无限可能性。</p>
    <p>可回忆起中学生活，那些曾在高压学习下滋生的恐惧、烦躁与自我内耗，成了她青春里难以抹去的印记，至今无法消散。而小张的遭遇，也是当下<span class="em">无数青少年正在经历的共同困境</span>。</p>
  </div>
</section>

<!-- 数据透视 -->
<section>
  <div class="chapter-head reveal"><span class="idx">数据透视</span><h2>青春心灵亮起红灯</h2></div>
  <div class="stats">
    <div class="stat reveal"><div class="num" data-to="14.3" data-suffix="%">0<span class="unit"></span></div><div class="cap">全球10–19岁青少年中，约每7人就有1人存在心理健康问题<br>（WHO, 2024）</div></div>
    <div class="stat reveal"><div class="num" data-to="19.3" data-suffix="%">0</div><div class="cap">中国儿童青少年精神疾病整体患病率，即每5人有1人<br>（《柳叶刀》, 2025）</div></div>
  </div>
  ${chartCard("fig1","图1 ｜ 家长认为导致孩子生病的因素","1~5点计分　样本量 N=1232　中科院心理研究所","数据来源：《儿童青少年抑郁治疗与康复痛点调研报告（2024）》　制图：数据新闻小组")}
  <div class="panel reveal"><p><span class="em">学业压力正是诱发青少年心理问题的首要元凶。</span>在青少年抑郁患者的家长眼中，学习压力的影响远超其他因素。无休止的分数比拼、升学内卷，正在一点点透支孩子们的心理健康。</p></div>
  ${chartCard("fig2","图2 ｜ 与学习相关的负面情绪、行为状态出现频率","单位 %　样本量 N=7064","数据来源：中国家庭追踪调查 CFPS（2022年）　制图：数据新闻小组")}
  <div class="panel reveal">
    <p>很多孩子常年被学业焦虑、情绪低落、心神不宁困扰。更令人忧心的是，痛苦并不会因升学环境的变化就自动消失。华盛顿大学2024年数据发现，OECD成员国中焦虑症高发于10–19岁中学阶段，抑郁症快速上升期则出现在20–24岁的大学阶段。</p>
    <p>长期的心理失衡催生了热议的大学生"空心病"。北京大学徐凯文教授团队研究发现，大学生中"空心病"比例已超30%，中学生里甚至接近50%。</p>
    <div class="pull">"从小到大我整个人都处于紧绷的状态，直到高中，这根弦就崩断了……内心很空洞，一直想要逃避各种竞争。"　——小张</div>
  </div>
</section>

<!-- 家庭篇 -->
<section>
  <div class="section-illo reveal">${ILLO.family()}</div>
  <div class="chapter-head reveal"><span class="idx">家庭</span><h2>防线失守，压力从源头滋生</h2></div>
  ${chartCard("fig3","图3 ｜ 青少年寻求情感支持的首要对象","单位 %　样本量 N=1969","数据来源：中国家庭追踪调查 CFPS（2022年）　制图：数据新闻小组")}
  <div class="panel reveal">
    <p>调研显示，<span class="em">近半数青少年陷入情绪困扰时，第一选择都是向父母倾诉</span>，足见孩子对家庭天然的信赖与依恋。但在如今的教育竞争格局下，家庭反而成了压力的起点。</p>
    <p>PISA 2018调查发现，我国四省市（北京、上海、江苏、浙江）家长情感支持指数在79个参测国家（或地区）中处于中等偏下水平。家长忙于工作、缺少陪伴、忽视情绪疏导，已成为众多中国式家庭的共同写照。</p>
  </div>
  ${chartCard("fig4","图4 ｜ 不同\"成绩未达优秀就沮丧\"认同度组别的抑郁 / 焦虑风险","单位 %　样本量 N=54578　点击图例可切换显示","数据来源：《中国国民心理健康发展报告（2023～2024）》　制图：数据新闻小组")}
  <div class="panel reveal"><p>"唯分数论"固化了不少家长的教育观——用考试成绩定义孩子的价值。<span class="em">越认同"成绩不好就沮丧"，抑郁与焦虑风险越高。</span>当青少年的焦虑真正发展为心理问题时，家长的认知偏差却让一次次干预机会悄然流失，求助信号被贴上"矫情""叛逆""想太多"的标签。</p></div>
</section>

<!-- 学校篇 -->
<section>
  <div class="section-illo reveal">${ILLO.school()}</div>
  <div class="chapter-head reveal"><span class="idx">学校</span><h2>分数至上，成长空间被挤压</h2></div>
  <div class="panel reveal">
    <p>校园本应是青春成长的乐园，却在分数至上的评价体系里，变成了无形的"压力工厂"。PISA 2018调查显示，我国四省市学生平均每周校内课堂学习时长达<span class="em">31.8小时</span>，在79个参测国家中位列第4位，但幸福感仅排第61位。</p>
    <p>《2024儿童青少年抑郁治疗与康复痛点调研报告》显示，确诊情绪障碍的青少年中，超半数（53.85%）有休学经历，首次休学平均年龄仅13.74岁。</p>
  </div>
  ${chartCard("fig5","图5 ｜ 青少年在抑郁症治疗过程中的困境","1~5点计分　样本量 N=1026","数据来源：《中国国民心理健康发展报告（2023～2024）》　制图：数据新闻小组")}
  <div class="panel reveal"><p>对青少年抑郁症患者来说，<span class="em">"缺乏可交流的社交团体"成了康复的最大阻碍</span>。在学习的重压下，青少年被驯化为学习机器，失去了学习如何与人相处、与社会联结的机会——这也正是"空心病"形成的根源。</p></div>
</section>

<!-- 社会篇 -->
<section>
  <div class="section-illo reveal">${ILLO.society()}</div>
  <div class="chapter-head reveal"><span class="idx">社会</span><h2>内卷传导，优绩主义形成桎梏</h2></div>
  <div class="panel reveal">
    <p>家庭与学校的压力，本质是社会竞争压力的向下传导。教育资源分配不均，重点学校集中了最好的师资和升学机会；与此同时，优质岗位供不应求，<span class="em">"不上好大学就找不到好工作"的焦虑，从职场一路传导到了小学课堂</span>。</p>
    <p>近年来，国家也试图为这场竞赛降温——</p>
  </div>
  <div class="chapter-head reveal" style="margin-top:2vh"><span class="idx">政策降温 · 2012–2026</span></div>
  <div class="timeline" id="timeline"></div>
  <div class="quote reveal">"我们一直信奉的'只要努力就能成功'，其实是一个温柔的陷阱。它把成功完全归功于个人努力，把失败全部归咎于孩子不够努力。"
    <cite>—— 哈佛大学政治哲学家 迈克尔·桑德尔</cite></div>
</section>

<!-- 结语 -->
<section id="epilogue">
  <div class="section-illo reveal">${ILLO.hope()}</div>
  <div class="panel reveal">
    <h2>结语</h2>
    <p>教育的本质，从来是滋养心灵、成全成长，而非将学生置于流水线上，批量培养应试的工具。</p>
    <p>要扭转这一局面，需要社会打破单一的成功标准，学校回归育人的本心，家庭放下分数的执念、重拾温情的陪伴。<span class="em">唯有如此，才能为青少年卸下内卷的重压，走出焦虑与内耗，挣脱优绩主义的桎梏。</span></p>
  </div>
</section>

<footer>
  <div class="refs reveal">
    <h4>参考文献</h4>
    <ul>
      <li>[1] 吴愈晓, 张帆. "近朱者赤"的健康代价：同辈影响与青少年的学业成绩和心理健康[J]. 教育研究, 2020, 41(07):123-142.</li>
      <li>[2] 赵霞. 陷入"谷底"的高中生心理健康——基于中美日韩四国的比较[J]. 中国青年研究, 2022,(09):106-113+80.</li>
      <li>[3] 何安明, 陈怡筱, 惠秋平. 孰因孰果：青少年心理症状与学业倦怠的共存[J]. 中国临床心理学杂志, 2022, 30(03):609-613.</li>
      <li>[4] Becker SJ and Börnert-Ringleb M (2025) Stress and anxiety in schools. Front. Educ. 9:1519161.</li>
    </ul>
  </div>
  <div class="credit">撰稿丨钟晓菲 邢梓芮 莫光远　·　数据可视化丨余凯文 邢梓芮 任佳怡 艾丽霏然·艾力西尔　·　采访丨钟晓菲　·　排版丨钟晓菲</div>
  <div class="credit" style="margin-top:14px;opacity:.6">若你正被情绪困扰，可拨打全国心理援助热线 12356</div>
</footer>
`;

// 挂载图表
chartFig1(document.getElementById("fig1"));
chartFig2(document.getElementById("fig2"));
chartFig3(document.getElementById("fig3"));
chartFig4(document.getElementById("fig4"),document.getElementById("lg_fig4"));
chartFig5(document.getElementById("fig5"));

// 时间轴
const tl=document.getElementById("timeline");
DATA.timeline.forEach(t=>tl.append(h(`<div class="tl-item reveal"><div class="tl-year">${t.year}</div>
  <div class="tl-body"><h4>${t.title}</h4><p>${t.desc}</p></div></div>`)));
