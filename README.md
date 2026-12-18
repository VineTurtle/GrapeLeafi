<div align="center">

🍇 **葡叶酱 · VineTurtle Studio**

# GrapeLeafi

葡园管理者葡叶酱的个人小窝（纯静态站点）

`静态网站` · `现役` · `HTML / CSS / JS`

</div>

---

# 葡叶酱的温暖小窝

葡园管理者葡叶酱的小家。纯静态站点，无构建步骤，直接部署到 GitHub Pages。

- 线上地址：<https://leafi.grapeleafi.top/>
- 主站（藤栖龟舍）：<https://grapeleafi.top/>

## 页面

| 路径 | 内容 |
| --- | --- |
| `index.html` | 首页：周年倒计时、生日提醒、写真集、B 站与 QQ 群 |
| `GrapeHome/` | 葡家介绍与成员 |
| `AboutUs/` | 小窝故事、团队、成果展示 |
| `ContactUs/` | 联系方式（可一键复制） |
| `Documentation/` | 更新记录 |
| `404.html` | 找不到页面时的友好提示 |

## 本地预览

```bash
# 任选其一，在项目根目录启动一个静态服务器
python -m http.server 8000
npx serve .
```

然后打开 <http://localhost:8000/>。直接双击 `index.html` 时，生日与倒计时数据会因为浏览器限制无法读取，建议用上面的方式预览。

## 可维护的数据

- `data/birthdays.json`：角色生日列表，格式 `{ "name": "角色（《作品》）", "birthday": "MM-DD" }`。
- `data/countdown.json`：周年倒计时，`month` / `day` 为纪念日，`startYear` 用于自动计算「第几周年」。

两者都是运行时读取，改完刷新页面即可生效，不需要重新构建。

## 目录说明

```
├── index.html / 404.html
├── GrapeHome/ AboutUs/ ContactUs/ Documentation/
├── CSS/styles.css          # 全站样式
├── JS/site.js              # 导航、二维码、复制、回到顶部
├── JS/countdown.js         # 周年倒计时
├── JS/birthday.js          # 生日提醒
├── JS/live2d.js            # 桌面端空闲时加载看板娘（可删除）
├── data/                   # birthdays.json / countdown.json
├── Resources/images/       # 图片（favicon.ico、leafi-summer.jpg 等）
├── CNAME                   # leafi.grapeleafi.top
├── robots.txt / sitemap.xml
```

## 部署到 GitHub Pages（当前账号）

1. 在当前 GitHub 账号新建仓库（例如 `GrapeLeafi`），**不要**勾选初始化 README。
2. 在项目目录里执行：

   ```bash
   git init
   git add -A
   git commit -m "Modernize GrapeLeafi site"
   git branch -M main
   git remote add origin https://github.com/<你的账号>/GrapeLeafi.git
   git push -u origin main
   ```

3. 仓库 **Settings → Pages**：Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`。
4. **Custom domain** 填 `leafi.grapeleafi.top`，保存后等待检查通过，再勾选 **Enforce HTTPS**。
5. 在域名服务商处添加 DNS 记录：

   | 类型 | 主机记录 | 记录值 |
   | --- | --- | --- |
   | CNAME | `leafi` | `<你的账号>.github.io` |

6. 原来的旧账号部署可以保留一段时间做跳转，确认新地址正常后再下线。

## 说明

- 图片已压缩为 JPEG（原 PNG 仍保留在 `Resources/images/` 里，可自行删除）；换图时建议宽度不超过 1400px。
- `Resources/images/tuan-zi/` 是「团子」图标素材库，当前 `favicon.ico` 与 `apple-touch-icon.png` 由其中一枚生成。
- 看板娘通过 jsDelivr 加载 `live2d-widget@0.9.2`，只在宽屏、非「减少动态效果」时启用；不需要就删除 `JS/live2d.js` 及首页对应 `<script>`。
- 站点不接入统计与广告；QQ 群二维码仅在点击时展开。
