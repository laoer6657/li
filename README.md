# 🎂 妈妈生日祝福网页

一个温馨、喜庆的妈妈生日祝福网页，充满爱与祝福的个性化生日礼物。

## ✨ 功能特性

- 🎈 **动态视觉效果**：爱心飘落、气球飘动、蛋糕弹跳等精美动画
- 💌 **个性化祝福**：打字机效果展示祝福文字，可自定义内容
- 📷 **照片展示**：家庭照片轮播，支持点击放大预览
- 🎵 **生日歌音乐**：背景音乐播放控制，营造氛围
- 🎁 **互动祝福卡**：可点击翻转的祝福卡片，带来惊喜
- ⚙️ **自定义设置**：轻松修改标题、称呼、年龄、祝福语、照片等
- 📱 **响应式设计**：完美适配桌面端、平板和手机
- 💾 **本地存储**：自定义设置自动保存在浏览器中

## 📁 项目结构

```
.
├── index.html              # 主页面
├── css/
│   └── style.css           # 样式文件（含动画、响应式）
├── js/
│   └── main.js             # 交互逻辑
├── assets/
│   └── images/             # 图片资源
│       ├── cake.svg        # 生日蛋糕
│       ├── balloon-pink.svg
│       ├── balloon-gold.svg
│       ├── balloon-blue.svg
│       ├── gift.svg        # 礼物盒
│       ├── photo-1.svg     # 照片占位图1-4
│       ├── photo-2.svg
│       ├── photo-3.svg
│       └── photo-4.svg
└── README.md               # 本说明文档
```

## 🚀 本地运行

### 方法一：直接打开（最简单）

直接双击 `index.html` 文件，即可在浏览器中打开浏览。

> **注意**：部分浏览器的安全策略可能会限制本地文件的某些功能（如音频自动播放），建议使用本地服务器方式。

### 方法二：使用 Python 本地服务器

如果你安装了 Python，可以使用以下命令：

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后在浏览器中访问 `http://localhost:8000`

### 方法三：使用 Node.js

如果你安装了 Node.js，可以使用 `npx serve`：

```bash
npx serve
```

或者使用 `http-server`：

```bash
npx http-server -p 8000
```

## 🌐 线上发布

### 方案一：GitHub Pages（免费推荐）

1. 在 GitHub 上创建一个新仓库
2. 将所有项目文件推送到仓库
3. 进入仓库的 **Settings** → **Pages**
4. 在 **Source** 中选择 `main` 分支，点击 Save
5. 稍等片刻，你的网页就可以通过 `https://你的用户名.github.io/仓库名/` 访问了

### 方案二：Vercel（简单快速）

1. 访问 [vercel.com](https://vercel.com) 并用 GitHub 账号登录
2. 点击 **New Project**，导入你的项目仓库
3. 保持默认配置，点击 **Deploy**
4. 几秒钟后，你的网页就上线了！会获得一个 `xxx.vercel.app` 的域名

### 方案三：Netlify（拖拽部署）

1. 访问 [netlify.com](https://www.netlify.com) 注册账号
2. 在首页找到 **Drop** 区域
3. 将整个项目文件夹拖拽进去
4. 瞬间完成部署，获得访问链接

### 方案四：自有服务器

将所有文件上传到你的服务器，使用 Nginx 或 Apache 托管：

**Nginx 示例配置：**

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/birthday-wish;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

## ⚙️ 自定义配置

### 方式一：使用页面内置设置面板

1. 打开网页，点击左上角的 **⚙️ 设置按钮**
2. 在弹出的面板中修改各项内容：
   - **主标题**：页面顶部的大标题
   - **称呼**：祝福的对象（如"亲爱的妈妈"）
   - **年龄**：显示的岁数
   - **生日日期**：页脚显示的日期
   - **祝福语**：正文祝福内容
   - **署名**：落款
   - **照片上传**：上传最多4张家庭照片
3. 点击 **保存设置**，页面会立即更新

> 💡 设置会自动保存在浏览器中，下次打开仍然有效。

### 方式二：直接修改代码

如果你想永久修改默认内容，可以直接编辑 `js/main.js` 文件中的默认配置：

```javascript
defaultSettings: {
  title: '妈妈，生日快乐！',
  name: '亲爱的妈妈',
  age: 50,
  date: '',
  message: '亲爱的妈妈，今天是您的生日...',
  from: '爱您的孩子',
  photos: [null, null, null, null]
}
```

### 添加背景音乐

1. 将你的生日歌音频文件（MP3 格式）放入 `assets/audio/` 目录
2. 编辑 `index.html`，找到 `<audio id="bgMusic">` 标签
3. 修改 `src` 指向你的音频文件：
   ```html
   <source src="assets/audio/birthday-song.mp3" type="audio/mpeg">
   ```

### 替换照片（直接替换文件）

将你的照片重命名为 `photo-1.svg`（或 .jpg/.png/.webp），放入 `assets/images/` 目录覆盖原文件即可。记得在 `index.html` 中修改对应的文件扩展名。

## 🎨 自定义进阶

### 修改主题颜色

编辑 `css/style.css` 顶部的 CSS 变量：

```css
:root {
  --color-primary: #ff6b9d;       /* 主色调 */
  --color-primary-light: #ffb6c1; /* 浅色 */
  --color-gold: #ffd700;          /* 金色点缀 */
  --color-cream: #fff8f0;         /* 奶油白 */
  /* ... 更多颜色变量 */
}
```

### 修改祝福卡片内容

在 `index.html` 中找到 `.cards-grid` 部分，修改每张卡片的正面标题和背面祝福语。

### 调整动画参数

- **爱心数量**：修改 `js/main.js` 中的 `heartCount`
- **气球数量**：修改 `js/main.js` 中的 `balloonCount`
- **打字速度**：修改 `js/main.js` 中的 `typewriterSpeed`（毫秒）

## 🌍 浏览器兼容性

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📝 使用建议

1. **提前准备**：提前收集好妈妈的美照，挑选最喜欢的几张
2. **真诚祝福**：祝福语写真心话，比华丽的辞藻更动人
3. **配上音乐**：加上妈妈喜欢的歌，氛围直接拉满
4. **分享方式**：把链接发给妈妈，或者当面打开给她一个惊喜
5. **录屏留念**：可以录下网页效果，做成视频永久保存

## 🆘 常见问题

**Q: 为什么音乐播放不了？**
A: 现代浏览器禁止自动播放音频，需要用户点击音乐按钮后才会播放。请确保音频文件路径正确。

**Q: 设置后换台电脑就没了？**
A: 设置保存在浏览器的 localStorage 中，只在当前浏览器有效。如需永久生效，请直接修改代码中的默认值。

**Q: 手机上打开动画有点卡？**
A: 移动端已自动降低粒子数量。如果还是卡顿，可以在 `js/main.js` 中进一步减少 `heartCount` 和 `balloonCount` 的值。

**Q: 可以商用吗？**
A: 本项目完全免费，可随意使用和修改，祝妈妈生日快乐！🎂

---

❤️ 愿这份小小的网页，承载你满满的爱与祝福。
