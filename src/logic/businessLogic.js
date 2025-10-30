//Данные игрока
let userData = {
    login: "",
    password: "",
    logined: false,
    model: []
}

//Подгружаем данные
export function init() {
    userData.login = localStorage.getItem('login');
    userData.password = localStorage.getItem('password');
    userData.logined = localStorage.getItem('logined');
    userData.model = JSON.parse(localStorage.getItem('model'))||[];
}

//Получаем модель
export function getModel(callback) {
    loadData('/data/user/' + userData.login + '/model.json', (data) => {
        if (data) {
            userData.model = data;
            localStorage.setItem('model', JSON.stringify(data));
            callback(JSON.stringify(data));
        }
    });
    return userData.model;
}

//Проверяем авторизацию в приложении
export function isAuthorized() {
    return userData.logined === 'succes';
}

//Отмена авторизации
export function unauthorization() {
    userData.logined = false;
    localStorage.setItem('logined', '');
}

//Авторизация
export function authorization(callback) {

    const login = localStorage.getItem('login');
    const password = localStorage.getItem('password');

    userData.login = login;
    userData.password = password;

    loadData('/data/user/' + userData.login + '/auth.json', (data) => {
        if (data) {
            if (login === data.login) {
                if (password === data.password) {
                    localStorage.setItem('logined', 'succes');
                    userData.logined = 'succes';
                }
            }

        }
        callback();
    });
}

//Для отправки запросов на сервер
function loadData(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.responseType = 'json';

    // При получении данных вызываем колбэк
    xhr.addEventListener('load', event => {
        callback(event.currentTarget.response);
    });

    xhr.send();
}
