async function loadTeamMembers() {
    const teamGrid = document.getElementById('team-grid');
    if (!teamGrid) return;

    const result = await apiRequest('/api/team');
    if (result?.success && result.data.length > 0) {
        teamGrid.innerHTML = result.data.sort((a, b) => a.order - b.order).map(member => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden group">
                <div class="h-64 overflow-hidden">
                    <img src="${getImageUrl(member.photoUrl)}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="${member.name}">
                </div>
                <div class="p-6 text-center">
                    <h3 class="font-bold text-lg text-navy-dark">${member.name}</h3>
                    <p class="text-soft-green text-sm">${member.position}</p>
                    ${member.bio ? `<p class="text-gray-500 text-xs mt-2">${member.bio}</p>` : ''}
                </div>
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadTeamMembers();
});
