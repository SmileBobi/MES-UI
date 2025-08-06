/**
 * 代码规范
 * 文档：https://prettier.io/docs/en/options.html
 */

module.exports = {
  // 一行最长字符数，超过换行
  printWidth: 80,
  // 缩进字节数
  tabWidth: 2,
  // 缩进是否使用tab，否则使用空格缩进
  useTabs: false,
  // 句尾添加分号
  semi: false,
  // 使用单引号代替双引号
  singleQuote: true,
  // object对象中key值是否加引号[ as-needed只有在需求要的情况下加引号，consistent是有一个需要引号就统一加，preserve是保留用户输入的引号 ]
  quoteProps: 'as-needed',
  // 是否使用尾逗号，有三个可选值 none/es5/all
  trailingComma: 'none',
  // object对象里面的key和value值和括号间的空格
  bracketSpacing: true,
  // 箭头函数单个参数的情况是否省略括号，可选项 always/avoid , 默认 always - 总是带括号
  arrowParens: 'always',
  // html中的空格敏感性
  htmlWhitespaceSensitivity: 'ignore',
  // vue script 和 style 标签中是否缩进
  vueIndentScriptAndStyle: true,
  // 行尾换行符
  endOfLine: 'lf'
}
