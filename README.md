# 快速开始

- 下载依赖

```shell
npm install -g yarn

yarn install --registry=https://registry.npm.taobao.org
```

- 启动项目

```shell
yarn run serve
```

# 介绍

项目基于 vue-element-admin
进行开发，部分内容可参考 [vue-element-admin](https://panjiachen.gitee.io/vue-element-admin-site/zh/guide/#%E5%8A%9F%E8%83%BD)

## 目录结构

```
src                               源码目录
|-- api                              所有api接口
|-- assets                           静态资源，images, icons, styles等
|-- components                       公用组件
|-- config                           配置信息
|-- constants                        常量信息，项目所有Enum, 全局常量等
|-- directives                       自定义指令
|-- filters                          过滤器，全局工具
|-- datas                            模拟数据，临时存放
|-- lib                              外部引用的插件存放及修改文件
|-- mock                             模拟接口，临时存放
|-- plugins                          插件，全局使用
|-- router                           路由，统一管理
|-- store                            vuex, 统一管理
|-- themes                           自定义样式主题
|-- views                            视图目录
|   |-- role                             role模块名
|   |-- |-- role-list.vue                    role列表页面
|   |-- |-- role-add.vue                     role新建页面
|   |-- |-- role-update.vue                  role更新页面
|   |-- |-- index.less                      role模块样式
|   |-- |-- components                      role模块通用组件文件夹
|   |-- employee                         employee模块
```

## 技术选型

- **vue** - https://cn.vuejs.org/
- **vue-router** - https://router.vuejs.org/zh/
- **vuex** - https://vuex.vuejs.org/zh/
- **element-ui** - UI框架，https://element.eleme.cn/#/zh-CN
- **vxe-table** - 当需要在table中实现较复杂功能时，可以考虑该组件，https://xuliangzhan_admin.gitee.io/vxe-table/#/table/start/install
- **echarts** - 报表工具，https://echarts.apache.org/zh/index.html
- **vue-echarts** - 在 vue 中使用 echarts，https://github.com/ecomfe/vue-echarts/blob/HEAD/README.zh-Hans.md
- **dayjs** - 操作日期和时间工具包，https://dayjs.fenxianglu.cn/
- **lodash** - 实用工具库，https://www.lodashjs.com/
- **mockjs** - 提供无后端时前端单独测试，拦截请求，返回模拟数据，http://mockjs.com/
- **enquire.js** - 响应css媒体查询的轻量级javascript库，https://wicky.nillia.ms/enquire.js/
- **screenfull** - 便捷的全屏工具包，https://github.com/sindresorhus/screenfull
- **sockjs-client** - SocketJS客户端
- **stompjs** - stomp前端工具，实现 websocket 工具
- **dataV** - 用于构建大屏（全屏）数据展示页面，http://datav.jiaminghi.com/guide/
- **FontAwesome** - 矢量图标库，http://www.fontawesome.com.cn/

## IDEA 配置

在开发之前，先指定格式化方式，当不满足 eslint 要求的时，格式化 (Ctrl+Alt+L) 时可以自动修复，从而事半功倍。

设置路径：

`Settings`  -  `Languages & Frameworks`  -  `JavaScript`  -  `Prettier`

下拉选择 `Prettier package` ，正常会有一个选项，指向项目 node_modules\prettier 目录，选中该选项

再选中 `On 'Reformat Code' action` 和 `On save` 两个选项，即可保证在格式化代码和保存时，可以按照指定要求

# 编程规约

## 命名规范

### 项目命名

全部采用小写，以中划线分隔

### 目录命名

全部采用小写方式，以中划线分割，有复数结构时，要采用复数命名法，缩写不用复数

### JS、CSS、SCSS、HTML、PNG 文件命名

全部采用小写方式，以中划线分隔

## HTML / Vue Template 规范

### 缩进

缩进使用 2 个空格（一个tab），嵌套的节点应该缩进

## CSS 规范

### 命名

- 类名使用小写字母，以中划线分隔
- id 采用驼峰式命名
- scss 中的变量、函数、混合、placeholder 采用驼峰式命名

### 选择器

css 选择器中避免使用标签名，从结构、表现、行为分离的原则来看，应该尽量避免 css 中出现 HTML 标签，并且在 CSS 选择器中出现标签名会存在潜在的问题。

## Javascript 规范

### 命名

- 变量及函数命名采用小写驼峰命名，均不能以下划线等符号开始或结束

函数方法常用的动词


| **单词**   | 描述 | **单词**     | 描述   | **单词**   | 描述 | **单词**      | 描述 | **单词**    | 描述 | **单词**     | 描述      |
| ------------ | ------ | -------------- | -------- | ------------ | ------ | --------------- | ------ | ------------- | ------ | -------------- | ----------- |
| `get`      | 获取 | `set`        | 设置   | `add`      | 增加 | `remove`      | 删除 | `create`    | 创建 | `destory`    | 移除/销毁 |
| `inject`   | 注入 | `extract`    | 提取   | `start`    | 启动 | `stop`        | 停止 | `begin`     | 开始 | `end`        | 结束      |
| `open`     | 打开 | `close`      | 关闭   | `backup`   | 备份 | `restore`     | 恢复 | `bind`      | 绑定 | `separate`   | 分离      |
| `read`     | 读取 | `write`      | 写入   | `import`   | 导入 | `export`      | 导出 | `view`      | 查看 | `browse`     | 浏览      |
| `load`     | 载入 | `save`       | 保存   | `split`    | 分割 | `merge`       | 合并 | `edit`      | 编辑 | `modify`     | 修改      |
| `select`   | 选取 | `mark`       | 标记   | `clean`    | 清理 | `clear`       | 清除 | `launch`    | 启动 | `run`        | 运行      |
| `copy`     | 复制 | `paste`      | 粘贴   | `index`    | 索引 | `sort`        | 排序 | `compile`   | 编译 | `execute`    | 执行      |
| `undo`     | 撤销 | `redo`       | 重做   | `find`     | 查找 | `search`      | 搜索 | `debug`     | 调试 | `trace`      | 跟踪      |
| `insert`   | 插入 | `delete`     | 移除   | `increase` | 增加 | `decrease`    | 减少 | `observe`   | 观察 | `listen`     | 监听      |
| `add`      | 加入 | `append`     | 添加   | `play`     | 播放 | `pause`       | 暂停 | `build`     | 构建 | `publish`    | 发布      |
| `input`    | 输入 | `output`     | 输出   | `parse`    | 解析 | `emit`        | 生成 | `update`    | 更新 | `revert`     | 复原      |
| `encode`   | 编码 | `decode`     | 解码   | `connect`  | 连接 | `disconnect`  | 断开 | `lock`      | 锁定 | `unlock`     | 解锁      |
| `encrypt`  | 加密 | `decrypt`    | 解密   | `send`     | 发送 | `receive`     | 接收 | `check out` | 签出 | `check in`   | 签入      |
| `compress` | 压缩 | `decompress` | 解压缩 | `download` | 下载 | `upload`      | 上传 | `submit`    | 提交 | `commit`     | 交付      |
| `pack`     | 打包 | `unpack`     | 解包   | `refresh`  | 刷新 | `synchronize` | 同步 | `push`      | 推   | `pull`       | 拉        |
| `expand`   | 展开 | `collapse`   | 折叠   | `start`    | 开始 | `finish`      | 完成 | `abort`     | 放弃 | `quit`       | 离开      |
| `begin`    | 起始 | `end`        | 结束   | `enter`    | 进入 | `exit`        | 退出 | `obsolete`  | 废弃 | `depreciate` | 废旧      |
| `collect`  | 收集 | `aggregate`  | 聚集   | `attach`   | 附着 | `detach`      | 脱离 |             |      |              |           |

### 优先使用 ES6,7

优先使用 ES6,7 中新增的语法糖和函数，比如箭头函数、await/async，解构，let，for...of 等等

### undefined 判断

不要直接使用 undefined 进行变量判断，使用 typeof 和 字符串 'undefined' 对变量进行判断

> 正例：
>
> ```javascript
> if (typeof person === 'undefined') {
>
> }
> ```
>
> 反例：
>
> ```javascript
> if (person === undefined) {
>
> ```

### 条件判断

条件判断能使用三目运算符和逻辑运算符来解决的，就不要使用条件判断，但是谨记不要写太长的三目运算符。如果超过 3 层，请抽成函数，并写清楚注释。

## Vue 规范

Vue 规范以 [Vue官方规范](https://cn.vuejs.org/v2/style-guide/) 中的 A 规范为基础，在其基础进行项目开发。

### 组件规范

- 组件名应该始终是多个单词组成，且命名规范为首字母大写加驼峰命名，这样做可以避免跟现有的以及未来的 HTML 元素相冲突，因为所有的 HTML 元素名称都是单个单词的。
- 组件文件名应该为小写字母，以中划线分隔的形式命名
- 基础组件文件名以 base 开头，使用完整单词而不是缩写。
- 和父组件紧密耦合的子组件应该以父组件名作为前缀命名。
- Prop 定义

  - 必须使用 camelCase 驼峰命名
  - 必须指定类型
  - 必须加上注释，表明其含义
  - 必须加上 required 或者 default，两者二选其一
  - 如果有业务需要，必须加上 validator 验证

  > 正例：
  >
  > ```javascript
  > props: {
  >     // 组件状态，用于控制组件的颜色
  >     status: {
  >         type: String,
  >         required: true,
  >         validator: function (value) {
  >           return ['succ', 'info', 'error'].indexOf(value) !== -1
  >         }
  >     },
  >     // 用户级别
  >     userLevel: {
  >       type: String,
  >       required: true
  >     } 
  > }
  > ```
  >

### 不宜使用复杂的表达式

组件模板应该只包含简单的表达式，复杂的表达式则应该重构为计算属性或者方法

### 必须为 v-for 设置键值 key

### v-show 与 v-if 选择

如果运行时，需要非常频繁地切换，使用 v-show；如果在运行时，条件很少变化，使用 v-if

### script 标签内部结构顺序

`components` > `props` > `data` > `computed` > `watch` > `filter` > 生命周期钩子函数 > methods

### Vue Router 规范

#### 页面调整数据传递使用路由函数

#### 使用路由懒加载（延迟加载）机制

```javascript
{
    path: '/uploadAttachment',
    name: 'uploadAttachment',
    meta: { title: '上传附件' },
    component: () => import('@/view/components/uploadAttachment/index.vue')
}
```

#### router 中的命名规范

path、childrenPoints 命名规范采用字母小写，短中线分隔的方式（尽量与 vue 文件的目录结构保持一致，这样很方便找到对应的文件）

name 采用首字母大写，驼峰命名的方式，和 component 组件名保持一致。

path 除了命名规范外，必须以 / 开头，即使是 children 里的 path 也要以 / 开头。（为了方便在router配置文件中根据路径快速定位到页面）
