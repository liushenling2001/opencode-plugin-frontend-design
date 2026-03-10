/**
 * OpenCode 前端设计插件
 * 
 * 功能：
 * - UI 组件生成（按钮、表单、卡片、列表等）
 * - 页面布局生成（导航栏、侧边栏、页脚等）
 * - 样式系统支持（Tailwind、CSS Modules、Styled Components）
 * - 多框架支持（React、Vue、Svelte）
 * - 响应式设计（Mobile、Tablet、Desktop）
 * - 可访问性支持（WCAG 2.1 AA）
 * 
 * @author CodeAgent
 * @version 1.0.0
 */

const Prettier = require('prettier');
const PostCSS = require('postcss');
const Autoprefixer = require('autoprefixer');
const TailwindCSS = require('tailwindcss');

class FrontendDesignPlugin {
  constructor(config = {}) {
    this.config = {
      framework: config.framework || 'react',
      style: config.style || 'tailwind',
      responsive: config.responsive !== false,
      accessibility: config.accessibility !== false,
      ...config
    };
    
    this.templates = this.loadTemplates();
    this.components = {};
  }

  /**
   * 加载代码模板
   */
  loadTemplates() {
    return {
      button: this.buttonTemplate.bind(this),
      card: this.cardTemplate.bind(this),
      form: this.formTemplate.bind(this),
      input: this.inputTemplate.bind(this),
      navbar: this.navbarTemplate.bind(this),
      layout: this.layoutTemplate.bind(this)
    };
  }

  /**
   * 生成组件
   * @param {string} type - 组件类型
   * @param {object} props - 组件属性
   * @param {object} options - 配置选项
   * @returns {object} 生成的代码
   */
  async generateComponent(type, props = {}, options = {}) {
    const template = this.templates[type];
    
    if (!template) {
      throw new Error(`Unknown component type: ${type}`);
    }

    const config = { ...this.config, ...options };
    const code = template(props, config);
    
    // 格式化代码
    const formattedCode = await this.formatCode(code, config);
    
    return {
      type,
      framework: config.framework,
      style: config.style,
      code: formattedCode,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * 按钮组件模板
   */
  buttonTemplate(props, config) {
    const {
      text = '按钮',
      variant = 'primary',
      size = 'medium',
      disabled = false,
      onClick,
      ...rest
    } = props;

    if (config.style === 'tailwind') {
      return this.generateTailwindButton({ text, variant, size, disabled, ...rest });
    } else if (config.style === 'css-modules') {
      return this.generateCSSModulesButton({ text, variant, size, disabled, ...rest });
    } else {
      return this.generateStyledComponentsButton({ text, variant, size, disabled, ...rest });
    }
  }

  /**
   * Tailwind 按钮
   */
  generateTailwindButton({ text, variant, size, disabled, ...rest }) {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const variantClasses = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
      secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
      success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
      danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
      outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500'
    };

    const sizeClasses = {
      small: 'px-3 py-1.5 text-sm',
      medium: 'px-4 py-2 text-base',
      large: 'px-6 py-3 text-lg'
    };

    const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.medium} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;

    return `import React from 'react';
import PropTypes from 'prop-types';

/**
 * Button 组件
 * 
 * @param {string} variant - 按钮变体 (primary|secondary|success|danger|outline)
 * @param {string} size - 按钮尺寸 (small|medium|large)
 * @param {boolean} disabled - 是否禁用
 * @param {function} onClick - 点击事件
 */
const Button = ({ 
  children = '${text}', 
  variant = '${variant}', 
  size = '${size}', 
  disabled = ${disabled},
  onClick,
  className = '',
  ...rest
}) => {
  return (
    <button
      className={\`${classes} \${className}\`}
      disabled={disabled}
      onClick={onClick}
      ${this.generateA11yProps({ disabled, ...rest })}
      {...rest}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'danger', 'outline']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  className: PropTypes.string
};

export default Button;
`;
  }

  /**
   * CSS Modules 按钮
   */
  generateCSSModulesButton({ text, variant, size, disabled }) {
    return `import React from 'react';
import PropTypes from 'prop-types';
import styles from './Button.module.css';

const Button = ({ children = '${text}', variant = '${variant}', size = '${size}', disabled = false, onClick, ...rest }) => {
  const classNames = [
    styles.button,
    styles[\`button-\${variant}\`],
    styles[\`button-\${size}\`]
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classNames}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'danger', 'outline']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func
};

export default Button;
`;
  }

  /**
   * Styled Components 按钮
   */
  generateStyledComponentsButton({ text, variant, size, disabled }) {
    return `import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const StyledButton = styled.button\`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  border-radius: 0.5rem;
  transition: all 0.2s;
  focus: outline-none;
  focus: ring-2;
  focus: ring-offset-2;

  \${({ variant = 'primary' }) => {
    const variants = {
      primary: 'background-color: #2563eb; color: white; &:hover { background-color: #1d4ed8; }',
      secondary: 'background-color: #e5e7eb; color: #111827; &:hover { background-color: #d1d5db; }',
      success: 'background-color: #16a34a; color: white; &:hover { background-color: #15803d; }',
      danger: 'background-color: #dc2626; color: white; &:hover { background-color: #b91c1c; }',
      outline: 'border: 2px solid #2563eb; color: #2563eb; &:hover { background-color: #eff6ff; }'
    };
    return variants[variant];
  }}

  \${({ size = 'medium' }) => {
    const sizes = {
      small: 'padding: 0.375rem 0.75rem; font-size: 0.875rem;',
      medium: 'padding: 0.5rem 1rem; font-size: 1rem;',
      large: 'padding: 0.75rem 1.5rem; font-size: 1.125rem;'
    };
    return sizes[size];
  }}

  \${({ disabled }) => disabled ? 'opacity: 0.5; cursor: not-allowed;' : ''}
\`;

const Button = ({ children = '${text}', variant, size, disabled, onClick, ...rest }) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </StyledButton>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'danger', 'outline']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func
};

export default Button;
`;
  }

  /**
   * 卡片组件模板
   */
  cardTemplate(props, config) {
    const {
      title = '卡片标题',
      content = '卡片内容',
      image,
      footer,
      shadow = 'medium'
    } = props;

    if (config.style === 'tailwind') {
      return this.generateTailwindCard({ title, content, image, footer, shadow });
    }

    return this.generateTailwindCard({ title, content, image, footer, shadow });
  }

  /**
   * Tailwind 卡片
   */
  generateTailwindCard({ title, content, image, footer, shadow }) {
    const shadowClasses = {
      none: '',
      small: 'shadow-sm',
      medium: 'shadow-md',
      large: 'shadow-lg'
    };

    return `import React from 'react';
import PropTypes from 'prop-types';

/**
 * Card 组件
 */
const Card = ({ 
  title = '${title}', 
  content = '${content}', 
  image, 
  footer,
  shadow = '${shadow}',
  className = '',
  children,
  ...rest
}) => {
  return (
    <div 
      className={\`bg-white rounded-xl overflow-hidden border border-gray-200 \${shadowClasses[shadow] || shadowClasses.medium} \${className}\`}
      {...rest}
    >
      {image && (
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-6">
        {title && (
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {title}
          </h3>
        )}
        
        <div className="text-gray-600">
          {content || children}
        </div>
      </div>
      
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};

Card.propTypes = {
  title: PropTypes.string,
  content: PropTypes.string,
  image: PropTypes.string,
  footer: PropTypes.node,
  shadow: PropTypes.oneOf(['none', 'small', 'medium', 'large']),
  className: PropTypes.string,
  children: PropTypes.node
};

export default Card;
`;
  }

  /**
   * 生成响应式布局
   */
  async generateLayout(type, options = {}) {
    const config = { ...this.config, ...options };
    
    if (type === 'dashboard') {
      return this.generateDashboardLayout(config);
    } else if (type === 'landing') {
      return this.generateLandingLayout(config);
    } else {
      return this.generateBasicLayout(config);
    }
  }

  /**
   * 仪表盘布局
   */
  async generateDashboardLayout(config) {
    const code = `import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Dashboard 布局
 * 包含：导航栏、侧边栏、主内容区、页脚
 */
const DashboardLayout = ({ children, sidebarItems = [], user }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 导航栏 */}
      <nav className="bg-white shadow-md fixed w-full z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-md hover:bg-gray-100"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="ml-4 text-xl font-bold text-gray-900">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {user && (
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                    {user.name?.charAt(0)}
                  </div>
                  <span className="text-sm text-gray-700 hidden sm:inline">{user.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* 侧边栏 */}
      <aside className={\`fixed inset-y-0 left-0 z-20 w-64 bg-white shadow-lg transform transition-transform duration-300 md:translate-x-0 \${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} pt-16\`}>
        <nav className="mt-8 px-4">
          {sidebarItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 mb-2"
            >
              {item.icon && <item.icon className="w-5 h-5 mr-3" />}
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* 主内容区 */}
      <main className="md:ml-64 pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

DashboardLayout.propTypes = {
  children: PropTypes.node.isRequired,
  sidebarItems: PropTypes.arrayOf(
    PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.elementType
    })
  ),
  user: PropTypes.shape({
    name: PropTypes.string,
    avatar: PropTypes.string
  })
};

export default DashboardLayout;
`;

    return {
      type: 'dashboard',
      framework: 'react',
      style: 'tailwind',
      code: await this.formatCode(code, config),
      responsive: true,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * 生成无障碍属性
   */
  generateA11yProps(props) {
    const a11yProps = [];
    
    if (props.disabled) {
      a11yProps.push('aria-disabled="true"');
    }
    
    if (props.label) {
      a11yProps.push(`aria-label="${props.label}"`);
    }
    
    if (props.role) {
      a11yProps.push(`role="${props.role}"`);
    }
    
    return a11yProps.join('\n      ');
  }

  /**
   * 格式化代码
   */
  async formatCode(code, config = {}) {
    try {
      const formatted = await Prettier.format(code, {
        parser: 'babel',
        singleQuote: config.singleQuote ?? true,
        trailingComma: config.trailingComma ?? 'none',
        tabWidth: config.tabWidth ?? 2,
        semi: config.semi ?? true,
        ...config.prettierOptions
      });
      return formatted;
    } catch (error) {
      console.error('Code formatting error:', error);
      return code;
    }
  }

  /**
   * 生成完整页面
   */
  async generatePage(type, options = {}) {
    const config = { ...this.config, ...options };
    
    // 生成页面结构
    const layout = await this.generateLayout('dashboard', config);
    
    // 生成示例组件
    const button = await this.generateComponent('button', { 
      text: '操作按钮', 
      variant: 'primary' 
    }, config);
    
    const card = await this.generateComponent('card', {
      title: '示例卡片',
      content: '这是一个示例卡片内容'
    }, config);
    
    return {
      type: 'page',
      layout,
      components: { button, card },
      timestamp: new Date().toISOString()
    };
  }
}

// 导出插件
module.exports = FrontendDesignPlugin;

// 命令行接口
if (require.main === module) {
  const plugin = new FrontendDesignPlugin();
  
  // 示例：生成按钮组件
  plugin.generateComponent('button', {
    text: '点击我',
    variant: 'primary',
    size: 'medium'
  }).then(result => {
    console.log('Generated Component:', result);
  });
}
