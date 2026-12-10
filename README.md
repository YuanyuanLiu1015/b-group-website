# B组 V13：信息查询首页视觉修订版（保留原分组与回传逻辑）

## 问卷公司提供的回跳协议

固定回跳网址：
`https://survey-au.yoursurveynow.com/survey/selfserve/53b/2611405?list=101&source=1`

网页接收 `uuid` 与 `state`；受访者完成信息查询并成功保存至 Supabase 后，点击“返回问卷，继续作答”，网页以 HTTPS GET 回跳。保留固定的 `list=101`、`source=1`，并追加 `uuid`、`state`、`groupb`。

`groupb` 对应关系：B1=1、B2=2、B3=3、B4=4。`uuid` 作为数据库原有 `rid` 字段保存，便于匹配；`state` 只用于跳转，不写数据库。

## 替换文件（从已经通过B1~B4测试的V8或V9更新）

* 仓库根目录：`index.html`、`info1.html`、`info2.html`、`finish.html`
* `js/`：`config.js`、`tracking.js`
* 本次调整首页布局、公共样式及详情页顶部标题；保留原始图片、`finish.html`、`js/config.js`、`js/tracking.js`、Supabase SQL / Edge Function和分组回传逻辑。

## 先用虚拟编号联调

1. 确认 `js/config.js` 保持 `testMode: true`，回跳地址已经配置。
2. 打开：`https://yuanyuanliu1015.github.io/b-group-website/index.html?uuid=TEST_U_091&state=TEST_STATE_091`
3. 选择“暂不查看”，进入完成页，等保存成功，确认Supabase `bgroup_summary` 有 `TEST_U_091`，且为B4。
4. 点“返回问卷，继续作答”；浏览器应跳转至：
   `https://survey-au.yoursurveynow.com/survey/selfserve/53b/2611405?list=101&source=1&uuid=TEST_U_091&state=TEST_STATE_091&groupb=4`
5. 测试状态值**不能代表真实问卷的恢复成功**。请向问卷公司核验它们实际能否恢复同一位受访者、是否接受 groupb=4。
6. 同理验证B1=1、B2=2、B3=3；避免重复使用同一uuid测试不同组。

## 正式上线前需确认

* 不能直接用此测试链接发给受访者。当前页面处于测试模式（`testMode: true`），完成时会显示联调提示。正式上线前设置为 `false` 并做一次真机端到端测试。
* 输入的uuid必须是6~100位英文字母、数字、下划线或连字符；如问卷公司实际uuid格式不同，需要同步调整前后端校验。
* 只有服务器保存成功才出现有效的“返回问卷”入口。即使回跳URL正确，也必须由问卷公司确认 `state` 如何校验、是否支持恢复原问卷、`groupb` 如何入库。
* Supabase与问卷按`uuid`匹配；不可将`state`或任何问卷公司密钥写入公开GitHub配置，或在截图中展示真实`state`。
* 当前基于至少1秒判断有效查看，若改为“进入详情页即算查看”，须同步修改前后端分组逻辑。
* 目前Edge Function仍是无鉴权的公开接口，存在伪造uuid/事件的可能。正式部署前应增加服务端签名/验签等身份核验，且确保受访者通过有效的问卷公司参数进入。
