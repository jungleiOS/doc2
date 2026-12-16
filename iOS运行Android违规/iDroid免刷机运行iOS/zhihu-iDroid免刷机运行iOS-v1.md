# iDroid 免刷机在安卓上跑 iOS，实际体验到底怎么样？

我让 agent 帮我装 iDroid，卡在了第三步。

屏幕上一行红字：子进程限制开启中，iOS 会被结束。我正准备自己敲 ADB 命令，一回头发现它已经跳到了第 4 步——agent 大概是截屏认出了这个坑，照着屏幕上的三行命令把限制解开了。

![填坑之前的 iDroid 安装向导第 3 步：红叉提示子进程限制开启中、iOS 会被结束，屏幕下方是三条 ADB 命令（用户实拍）](https://s41.ax1x.com/2026/12/12/pupxpBd.png)

这张图是填之前的状态。坑填完，向导自己往下走了一步，等于自检也认了。这段经历把 iDroid 的真实状态说完了：它能跑，但得先把几道系统限制解开。

<!-- 判断句 -->先给结论：技术层面它是个奇迹，日常使用层面它还是个玩具。工程上已经跑通，体验上还差一大截。

## 一、它凭什么不用刷机

它没有走模拟这条路。

安卓手机和 iPhone 用的是同一类处理器，都是 arm64 架构（一种 64 位手机芯片的指令集）。同一条指令两边都认识，所以 iOS 自己的代码可以直接在你手机的芯片上全速跑，不需要像传统模拟器那样先翻译一遍。传统的模拟器靠 qemu 这类软件模拟一台手机，iDroid 不是这一路。

缺的只有一样：苹果的 XNU 内核（iPhone 里负责调度系统和应用的那一层）。

![在 iPhone 上和用 iDroid 的分层对照，ikernel 在安卓应用里顶替 XNU（图源：IT之家）](https://s41.ax1x.com/2026/12/12/pupvX9K.jpg)

<!-- 判断句 -->iDroid 的解法是在用户态写了个叫 ikernel 的小程序，假装自己是 XNU。iOS 发出的每一个系统调用（应用向系统提的请求）都会被 seccomp（Linux 里负责过滤系统调用的机制）截住，转交给 ikernel 应答。

![iDroid 官网原理示意：seccomp 截获系统调用、每个 iOS 进程对应一个 Linux 子进程、Metal 转 Vulkan（图源：iDroid 官网）](https://s41.ax1x.com/2026/12/12/pupvj1O.jpg)

<!-- 判断句 -->提问里那句「iOS 里面所有进程都被变成了 Linux 行程」，机制上是这么回事：iOS 的应用和系统服务没有被改写，只是各自跑在一个独立的 Linux 子进程里，对外发出的内核请求由 ikernel 接住。

图形那边是同一套思路。iOS 用 Metal 画图，iDroid 把 Metal 转成 Vulkan（两者都是告诉 GPU 怎么画画的接口），交给手机 GPU，画好的帧直接送进安卓的合成器。没有合适的 GPU 时才退回 CPU 绘制。

<!-- 判断句 -->整套系统装在一个普通安卓 App 的沙盒里，不解锁 BL（bootloader，厂商锁着的启动引导程序）、不刷 ROM、不 root（获取系统最高权限）、不清数据。作者是 weishu，也就是 KernelSU（一套安卓 root 方案）的作者。

## 二、能用什么，不能用什么

![iDroid 实拍：安卓手机上跑起的 iOS 主屏与设置页（图源：IT之家网友实测）](https://s41.ax1x.com/2026/12/12/pupvvcD.jpg)

现在的完成度，大概是界面能看、日常用起来还很别扭。

1. 能进主屏幕，打开设置、Safari 这些系统自带应用。
2. 能用手机的网络上网，声音、音量键、边缘手势可用（据社区实测）。
3. v0.4 起能用安卓的前后摄像头拍照，录 720p 视频。
4. 能导入未加密的 IPA（iOS 应用的安装包格式），装开发者自己编的测试应用。

不能做的才是关键。

<!-- 判断句 -->最重要的一条：App Store 下载的加密 IPA 跑不了。这一条基本判了它「日常主力机」的死刑——微信、支付宝、银行 App 这些都是加密分发的，装不进去。

剩下的兼容问题也很具体。官方列出的已知问题里，iOS 会显示 Wi-Fi 关闭、无蜂窝服务，但网络其实走的是安卓的连接，Safari 能打开网页；v0.6 修好了域名解析失败导致的断网，地图、Unity 游戏这类受影响最大，不过官方标注仍有部分 App 可能没网。iOS 内的滑动返回会被安卓手势截走，相机在部分机型上失效，IT之家也有读者反馈帧率不高、偶尔卡死。

![iDroid GitHub Releases 页，12 月 11 日三天内从 v0.1 迭代到 v0.5（图源：阿里云开发者社区）](https://s41.ax1x.com/2026/12/12/pupvxje.png)

<!-- 判断句 -->它的迭代速度快得离谱。12 月 9 日第一个能启动的版本，到 12 月 12 日晚已经发到 v0.6，四天六版。v0.5 补上了声音、触感、运动传感器和横屏旋转，刚发的 v0.6 又加了对 iPad 的支持，并修好了域名解析断网、照片全尺寸黑屏这些影响日常的问题。

<!-- 判断句 -->四天六版说明项目还活着，不说明它已经能用。

## 三、120 帧是有条件的

<!-- 判断句 -->官方那句「最高 120 帧」有前提：120Hz 屏幕、高通 Adreno GPU（高通的手机图形芯片）、滑设置界面，每秒渲染 115 到 120 帧。三样凑齐才有这个数。

GPU 的支持名单最近几天还在变，按 v0.6 和官方兼容性文档说比较稳。

1. Adreno 是大头，测试机用的是 Adreno 840，早期几款反复重启的问题已经修掉。
2. Mali 这边，官方已实测能硬件渲染的有 G715、G2 Ultra NX、G615、G925 等型号。以前缺 nullDescriptor 扩展的驱动（比如 G720、G925）只能退回 CPU 绘制，v0.6 起放宽了这项要求，天玑 9400 机型用 GPU 硬渲实测每秒 106 到 116 帧——所以「天玑只能 CPU 渲染」已经是老黄历了。
3. PowerVR 这边，C 系列（Pixel 11 Pro XL，驱动 26.1）和 D 系列（Pixel 10）在 v0.6 里也支持硬件渲染了，其他型号仍走 CPU。
4. 至于启动速度，官方在 Adreno 840 测试机上的口径是首启约 40 秒、之后不到一分钟，这个数也带机型前提。

Pixel 6 的 Tensor G1 在早期版本里，首次启动约 95 秒、之后每次约 21 秒，是 CPU 绘制时的水平。

<!-- 判断句 -->提问里提到 APK 本体 16MB、首次启动还要从苹果服务器下载固件，这两个数字该更新了：16MB 是 v0.1/v0.2 的口径，最新的 v0.6 安装包约 22MB；iPhone 固件约 11GB（v0.6 里还能选 iPad 固件，约 10.5GB）。

## 四、安装要过的几道坎

回到开头那个坑。安卓为了管住 App 乱开子进程，默认限制每个应用最多 32 个子进程，而 iOS 光系统自己就有几百个进程。这个限制不解开，iOS 一启动就会被系统结束掉。

![iDroid 官网五步上手流程，第二步是解除安卓对子进程数量的限制（图源：iDroid 官网）](https://s41.ax1x.com/2026/12/12/pupxSnH.jpg)

Android 13 及以上，开发者选项里有「停用子进程限制」开关，点一下就过；Android 12 没有这个开关，得在电脑上跑三条 ADB（安卓调试桥，电脑连手机用的命令行工具）命令，App 安装向导里就列着原文。

<!-- 判断句 -->这三条命令改的都是安卓管进程的开关：把 device_config 的覆盖持久化、把幽灵进程上限提到 2147483647、关掉幽灵进程监控。其中第一条加 persistent，就是为了重启后不失效。填完之后，向导自检通过、自己跳到了下一步，等于它认可了这个结果。

<!-- 判断句 -->这边复查过，三项设置都还在，电池白名单里也留着 iDroid 的包名。不过要说明一句：复查是在填完之后做的，没做重启测试，所以「重启不会掉」目前只是从 persistent 这个参数推的，不是实测结论。真要哪天 iOS 又被杀，先看这三项是不是被系统改回去，补一次就行。

除此之外还有几道硬门槛。

1. 处理器要 arm64 且支持 LSE 原子指令（一种多线程协同的处理器特性）。
2. 内核通常要 Linux 5.13 以上，部分机型 5.10 也能跑。
3. 内存 8GB 起。
4. 存储留 50GB，本地已有固件文件的话约 39GB。

<!-- 判断句 -->能装它的机器，本身就不是普通意义上的备用安卓机——要支持 LSE 原子指令的处理器、8GB 内存、腾得出 50GB 空间，这几条挑下来，多数老机型直接被挡在门外。GPU 不是硬门槛，没有合适的 GPU 也能跑，只是退回 CPU 绘制、慢。

## 五、什么人值得装

<!-- 判断句 -->把它当成一个能装的 App 看，不如把它当成一次现场演示看：它演示的是一套完整操作系统不靠虚拟机，怎么在别人的内核上跑起来。

按人群分就清楚了。

1. 想搞懂系统怎么运作、愿意为了看一眼 iOS 界面去改开发者选项的人，值得装，亲手把一套完整系统在别人手机上跑起来，这个体验别处给不了。
2. 手上有 8GB 内存、能腾出 50GB 空间、又爱折腾底层工具的人，值得装，高通 Adreno 的机器体验最顺。
3. 想拿它当主力机、装微信支付宝、或者只想要个流畅 iOS 界面的人，现在别装。加密 IPA 装不了，部分 App 没网、相机还没稳，这些是硬伤。

<!-- 判断句 -->回到题主的问题：这东西现在能跑，但还不能当手机用。

## 主要信源

1. [iDroid 官方 GitHub 仓库与 README](https://github.com/tiann/iDroid)
2. [iDroid 架构说明文档 architecture.md](https://github.com/tiann/iDroid/blob/main/docs/architecture.md)
3. [iDroid v0.6 发布说明](https://github.com/tiann/iDroid/releases/tag/v0.6)
4. [IT之家：在安卓手机 App 里运行 iOS 27，不用刷机、最高 120 帧](https://www.ithome.com/1/040/185.htm)
5. [腾讯新闻：安卓跑起苹果 iOS，一个 App 就搞定](https://news.qq.com/rain/a/20261211A0FHKK00)
6. [安兔兔：开源应用 iDroid 可在部分安卓手机上运行 iOS 27](https://www.antutu.com/doc/138802)
7. [阿里云开发者社区：iDroid v0.5 更新说明](https://developer.aliyun.com/article/1797901)

（事实核查：固件大小以官方文档约 11GB 为准，弃用网传 8GB/10GB 口径；APK 体积 16MB 为 v0.1/v0.2 口径、v0.6 实测 23,131,228 字节（约 22MB）；首启约 40 秒为 Adreno 840 测试机数据；版本与 GPU 支持状态以 v0.6 发布说明及官方 KNOWN-ISSUES.md（main 分支，2026-12-12 核对）为准——Mali-G715/G2 Ultra NX/G615/G925 与 PowerVR C 系列（Pixel 11 Pro XL，驱动 26.1）、D 系列（Pixel 10）均已实测硬件渲染，v0.6 起不再强制要求 nullDescriptor 扩展，天玑 9400 实测 106–116 帧；Wi-Fi 只显示图标关闭而网络可用为官方已知问题（#96），域名解析断网已在 v0.6 修复，仍有部分 App 无网（#210）；「和真 iPhone 一样流畅」「比 iPhone 快」等说法未在权威信源中找到，已从正文删除；重启后设置保留未做实测，正文已标注为推演。）

<!-- 图片溯源映射（发布前删除本段）
iOS运行Android违规/iDroid免刷机运行iOS/raw/idroid_install_child_process_pit_user.png -> https://s41.ax1x.com/2026/12/12/pupxpBd.png
iOS运行Android违规/iDroid免刷机运行iOS/raw/idroid_architecture_ikernel_xnu_ithome.jpg -> https://s41.ax1x.com/2026/12/12/pupvX9K.jpg
iOS运行Android违规/iDroid免刷机运行iOS/raw/idroid_principle_seccomp_official.jpg -> https://s41.ax1x.com/2026/12/12/pupvj1O.jpg
iOS运行Android违规/iDroid免刷机运行iOS/raw/idroid_ios_home_settings_ithome.jpg -> https://s41.ax1x.com/2026/12/12/pupvvcD.jpg
iOS运行Android违规/iDroid免刷机运行iOS/raw/idroid_github_releases_v05_aliyun.png -> https://s41.ax1x.com/2026/12/12/pupvxje.png
iOS运行Android违规/iDroid免刷机运行iOS/raw/idroid_setup_5steps_official.jpg -> https://s41.ax1x.com/2026/12/12/pupxSnH.jpg
重传命令：node .agents/skills/image-host-upload/upload.js --force "iOS运行Android违规/iDroid免刷机运行iOS/zhihu-iDroid免刷机运行iOS-v1.md"
-->
