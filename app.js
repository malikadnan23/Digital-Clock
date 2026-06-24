function updateClock() {
    const now = new Date()

    const time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second:'2-digit'
    })
    const date = now.toLocaleDateString('en-US', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year:'numeric'
    })
    document.getElementById('time').textContent = time
    document.getElementById('date').textContent = date
}
updateClock()
setInterval(updateClock,1000)