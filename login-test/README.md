# 登录功能练习

> 前端三件套（HTML / CSS / JavaScript）基础练习：实现一个简单的登录校验页面。

## 功能说明

在登录页输入用户名和密码后点击登录按钮，会按以下规则校验：

1. **用户名为空**时，弹出提示「输入用户名不能为空」，并返回 `false`；
2. **密码为空**时，弹出提示「输入密码不能为空」，并返回 `false`；
3. **密码长度小于 6 位**时，弹出提示「密码长度不能小于6位数」，并返回 `false`；
4. **校验通过**时，弹出提示「登录成功」，并返回 `true`。


## 页面效果

### 1. 用户名为空
![用户名为空](images/login-username-empty.png)

### 2. 密码为空
![密码为空](images/login-password-empty.png)

### 3. 密码长度不足
![密码长度不足](images/login-password-short.png)

### 4. 登录成功
![登录成功](images/login-success.png)

## 项目结构

```
login_test/
├── CSS/
│   └── login.css
├── JavaScript/
│   └── login.js
├── images/
│   ├── login-username-empty.png
│   ├── login-password-empty.png
│   ├── login-password-short.png
│   └── login-success.png
└── login.html
```

## 技术栈

- HTML5
- CSS3
- JavaScript

## 如何运行

直接在浏览器中打开 `login.html` 即可。

## 学习要点

- 使用 `document.getElementById()` 获取输入框的值
- 理解表单校验中 `return false` 与 `return true` 的含义
- 事件监听：`addEventListener('click', ...)`
