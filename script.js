document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elements
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    const filterBtns = document.querySelectorAll('.filter-btn');

    // 2. State Management (Load from Local Storage or default to empty array)
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';

    // 3. Core Functions
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        // Clear the current list
        taskList.innerHTML = '';

        // Apply Filters (Bonus)
        let filteredTasks = tasks.filter(task => {
            if (currentFilter === 'pending') return !task.completed;
            if (currentFilter === 'completed') return task.completed;
            return true; // 'all'
        });

        // Render each task or empty state
        if (filteredTasks.length === 0) {
            let message = "Complete some tasks to see them here. Keep going! 💪";
            let icon = "🎉";
            let title = "No completed tasks";
            
            if (currentFilter === 'all') {
                title = "No tasks yet";
                message = "Add some tasks above to get started!";
                icon = "📝";
            } else if (currentFilter === 'pending') {
                title = "No pending tasks";
                message = "You're all caught up! Great job! ✨";
                icon = "✅";
            }

            taskList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">${icon}</div>
                    <h3>${title}</h3>
                    <p>${message}</p>
                </div>
            `;
        } else {
            filteredTasks.forEach(task => {
                const li = document.createElement('li');
                if (task.completed) li.classList.add('completed');

                li.innerHTML = `
                    <div class="task-content">
                        <label class="checkbox-wrapper">
                            <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
                            <span class="checkmark" data-id="${task.id}"></span>
                        </label>
                        <span class="task-text">${task.text}</span>
                    </div>
                    <div class="task-actions">
                        <button class="icon-btn edit-btn" data-id="${task.id}"><i class="fa-solid fa-pen"></i></button>
                        <button class="icon-btn delete-btn" data-id="${task.id}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                `;
                taskList.appendChild(li);
            });
        }

        updateStats();
    }

    // Bonus: Update Totals
    function updateStats() {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        
        document.getElementById('total-val').textContent = total;
        document.getElementById('completed-val').textContent = completed;
        document.getElementById('pending-val').textContent = pending;

        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
        document.getElementById('progress-bar').style.width = `${percentage}%`;
        document.getElementById('progress-text').textContent = `${percentage}% completed`;
    }

    // 4. Add Task Logic
    function addTask() {
        const text = taskInput.value.trim();
        if (!text) return; // Prevent empty tasks

        tasks.push({
            id: Date.now(), // Unique ID based on timestamp
            text: text,
            completed: false
        });

        taskInput.value = '';
        saveTasks();
        renderTasks();
    }

    addBtn.addEventListener('click', addTask);

    // Allow pressing "Enter" to add a task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    // 5. Handle Clicks (Event Delegation for Edit, Delete, and Complete)
    taskList.addEventListener('click', (e) => {
        const target = e.target;
        
        // Mark as Complete
        if (target.classList.contains('checkbox') || target.classList.contains('checkmark')) {
            const id = Number(target.dataset.id);
            if (!id) return;
            const task = tasks.find(t => t.id === id);
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
            return;
        }

        const editBtn = target.closest('.edit-btn');
        if (editBtn) {
            const id = Number(editBtn.dataset.id);
            const task = tasks.find(t => t.id === id);
            const newText = prompt('Edit your task:', task.text);

            if (newText !== null && newText.trim() !== '') {
                task.text = newText.trim();
                saveTasks();
                renderTasks();
            }
            return;
        }

        const deleteBtn = target.closest('.delete-btn');
        if (deleteBtn) {
            const id = Number(deleteBtn.dataset.id);
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
            return;
        }
    });

    // 6. Handle Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active styling
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Apply filter and re-render
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    // 7. Initial Render on Page Load
    renderTasks();
});