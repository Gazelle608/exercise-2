document.getElementById('updateNameBtn').addEventListener('click', function() {
    const newName = prompt('ENTER NEW NAME:');
    if (newName && newName.trim() !== '') {
        document.getElementById('profileName').textContent = newName.toUpperCase();
    }
});

document.getElementById('updateRoleBtn').addEventListener('click', function() {
    const newRole = prompt('ENTER NEW ROLE:');
    if (newRole && newRole.trim() !== '') {
        document.getElementById('profileRole').textContent = newRole.toUpperCase();
    }
});

document.getElementById('toggleStatusBtn').addEventListener('click', function() {
    document.getElementById('profileCard').classList.toggle('active-status');
});

document.getElementById('changeImageBtn').addEventListener('click', function() {
    const newImageUrl = prompt('ENTER NEW IMAGE URL:');
    if (newImageUrl && newImageUrl.trim() !== '') {
        document.getElementById('profileImage').src = newImageUrl;
    }
});