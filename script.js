document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('task-form');
    const taskTitleInput = document.getElementById('task-title');
    const taskDescriptionInput = document.getElementById('task-description');
    const taskList = document.getElementById('task-list');

    taskForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const taskTitle = taskTitleInput.value;
        const taskDescription = taskDescriptionInput.value;
        if (taskTitle.trim() === '') {
            alert('Название задачи обязательно для заполнения!');
            return;
        }
        const taskItem = document.createElement('li');
        taskItem.innerHTML = `
            <div>
                <h3>${taskTitle}</h3>
                ${taskDescription ? `<p>${taskDescription}</p>` : ''}
            </div>
            <button class="delete-button">Удалить</button>
        `;

        const deleteButton = taskItem.querySelector('.delete-button');
        deleteButton.addEventListener('click', function() {
            taskItem.remove();
        });
        taskList.appendChild(taskItem);
        taskTitleInput.value = '';
        taskDescriptionInput.value = '';
    });
});
