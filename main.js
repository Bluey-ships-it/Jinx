const epochTimeElement = document.querySelector(
	'[data-testid="test-user-time"]',
);
const avatarImageElement = document.querySelector(
	'[data-testid="test-user-avatar"]',
);

function updateEpochTime() {
	if (!epochTimeElement) {
		return;
	}

	epochTimeElement.textContent = String(Date.now());
}

function setAvatarFromUrl() {
	if (!avatarImageElement) {
		return;
	}

	const urlFromQuery = new URLSearchParams(window.location.search).get(
		"avatar",
	);
	if (urlFromQuery) {
		avatarImageElement.src = urlFromQuery;
	}
}

setAvatarFromUrl();
updateEpochTime();
window.setInterval(updateEpochTime, 1000);
