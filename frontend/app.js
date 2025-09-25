const API_URL = '/api/workouts';

// Format date to a readable string
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

// Update stats in the header
function updateStats(workouts) {
    const totalWorkouts = workouts.length;
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
    
    document.getElementById('total-workouts').textContent = totalWorkouts;
    document.getElementById('total-calories').textContent = totalCalories;
}

// Fetch and display all workouts
async function fetchWorkouts() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Failed to fetch workouts');
        
        const workouts = await res.json();
        updateStats(workouts);
        
        const list = document.getElementById('workout-list');
        list.innerHTML = '';
        
        workouts.forEach(workout => {
            const workoutEl = document.createElement('div');
            workoutEl.className = 'workout-item';
            workoutEl.innerHTML = `
                <div class="workout-info">
                    <span class="workout-name">${workout.name}</span>
                    <span class="workout-stats">${workout.duration_min} min • ${workout.calories} calories</span>
                </div>
                <span class="workout-date">${formatDate(workout.date)}</span>
            `;
            list.appendChild(workoutEl);
        });
    } catch (error) {
        console.error('Error fetching workouts:', error);
    }
}

// Handle form submission to add new workout
document.getElementById('workout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    
    try {
        const name = document.getElementById('name').value;
        const duration = document.getElementById('duration').value;
        const calories = document.getElementById('calories').value;
        
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name,
                duration_min: Number(duration),
                calories: Number(calories)
            })
        });
        
        if (!res.ok) throw new Error('Failed to add workout');
        
        document.getElementById('workout-form').reset();
        await fetchWorkouts();
    } catch (error) {
        console.error('Error adding workout:', error);
    } finally {
        submitBtn.disabled = false;
    }
});

// Initial load
window.onload = fetchWorkouts;
