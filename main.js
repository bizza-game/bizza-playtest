'use strict';
const root = document.querySelector('#app');
const activeNumber = Number(new URLSearchParams(location.search).get('game'));
const activeGame = games.find(item => item.n === activeNumber);
const icon = (kind) => `<svg class="icon" aria-hidden="true"><use href="#${kind}"/></svg>`;
const digits = number => String(number).padStart(2,'0');
const txt = value => String(value).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const home = '?v=' + release;
const link = game => '?game=' + game.n + '&v=' + release;
const scenes = {
    1:[[1,"批量升级"],[2,"冲刺蓄力"],[3,"七号空邮赛 · 中级"],[4,"月面耐力 · 高阶 1000 万米"],[5,"环地耐力 · 高阶 4000 万米"],[6,"首站末段追赶"]],
    2:[[1,"猫头鹰之家"],[2,"奖励关"],[3,"骑行赛"],[4,"首领赛"],[17,"屋顶疾跑"]],
    3:[[1,"直切与描线"],[3,"移动货架"],[4,"切开冰壳"],[5,"切断悬挂"],[6,"轨道偏切"],[9,"连续切割"],[39,"定时闸门"],[45,"闸门与宽刃"],[101,"双钉分切"],[107,"冰封门闩"],[150,"补料机关"],[161,"碎冰连击"],[164,"撞击破冰"],[170,"齿轮入料"],[173,"三角铆钉"],[194,"双轨四钉"],[201,"循环巡回"],[350,"切割练习"]],
    4:[[2,"航线奖励"],[5,"三色沙粒"],[8,"四色拼接"],[9,"瞄准列投放"],[13,"五色沙盘"],[18,"人机竞速"],[28,"连墙挑战"],[40,"弯折落点"],[48,"十六道沙墙"]],
    5:[[1,"三心冰场"],[2,"冰盘反弹"],[3,"蓝色弧轨"],[4,"借力旋臂"],[6,"红臂时机"],[10,"五道转杆"],[12,"交错拦截"],[19,"弧面反击"],[22,"横移滑柱"],[28,"十一道机关"],[33,"越过红障"],[34,"短切反弹"],[37,"红弧陷阱"],[38,"钟摆球道"],[39,"四连折返"],[40,"移动冰场"],[41,"弯道连击"],[42,"尾门三弹"],[65,"狭缝进球"],[75,"连续加速"]],
    6:[[2,"帆船出港"],[3,"提示和保护区"],[7,"舷窗去雾"],[9,"小船减重"],[10,"避开浮标"],[13,"解开包裹"],[15,"首次试飞"],[18,"浣熊脱困"],[19,"打开舱盖"],[20,"行李箱谜案"],[21,"解救小海龟"],[27,"解锁宝箱"],[31,"打开潮门"],[65,"解救寄居蟹"],[66,"唤醒灯笼鱼"],[76,"沉船救援"],[78,"遗失的行李"],[81,"寻找海狮"],[84,"箱里的海豚"],[86,"绳结里的伙伴"],[89,"背包里的乘客"],[92,"极光之舞"],[100,"极地巡防"],[103,"歌手去哪了"],[108,"迟到的独奏家"],[111,"双重擦除"],[116,"海湾音乐会"],[118,"浮标里的鳐鱼"],[119,"打开蓝色宝箱"],[125,"解救小熊猫"],[128,"夜间飞行"],[132,"唤醒天龙"],[133,"面包失踪案"],[139,"长翅膀的礼物"],[140,"冰激凌派对 · 多目标"],[148,"甜点游行"],[150,"锦鲤的王冠"],[156,"花瓣小径"],[164,"午夜花开"],[166,"珍珠花园"],[168,"呼叫海军上将 · 多目标"],[175,"抱枕里的舞伴"],[178,"贝壳里的客人"],[180,"公主归航"],[181,"二周目首关"],[189,"二周目第九关"]],
    8:[[1,"雪场双线"],[11,"冰河分岔"],[12,"连续锯击"],[13,"冰道锯片"],[14,"雪屋奖罚"],[16,"短桥换线"],[19,"滑雪起跳"],[21,"连环冰桥"],[30,"山脊终点"]],
    9:[[1,"电台提示卡"],[2,"奶茶工坊"],[3,"云端气象站"],[4,"雨夜救援"],[5,"星际厨房"],[6,"剧院巡演"],[7,"午夜厨房"],[8,"天鹅舞会"],[9,"星鼓巡演"],[10,"双人演出"],[11,"飞行邮袋"],[12,"月光邮车"],[13,"深海声呐"],[14,"芭蕾八音盒"],[15,"午夜校样"],[16,"花房黑胶"],[17,"星幕魔术"],[18,"夕阳果汁船"],[19,"月下返场"],[20,"球场直播"],[21,"雪线直播"],[22,"运河画廊"],[23,"海湾之夜"],[24,"港口救援"],[25,"丝绒谢幕"]],
    10:[[3,"试飞与三胜解锁"],[4,"首领蜂巢"],[7,"蜂巢突袭"],[10,"连发蜂群"],[13,"日曜首领"],[17,"蜂王晋升"],[25,"花园远征"],[32,"满编试飞"],[35,"摆锤预警"],[47,"爆破蜂群"],[73,"双重减益"],[79,"风铃花海"],[100,"火箭夹缝"]],
    11:[[1,"连续倍率"],[3,"珍珠漩涡"],[5,"护航鱼群"],[9,"猎手巡游"],[10,"皇冠深海"]],
    12:[[1,"能量补给"],[4,"连续救球"],[9,"道具顺序"],[12,"多球 · 末砖追踪"],[63,"钢轨回弹"],[117,"轻装突围"],[137,"火球连击"],[174,"脉冲砖阵"],[210,"连续反弹"],[294,"破千砖阵"],[318,"狭道反击"],[387,"密集砖阵"],[420,"爆燃冲刺"],[500,"终局挑战"]],
    13:[[1,"泡沫护理"],[2,"珊瑚温泉"],[3,"花瓣水疗"],[4,"珍珠微笑"],[5,"回声海螺"],[6,"潮汐水球"],[7,"珊瑚首饰"],[8,"洋流赛道"],[9,"日出咖啡馆"],[10,"幽灵泳池"],[11,"珊瑚婚礼"],[12,"贝壳芭蕾"],[13,"明星造型屋"],[14,"浮木旅店"],[15,"黄昏来客"],[16,"双层床"],[17,"救援警铃"],[18,"丝绸巡游"],[19,"救生员"],[20,"珊瑚吊桥"],[21,"泻湖会客厅"],[22,"蜜瓜潮汐"],[23,"海藻电台"],[24,"泡泡刷洗"],[27,"检查鱼鳍"],[28,"泻湖野餐"],[30,"新制服"]],
    14:[[1,"洋流练习"],[2,"棱彩尾迹"]],
    15:[[1,"晨间面包车"],[2,"屋顶修缮"],[5,"包裹快递"],[6,"守门员训练"],[7,"山巅三人照"],[8,"天鹅绒舞裙"],[10,"行李大逃亡"],[11,"第一班岗"],[12,"夜班披萨"],[13,"晨鸟合唱团"],[16,"樱花麻薯店"],[17,"花园誓言"],[18,"雪夜候车室"],[19,"红帆再起"],[20,"山野莓果"],[22,"蓝墨脚印"],[23,"点亮花灯"],[25,"热气球修复"],[26,"锅炉降温"],[27,"月湾四重奏"],[28,"秋日风筝"],[29,"星月舞会"],[30,"海边冰淇淋"],[32,"飞艇减载"],[34,"引擎检修"],[35,"魔术开场"],[37,"小熊猫茶点"],[38,"花园交响乐"],[39,"港湾灯火"],[42,"黄铜潜水服"],[44,"山谷救援"],[46,"沙漠信使"],[47,"书房密约"],[48,"消失的胶片"],[49,"春雨小鸭"],[50,"舞会合影"],[51,"礼帽巡游"],[52,"猫咪全家福"],[53,"彗星之夜"],[54,"报时布谷鸟"],[55,"赛艇俱乐部"],[56,"极光之下"],[57,"木偶舞会"],[58,"夜半厨房"],[60,"山间晚餐"],[61,"天鹅绒乐团"],[62,"琉璃花"],[63,"海岛修车铺"],[64,"船长的猫"],[65,"河道急行"],[66,"河狸发明家"],[67,"风暴灯塔"],[68,"气球节"],[69,"鹿王子"],[70,"探戈之夜"],[71,"春日扇舞"],[72,"攀登钟楼"],[73,"最后的汽船"],[74,"刺猬水手"],[75,"红宝石失窃"],[76,"马戏团玩具"],[77,"竹林飞行"],[78,"小马登台"],[79,"月光池塘"],[80,"热气球快邮"],[81,"水晶洞穴"],[82,"孔雀开屏"],[83,"海底珍珠"],[85,"二重唱"],[86,"果园消暑"],[87,"山口脱险"],[88,"灯会赴约"],[89,"船长启航"],[90,"冰塔木梯"],[91,"蜂后加冕"],[92,"月下营救"],[93,"蘑菇小屋"],[94,"秋日合影"],[95,"小狗泡泡浴"],[96,"极地邮局"],[97,"蒸汽舞会"],[98,"湖畔灯会"],[99,"火龙苏醒"],[100,"海边约会"],[101,"冠军训练营"],[102,"蓝皮书工坊"],[104,"雪豹的翅膀"],[106,"星空升降机"],[107,"深海频道"],[108,"龙塔十道锁"],[109,"卫兵彩排"],[110,"高地花展"],[111,"修复十只瓷猫"],[112,"猫头鹰上学"],[115,"海象歌剧"],[116,"双胞胎乘务员"],[117,"裁缝铺来客"],[118,"小熊的行李"],[119,"末班车检修"],[120,"星空穹顶"],[121,"玩偶剧场"],[124,"报社头版"],[126,"海边生日会"],[127,"雪地救援"],[128,"云端飞行秀"],[129,"站台相册"],[130,"海滨邮局"],[131,"猫咪餐车"],[132,"最后十秒"],[133,"瞌睡蜂后"],[134,"玫瑰之约"],[135,"后台失铃"],[136,"十蛙舞会"],[137,"紧急停印"],[138,"黎明遮阳"],[139,"雨夜营房"],[141,"飞艇十道门"],[142,"车窗裂痕"],[143,"灯塔求援"],[144,"暗房底片"],[145,"奖章失窃"],[146,"旅店来电"],[147,"停摆的机械鸟"],[148,"庆典列车"],[149,"山地行李车"]],
    16:[[1,"蜜蜂滑行车"],[2,"花瓣滑行车"],[3,"橱窗小店"],[4,"五人接力"],[7,"咖啡馆"],[9,"小兔航海"],[13,"阁楼玩具工坊"],[14,"直播发货"]],
    17:[[1,"雪地初救"],[2,"莓果面霜"],[3,"松林泡澡"],[4,"回声耳护"],[5,"薄荷牙齿"],[6,"雪地礼物车"],[7,"旗门滑雪"],[8,"华夫饼小屋"],[9,"灯笼码头"],[10,"冰场演出"],[11,"丝绒之夜"],[12,"星光塔"],[13,"小狗旅馆"],[14,"夜班列车"],[15,"暴风雪警报"],[16,"珍珠巡游"],[17,"冰场接力"],[18,"空中索道"],[19,"山顶咖啡厅"],[20,"盛夏初雪"],[21,"深夜演出"],[22,"清理脸上冰霜"],[23,"雪绒护理"],[24,"护理熊耳"],[25,"薄荷微笑"],[26,"雪山哨站"],[27,"暖心餐"],[28,"雪地救援"]],
    18:[[1,"弹射 · 空中翻转"],[3,"松林路口"],[5,"赛季 · 首个世界收官"],[6,"铜岭弯道"],[8,"秋岭车流"],[11,"赛季 · 雪地弹簧车"],[13,"雪地路口"],[17,"山谷弯道"],[18,"高山隧道"]],
    19:[[1,"三道增员门"],[2,"蛛针穿阵"],[3,"首领与补给"],[4,"炮臂首领"],[6,"重装首领"],[7,"装甲追兵"],[9,"路上补给"],[10,"第三种首领"],[17,"三项强化"],[20,"进阶突围"],[21,"绕侧追击"],[22,"夹击车队"],[23,"42 台机甲满编"]],
    20:[[3,"试用新刀"],[14,"甜品图鉴和夹心"],[15,"玫瑰香梨"],[20,"熊猫软糖"],[29,"摩卡卷"],[37,"可可蛋"],[38,"花瓣礼盒"],[73,"尖角糖片"]],
    21:[[1,"热气球投递"],[2,"莲花蒸汽浴"],[3,"蜜桃面膜"],[4,"珍珠回声"],[5,"橘子微笑"],[6,"天空套房"],[7,"月夜市集"],[8,"彗星雪道"],[9,"日出咖啡馆"],[10,"飞舟赛前夜"],[11,"羽翼芭蕾"],[12,"天鹅明星"],[13,"守灯人"],[14,"电台风波"],[15,"静夜卧铺"],[16,"月光密室"],[17,"丝绸帆船"],[18,"峰顶运动会"],[19,"风之乐团"],[20,"风筝野餐"],[21,"机库整修"],[22,"雪日微风"],[23,"黄昏巡游"],[24,"羽毛护理"],[25,"亮颜面膜"],[26,"检查翅膀"],[27,"闪亮笑容"],[28,"夜航"],[29,"星光礼服"],[30,"云端点心"]],
    22:[[1,"外环并线"],[2,"拆装轮胎"],[3,"压实路面"],[4,"青柠港"],[5,"升降路桩"],[9,"海岛车队"],[10,"31 岛联运"],[14,"高峰车流"],[60,"码头终局"]],
    23:[[1,"海底旅店"],[2,"首通与锻造"],[4,"水晶礁防守"],[8,"双重补给"],[11,"十二波守城"],[16,"潜航齿轮"],[17,"双倍弹道"],[18,"两道增幅门"],[19,"密封水闸"],[20,"新星觉醒"],[37,"战斗技能"],[400,"末关试炼"]],
    24:[[2,"港口温泉"],[3,"丝绸行李员"],[4,"黄铜信号"],[5,"糖果齿轮"],[6,"黄金集市"],[7,"沙丘巡逻"],[8,"餐车小馆"],[9,"月光花园"],[10,"丝绸芭蕾"],[11,"翡翠蒸汽"],[12,"棕榈卧铺"],[13,"沙漠守夜"],[14,"乘务员宿舍"],[15,"邮件金库"],[16,"珍珠专列"],[17,"车站健身房"],[18,"铜管乐团"],[19,"鎏金套房"],[20,"冰雪快车"],[21,"玫瑰之夜"],[23,"风沙沐浴"],[25,"清洁牙齿"],[27,"裁缝铺"],[28,"沙漠营地"]],
    25:[[1,"合成 16"],[2,"合成 32"],[3,"合成 64"],[4,"双阀救援"]],
    26:[[1,"风暴预警"],[2,"风暴救援"],[3,"机长邮局"],[4,"打捞与灯塔"],[5,"发条兔"],[6,"飞船厨房"],[7,"螺旋桨工坊"],[8,"天空赛会"],[9,"雷雨接力"],[10,"雪地邮站"],[11,"蒸汽巡游"],[12,"蔷薇水车"],[13,"星光舞台"],[14,"灯塔旅馆"],[15,"云上出租车"],[16,"星纹蛋糕铲"],[17,"午夜卧铺"],[18,"无线电塔"],[19,"跑道救援"],[20,"玫瑰浴"],[21,"水管修理"],[22,"月光珊瑚礁"],[23,"白鸮展翼"],[24,"皇家卷发"],[25,"星光造型屋"]],
    27:[[1,"寒夜迎客"],[2,"失踪的食谱"],[3,"末班缆车"],[4,"天鹅绒幕布"],[5,"玩具巡游"],[6,"地下邮站"],[7,"悬崖救援"],[8,"雪地足迹"],[9,"冰层之下"],[10,"双人面包"],[11,"午夜航线"],[12,"小小领航员"],[13,"升降磨坊"],[14,"月夜布谷钟"],[15,"小熊初滑"],[16,"蒸汽雪橇"],[17,"冬日邮局"],[18,"十一枚火种"],[19,"全员登车"],[20,"极光合唱团"],[21,"冬日合唱"],[22,"云端救援"],[23,"冷杉巡游"],[24,"纸船船队"],[25,"棉花糖工坊"],[26,"冰窟彩窗"],[27,"星星机器"],[28,"缝纫室寻鸮"],[29,"发条金丝雀"],[30,"冬日独奏"],[31,"玻璃珊瑚礁"],[32,"温室降温"],[33,"时钟医生"],[34,"烟囱降温"],[35,"孔雀华尔兹"],[36,"小鼠提灯"],[37,"发条巡游"],[38,"磨坊渡口"],[39,"缆车脱困"],[40,"飞鸟花园"],[41,"云端过桥"],[42,"返场演出"],[43,"起重挑战"],[44,"小龙游园"],[45,"锁匠工坊"],[46,"躲雨"],[47,"末班列车"],[48,"夜班 · 双击与长按"],[49,"山巅风车"],[50,"海岛救援队"],[51,"钟楼"],[52,"双影"],[53,"后台化妆间"],[54,"四扇门"],[55,"寻找镜片"],[56,"飞行邮差"],[57,"热气球"],[58,"木筏"],[59,"高山画室"],[60,"下午茶"],[61,"红熊猫温泉"]],
    28:[[2,"兔子的相册和摄影棚"],[7,"洗净水槽"],[8,"玻璃清洁"],[9,"确认订单"],[16,"哄睡小兔"],[17,"吹干绒毛"],[18,"宠物自助餐"],[19,"港湾护理"],[20,"飞行训练营"],[21,"云端杯"],[22,"高山木屋"],[23,"魔术之夜"],[24,"潮汐派对"],[25,"温室雨险"],[26,"月光舞会"]],
    29:[[1,"斜滑与落点"],[3,"步数预览"],[9,"九号池塘"],[13,"转向提示"],[16,"八蛙同游"],[26,"换装小屋"],[66,"浅湾岔路"],[80,"荷塘长径"],[105,"最后一划"],[124,"结伴渡河"],[199,"回旋浅滩"],[231,"岔路折返"],[453,"巨型迷宫"],[546,"十蛙合奏"],[551,"结伴穿行"],[694,"密林合流"],[1024,"最后三步"],[1310,"末站池塘"]],
    30:[[1,"春日庆典"],[2,"清理房间"],[3,"茶园料理"],[4,"提灯漫步"],[5,"拍照留念"],[6,"柚子温泉"],[7,"雪日茶屋"],[8,"绸带试衣间"],[9,"雨后灯会"],[10,"星夜卧铺"],[11,"皇冠快车"],[12,"珊瑚会所"],[13,"铸铃工坊"],[14,"雪峰小屋"],[15,"枫叶浴池"],[16,"樱花妆台"],[17,"紫藤道场"],[18,"灯笼拉面屋"],[19,"竹柄修复"],[20,"包子铺"],[21,"蜜瓜餐车"],[22,"牡丹花房"],[23,"梅花戒指"],[24,"紫罗兰缝纫室"],[25,"蜜蜂工装"],[26,"雪松温泉"],[27,"石榴王冠"],[28,"瓷牙合唱团"],[29,"卷发沙龙"],[30,"翡翠镜片"],[31,"小熊绒鞋"],[32,"山茶舞裙"],[33,"紫罗兰耳机"],[34,"枫林越野车"],[35,"玩具手机"],[36,"天鹅洗手池"],[37,"玫瑰牛奶浴"],[38,"月下野餐"]],
    31:[[1,"枫叶狐 · 按住标题对照"],[6,"蝴蝶"],[7,"金鱼"],[12,"大象 · 纠正折痕"],[21,"莲花"],[24,"蜜桃"],[25,"橡果"],[28,"葡萄"],[34,"小飞机"],[35,"露营车"],[38,"灯塔"],[44,"风车"],[47,"山间缆车"],[48,"土星"],[49,"幸运星"],[50,"灯笼"],[64,"爱心"]],
    32:[[1,"整理球场"],[2,"河畔特训"],[3,"星光魔法"],[4,"雪地救援"],[5,"球队派对"],[6,"修理健身房"],[7,"小狮子俱乐部"],[8,"翻新餐厅"],[9,"海边冲浪"],[10,"舞会之夜"],[11,"最有价值球员"],[12,"泳池钥匙"],[13,"春季赛"],[14,"资格赛"],[15,"季后赛"],[16,"总决赛"],[17,"战术连线"],[34,"进阶战术"]],
    33:[[1,"莲池初遇"],[2,"露珠护理"],[3,"翡翠龟壳"],[4,"珍珠回音"],[5,"珊瑚笑脸"],[6,"花瓣舞会"],[7,"冰雪巡游"],[8,"莲池咖啡"],[9,"许愿码头"],[10,"月夜芭蕾"],[11,"珊瑚晚会"],[12,"星光阁楼"],[13,"空中巡逻"],[14,"枕头城堡"],[15,"钟表课堂"],[16,"丝绸庭院"],[17,"河岸俱乐部"],[18,"树屋乐队"],[19,"午茶快车"],[20,"柳岸邮局"],[21,"冰雪花园"],[22,"风筝表演"],[23,"露珠面膜"],[24,"温泉时光"],[25,"花瓣新装"],[26,"薄荷茶"],[27,"暖毛巾"],[28,"池畔茶会"],[29,"莲池浴袍"]],
    34:[[1,"机械猫头鹰"],[2,"起飞前的修理"],[3,"雨夜避风"],[4,"雪地烛光"],[5,"紫色风暴"],[6,"天空合影"],[7,"发条舱门"],[8,"黄铜孵化室"],[9,"光之翼"],[10,"秘密邮差"],[11,"两组飞行员"],[12,"清扫船舱"],[13,"码头吊装"],[14,"皮普的返场"],[15,"发条幼兽"],[16,"水晶虹膜"],[17,"逆风航行"],[18,"暴风偷渡客"],[19,"冬日瞭望"],[20,"雪夜取暖"],[21,"海岛求救"],[22,"飞艇减重"],[23,"天鹅绒首演"],[24,"珊瑚潜水"],[25,"登船行李"],[26,"出发大厅"],[27,"八重锁"],[28,"黄昏二重奏"],[29,"舞会请柬"],[30,"午夜守望"],[31,"辨认信使"],[32,"面具拼合"],[33,"瓷偶修复"]],
    35:[[2,"第一支舞"],[3,"发条游行"],[4,"玫瑰客房"],[5,"星光童床"],[6,"莓果派工坊"],[7,"冬日铸铃"],[8,"蒸汽船螺旋桨"],[9,"雪夜芭蕾"],[10,"冬日大酒店"],[11,"星空观测站"],[12,"海风小屋"],[13,"丝绒马戏团"],[14,"湖畔可可屋"],[15,"樱花温泉"],[16,"节日合影"],[17,"灯塔托儿所"],[18,"月夜风暴"],[19,"云上热气球"],[20,"灯会找朋友"],[21,"卷毛造型屋"],[22,"海豹浴场"],[23,"橡木剧院"],[24,"紫玫瑰染坊"],[25,"铜锅汤屋"],[26,"雪地邮车"],[28,"毛衣与蛛网"],[31,"团聚之夜"]],
    36:[[1,"风扇检修"],[2,"皮包翻新"],[3,"洗手池与收纳架"],[4,"星空望远镜"],[5,"巡游车检修"],[6,"修复颜料盒"],[7,"咖啡机"],[8,"修复鱼缸"],[9,"球队吉祥物"],[10,"轮滑鞋"],[11,"雪山冷风机"],[12,"海滨修车铺"],[13,"扬帆出海"],[14,"钢琴修复"],[15,"星盘风铃"],[16,"黄铜机械手"],[17,"瓷偶装扮"],[18,"小牦牛"],[19,"孔雀开屏"],[20,"比武骑士"],[21,"客舱清洁"]],
    37:[[1,"寿司和玉子烧"],[2,"虾吐司和樱花包"],[3,"月兔与金鲤"],[4,"抹茶龟和雪山"],[5,"三花猫和雏鸟"],[8,"自由挑战 · 金枪鱼卷"],[29,"自由挑战 · 精细刀口"],[198,"自由挑战 · 双盘"]],
    38:[[1,"机场抓拍"],[2,"热气球"],[3,"风车山"],[4,"落日"],[5,"尖塔"]],
    39:[[2,"绘线保护"],[3,"水道接通"],[4,"炮台 · 余弹援护"],[6,"割绳解救"],[8,"移动传送带"],[9,"射程强化"],[11,"野餐地图"],[13,"候补入场"],[16,"潮池"],[23,"果饮调色"],[24,"泡泡浴"],[30,"隐藏果汁"],[40,"月兔归巢"],[47,"双层传送带"],[52,"解救海豹"],[54,"河湾双线"],[56,"解救小鸡"],[79,"解开锁链"],[85,"守住屋顶"],[89,"抵挡横风"],[111,"撞碎冰块"],[134,"隐藏颜色"],[152,"水果合并"],[186,"驱散蝴蝶"],[198,"熔岩木板"],[203,"限时门"],[210,"托住平台"],[211,"随水漂浮"],[221,"累计破冰"],[224,"分段来袭"],[236,"流动熔岩"],[294,"浣熊采果"],[384,"三船坞速射"],[398,"野餐终点站"]],
    40:[[1,"开花纪念树"],[2,"紫色尾迹"]],
    41:[[1,"九人英雄册"],[3,"绽放攻城"],[6,"王冠符文"],[11,"月蛾女王"],[13,"洞穴第三场"],[18,"传奇第十八场"],[21,"阳光孢子"],[31,"蜂巢男爵"],[41,"霜帽首领"],[200,"第 200 关首领"]],
    42:[[1,"修复幼龙"],[2,"飞艇厨房"],[3,"甲板训练"],[4,"行李试重"],[5,"午夜沙龙"],[6,"空中直播"],[7,"礼服清洁"],[8,"钟表密室"],[9,"首演之夜"],[10,"升降机救援"],[11,"画笔调色"],[12,"失联信号"],[13,"天空信使"],[14,"冰霜厨房"],[15,"星光罗盘"],[16,"午睡时间"],[17,"锦鲤浴场"],[18,"飞行杯"],[19,"午夜浴室"],[20,"气球搬运工"],[21,"节庆风波"]],
    43:[[2,"碧绿棕榈湾"],[3,"金色落日湾"],[7,"最后一段水滑"],[8,"风暴海燕"],[20,"海燕远航"]],
    44:[[1,"工位建设与装备箱"],[2,"森林双宝"],[3,"北境十二波"],[4,"玫瑰遗物"],[5,"营地晋阶"],[6,"守卫追击"],[7,"火焰冲刺"],[8,"双斧回响"],[18,"重装突围"]],
    45:[[1,"四箱装车"],[2,"牛奶草场"],[3,"绵羊牧场"],[4,"蓝鸭池塘"],[5,"稀有访客"]],
    46:[[1,"奶油大扫除"],[2,"伞降救援"],[3,"客房服务"],[4,"猫咪珠儿"],[5,"野餐准备"],[6,"牙仙子的试炼"],[7,"洗衣日"],[8,"抽屉藏礼"],[9,"魔镜掉落"],[10,"最后一针"],[11,"星钻接力"],[12,"舞会衣柜"],[13,"风暴预警"],[14,"婚礼试装"]],
    47:[[1,"森林来信"],[2,"翻开大叶"],[3,"小鸭码头"],[4,"青苔支线"],[7,"礼盒山"],[13,"萤火林"],[24,"西门货站"],[25,"星光码头"]],
    48:[[1,"飞行员首航"],[2,"珊瑚礁实验室"],[3,"茶点小列车"],[4,"蜂蜜芭蕾"],[5,"彩虹冰摊"],[6,"修复午夜钟"],[7,"点亮灯塔"],[8,"丁香花亭"],[9,"玫瑰花杯"],[10,"橙园茶会"],[11,"苹果派选美"],[12,"月亮面包师"],[13,"柠檬广场"],[14,"猫头鹰送书"],[15,"樱桃茶摊"],[16,"糖果小龙"],[17,"灯会送星票"],[18,"可可船闸"],[19,"蒸汽泄漏"],[20,"面团快跑"],[21,"梦中花园"],[22,"大厨登台"],[23,"焦糖塔梯"],[24,"草莓心愿"],[25,"午夜可可"],[26,"柠檬弯月"],[27,"星星糖霜"],[28,"草莓返场单"],[29,"可可返场单"],[30,"柠檬返场单"],[31,"星星返场单"],[32,"月光定制单"],[33,"巧克力四重奏"],[34,"果园灯火"],[35,"野餐派对"],[36,"果酱饼干"],[37,"丝绒闪电泡芙"],[38,"果园蛋挞"],[39,"森林早午餐"]],
    49:[[1,"蜂蜜宝库"],[3,"花园补给"],[5,"花涡入口"],[6,"越线后援"],[8,"荆棘伏击"],[12,"双出口"],[16,"双通道"]],
    50:[[1,"初上环道"],[3,"隔栏借力"],[5,"双窄道"],[11,"收费分流"],[12,"锯轮挑战"],[13,"红色路障"],[14,"数字雨与跃台"],[15,"交替隔栏"],[16,"连环收费"],[17,"交替锯轨"],[18,"高分禁区"],[19,"跨海跃台"],[20,"弯道绕行"],[26,"棱镜追逐"],[27,"移动锯轨"],[30,"环湾终点"]]
};
function sampleChoice(game) {
    const list=scenes[game.n] || [];
    const requested=new URLSearchParams(location.search).get('sample');
    const pick=list.find(([level])=>String(level)===requested);
    const start=pick ? pick[0] : 0;
    const address=level=>link(game)+(level?'&sample='+level:'');
    window.pocketSample=rank=>rank===game.n?start:0;
    if(!list.length)return {menu:'',address:link(game),note:'',start};
    const note=start?'试关不保存进度，可随时切回正常游玩。':'';
    const unit=game.n===9?'期':game.n===15?'票':game.n===5?'杯':game.n===48?'单':(game.n===26||game.n===13||game.n===17||game.n===21)?'章':'关';
    const mode=game.n===1||game.n===14||game.n===25||game.n===40;
    const options=list.map(([level,name])=>`<option value="${level}"${level===start?' selected':''}>${mode?'体验':'第 '+level+' '+unit} · ${txt(name)}</option>`).join('');
    const menu=`<label class="quick${start?' testing':''}"><span>${start?'试关 '+start:'试关'} ▾</span>
      <select aria-label="切换正常游玩和临时试关">
        <option value="0">正常游玩 · 保留进度</option>
        <optgroup label="直接试关 · 不保存进度">${options}</optgroup>
      </select></label>`;
    return {menu,address:address(start),note,start,change:evt=>{
        const level=Number(evt.target.value);
        if(level!==start && (!level || list.some(item=>item[0]===level)))location.replace(address(level));
    }};
}
const brand = '<a class="brand" href="'+home+'" aria-label="Bizza Play 试玩首页"><img src="mark.svg" alt="" width="43" height="43">Bizza <b>Play</b></a>';
const recall = (key) => {
    try{const a=JSON.parse(localStorage.getItem('bp.'+key));return Array.isArray(a)?a:[]}catch{return []}
};
function keep(key,values) {try{localStorage.setItem('bp.'+key,JSON.stringify(values))}catch{}}
let favorites = new Set(recall('saved'));
let recent = recall('recent');
let toastTimer;
function toast(message) {
    const box=document.querySelector('#toast');
    box.textContent=message;
    box.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>box.classList.remove('show'),2100);
}
const star = game => `<button class="star" data-save="${game.n}" aria-label="收藏 ${txt(game.title)}" aria-pressed="${favorites.has(game.n)}">${icon('star')}</button>`;
function favorite(id) {
    const game=games.find(g=>g.n===id);
    if (!game) return;
    if(favorites.has(id)) favorites.delete(id);else favorites.add(id);
    keep('saved',[...favorites]);
    for(const button of root.querySelectorAll('[data-save="'+id+'"]'))button.setAttribute('aria-pressed',favorites.has(id));
    toast((favorites.has(id)?'已收藏 ':'已取消收藏 ')+game.title);
}
function card(g, index, hits){
    const shortcuts=hits.length?`<div class="jumps">${hits.map(([level,name])=>
        `<a href="${link(g)}&sample=${level}" aria-label="试关 ${level}，${txt(name)}，不保存进度"><b>${level}</b><span>${txt(name)}</span>${icon('play')}</a>`).join('')}</div>`:'';
    return `<article class="card">
      <a href="${link(g)}" aria-label="试玩 ${txt(g.title)}，参考 ${txt(g.name)}">
        <div class="cover" style="background:${g.sky}"><img src="${g.art}" alt="" width="480" height="480" loading="${index<10?'eager':'lazy'}">
          <span class="rank">#${digits(g.n)}</span><span class="jump">${icon('play')}</span>
        </div>
        <div class="info"><h3>${txt(g.title)}</h3><p>${txt(g.name)}</p></div>
      </a>${star(g)}${shortcuts}</article>`;
}
function library(){
    const filterNames=['全部',...new Set(games.map(g=>g.category))];
    const url=new URL(location.href);
    const tags=[...filterNames,'已收藏','最近玩过'];
    let category=tags.includes(url.searchParams.get('type'))?url.searchParams.get('type'):'全部';
    const renderTag=(name,kind)=>`<button data-type="${name}" aria-pressed="${category===name}">${kind?icon(kind):''}${name}</button>`;
    root.innerHTML=`<div class="library">
      <header>${brand}
        <label class="finder">${icon('search')}<input type="search" maxlength="64" placeholder="搜游戏、关卡名或 15-68" aria-label="搜索游戏" autocomplete="off"></label>
        <nav>${renderTag('最近玩过','clock')}${renderTag('已收藏','star')}</nav>
      </header>
      <section class="heading">
        <div><p class="edition"><i></i> 12.14 – 12.20 &nbsp; / &nbsp; WEEKLY PICKS </p>
        <h1>小游戏试玩厅<span class="amount">${games.length}</span></h1></div>
        <button class="random">${icon('mix')}随机玩一个</button>
      </section>
      <nav class="filters" aria-label="游戏分类">${filterNames.map(f=>renderTag(f)).join('')}</nav>
      <div class="summary" hidden></div>
      <div class="grid"></div>
      <footer><span>© Bizza Game</span><span>WebGL 试玩版 · 广告已模拟成功</span></footer>
    </div>`;
    const field=root.querySelector('input'),grid=root.querySelector('.grid'),summary=root.querySelector('.summary');
    field.value=url.searchParams.get('q')||'';
    let results=[];
    function display(){
        const phrase=field.value.trim().toLowerCase().replace(/^#/,'');
        const byNumber=/^\d+$/.test(phrase);
        const pair=/^(\d{1,2})(?:\s*[-/：:]\s*|\s+)第?\s*(\d+)\s*[关杯期章票]?$/.exec(phrase);
        const exact=/^第?\s*(\d+)\s*[关杯期章票]$/.exec(phrase);
        const matches=new Map();
        results=games.filter(g=>{
            if(!(category==='全部'||category===g.category||(category==='已收藏'&&favorites.has(g.n))||(category==='最近玩过'&&recent.includes(g.n))))return false;
            if(byNumber)return g.n===Number(phrase);
            if(!phrase)return true;
            if(pair&&g.n!==Number(pair[1]))return false;
            const direct=pair?Number(pair[2]):exact?Number(exact[1]):null;
            const hits=(scenes[g.n]||[]).filter(([id,title])=>direct!==null?id===direct:title.toLowerCase().includes(phrase));
            if(hits.length)matches.set(g.n,hits);
            return hits.length>0||(!pair&&!exact&&[g.name,g.title,g.guide,g.category].some(s=>s.toLowerCase().includes(phrase)));
        });
        if(category==='最近玩过')results.sort((a,b)=>recent.indexOf(a.n)-recent.indexOf(b.n));
        for(const b of root.querySelectorAll('[data-type]'))b.setAttribute('aria-pressed',category===b.dataset.type);
        grid.innerHTML=results.length?results.map((g,i)=>card(g,i,matches.get(g.n)||[])).join(''):`<div class="empty"><h2>${phrase?'没有找到这款游戏':category==='已收藏'?'还没有收藏':'还没有试玩记录'}</h2><button data-clear>浏览全部</button></div>`;
        summary.hidden=(!phrase&&filterNames.includes(category));
        summary.textContent=(phrase?'搜索结果':category)+' · '+results.length+' 款'+(matches.size?' · 点关卡名可直接试关，不保存进度':'');
        if(category==='全部')url.searchParams.delete('type');else url.searchParams.set('type',category);
        if(field.value.trim())url.searchParams.set('q',field.value.trim());else url.searchParams.delete('q');
        if(url.href!==location.href)history.replaceState(null,'',url);
    }
    field.addEventListener('input',display);
    root.addEventListener('click',event=>{
        const b=event.target.closest('button');
        if(b?.dataset.save){
            favorite(Number(b.dataset.save));if(category==='已收藏')display();
        }else if(b?.dataset.type || b?.hasAttribute('data-clear')){
            category=b.dataset.type||'全部';
            if(!b.dataset.type)field.value='';
            display();
            b.scrollIntoView({block:'nearest',inline:'nearest'});
        }else if(b?.classList.contains('random')){
            const set=results.length?results:games;
            location.assign(link(set[Math.floor(Math.random()*set.length)]));
        }
    });
    window.addEventListener('pageshow',event=>{
        if(event.persisted){favorites=new Set(recall('saved'));recent=recall('recent');display()}
    });
    display();
}
async function player(g){
    const visit=sampleChoice(g);
    document.body.className='playpage';
    document.title=g.title+' · Bizza Play';
    const index=games.indexOf(g);
    const related=[...games.slice(index+1),...games.slice(0,index)].slice(0,4);
    const other=related[0];
    const fromLibrary=(() => {
        try{const u=new URL(document.referrer);return u.origin===location.origin && u.pathname===location.pathname && !u.searchParams.has('game')?u.href:null}catch{return null}
    })();
    const back=`<a class="back" href="${txt(fromLibrary||home)}">${icon('back')}试玩厅</a>`;
    const next=other?`<a href="${link(other)}" class="next">下一款${icon('right')}</a>`:'';
    root.innerHTML=`<div class="playroom">
      <aside class="intro">
        ${brand}${back}
        <div class="gamehead"><span class="number">#${digits(g.n)} · ${g.category}</span>
          <h1>${txt(g.title)}</h1><p class="based">参考&nbsp; ${txt(g.name)}</p>
          <p class="guide">${txt(g.guide)}</p>
          ${visit.menu}<div class="tools">${star(g)}<button class="copy">${icon('link')}复制链接</button><button class="expand" aria-label="全屏">${icon('expand')}</button></div>
        </div>
        <small>${visit.start?'临时试关，不保存进度。':'网页测试版，'}广告默认成功</small>
      </aside>
      <div class="compact">${back}<button class="how" aria-haspopup="dialog" aria-controls="tips" aria-label="查看${txt(g.title)}的玩法" disabled><strong>${txt(g.title)}</strong><span aria-hidden="true">?</span></button>${visit.menu}${star(g)}${next}</div>
      <dialog id="tips" aria-labelledby="tips-title" aria-describedby="tips-detail">
        <div class="tips-head"><img src="${txt(g.art)}" alt="" width="76" height="76">
          <div><span>#${digits(g.n)} · ${txt(g.category)}</span><h2 id="tips-title">${txt(g.title)}</h2></div>
        </div>
        <h3>怎么玩</h3>
        <p id="tips-detail">${txt(g.guide)}</p>
        <p class="tips-note">${visit.start?'当前为临时试关，不保存进度。':'按游戏规则保存进度。'}广告默认成功。</p>
        <form method="dialog"><button autofocus>返回游戏</button></form>
      </dialog>
      <div class="cabinet">
        <div class="screen" style="--sky:${g.sky}">
          <canvas id="game" width="720" height="1440" tabindex="0" aria-label="${txt(g.title)}"></canvas>
          <div class="loading" role="status"><img src="${g.art}" alt="" width="128" height="128">
            <h2>${txt(g.title)}</h2><p>${txt(visit.note+g.guide)}</p>
            <progress value="0" max="1"></progress><span id="progress">加载中</span>
          </div>
        </div>
      </div>
      <aside class="others"><div class="more"><h2>接着玩</h2>${next}</div>
        ${related.map(r=>`<a class="mini" href="${link(r)}"><img src="${r.art}" width="76" height="76" alt=""><div><strong>${txt(r.title)}</strong><small>#${digits(r.n)}　${r.category}</small></div>${icon('right')}</a>`).join('')}
      </aside>
    </div>`;
    for(const btn of root.querySelectorAll('[data-save]'))btn.onclick=()=>favorite(g.n);
    for(const pick of root.querySelectorAll('.quick select')){
        pick.value=String(visit.start);
        pick.onchange=visit.change;
    }
    for(const btn of root.querySelectorAll('.back'))if(fromLibrary)btn.onclick=event=>{event.preventDefault();history.back()};
    root.querySelector('.copy').onclick=async()=>{
        try{await navigator.clipboard.writeText(new URL(visit.address,location.href).href);toast('试玩链接已复制')}catch{toast('可直接复制浏览器地址')}
    };
    const screen=root.querySelector('.screen'), canvas=root.querySelector('canvas'), loading=root.querySelector('.loading');
    let ready=false, failed=false, switching=false, watch, lastChange=performance.now();
    const how=root.querySelector('.how'), tips=root.querySelector('#tips');
    how.onclick=()=>{
      if(!ready||tips.open||!window.pocketGuide?.(1))return;
      try{ tips.showModal() }
      catch{ window.pocketGuide(0); toast('请在加载画面查看玩法'); }
    };
    tips.onclose=()=>{
      window.pocketGuide?.(0);
      canvas.focus({preventScroll:true});
    };
    const bar=loading.querySelector('progress'),counter=loading.querySelector('#progress');
    const show=(value,caption)=>{
        if(ready||failed)return;
        if(value>bar.value || value===0)lastChange=performance.now();
        bar.value=value;
        counter.textContent=caption+' '+Math.floor(value*100)+'%';
    };
    const monitor=()=>setInterval(()=>{
        if(performance.now()-lastChange>12000)counter.textContent='网络较慢，仍在加载 '+Math.floor(bar.value*100)+'%';
    },3000);
    watch=monitor();
    const fail=()=>{
        if(ready||failed)return;
        failed=true;
        clearInterval(watch);
        loading.innerHTML='<h2>游戏加载失败</h2><p>请使用支持 WebGL 2 的浏览器，并检查网络连接。</p><button class="retry">重新加载</button>';
        loading.querySelector('button').onclick=()=>location.reload();
    };
    const expand=root.querySelector('.expand');
    if(!document.fullscreenEnabled)expand.hidden=true;
    expand.onclick=()=>root.querySelector('.cabinet').requestFullscreen().catch(()=>toast('此浏览器暂不支持全屏'));
    const asset=(suffix)=>'build/Pocket.'+suffix+'?v='+release;
    // Fetch only this title. Unity will claim the matching same-origin request.
    function warmAsset(url,priority){
        const request=document.createElement('link');
        request.rel='preload';
        request.as='fetch';
        request.crossOrigin='anonymous';
        request.href=url;
        request.fetchPriority=priority;
        document.head.appendChild(request);
    }
    if(g.pack)warmAsset(g.pack,'auto');
    const script=document.createElement('script');
    script.src=asset('loader.js');
    script.onerror=fail;
    script.onload=async()=>{
        let started=false,downloaded=false;
        function enter(){
            if(!started || !downloaded || ready || failed)return;
            ready=true;
            how.disabled=typeof window.pocketGuide!=='function'||typeof tips.showModal!=='function';
            clearInterval(watch);
            if(!switching){
                recent=[g.n,...recent.filter(n=>n!==g.n)].slice(0,50);
                keep('recent',recent);
            }
            switching=false;
            loading.remove();
            canvas.focus({preventScroll:true});
        }
        window.pocketReport = value=>{
            if(ready && value===0){
                switching=true;
                ready=false;
                how.disabled=true;
                downloaded=false;
                screen.append(loading);
                watch=monitor();
            }
            if(value<0){fail();return}
            show(switching?value:.60+value*.4,switching?'加载下一关':value>.91?'进入关卡':'准备游戏');
            if(value>=1){downloaded=true;enter()}
        };
        try{
            const runtime=createUnityInstance(canvas,{
                dataUrl:asset('data.unityweb'),frameworkUrl:asset('framework.js.unityweb'),codeUrl:asset('wasm.unityweb'),
                streamingAssetsUrl:'StreamingAssets',companyName:'Bizza Game',productName:'Pocket Parade',productVersion:'0.1.0',
                devicePixelRatio:Math.min(Math.max(1.65,devicePixelRatio||1),2.4,900/Math.max(1,screen.clientWidth)),
                webglContextAttributes:{antialias:true},
                autoSyncPersistentDataPath:true,
                showBanner:(text,type)=>{if(type==='error') console.error(text);else console.warn(text)}
            },value=>{
                show(value*.6,'加载中');
            });
            // Only an explicit trial fixes the destination before Unity reads the save.
            const pages=visit.start && g.first?.[visit.start];
            const connection=window.navigator?.connection;
            if(pages && !connection?.saveData && !/2g$/.test(connection?.effectiveType)){
                for(const file of pages)warmAsset('StreamingAssets/'+file,'low');
            }
            await runtime;
            started=true;
            enter();
        }catch(error){console.error(error);fail()}
    };
    document.head.appendChild(script);
}
if(activeGame)player(activeGame);else library();
