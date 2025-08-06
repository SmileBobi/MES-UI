module.exports = {
  root: true,
  env: {
    browser: true,
    node: true
  },
  extends: [
    "plugin:vue/essential",
    "eslint:recommended"
  ],
  rules: {
    // 代码行的最大长度
    "vue/max-len": [
      0,
      {
        code: 160,
        template: 160,
        comments: 160
      }
    ],
    'vue/no-v-html': [0, 'never'],  // 禁止使用v-html
    'vue/component-name-in-template-casing': [0, 'kebab-case' | 'PascalCase'],    // vue模块命名
    'vue/name-property-casing': [0, 'PascalCase' | 'kebab-case'],
    'vue/require-default-prop': 0,
    'vue/component-tags-order': [
      0,
      {
        order: ['template', 'script', 'style']
      }
    ],
    'vue/html-self-closing': [
      0,
      {
        html: {
          void: 'any',
          normal: 'any',
          component: 'any'
        },
        svg: 'any',
        math: 'any'
      }
    ],
    'vue/script-indent': [
      0, 4,
      {
        baseIndent: 0,
        switchCase: 0,
        ignores: []
      }
    ],
    'vue/html-indent': [
      0, 4,
      {
        attribute: 1,
        baseIndent: 1,
        closeBracket: 0,
        alignAttributesVertically: true,
        ignores: []
      }
    ],
    "no-debugger": process.env.NODE_ENV === 'production' ? 'error' : 'off',
    "no-const-assign": 2,   // 禁止修改const声明的变量
    "no-var": 2,    // 禁用var，用let和const代替
    "camelcase": 2, // 强制驼峰法命名
    "eqeqeq": 1,    // 要求使用 === 和 !== 代替 == 和 != 操作符
    "no-eq-null": 2,    // 禁止对 null 使用 == 或 != 运算符
    "no-sequences": 0  // 禁用逗号操作符
  },
  globals: {
    Vue: true
  },
  plugins: ['vue'],
  parserOptions: {
    parser: 'babel-eslint',
    sourceType: "module"
  }
}
