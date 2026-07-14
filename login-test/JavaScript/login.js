document.addEventListener('DOMContentLoaded', function() {
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    const loginBtn = document.getElementById('login-btn');
    function login(e) {
        e.preventDefault();
        const usernameVal = username.value;
        const passwordVal = password.value;
        if(usernameVal === '') {
            alert('输入用户名不能为空');
            return false;
        }
        if(passwordVal === '') {
            alert('输入密码不能为空');
            return false;
        }
        if(passwordVal.length < 6) {
            alert('密码长度不能小于6位');
            return false;
        }
        alert('登录成功');
        username.value = '';
        password.value = '';
        return true;
    }
    loginBtn.addEventListener('click', login);
});
