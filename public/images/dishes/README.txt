# 菜品照片映射表

## 当前规则
- 当前菜单以 `public/images/dishes/` 中的真实照片为准。
- 本目录现有 56 张照片，对应 56 个照片菜品条目。
- 文件名统一为小写拼音，无空格、无特殊字符。
- `scripts/update-images.ts` 会根据下表激活照片菜品，并将旧菜单设为 inactive。

## 当前照片菜单

| # | 菜名 | 文件名 |
|---|------|--------|
| 1 | 红烧猪蹄 | hongshaozhuti.jpg |
| 2 | 三鲜皮肚面 | sanxianpidumian.jpg |
| 3 | 酸笋炒牛肉 | suansunchaoniurou.jpg |
| 4 | 酸辣牛肚 | suanlaniudu.jpg |
| 5 | 土豆丝炒牛肉 | tudousichaoniurou.jpg |
| 6 | 红烧牛排骨 | hongshaoniupaigu.jpg |
| 7 | 萝卜丝炖排骨 | luobosidunpaigu.jpg |
| 8 | 酸菜肉丝 | suancairousi.jpg |
| 9 | 香辣鱼块 | xianglayukuai.jpg |
| 10 | 火爆鳝丝 | huobaoshansi.jpg |
| 11 | 鸭三件 | yasanjian.jpg |
| 12 | 香辣烤鱼 | xianglakaoyu.jpg |
| 13 | 莲藕炒肉 | lianouchaorou.jpg |
| 14 | 荷塘小炒 | hetangxiaochao.jpg |
| 15 | 蒜苔炒鱿鱼 | suantaichaoyouyu.jpg |
| 16 | 青椒炒茄子 | qingjiaochaoqiezi.jpg |
| 17 | 虾仁蒸蛋 | xiarenzhengdan.jpg |
| 18 | 青椒炒牛肉 | qingjiaochaoniurou.jpg |
| 19 | 素炒南瓜 | suchaonangua.jpg |
| 20 | 麻辣香锅 | malaxiangguo.jpg |
| 21 | 芋头蒸排骨 | yutouzhengpaigu.jpg |
| 22 | 辣椒炒酱干 | lajiaochaojianggan.jpg |
| 23 | 空心菜梗炒小鱼干 | kongxincaigengchaoxiaoyugan.jpg |
| 24 | 番茄土豆炖牛腩 | fanqietudoudunniunan.jpg |
| 25 | 梅干菜炒辣椒 | meigancaichaolajiao.jpg |
| 26 | 油豆腐炒肉 | youdoufuchaorou.jpg |
| 27 | 莴笋炒牛肉 | wosunchaoniurou.jpg |
| 28 | 莴笋胡萝卜炒排骨 | wosunhuluobochaopaigu.jpg |
| 29 | 干锅包菜 | ganguobaocai.jpg |
| 30 | 茄子烧豆角 | qiezishaodoujiao.jpg |
| 31 | 炒年糕 | chaoniangao.jpg |
| 32 | 芋头鸡爪 | yutoujizhua.jpg |
| 33 | 竹笋炒肉 | zhusunchaorou.jpg |
| 34 | 芋头滑牛肉 | yutouhuaniurou.jpg |
| 35 | 梅干菜扣肉 | meigancaikourou.jpg |
| 36 | 香酥鸡翅 | xiangsujichi.jpg |
| 37 | 干拌肉丸 | ganbanrouwan.jpg |
| 38 | 粉蒸肉 | fenzhengrou.jpg |
| 39 | 糖醋排骨 | tangcupaigu.jpg |
| 40 | 宁都肉丸 | ningdurouwan.jpg |
| 41 | 虾皮紫菜馄饨 | xiapizicaihuntun.jpg |
| 42 | 麻辣香锅（2） | malaxiangguo2.jpg |
| 43 | 小炒黄牛肉 | xiaochaohuangniurou.jpg |
| 44 | 香辣金钱蛋 | xianglajinqiandan.jpg |
| 45 | 凉拌海带 | liangbanhaidai.jpg |
| 46 | 白菜梗炒肉丸片 | baicaigengchaorouwanpian.jpg |
| 47 | 水煮鱼 | shuizhuyu.jpg |
| 48 | 凉拌卤牛肉 | liangbanluniurou.jpg |
| 49 | 香辣牛蛙 | xianglaniuwa.jpg |
| 50 | 蒸松圆 | zhengsongyuan.jpg |
| 51 | 炒粉 | chaofen.jpg |
| 52 | 皮蛋豆腐 | pidandoufu.jpg |
| 53 | 玻璃豆腐 | bolidoufu.jpg |
| 54 | 猪耳朵炒榨菜 | zhuerduochaozhacai.jpg |
| 55 | 梅干菜烧鸡爪 | meigancaishaojizhua.jpg |
| 56 | 西红柿炒蛋 | xihongshichaoji.jpg |

## 导入步骤
1. 按上表确认照片文件名。
2. 运行：`npx tsx scripts/update-images.ts`
3. 启动应用，首页应显示 56 道照片菜。

## 说明
旧 README 中的 57 道家常菜只是早期参考菜单，不再作为当前实际菜单依据。