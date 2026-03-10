/**
 * FrontendDesignPlugin 测试用例
 */

const FrontendDesignPlugin = require('./src/index.js');

describe('FrontendDesignPlugin', () => {
  let plugin;

  beforeEach(() => {
    plugin = new FrontendDesignPlugin({
      framework: 'react',
      style: 'tailwind'
    });
  });

  describe('generateComponent', () => {
    test('生成按钮组件 - Tailwind', async () => {
      const result = await plugin.generateComponent('button', {
        text: '点击我',
        variant: 'primary',
        size: 'medium'
      });

      expect(result.type).toBe('button');
      expect(result.framework).toBe('react');
      expect(result.style).toBe('tailwind');
      expect(result.code).toContain('Button');
      expect(result.code).toContain('点击我');
      expect(result.code).toContain('bg-blue-600');
    });

    test('生成按钮组件 - 不同变体', async () => {
      const variants = ['primary', 'secondary', 'success', 'danger', 'outline'];
      
      for (const variant of variants) {
        const result = await plugin.generateComponent('button', {
          text: `${variant}按钮`,
          variant
        });

        expect(result.code).toContain(variant);
      }
    });

    test('生成卡片组件', async () => {
      const result = await plugin.generateComponent('card', {
        title: '测试卡片',
        content: '这是测试内容',
        shadow: 'medium'
      });

      expect(result.type).toBe('card');
      expect(result.code).toContain('测试卡片');
      expect(result.code).toContain('shadow-md');
    });

    test('未知组件类型应抛出错误', async () => {
      await expect(plugin.generateComponent('unknown')).rejects.toThrow('Unknown component type');
    });
  });

  describe('generateLayout', () => {
    test('生成仪表盘布局', async () => {
      const result = await plugin.generateLayout('dashboard', {
        sidebarItems: [
          { href: '/dashboard', label: '仪表盘' },
          { href: '/users', label: '用户' }
        ]
      });

      expect(result.type).toBe('dashboard');
      expect(result.code).toContain('DashboardLayout');
      expect(result.code).toContain('sidebar');
      expect(result.responsive).toBe(true);
    });

    test('布局代码包含响应式设计', async () => {
      const result = await plugin.generateLayout('dashboard');

      expect(result.code).toContain('md:hidden');
      expect(result.code).toContain('md:ml-64');
    });
  });

  describe('样式系统支持', () => {
    test('Tailwind 样式', async () => {
      const pluginTailwind = new FrontendDesignPlugin({ style: 'tailwind' });
      const result = await pluginTailwind.generateComponent('button', { text: '按钮' });
      
      expect(result.code).toContain('className');
      expect(result.code).toContain('bg-blue-600');
    });

    test('CSS Modules 样式', async () => {
      const pluginCSS = new FrontendDesignPlugin({ style: 'css-modules' });
      const result = await pluginCSS.generateComponent('button', { text: '按钮' });
      
      expect(result.code).toContain('styles.button');
      expect(result.code).toContain('Button.module.css');
    });

    test('Styled Components 样式', async () => {
      const pluginStyled = new FrontendDesignPlugin({ style: 'styled-components' });
      const result = await pluginStyled.generateComponent('button', { text: '按钮' });
      
      expect(result.code).toContain('styled.button');
      expect(result.code).toContain('styled-components');
    });
  });

  describe('无障碍支持', () => {
    test('生成无障碍属性', () => {
      const a11yProps = plugin.generateA11yProps({
        disabled: true,
        label: '测试按钮',
        role: 'button'
      });

      expect(a11yProps).toContain('aria-disabled');
      expect(a11yProps).toContain('aria-label');
      expect(a11yProps).toContain('role="button"');
    });

    test('空属性不应生成', () => {
      const a11yProps = plugin.generateA11yProps({});
      expect(a11yProps).toBe('');
    });
  });

  describe('代码格式化', () => {
    test('格式化代码', async () => {
      const unformattedCode = 'const x=1;';
      const formatted = await plugin.formatCode(unformattedCode);
      
      expect(formatted).toContain('const x = 1;');
    });

    test('格式化错误应返回原代码', async () => {
      const invalidCode = 'const x = ;';
      const result = await plugin.formatCode(invalidCode);
      
      expect(result).toBe(invalidCode);
    });
  });

  describe('配置选项', () => {
    test('默认配置', () => {
      const defaultPlugin = new FrontendDesignPlugin();
      
      expect(defaultPlugin.config.framework).toBe('react');
      expect(defaultPlugin.config.style).toBe('tailwind');
      expect(defaultPlugin.config.responsive).toBe(true);
      expect(defaultPlugin.config.accessibility).toBe(true);
    });

    test('自定义配置', () => {
      const customPlugin = new FrontendDesignPlugin({
        framework: 'vue',
        style: 'css-modules',
        responsive: false
      });

      expect(customPlugin.config.framework).toBe('vue');
      expect(customPlugin.config.style).toBe('css-modules');
      expect(customPlugin.config.responsive).toBe(false);
    });
  });
});

// 运行测试
if (require.main === module) {
  console.log('Running tests...');
  
  const plugin = new FrontendDesignPlugin();
  
  // 测试按钮生成
  plugin.generateComponent('button', {
    text: '测试按钮',
    variant: 'primary'
  }).then(result => {
    console.log('✅ Button test passed');
    console.log('Generated code length:', result.code.length);
  }).catch(err => {
    console.error('❌ Button test failed:', err);
  });

  // 测试卡片生成
  plugin.generateComponent('card', {
    title: '测试卡片',
    content: '内容'
  }).then(result => {
    console.log('✅ Card test passed');
  }).catch(err => {
    console.error('❌ Card test failed:', err);
  });

  // 测试布局生成
  plugin.generateLayout('dashboard').then(result => {
    console.log('✅ Layout test passed');
    console.log('Responsive:', result.responsive);
  }).catch(err => {
    console.error('❌ Layout test failed:', err);
  });
}
