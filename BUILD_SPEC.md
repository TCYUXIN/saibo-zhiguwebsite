# 赛博智谷官网 - Claude Code 构建指令

## 项目路径
~/Projects/saibo-zhigu-website/

## 整体要求
- 纯静态 HTML + Tailwind CSS（CDN: https://cdn.tailwindcss.com）+ 少量 JS
- 中英双语（默认中文，右上角语言切换按钮）
- 全响应式（桌面 + 平板 + 手机）
- 深空蓝 + 青色点缀的硅谷 SaaS 风格
- 多页站点，所有页面共享导航栏和页脚

## 设计规范

### 配色
- 背景深色：`#0A1628` / `#0F1B33`
- 卡片/区块背景：`#1A2744` / `#1E2D4A`
- 主点缀色（青色）：`#00D4AA` / `#0891B2`
- 文字主色：`#F8FAFC`
- 文字次要：`#94A3B8`
- 边框/分割线：`#1E3A5F` / `#2D4A7A`
- 白色区块（如有）：`#FFFFFF`，文字用 `#0F172A`

### 字体
- 中文：系统默认（PingFang / Noto Sans SC）
- 英文：Inter（Google Fonts）
- CSS: @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

### 排版
- 大留白，section 上下间距至少 py-24
- 大标题 text-5xl/text-6xl，加粗
- 卡片圆角 rounded-2xl
- 微妙的玻璃态效果（backdrop-blur + 半透明背景）

### 通用组件
- 导航栏：固定顶部，半透明毛玻璃效果，包含所有页面链接 + 语言切换
- 页脚：深色背景，联系方式、社交媒体图标（占位符）、版权信息
- 按钮：青色渐变背景，hover 效果
- 数字徽章：大号数字 + 说明文字，可滚动触发动画（从0数到目标值）
- 三栏卡片布局用于生态资源展示

## 页面列表

### 1. index.html - 首页
内容（从上到下）：
1. **Hero 区**：全屏高度，背景为深空蓝渐变 + 网格线装饰。大标题"一人即军团 · 智造即未来"，副标题"AI 机器人 × 一人公司 × 全链孵化"，CTA 按钮"加入赛博智谷"。下方三个数字徽章：100（金融机构）、100（上市公司）、100（博士导师）
2. **生态资源板块**：标题"你不需要单打独斗"，三个卡片（金融机构/上市公司/博士导师）+ 上海交大产学研合作徽章
3. **孵化空间板块**：左右图文布局，展示办公区、原型工坊、实验区，配占位图（可用 https://placehold.co/ 或 colored divs）
4. **校园 × 产学研板块**：交大合作场景 + 学生计划说明
5. **学生创业板块**：一人公司计划招募，CTA "我要创业"
6. **科技生态板块**：合作伙伴Logo墙（占位方格），技术栈标签
7. **标杆案例预告**：煎饼机器人缩略卡片
8. **底部CTA**：大标题"开始你的机器人创业之旅" + CTA 按钮
9. **页脚**

### 2. ecosystem.html - 生态资源
- 三个100独立展开，每个带 icon 和详细说明
- 交大产学研合作专区（证书/合作照片占位）
- 合作流程说明

### 3. cases.html - 标杆案例
- 煎饼机器人旗舰案例
- 项目介绍、BOM 表（成本拆解表格）、技术栈一览
- 3D 渲染图占位
- 进展时间线

### 4. space.html - 场地空间
- 孵化中心场景图片（占位图）
- 各功能区说明卡片：办公区、原型工坊、电子实验室、会议室、休闲区
- 空间平面图占位

### 5. philosophy.html - 理念
- 一人公司时代来临
- AI + 机器人浪潮
- 赛博智谷的孵化方法论
- 校园创业支持计划详情

### 6. blog.html - 动态
- 博客列表卡片布局
- 初期可放2-3篇示例文章占位
- 分类标签

### 7. join.html - 加入我们
- 入驻申请表单（姓名、邮箱、项目简介、需求）
- 导师合作申请
- 投资合作联系
- 联系方式

## 导航栏
固定顶部毛玻璃效果，链接：
- 首页
- 生态资源
- 标杆案例
- 场地空间
- 理念
- 动态
- 加入我们

右侧：语言切换（中文 / English）

## 语言切换机制
- 每个元素添加 data-cn 和 data-en 属性
- JS 切换类实现中英文显示切换
- 默认显示中文
- 切换状态保存在 localStorage

## 文案（中英文对照）

### Hero
- CN: "一人即军团 · 智造即未来" | EN: "One Person, One Army · Build the Future"
- CN: "AI 机器人 × 一人公司 × 全链孵化" | EN: "AI Robotics × Solo Founders × Full-Stack Incubation"
- CN: "加入赛博智谷" | EN: "Join Cyber Wisdom Valley"

### 生态资源板块标题
- CN: "你不需要单打独斗" | EN: "You Don't Have to Go It Alone"
- CN: "100家金融机构赋能" | EN: "100 Financial Institutions"
- CN: "融资对接 · 供应链金融 · 政策补贴申报辅导" | EN: "Funding · Supply Chain Finance · Policy Advisory"
- CN: "100家上市公司资源合作" | EN: "100 Public Companies"
- CN: "产业落地 · 渠道共享 · 上下游供应链对接" | EN: "Industry Access · Channel Sharing · Supply Chain"
- CN: "100位博士导师" | EN: "100 PhD Mentors"
- CN: "机械 · 电子 · AI算法 · 机器人控制 · 材料科学" | EN: "Mechanics · Electronics · AI · Robotics · Materials"
- CN: "上海交大产学研合作" | EN: "SJTU Academia-Industry Partnership"

### 孵化空间
- CN: "从想法到原型，都在这里完成" | EN: "From Idea to Prototype, All Under One Roof"
- CN: "开放式办公区" | EN: "Open Workspace"
- CN: "原型工坊" | EN: "Prototyping Workshop"
- CN: "电子实验室" | EN: "Electronics Lab"
- CN: "共享会议空间" | EN: "Shared Meeting Spaces"

### 学生创业
- CN: "从实验室到市场" | EN: "From Lab to Market"
- CN: "你的第一个机器人公司，从这里开始" | EN: "Your First Robotics Company Starts Here"
- CN: "无需团队，无需融资 — 让你专注造东西" | EN: "No Team, No Funding Needed — Just Build"
- CN: "我要创业" | EN: "Start My Venture"

### 科技生态
- CN: "强大的产业伙伴网络" | EN: "Strong Industry Partner Network"
- CN: "制造业 · 金融科技 · 人工智能 · 机器人" | EN: "Manufacturing · FinTech · AI · Robotics"

### 标杆案例
- CN: "智能煎饼果子机器人" | EN: "Smart Jianbing Robot"
- CN: "旗舰案例 · 6臂协同 · 全自动无人化" | EN: "Flagship · 6-Arm Coordination · Fully Automated"
- CN: "查看完整案例" | EN: "View Full Case"

### 底部CTA
- CN: "开始你的机器人创业之旅" | EN: "Start Your Robotics Journey"
- CN: "立即入驻" | EN: "Apply Now"
- CN: "联系我们" | EN: "Contact Us"

### 页脚
- CN: "联系方式" | EN: "Contact"
- CN: "地址：上海市松江区赛博智谷基地" | EN: "Address: Shanghai Songjiang Cyber Wisdom Valley Base"
- CN: "© 2026 赛博智谷 版权所有" | EN: "© 2026 Cyber Wisdom Valley. All rights reserved."
- CN: "入驻申请" | EN: "Application"
- CN: "导师合作" | EN: "Mentorship"
- CN: "投资合作" | EN: "Investment"

## 技术要求
1. 所有页面通过导航栏互联
2. 平滑滚动（scroll-behavior: smooth）
3. 数字徽章滚动触发的计数动画
4. 淡入动画（Intersection Observer，元素进入视口时渐入上移）
5. 移动端汉堡菜单
6. 语言切换不影响页面跳转（多页之间语言状态保持一致，用 localStorage）
7. SEO 基础：每个页面有 title 和 meta description
8. 性能：尽量少的依赖，不用框架，纯静态

## 图片占位方案
- 使用 https://placehold.co/ 生成占位图（如 800x600, 400x300）
- 或者用纯色 div + 文字标注，方便后续替换实拍
- 3D 渲染图可以用 3D 风格的 placehold 或 SVG 占位

## 输出要求
- 所有文件放在 ~/Projects/saibo-zhigu-website/ 目录下
- HTML 文件直接放在根目录
- CSS/JS 放在 assets/ 子目录
- 图片占位用外链，不下载
- 完成后 pwd && ls -la 确认文件结构
