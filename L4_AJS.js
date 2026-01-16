const BASE_URL = 'https://jsonplaceholder.typicode.com';


function processPosts(posts) {
    return posts.sort((a, b) => b.title.length - a.title.length);
}


function processComments(comments) {
    return comments.sort((a, b) => a.name.localeCompare(b.name));
}

function processUsers(users) {
    return users.map(({ id, name, username, email, phone }) => ({
        id, name, username, email, phone
    }));
}

function processTodos(todos) {
    return todos.filter(todo => !todo.completed);
}




function requestWithCallback(endpoint, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${BASE_URL}${endpoint}`);
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            try {
                const data = JSON.parse(xhr.responseText);
                callback(null, data);
            } catch (e) {
                callback(e, null);
            }
        } else {
            callback(new Error(`Error: ${xhr.status}`), null);
        }
    };
    
    xhr.onerror = function() {
        callback(new Error('Network Error'), null);
    };
    
    xhr.send();
}


function getPostsCallback() {
    requestWithCallback('/posts', (err, data) => {
        if (err) return console.error(err);
        const result = processPosts(data);
        console.log('1.2 Posts (Callback):', result);
    });
}


function getCommentsCallback() {
    requestWithCallback('/comments', (err, data) => {
        if (err) return console.error(err);
        const result = processComments(data);
        console.log('1.3 Comments (Callback):', result);
    });
}






function requestWithPromise(endpoint) {
    return fetch(`${BASE_URL}${endpoint}`)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return response.json();
        });
}


function getUsersPromise() {
    requestWithPromise('/users')
        .then(data => processUsers(data))
        .then(result => console.log('2.1 Users (Promise):', result))
        .catch(err => console.error('Users Error:', err));
}


function getTodosPromise() {
    requestWithPromise('/todos')
        .then(data => processTodos(data))
        .then(result => console.log('2.2 Todos (Promise):', result))
        .catch(err => console.error('Todos Error:', err));
}





async function fetchDataAsync(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
}


async function getPostsAsync() {
    try {
        const data = await fetchDataAsync('/posts');
        const result = processPosts(data);
        console.log('3.1 Posts (Async):', result);
    } catch (error) {
        console.error('Async Posts Error:', error);
    }
}


async function getCommentsAsync() {
    try {
        const data = await fetchDataAsync('/comments');
        const result = processComments(data);
        console.log('3.2 Comments (Async):', result);
    } catch (error) {
        console.error('Async Comments Error:', error);
    }
}


async function getUsersAsync() {
    try {
        const data = await fetchDataAsync('/users');
        const result = processUsers(data);
        console.log('3.3 Users (Async):', result);
    } catch (error) {
        console.error('Async Users Error:', error);
    }
}


async function getTodosAsync() {
    try {
        const data = await fetchDataAsync('/todos');
        const result = processTodos(data);
        console.log('3.4 Todos (Async):', result);
    } catch (error) {
        console.error('Async Todos Error:', error);
    }
}





getPostsCallback();
getCommentsCallback();


getUsersPromise();
getTodosPromise();


getPostsAsync();
getCommentsAsync();
getUsersAsync();
getTodosAsync();