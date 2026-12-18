# Geshui · 个人所得税 App 界面复刻模拟器（V3.1.2）

> 按个人所得税 App 的界面与操作习惯做的 Android 本地练习工具：可修改个人信息、受雇信息、收入流水、纳税明细、专项附加扣除、家庭成员、银行卡、首页背景图与点击热区；数据只存本机，不连接税务系统，不提供报税/申报流程。个人独立开发，非官方，不能替代官方办税渠道。

**宣传关键词：** 个人所得税 App 复刻、个税 App 界面复刻、个人所得税 App 界面模拟器、个人信息修改、受雇信息修改、收入流水、收入纳税明细、纳税明细、专项附加扣除、家庭成员、银行卡、个税 APK 下载、Android 个税练习工具。

**在线地址：** <https://geshuiapp.github.io/geshui2027/>
**本仓库：** Gitee 说明与截图镜像（<https://gitee.com/geshuiapp/geshui2027>）；当前安装包为 V3.1.2 APK（GitHub/Gitee 直链 / 蓝奏提取码 8888，仅 64 位 ARM），见下方[下载](#下载)
**当前版本：** V3.1.2（Android 7.0+，versionCode 58，仅 arm64-v8a）· [GitHub 直链](https://github.com/geshuiapp/geshui2027/releases/download/v3.1.2/geshui-3.1.2-58-arm64-release.apk) · [蓝奏下载](https://wwbtq.lanzoub.com/i5X434k42sla)（提取码 8888） · [Gitee 备用](https://gitee.com/geshuiapp/geshui2027/releases/download/v3.1.2/geshui-3.1.2-58-arm64-release.apk)；V2.1.8 及更早版本已停止下载

| 首页 | 收入纳税明细 | 我的 |
|---|---|---|
| ![](screens/03_home_loggedin.png) | ![](screens/16_income_results.png) | ![](screens/04_profile_loggedin.png) |

## 这个复刻版能做什么

- **界面与路径照原版做**：启动页、首页、五个标签、我的、收入纳税明细、任职受雇、专项附加扣除、关于与设置，页面结构和操作顺序按原 App 走。
- **数据自己造**：个人信息、受雇信息、收入流水、纳税明细、扣除、家庭成员都可以自己填，用来练习资料录入和核对；不连税务系统、不产生真实申报，也不提供报税流程。
- **本地存储**：录入的数据只在本机，换机或卸载即清空；只有激活、试用、反馈会联网。
- **算给你看**：按公开口径计算应纳税额与扣除，结果仅作参考。

## 可以自己改的内容

- **收入纳税明细**：新增记录（基本信息 + 详情）、修改、复制、删除；长按年度设年份范围、长按年份数字切换年份、长按记录卡调出操作菜单。
- **任职受雇**：新增单位、编辑单位信息；长按企业卡片可修改 / 复制 / 删除，只剩一条时不能删。
- **专项附加扣除**：按情形新增、编辑、保存，子女教育、继续教育、住房贷款利息、住房租金、赡养老人等常见项目都能自己填。
- **个人信息**：姓名、证件与其他证件信息、家庭成员、银行卡，可在「我的」里增改。
- **首页背景图与热区**：换成自己的图，拖动调整可点击区域，也能一键恢复默认图和默认热区。
- **意见反馈**：提交文字反馈并查看自己的历史反馈。

## 长按 / 单击 交互说明

官方页面上没有「编辑」「新增」按钮：**单击是看和选，长按才是改**。红框就是手指要按的位置。

1. **单击 = 进入 / 切换**：点卡片看详情，点选项切选中状态，不会改掉数据。
2. **长按 = 修改入口**：按住 500 ms（首页公告 400 ms、启动页 600 ms）弹出面板或编辑弹窗。
3. **不多加一个按钮**：编辑能力都挂在原本就在的元素上，视觉与官方一致。

| 收入明细 · 查询页 | 空年度：长按标题或空白区 | 长按后新增申报记录 |
| --- | --- | --- |
| ![查询页三处手势入口](screens/gestures/g01-query.png) | ![空年度两处隐形长按入口](screens/gestures/g04-empty.png) | ![新增申报记录表单](screens/gestures/g05-add.png) |
| 长按「年度」设范围 · 单击年份换年 · 单击税种与所得类型 | 页面零文字零按钮，手指落在哪里长按都能新增 | 完整表单，月份可改 | 

| 记录卡：单击看详情 | 长按记录卡：操作面板 | 单击进详情页 |
| --- | --- | --- |
| ![收入明细记录卡](screens/gestures/g06-list.png) | ![长按记录卡后的面板](screens/gestures/g07-panel.png) | ![收入明细详情页](screens/gestures/g08-detail.png) |
| 单击看详情 · 长按弹菜单 | 修改 · 复制 · 按算法重算 · 删除 | 只读，不改数据 |

| 个税合计两行：长按看来源 | 增值税合计两行：长按改数 | 长按任职受雇卡 |
| --- | --- | --- |
| ![长按个税合计的来源说明](screens/gestures/g09-info.png) | ![长按增值税合计手动改数](screens/gestures/g10-vat.png) | ![长按单位卡后的面板](screens/gestures/g12-emp-panel.png) |
| 只读：统计几条、合计多少，随记录实时重算 | 手填金额，留空保存恢复自动汇总 | 修改 · 复制 · 删除，至少保留一条 |

| 家庭成员：单击直接改数字 | 改家庭成员 | 银行卡：单击改卡号 | 改银行卡 |
| --- | --- | --- | --- |
| ![家庭成员列表](screens/gestures/g13-family.png) | ![修改家庭成员面板（证件号不回显）](screens/gestures/g14-family-edit.png) | ![银行卡列表](screens/gestures/g16-bankcard.png) | ![修改银行卡面板（卡号只显后四位）](screens/gestures/g17-bankcard-edit.png) |
| 长按才弹删除确认 | 姓名 · 关系点选 · 18 位证件号逐位改 | 长按才删 | 卡号只收数字，边输边四位分组 |

完整 16 行手势总表（含年份滚轮、年份范围、税种与所得类型切换）：[长按短按交互说明.md](长按短按交互说明.md) · 在线版 <https://geshuiapp.github.io/geshui2027/#gestures>

## 下载

**V3.1.2（versionCode 58，仅 64 位 ARM / arm64-v8a）** APK 安装包，三种下载渠道：

- GitHub 直链（首选）：<https://github.com/geshuiapp/geshui2027/releases/download/v3.1.2/geshui-3.1.2-58-arm64-release.apk>（约 53 MB，下载后点击直接安装，无需解压）
- 蓝奏云：<https://wwbtq.lanzoub.com/i5X434k42sla>，提取码 **8888**（暂仍为 V3.1.1 旧包；V3.1.2 请使用 GitHub/Gitee，待手动上传后替换）
- Gitee 备用：<https://gitee.com/geshuiapp/geshui2027/releases/download/v3.1.2/geshui-3.1.2-58-arm64-release.apk>（同一 APK；Gitee 以 `application/zip` 类型下发，若浏览器把它识别成 zip，文件名仍是 `.apk`，保留或改回 `.apk` 后缀即可安装）

SHA-256：`0132FBAAF9DA642C17B54BCE2A146D95326BE4493ACFB19978F63555AB51C4FB`。与旧版使用同一签名可覆盖安装，V3 为独立重构版本，数据与授权不与旧版互通。卸载或清除应用数据可能清除本机安装密钥，重装后在激活页输入原激活码即可自助恢复。V2.1.8 及更早安装包已停止下载，请勿传播旧包。授权、激活与换机问题请联系管理员。

## 免责

个人独立开发的非官方学习工具，与国家税务总局、各级税务机关、电子税务局及任何政府平台无隶属、合作、授权或认证关系；截图均为脱敏占位数据，计算结果仅供参考。
完整条款见 [disclaimer.html](https://geshuiapp.github.io/geshui2027/disclaimer.html)。联系方式：[GitHub Issues](https://github.com/geshuiapp/geshui2027/issues)

