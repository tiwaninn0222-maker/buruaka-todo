const addButton = document.getElementById('add-button');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

addButton.addEventListener('click',  () => {
    if (todoInput.value !== "") {
        // 1.リストの項目
        const li = document.createElement('li');
        
        // 2.テキスト部分
        const span = document.createElement('span');
        span.textContent = todoInput.value;
        li.appendChild(span);

        // 3. 削除ボタン
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '任務完了';
        deleteButton.className = 'delete-btn'; // CSS用クラス名
        
        // 4. 削除ボタンを押した時の処理
        deleteButton.addEventListener('click', () => {
            li.remove();
        });

        // liの中にボタンを入れ、リストに追加
        li.appendChild(deleteButton);
        todoList.appendChild(li);
        
        // 入力欄をリセット
        todoInput.value = "";
    }
});