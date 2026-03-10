# OpenCode 前端设计插件

> 为 OpenCode 添加强大的前端 UI 组件生成能力

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)]()
[![License](https://img.shields.io/badge/license-MIT-green.svg)]()

## 📖 简介

OpenCode 前端设计插件是一个专为 OpenCode 设计的 UI 组件生成工具，支持：

- ✅ **多种组件类型** - 按钮、卡片、表单、导航栏、布局等
- ✅ **多种样式系统** - Tailwind CSS、CSS Modules、Styled Components
- ✅ **多框架支持** - React、Vue、Svelte（持续扩展）
- ✅ **响应式设计** - 自动适配 Mobile、Tablet、Desktop
- ✅ **无障碍支持** - 符合 WCAG 2.1 AA 标准
- ✅ **代码格式化** - 集成 Prettier，输出高质量代码

## 🚀 快速开始

### 安装

```bash
# 克隆插件
git clone https://github.com/your-org/opencode-plugin-frontend-design.git

# 进入目录
cd opencode-plugin-frontend-design

# 安装依赖
npm install
```

### 基本使用

#### 方式一：Node.js API

```javascript
const FrontendDesignPlugin = require('./src/index.js');

// 创建插件实例
const plugin = new FrontendDesignPlugin({
  framework: 'react',
  style: 'tailwind',
  responsive: true,
  accessibility: true
});

// 生成按钮组件
const button = await plugin.generateComponent('button', {
  text: '点击我',
  variant: 'primary',
  size: 'medium'
});

console.log(button.code);
```

#### 方式二：命令行

```bash
# 生成按钮组件
node src/index.js --component button --text "点击我" --variant primary

# 生成卡片组件
node src/index.js --component card --title "卡片标题" --content "卡片内容"

# 生成仪表盘布局
node src/index.js --layout dashboard
```

#### 方式三：OpenCode 集成

```javascript
// 在 OpenCode 配置中引入插件
const opencode = require('opencode');
const FrontendDesignPlugin = require('opencode-plugin-frontend-design');

opencode.use(new FrontendDesignPlugin({
  framework: 'react',
  style: 'tailwind'
}));

// 使用 OpenCode 生成组件
const result = await opencode.generate('创建一个登录表单', {
  plugin: 'frontend-design'
});
```

## 📦 支持的组件

### 基础组件

| 组件 | 描述 | 示例 |
|------|------|------|
| `button` | 按钮 | 主要、次要、成功、危险、轮廓 |
| `card` | 卡片 | 带标题、内容、图片、页脚 |
| `input` | 输入框 | 文本、邮箱、密码、数字 |
| `form` | 表单 | 登录、注册、联系 |

### 布局组件

| 组件 | 描述 | 示例 |
|------|------|------|
| `navbar` | 导航栏 | 顶部导航、响应式 |
| `sidebar` | 侧边栏 | 可折叠、多级菜单 |
| `layout` | 页面布局 | 仪表盘、落地页、基础布局 |

## 🎨 配置选项

### 全局配置

```javascript
const plugin = new FrontendDesignPlugin({
  // 前端框架
  framework: 'react',  // react | vue | svelte
  
  // 样式系统
  style: 'tailwind',  // tailwind | css-modules | styled-components
  
  // 响应式设计
  responsive: true,
  
  // 无障碍支持
  accessibility: true,
  
  // Prettier 配置
  prettierOptions: {
    singleQuote: true,
    trailingComma: 'none',
    tabWidth: 2,
    semi: true
  }
});
```

### 组件配置

```javascript
// 按钮组件配置
await plugin.generateComponent('button', {
  text: '点击我',        // 按钮文本
  variant: 'primary',   // primary | secondary | success | danger | outline
  size: 'medium',       // small | medium | large
  disabled: false,      // 是否禁用
  onClick: handleClick  // 点击事件
}, {
  // 覆盖全局配置
  style: 'styled-components'
});

// 卡片组件配置
await plugin.generateComponent('card', {
  title: '卡片标题',
  content: '卡片内容',
  image: 'https://example.com/image.jpg',
  footer: '页脚内容',
  shadow: 'medium'      // none | small | medium | large
});
```

## 📝 使用示例

### 示例 1：生成登录表单

```javascript
const plugin = new FrontendDesignPlugin();

// 生成登录页面
const loginPage = await plugin.generatePage('login', {
  title: '用户登录',
  fields: [
    { name: 'email', type: 'email', label: '邮箱' },
    { name: 'password', type: 'password', label: '密码' }
  ],
  submitText: '登录'
});

console.log(loginPage.code);
```

### 示例 2：生成仪表盘布局

```javascript
// 生成仪表盘布局
const dashboard = await plugin.generateLayout('dashboard', {
  sidebarItems: [
    { href: '/dashboard', label: '仪表盘', icon: DashboardIcon },
    { href: '/users', label: '用户管理', icon: UsersIcon },
    { href: '/settings', label: '设置', icon: SettingsIcon }
  ],
  user: {
    name: '张三',
    avatar: 'https://example.com/avatar.jpg'
  }
});

console.log(dashboard.code);
```

### 示例 3：批量生成组件

```javascript
// 批量生成多个组件
const components = await Promise.all([
  plugin.generateComponent('button', { text: '提交', variant: 'primary' }),
  plugin.generateComponent('button', { text: '取消', variant: 'secondary' }),
  plugin.generateComponent('card', { title: '信息卡', content: '内容' })
]);

// 导出所有组件
components.forEach(comp => {
  console.log(`\n=== ${comp.type} ===`);
  console.log(comp.code);
});
```

## 🔧 API 文档

### 类方法

#### `constructor(config)`

创建插件实例。

**参数：**
- `config {Object}` - 配置选项
  - `framework {String}` - 前端框架
  - `style {String}` - 样式系统
  - `responsive {Boolean}` - 是否启用响应式
  - `accessibility {Boolean}` - 是否启用无障碍支持

#### `generateComponent(type, props, options)`

生成单个组件。

**参数：**
- `type {String}` - 组件类型
- `props {Object}` - 组件属性
- `options {Object}` - 配置选项

**返回：** `Promise<Object>` - 生成的组件代码

#### `generateLayout(type, options)`

生成页面布局。

**参数：**
- `type {String}` - 布局类型（dashboard | landing | basic）
- `options {Object}` - 配置选项

**返回：** `Promise<Object>` - 生成的布局代码

#### `generatePage(type, options)`

生成完整页面。

**参数：**
- `type {String}` - 页面类型
- `options {Object}` - 配置选项

**返回：** `Promise<Object>` - 包含布局和组件的页面对象

## 🧪 测试

```bash
# 运行测试
npm test

# 运行特定测试
npm test -- --testNamePattern="button"

# 生成测试覆盖率报告
npm test -- --coverage
```

## 📚 扩展开发

### 添加新组件

1. 在 `src/index.js` 中添加模板方法：

```javascript
// 添加新组件模板
loadTemplates() {
  return {
    ...this.templates,
    newComponent: this.newComponentTemplate.bind(this)
  };
}

// 实现模板方法
newComponentTemplate(props, config) {
  // 生成组件代码
  return `...`;
}
```

2. 添加对应的样式变体（可选）：

```javascript
generateTailwindNewComponent(props) {
  // Tailwind 版本
}

generateCSSModulesNewComponent(props) {
  // CSS Modules 版本
}
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 开发流程

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📝 更新日志

详见 [CHANGELOG.md](./CHANGELOG.md)

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE)

## 👥 作者

- **CodeAgent** - 初始开发

## 🙏 致谢

- OpenCode 团队
- Tailwind CSS 团队
- React 团队
- 所有贡献者

---

**Happy Coding! 🎉**
