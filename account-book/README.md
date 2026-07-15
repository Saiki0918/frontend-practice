# 个人记账本

> 前端三件套（HTML / CSS / JavaScript）综合练习：实现一个简洁的个人记账本页面。

## 功能说明

- **本周收支概览**：展示本周收入、支出和结余
- **记一笔**：选择收支类型、金额、分类、日期、备注后提交
- **本周记录**：展示本周所有收支记录，支持按全部 / 收入 / 支出筛选
- **删除记录**：每条记录可点击删除
- **本周支出图表**：以柱状图形式展示本周每日支出

## 页面截图

![个人记账本](images/account-book-screenshot.png)

## 项目结构

```
account-book/
├── CSS/
│   └── style.css
├── JavaScript/
│   └── app.js
├── images/
│   └── account-book-screenshot.png
└── index.html
```

## 技术栈

- HTML5
- CSS3
- JavaScript（原生，无框架）

## 如何运行

直接在浏览器中打开 `index.html` 即可。

## 学习要点

- DOM 操作与事件绑定
- 使用 localStorage 持久化数据（数据层）
- JS 按职责分层：数据层、逻辑层、视图层、入口层
- CSS Grid / Flexbox 布局
- 简单的数据可视化（柱状图）

