/* ============ 沉渊 · 〈镜中人〉剧情数据 ============ */
// 叙事树节点：{ id, bg?, chars?, text, name?, speak?, choices?[] }
// choice: { text, next, effect?, require?, unlock? }

window.STORY = {
  start: 'prologue',
  nodes: {
    /* ---------------- 开场 ---------------- */
    prologue: {
      bg: 'mirror-hall',
      text: '你醒来时，后背贴着一片冰凉。那冰凉像一面巨大的镜子——你意识到自己正躺在地上，而头顶，是一片旋转的星空。<br><br>不对。那不是星空。那是无数破碎的镜片，倒映着同一个你。<br><br>「你醒了。」',
      speak: 'narration',
      choices: [{ text: '睁开眼，看清眼前的人', next: 'meet_yuxin' }]
    },

    meet_yuxin: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '一个栗色短发的少女蹲在你面前，手里捧着一颗鲜红的番茄，正好奇地打量你。她见你睁眼，眼睛立刻亮起来，把番茄递到你嘴边：<br><br>「能清醒地睁眼，就说明你的身体还能用。喏，吃点东西，别浪费生命值。」',
      name: '玉心',
      speak: 'yuxin',
      choices: [{ text: '接过番茄，咬了一口', next: 'taste', effect: 'eatTomato1' }]
    },

    taste: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你接过那颗番茄，咬了一口。酸甜的汁水在舌尖炸开，一股温热的暖流顺着喉咙流下。<br>（❤ 体力 +30）<br><br>玉心满意地点头：「这就对了。番茄补体力，牛油果补热量，在副本里，它们就是我们的命。」',
      name: '玉心',
      speak: 'yuxin',
      choices: [{ text: '「牛油果比番茄值钱？」', next: 'avocado_talk' }]
    },

    avocado_talk: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '「对呀！」玉心掰着手指：「牛油果回一大截体力，还顶饱。三个番茄能合成一个牛油果，但不到万不得已，别拆它，亏。」<br>她顿了顿，压低声音：「不过……饿急的时候，能拆就拆吧。活着，比划算重要。」<br>接着，她突然望着你身后，眼神变得复杂：<br>「还有……你最好别相信这里任何一个人说的话。包括我。」',
      name: '玉心',
      speak: 'yuxin',
      choices: [
        { text: '「为什么？」', next: 'why_ask' },
        { text: '「我只信自己的判断。」', next: 'own_judge' },
        { text: '沉默，默默记下', next: 'silent' }
      ]
    },

    why_ask: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '玉心欲言又止，压低声音：「主神说过……镜子里，藏着另一个你。」<br>她苦笑一下，把剩下那袋番茄塞进你手里：<br>「走吧，去镜面大厅，大家都在那。」',
      name: '玉心',
      speak: 'yuxin',
      choices: [{ text: '跟着她走向镜面大厅', next: 'hall', effect: 'coins+10' }]
    },

    own_judge: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '玉心怔了一下，随即笑开：「那再好不过了。」她把一袋番茄塞给你：<br>「一个人能坚持自己的判断，在副本里是很珍贵的东西。」<br>她转身带路：「走吧，去镜面大厅。」',
      name: '玉心',
      speak: 'yuxin',
      choices: [{ text: '跟着她走向镜面大厅', next: 'hall', effect: 'coins+10' }]
    },

    silent: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你没有说话。玉心也不再追问，只把一袋番茄轻轻放在你手边，转身带路。<br>你注意到——她眼底有一闪而过的恐惧，不只是对新环境。<br>「走吧，去镜面大厅。」',
      name: '玉心',
      speak: 'yuxin',
      choices: [{ text: '跟着她走向镜面大厅', next: 'hall', effect: 'coins+10' }]
    },

    /* ---------------- 场景一：镜面大厅·团队集结 ---------------- */
    hall: {
      bg: 'mirror-hall',
      text: '镜面大厅的穹顶由无数面镜子拼成，黄昏的金光在镜间折射，把整个空间染成琥珀色。但……你总觉得，镜子里的人影，动作比现实慢了那么半拍。<br><br>你在这里见到了所有人。',
      speak: 'narration',
      choices: [{ text: '环视每一位同伴', next: 'meet_team' }]
    },

    meet_team: {
      bg: 'mirror-hall',
      chars: ['minchi', 'masha', 'huiren'],
      text: '<b>旻池</b>背靠一根立柱，抱着手臂，沉默地观察四周，像一柄收鞘的刀。<br><b>玛莎</b>歪着头对着一面镜子轻声说着什么——仿佛在和镜子里的自己聊天。<br><b>辉仁</b>推了推眼镜，指尖在虚空划动，念念有词。<br><br>就在此刻，头顶的镜面齐刷刷转亮，一道冰冷的声音传来——',
      speak: 'narration',
      choices: [{ text: '倾听主神宣布规则', next: 'rules' }]
    },

    rules: {
      bg: 'mirror-hall',
      text: '<b>「欢迎来到〈镜中人〉。」</b><br>「通关条件：三小时内，找出并销毁混入你们之中的\'复制体\'。」<br>「复制体拥有你们全部的记忆与性格，但它有一个破绽。」<br><b>「复制体，没有触觉记忆——它无法真实模拟\'被触碰时的身体反应\'。」</b><br>「这是唯一的线索。去找到它。」<br>「——提醒你们：在互相看着彼此的同时，也在看着自己。」<br><br>话音落下，镜面上浮现出一枚沙漏，细沙开始流动。',
      name: '主神',
      speak: 'god',
      choices: [{ text: '计时开始……（进入探索）', next: 'start_explore' }]
    },

    start_explore: {
      bg: 'mirror-hall',
      chars: ['huiren', 'masha'],
      text: '辉仁立刻开口：「触觉记忆……有意思。这是个可验证的破绽。只要设计一套肢体接触测试，就能逐步排除嫌疑人。」<br>玛莎却歪了歪头：「可如果……复制体也知道这个规则呢？它能模仿一切，为什么不模仿\'被触碰的反应\'？」<br>旻池抬眼：「所以，光靠测试不够。」',
      speak: 'narration',
      choices: [
        { text: '「先分散搜索，收集情报再集合。」', next: 'explore_hall', effect: 'strategy=spread' },
        { text: '「先互相验证身份，建立信任。」', next: 'explore_trust', effect: 'strategy=trust' },
        { text: '「我一个人去探，你们原地待命。」', next: 'explore_alone', effect: 'strategy=alone' }
      ]
    },

    explore_hall: {
      bg: 'mirror-hall',
      text: '你们分散搜索。你独自走向通往二楼的扶梯，回望一眼镜面大厅——<br>余光里，大厅的镜中似乎有个影子，比你慢了半拍。<br>你没停步，继续向上。',
      speak: 'narration',
      choices: [{ text: '走上停止运转的扶梯', next: 'escalator', effect: 'timer-15' }]
    },
    explore_trust: {
      bg: 'mirror-hall',
      text: '你提议先现场验证身份。众人围拢，旻池配合你做了简单的触碰测试。<br>一轮下来，没人露出破绽。<br>旻池低声道：「都正常……这反而更可疑。」',
      speak: 'narration',
      choices: [{ text: '前往二楼扶梯', next: 'escalator', effect: 'timer-10' }]
    },
    explore_alone: {
      bg: 'mirror-hall',
      text: '你独自踏上扶梯，让他们原地待命。孤身行动风险更高，但至少队友安全。<br>你摸向腰间——那里有一片泛光的镜刃碎片。',
      speak: 'narration',
      choices: [{ text: '独自探索二楼', next: 'escalator', effect: 'timer-20,shard+1' }]
    },

    /* ---------------- 场景二：扶梯·隐藏细节 ---------------- */
    escalator: {
      bg: 'mirror-hall',
      text: '扶梯早已停止运行，锈迹斑斑。你迈上第一级台阶——<br>余光瞥见，扶梯尽头光滑的不锈钢表面，有个模糊的影子一闪而过。那个影子，穿着和你一样的衣服。<br>你猛地回头，身后空无一人。只有玉心小跑着跟上来：「海麟姐，等等我！」',
      speak: 'narration',
      chars: ['yuxin'],
      choices: [
        { text: '注意到旁边闪烁的灯罩 ✨', next: 'escalator_light' },
        { text: '直接前进', next: 'escalator_forward' }
      ]
    },

    escalator_light: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你撬开那盏还在闪烁的灯罩，里面卡着一片泛着微光的碎镜片，边缘极其锋利。<br>（获得隐藏物品：〈镜刃碎片〉，可作一次性投掷武器，或升级牛油果的材料）',
      speak: 'narration',
      effect: 'shard+1',
      choices: [{ text: '收好镜刃，继续上楼', next: 'escalator_forward' }]
    },
    escalator_forward: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '走到二楼转角，你停下。玉心还在絮叨，但你注意到——她手里剥番茄的动作，<b>极其流畅，没有一丝犹豫</b>。<br>一个念头升起：一个刚经历"死亡醒来"的少女，剥番茄怎么会这么熟练？',
      speak: 'narration',
      choices: [{ text: '记下这个细节，走向服装区', next: 'clothing', effect: 'note=true' }]
    },

    /* ---------------- 场景三：信任危机 ---------------- */
    clothing: {
      bg: 'mirror-hall',
      chars: ['yuxin', 'minchi'],
      text: '二楼是一整层服装区。成排假人模特在夕阳里投下长影。<br>你们分头搜寻。片刻后，你忽然听见玉心带着哭腔的尖叫——从一扇更衣室门后传来。<br>你冲过去，看见旻池背对着玉心站着。玉心躲在一排衣架后，浑身发抖：<br>「他……他刚才，在暗处一直盯着我！眼神很可怕，像要杀了我！」<br>旻池缓缓转身：「我没有。」',
      speak: 'narration',
      choices: [
        { text: '「我信玉心。」（对旻池戒备）', next: 'trust_yuxin', effect: 'trust=yuxin' },
        { text: '「我信旻池。」（玉心受惊过度）', next: 'trust_minchi', effect: 'trust=minchi' },
        { text: '「都别动。旻池，让我碰你左肩的旧伤。」', next: 'trust_test', effect: 'trust=test' }
      ]
    },

    trust_yuxin: {
      bg: 'mirror-hall',
      chars: ['yuxin', 'minchi'],
      text: '旻池眼神微冷，却只退后一步，与你拉开距离，没有辩解。<br>玉心抽噎着躲到你身后。<br>但你心头一紧——如果这真是复制体的挑拨，你也许正亲手推开了真正的队友。',
      speak: 'narration',
      choices: [{ text: '暂时放下，继续搜索', next: 'forge_meet', effect: 'trustShatter+1' }]
    },
    trust_minchi: {
      bg: 'mirror-hall',
      chars: ['yuxin', 'minchi'],
      text: '玉心眼眶一红，低下头不再说话。旻池淡淡说了句「谢了」。<br>但你隐隐不安——若玉心才是复制体，你刚刚放过了它。',
      speak: 'narration',
      choices: [{ text: '暂时放下，继续搜索', next: 'forge_meet', effect: 'trustShatter+1' }]
    },
    trust_test: {
      bg: 'mirror-hall',
      chars: ['yuxin', 'minchi'],
      text: '旻池沉默两秒，缓缓解开左肩衣料，露出一道狰狞的旧伤疤。<br>你的指尖贴上那道疤痕。皮肤微微绷紧——那是身体本能的防御反应，一个从小在杀手组织长大的人，被触碰要害时，肌肉会不受控地收紧。<br>这反应，骗不了人。<br>你收回手：「他是真的。」<br>旻池怔了一下，低声问：「……你认识我这道伤？」<br>你没答，只是转身：「继续搜。」',
      speak: 'narration',
      choices: [{ text: '你摸到怀里的镜刃——若有一面能看破伪装的镜子就好了', next: 'forge_meet', effect: 'trust+1' }]
    },

    /* ---------------- 场景四：升级站·迷路补给站 ---------------- */
    forge_meet: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你们深入二楼深处，发现一间与整层商场格格不入的小铺子。暖黄灯光，木质柜台，摆满水果和瓶瓶罐罐。门楣木牌写着：<b>「迷路补给站 · 欢迎光临」</b><br>柜台后空无一人，台面上一本账本正自己写字：<br>「旅人，这里可以帮你升级食材。升级后的番茄和牛油果，食用时能叠加增益——但会花掉不少时间。时间嘛……你自己掂量。」',
      speak: 'narration',
      choices: [
        { text: '看看升级清单', next: 'forge_ui', effect: 'forge=open' },
        { text: '不升级，节省时间', next: 'forge_skip' }
      ]
    },

    forge_ui: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '账本浮现出升级清单：<br>🍅 番茄 → Lv.2：需 20 金币（或镜刃碎片×1）→ 食用叠加 <b>+3% 移速</b><br>🥑 牛油果 → Lv.2：需 20 金币 → 食用叠加 <b>+5% 全伤害抗性</b><br>你目前有：金币 <span class="coin-inline" id="coinInline">10</span>。还差一点。<br>账本又补一句：「金币不够？帮这个商场的\'遗憾\'一点小忙，它们会回报你。去找找吧。」',
      speak: 'narration',
      choices: [
        { text: '用镜刃碎片抵价升级番茄', next: 'forge_pay_shard', require: 'shard>=1', effect: 'upgrade=tomato2,shard-1' },
        { text: '寻找善意任务赚金币', next: 'good_deed', effect: 'timer-20' },
        { text: '暂不升级，继续主线', next: 'forge_skip' }
      ]
    },

    forge_pay_shard: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你递出〈镜刃碎片〉，账本"叮"一声收下。番茄上的微光骤然一盛——<br><b>「番茄精炼完成 → Lv.2。」</b><br>如今食用的番茄，会叠加 +3% 移速（30s）。',
      speak: 'narration',
      effect: 'upgrade=tomato2,shard-1',
      choices: [{ text: '离开补给站，继续搜索', next: 'garage' }]
    },

    good_deed: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你在铺子角落发现一只蹲在阴影里的半透明影子——一个迷路的亡灵，怀里抱着一颗蔫了的番茄，可怜巴巴地望着你。<br>（若玛莎在旁，她会轻声说：「它在说……它想回家，却忘了回家的路。」）<br>你帮它指路，它化作一缕柔光消散前，仿佛传来一声道谢。一枚金币"叮"落在你手里，上面刻着一圈小字：<b>「善有善报。」</b>',
      speak: 'narration',
      effect: 'coins+10',
      choices: [{ text: '收起金币，前往地下车库', next: 'garage', effect: 'coins+10' }]
    },

    forge_skip: {
      bg: 'mirror-hall',
      text: '你决定把时间留给主线。离开补给站，你隐约觉得，自己可能错过了一个能改变战局的升级机会。<br>但时间不等人。',
      speak: 'narration',
      choices: [{ text: '前往地下车库', next: 'garage' }]
    },

    /* ---------------- 场景五：地下车库·直面复制体 ---------------- */
    garage: {
      bg: 'mirror-hall',
      text: '你循着线索来到地下车库。灯光昏黄，柱子投下密匝匝的影子。<br>忽然，一根钢管"哐当"落地，砸在你脚边。<br>你抬头——前方约十步处，站着一个人。<br>穿着和你一模一样的衣服，身形、甚至站姿都如出一辙。<br>它缓缓抬起眼，玻璃似的眼睛没有温度。它开口，用你的低沉嗓音：<br><b>「你是假的。让开，我要去找他们。」</b>',
      speak: 'narration',
      choices: [
        { text: '主动出击，正面迎战', next: 'fight_direct' },
        { text: '护住队友，且战且退', next: 'fight_retreat' },
        { text: '故意露出破绽，引它上钩', next: 'fight_bait' }
      ]
    },

    fight_direct: {
      bg: 'mirror-hall',
      chars: ['minchi'],
      text: '你出手。它竟使出一模一样的招式。但你捕捉到强烈的违和感——<b>它用的，不是你现在的打法，而是你"三年前"的旧式。</b><br>你本能地变了招，趁它愣神，一击命中。它碎裂成镜光。<br><b>关键情报：复制体读取的是"记忆中的你"，不是"现在的你"。</b><br>「三年前……」你攥紧拳。你的记忆里有一片空白，你想找的人，就藏在那片空白里。',
      speak: 'narration',
      choices: [{ text: '带着这个发现，返回队伍', next: 'huiren_trap', effect: 'threeYears=true' }]
    },
    fight_retreat: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你护着队友后撤。复制体追了几步，忽然停下，像触发了什么限制，退回阴影消失。<br>你侥幸脱身，却错过了关键情报。队伍里，气氛变得更加紧绷。',
      speak: 'narration',
      choices: [{ text: '带着紧张返回队伍', next: 'huiren_trap' }]
    },
    fight_bait: {
      bg: 'mirror-hall',
      chars: ['minchi'],
      text: '你装作失误，它果然用"三年前的招式"扑来，你反手制住它。逼问之下，它发出半句低语：<br>「主神说……你该想起了……」<br>随即自爆成一团镜光。<br>你愣在原地。"三年前"……那是你记忆空白的起点。',
      speak: 'narration',
      choices: [{ text: '带着这个线索返回队伍', next: 'huiren_trap', effect: 'threeYears=true,minciTrust+1' }]
    },

    /* ---------------- 场景六：辉仁的完美推理 ---------------- */
    huiren_trap: {
      bg: 'mirror-hall',
      chars: ['huiren', 'masha'],
      text: '你带着情报回到聚集处。辉仁正兴奋地站在黑皮板前，上面写满推导公式：<br>「我锁定了！根据逻辑排除法，真正的复制体——是玛莎！」他斩钉截铁：「我用十七项证据交叉验证，零误差。动手吧。」<br>全场寂静。玛莎难以置信地望着辉仁。<br>而你的心跳漏了一拍——<b>真实的辉仁极度恐惧失控，给结论时总会留有余地。眼前这个"辉仁"，自信得过了头。</b>',
      speak: 'narration',
      choices: [
        { text: '相信辉仁，准备对玛莎动手', next: 'believe_huiren' },
        { text: '「且慢。辉仁，你重推一遍给我看。」', next: 'challenge_huiren' }
      ]
    },

    believe_huiren: {
      bg: 'mirror-hall',
      chars: ['huiren', 'masha'],
      text: '你沉默片刻，选择相信辉仁的逻辑。可就在你抬手的一瞬间——<br>你瞥见玛莎眼底的茫然和委屈，那不是伪装能演出来的。<br>你猛地停住：「等等！」<br>但已经晚了。那个"辉仁"脸上的完美自信开始扭曲、碎裂——它暴走了。<br><b>你差点误伤真正的玛莎。</b>一场恶战。',
      speak: 'narration',
      effect: 'hp-30',
      choices: [{ text: '艰难击败暴走的复制体', next: 'get_mirror', effect: 'hp-30' }]
    },
    challenge_huiren: {
      bg: 'mirror-hall',
      chars: ['huiren', 'masha'],
      text: '「且慢。」你沉声道，「辉仁，你从不怕犯错，你只怕失控。现在的你，太平静了。重推一遍。」<br>"辉仁"愣住了。那张完美的脸开始扭曲、碎裂——露出复制体的真面目，它暴走了！<br>你早有准备，反手制住它。它碎成一地镜片。<br>真正的辉仁从暗处走出，惊魂未定：「……你怎么看出来的？」',
      speak: 'narration',
      effect: 'trust+1,hp-10',
      choices: [{ text: '「因为你太完美了。」', next: 'get_mirror', effect: 'trust+1,hp-10' }]
    },
    proof_mirror: {
      bg: 'mirror-hall',
      chars: ['yuxin', 'minchi', 'huiren', 'masha'],
      text: '你从怀中取出那枚古朴铜镜，镜光如水银泻地，同时映向眼前两个"海麟"。<br>镜面里，一个身影——<b>有呼吸、有温度、有念头翻涌的血肉轮廓</b>。<br>而另一个……镜面里一片空白。<b>复制体，没有"心"，也没有"记忆的温度"。</b><br>众人倒吸一口凉气，真相昭然若揭。假的"海麟"见镜光刺痛，发出碎裂般的嘶吼。',
      speak: 'narration',
      effect: 'trust+2',
      choices: [{ text: '在镜光之中，亲手终结假的"海麟"', next: 'destroy_fake', effect: 'trust+2' }]
    },

    get_mirror: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '从复制体碎成的镜片里，掉出一件东西——<br><b>〈真实之镜〉</b>：一枚掌心大小的古朴铜镜，镜面泛着清冷水蓝光。<br>镜身浮现小字：<b>「每日可照三次。照出对象心底最真实的念头。照向自己时……请谨慎。」</b><br>玉心凑过来，小声提醒：「海麟姐，这镜子……好像不只是照别人用的。」',
      speak: 'narration',
      effect: 'gainMirror',
      choices: [{ text: '收好〈真实之镜〉', next: 'final_showdown' }]
    },

    /* ---------------- 终局：真假海麟 ---------------- */
    final_showdown: {
      bg: 'mirror-hall',
      text: '沙漏只剩最后 30 分钟。众人刚松口气——<br>走廊尽头，又一个"海麟"出现了。穿着你的衣服，站姿、眼神几乎一模一样。<br>它开口，用你的嗓音：<b>「他才是复制体。我才是真的海麟。」<br>（她开口，用海麟的嗓音）</b><br>众人震惊地望向你们两人。<br>而真正的破绽，你早已知道——<b>复制体，没有触觉记忆。</b>',
      speak: 'narration',
      choices: [
        { text: '让玛莎"听"两者的心跳', next: 'proof_heartbeat' },
        { text: '出招，用"三年前的旧式"逼迫它', next: 'proof_oldmove' },
        { text: '放下武器，说一句真心话', next: 'proof_words' },
        { text: '🪞 举起〈真实之镜〉，照出真假', next: 'proof_mirror', require: 'hasMirror=true', effect: 'mirror-1' }
      ]
    },

    proof_heartbeat: {
      bg: 'mirror-hall',
      chars: ['masha'],
      text: '玛莎闭上眼，侧耳倾听。片刻后，她睁开眼，指向你：<br>「她的心跳，在剧烈地跳——因为她害怕失去你们。而另一个……平静得像一潭死水。」<br>队友终于锁定你。假的"海麟"见败局已定，裂开嘴，发出诡异的笑。',
      speak: 'narration',
      choices: [{ text: '亲手销毁假的"海麟"', next: 'destroy_fake', effect: 'trust+1' }]
    },
    proof_oldmove: {
      bg: 'mirror-hall',
      chars: ['minchi'],
      text: '你猛然起手，使出一招连你自己都生疏的旧式。假的"海麟"下意识模仿——但它只模仿得出"记忆中的你"，跟不上你此刻的打法。<br>高下立判。它身形一滞，被你一击贯穿。',
      speak: 'narration',
      choices: [{ text: '亲手销毁假的"海麟"', next: 'destroy_fake' }]
    },
    proof_words: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '你缓缓放下手中的刀，面向队友，声音平静却滚烫：<br><b>「我不记得我想找的那个人叫什么，长什么样。我只记得——我一定要找到他。」</b><br>「哪怕我连自己都记不清了，这件事，我一次都没忘过。」<br>假的"海麟"表情第一次出现裂痕——它读得懂记忆，却读不懂"坚持"这种从血肉里长出来的东西。',
      speak: 'narration',
      choices: [{ text: '在它裂开的那一刻，亲手终结它', next: 'destroy_fake', effect: 'trust+2' }]
    },

    destroy_fake: {
      bg: 'mirror-hall',
      chars: ['yuxin'],
      text: '假的"海麟"碎裂前，用只剩半张的脸，对你露出一个诡异的微笑。你读懂了口型，却没听清声音——<br>它说的是：<b>「你会想起的……一切都会想起的。」</b><br>然后，它散成漫天镜光。',
      speak: 'narration',
      choices: [{ text: '沙漏停止……（通关结算）', next: 'victory' }]
    },

    /* ---------------- 通关结算 ---------------- */
    victory: {
      bg: 'mirror-hall',
      text: '沙漏停止。头顶镜面齐刷刷碎裂，化作漫天光点。<br>主神冰冷而庄重的声音响起：<br><b>「〈镜中人〉通关成功。」</b><br>「队伍幸存：6 / 6。」<br>「通关评价：S。」<br>「通关奖励——」<br>🔴 <b>赤·五色石『真实』</b>：可短暂看破一切伪装与谎言。<br>〈真实之镜〉、番茄 ×5、牛油果 ×3、金币 +X。',
      name: '主神',
      speak: 'god',
      effect: 'victory',
      choices: [{ text: '收下五色石，望向漫天镜光', next: 'rabbit_hint' }]
    },

    rabbit_hint: {
      bg: 'mirror-hall',
      text: '你收下那枚剔透如红宝石的五色石，微微发烫。<br>视线余光掠过——在漫天碎裂的镜光里，有一瞬，你看见商场最顶层的橱窗后，站着一个模糊的身影。<br>它脸上，戴着……一张<b>兔子面具</b>。<br>面具的眼眶里，两点猩红，一闪而逝。<br>你想再看，却已消失。',
      speak: 'narration',
      effect: 'rabbit=true',
      choices: [{ text: '……（回到沉渊休息区）', next: 'epilogue' }]
    },

    epilogue: {
      bg: 'mirror-hall',
      chars: ['yuxin', 'minchi', 'huiren', 'masha'],
      text: '你站在光洁的地面上，副本里的伤已消失，但心里那片空白仍隐隐发痒。<br>怀里的五色石泛着温润红光，像一颗仍在跳动的心。<br>玉心蹦蹦跳跳跑过来：「海麟姐！下一站是列车诶！会不会有卧铺，还有热餐车！」<br>旻池淡淡补了一句：「列车。密闭空间。人群混杂。」<br>辉仁推了推眼镜：「我查过了，深渊列车上，似乎有个\'乘务长\'，是副本核心。」<br>玛莎轻声：「……那列车上，好像不止有活人。」<br><br>主神的声音在你心底回荡：<br><b>「第二副本：〈深渊列车〉，即将开启。」</b>',
      speak: 'narration',
      choices: [{ text: '🎉 第一副本通关！查看你的收获', next: 'END', effect: 'end' }]
    },

    END: { bg: 'mirror-hall', text: '（感谢游玩〈镜中人〉第一章。系统演示已打通完整剧情流程。）', speak: 'narration' }
  }
};
