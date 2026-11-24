# Andarium 被苹果下架，iOS 上运行 Android 真的违规吗？

这个 App 在 App Store 里活了不到 48 小时。

2026 年 11 月 19 日，Andarium 在美区 App Store 上架——它做的事很唬人：不刷机、不越狱，直接在 iPhone 本地跑起一个基于 LineageOS 的 Android 17，装完应用，进文件 App 导一个 APK 进去就能运行。11 月 20 日，开发者 Yi Xie 晒出苹果的审核通知：应用不再符合 App Store 的批准条件，援引审核指南 2.5.2 和 1.1。

![Andarium 的 App Store 上架页与运行界面预览（图源：IT之家）](https://iili.io/oKMVzV1.jpg)

这个问题值得掰扯的是三个更具体的点：2.5.2 到底怎么套上它的、苹果到底是按什么标准划的线、以及为什么能前一天过审第二天下架。

## 一、「违规」两个字落到实处：2.5.2 写了什么

审核指南 2.5.2 的原文是：Apps should be self-contained in their bundles, and may not read or write data outside the designated container area, nor may they download, install, or execute code which introduces or changes features or functionality of the app, **including other apps**.

翻译过来就一句：App 必须自包含，不许下载、安装、执行「会引入或改变功能」的代码——注意最后这个 including other apps，包括其他应用。

![苹果 App Store 审核指南 2.5.2 条款原文（图源：Apple Developer 官网）](https://iili.io/oKMVIiF.png)

<!-- 判断句 -->Andarium 的问题恰恰不在「模拟」两个字上，而在「装 APK」这个动作上。它装的每个 APK 都是第三方代码，装进来就改变了这个 App 能提供什么功能。按 2.5.2 的字面读，这不是擦边，是正中靶心。

条文里其实留着一扇窗：教育类 App 在有限情形下可以下载代码，前提是用户能完整查看和编辑全部源代码。<!-- 判断句 -->Andarium 显然进不了这扇门——它装的 APK 是别人写的闭源应用，跟「教学演示可编辑代码」完全是两回事。

## 二、苹果其实没有「禁止模拟器」这条规矩

这可能是整个事件里最容易看走眼的一点。苹果对模拟器的态度，这两年是放松，不是收紧。

1. 2024 年 4 月 5 日，苹果官方更新审核指南，把复古游戏机模拟器 App 加进 4.7 的允许清单。政策放宽十余天后 Delta 上架，直接冲到美区免费榜第一。
2. 2024 年 6 月，PC 模拟器 UTM SE 被拒，苹果对媒体表态：复古游戏主机可以，完整的 PC 操作系统不行。结果几周后政策反转，UTM SE 获准上架。
3. DOS 模拟器 iDOS 拉锯了十几年：初代 2010 年被下架；iDOS 2 安稳卖了七年，2021 年 7 月因一次更新违反 2.5.2 收到下架通知，8 月被下架；2024 年 iDOS 3 又被拒，苹果的理由还是那句话——复古主机可以，完整操作系统不行，但两个月后 iDOS 3 还是获批上架了。

这三段的共性是：被拒的理由从来不是模拟本身。把这条线连起来看，方向其实是一致的：<!-- 判断句 -->Delta 装的 ROM 是静态文件，Andarium 装的 APK 是一个活的、能持续获取新应用的管道。<!-- 判断句 -->苹果卡的不是技术形态，是谁在分发应用——凡是在 iOS 里长出来的第二个应用商店，都过不去。

![iPad 上运行 iDOS 3，画面里是 Windows 3.1——2024 年苹果放行 PC 模拟器的先例（图源：IT之家）](https://iili.io/oKM8WAX.jpg)

## 三、通知里被忽略的一句：1.1 才是定性的那句话

开发者晒出的通知里有一句很奇怪的话：「因提交内容涉及问题的严重性，该 App 不再有资格获得批准。」对应的正是 2.5.2 后面那个 1.1。

![开发者 xieyi 晒出的苹果下架通知全文（图源：IT之家转引开发者 X 帖）](https://iili.io/oKMVb0g.png)

审核指南 1.1 是什么条款？Objectionable Content——令人反感的内容。冒犯、麻木不仁、令人不安、品味极差，管的是这些东西。

通知的英文原文里写得很直白：该应用允许用户在 iOS 平台上复制 Android 操作系统，「鉴于本次提交中令人反感内容的严重性」，它不再有资格获批。

<!-- 判断句 -->注意 objectionable content 这个词——它正是 1.1 条款的名字。也就是说这不是事后的过度解读，苹果自己就是用「内容定性」的口径下的刀：技术上罩得住的只有 2.5.2，但通知把 1.1 一起写上，等于宣告这事不在「条文怎么解释」的层面掰扯了，直接定性成「这种东西不该存在」。<!-- 判断句 -->至于一个安卓模拟器怎么就「令人反感」了，通知里没有解释，这一层苹果自己也没回答。

<!-- 判断句 -->不过这个读法可以迁移：以后再看到「技术条款+内容条款」双条款并引的下架通知，基本可以判断，苹果已经从「这功能合不合规」升格到「这东西要不要存在」——双条款援引本身就是定性强度的信号。

## 四、为什么前一天过审、第二天就下

这是问题里最具体的那个困惑，也是最有意思的一节。

<!-- 判断句 -->「先上架后下架」这个剧情不新鲜，它就是 App Store 审核流程的标准结构：上架时走初审，审核员面对一个没见过的新形态，手头没有先例可套；等应用火了、被举报或进入复审流程，换一个更资深的审核口径，结论就翻转了。

第二节那三个先例，从过审到被下的时间轴分别是七年（iDOS 2）、一个月（UTM SE）、零天（Delta 是政策先改、应用后上）。<!-- 判断句 -->Andarium 只是把这个刻度继续压缩到了两天——出圈快，复审来得也快。

![iPhone 上运行 Andarium 的安卓桌面，顶部还挂着 iOS 的降温降帧通知（图源：IT之家编辑实测）](https://iili.io/oKMvUZJ.jpg)

问题里提到的「审核疏漏」推测，跟这个结构是吻合的：更可能是初审把「虚拟机」这个形态判轻了，复审按「分发渠道」重新定性。这里面大概率没有阴谋，更多是审核流水线面对新鲜事物的正常延迟。

## 五、把这张图放大看

Andarium 赶的时间点也很微妙。苹果的侧载政策这两年在全球被一点一点撬开：

1. 欧盟《数字市场法》（DMA）：iOS 17.4 起，欧盟区开放第三方应用商店和侧载；
2. 日本《移动软件竞争法》生效，iOS 26.2 起日本区开放第三方商店；
3. 巴西也已跟进开放；
4. 中国区至今没有开放，美国还在 Epic 案后续里拉锯——最高法院已定开庭日期，抽成和外部支付之争还没打完。

这个清单有个一致的顺序：开放的每一枪都是监管先动、苹果被动跟进，没有一次是苹果主动松的口。<!-- 判断句 -->Andarium 做的事，本质上是在一个没开放侧载的市场里手工凿了一个侧载的口子：它装进来的 APK 不经过 App Store 审核、不走苹果的内购。<!-- 判断句 -->2.5.2 早就写在那里，这次下架只是有现成条款可依——锤子一直在墙上挂着，这一次终于敲了下去。

最后给个能拿走的判断方法，以后遇到同类 App 用两步就够了：

1. 它装进 iOS 的是静态内容（游戏 ROM、文件），还是会跑的新功能（APK、插件）？是后者，就撞 2.5.2。
2. 它能成为持续获取新应用的管道吗？能，就撞商店线。

所以回到题目：iOS 上运行 Android 违规吗？按现行审核指南，违规，2.5.2 的字面就足以支撑，这跟苹果霸道不霸道关系不大。真正值得记住的是另一件事：<!-- 判断句 -->苹果对模拟器本身已经松了口，它死保的只有一条——iOS 里只能有一个应用商店。

## 主要信源

- [IT之家：Andarium 上架即下架报道（2026-11-20）](https://www.ithome.com/1/029/867.htm)
- [苹果 App Store 审核指南 2.5.2 / 1.1 / 4.7（英文官网，2026-11-22 逐字核对）](https://developer.apple.com/app-store/review/guidelines/)
- [苹果官方更新日志：复古游戏机模拟器进入 4.7 允许清单（2024-04-05）](https://developer.apple.com/news/?id=0kjli9o1)
- [MacRumors：Delta 模拟器上架（2024-04-17）](https://www.macrumors.com/2024/04/17/delta-emulator-hands-on/)
- [MacRumors / AppleInsider：iDOS 2 因 2.5.2 被下架（2021-07/08）](https://appleinsider.com/articles/21/08/09/apple-removes-idos-2-from-ios-app-store)
- [Ars Technica：苹果拒 PC 模拟器与复古主机边界（2024-06）](https://arstechnica.com/gaming/2024/06/apple-rejects-pc-emulators-on-the-ios-app-store/)
- [9to5Mac：最高法院就苹果诉 Epic 案定下开庭日期（2026-11-02）](https://9to5mac.com/2026/11/02/scotus-sets-hearing-date-for-apples-appeal-in-epic-games-case/)
- 开发者信息：App Store 商店页与开发者自述（包体约 1.2GB、A14 及以上芯片、iOS 27 及以上；虚拟机内存上限约 4GB，缺 JIT 加速，媒体转述口径）

（事实核查：下架通知英文原文以开发者 xieyi 晒图为准，苹果未发布官方说明；「缺谷歌组件」一说经查多家报道均无明确表述，未写入正文；事件时间线以 IT之家 2026-11-20 首发报道为准；2.5.2 引文与苹果审核指南官网 2026-11-22 版本逐字核对一致。）

<!-- 图片溯源映射（发布前删除本段）
iOS运行Android违规/Andarium被苹果下架/raw/ithome_appstore_0ee281f7-aeb6-4512-b4be-ea2beb000902.jpg -> https://iili.io/oKMVzV1.jpg
iOS运行Android违规/Andarium被苹果下架/raw/apple-guidelines-2.5.2.png -> https://iili.io/oKMVIiF.png
iOS运行Android违规/Andarium被苹果下架/raw/ithome_idos3_2024.jpg -> https://iili.io/oKM8WAX.jpg
iOS运行Android违规/Andarium被苹果下架/raw/ithome_9ccba5b1-8b2e-495e-bb27-79cebc3588ef.png -> https://iili.io/oKMVb0g.png
iOS运行Android违规/Andarium被苹果下架/raw/ithome_appstore_921ead71-be26-4422-94c4-a9cc0a3f5c5e.jpg -> https://iili.io/oKMvUZJ.jpg
重传命令：node .agents/skills/image-host-upload/upload.js --force "iOS运行Android违规/Andarium被苹果下架/zhihu-Andarium被苹果下架-v1.md"
-->
