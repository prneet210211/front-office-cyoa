function showTime() { // defines function "showTime"
	document.getElementById('currentTime').innerHTML = new Date().toString(); // retrieves the id "currentTime" and makes it equal to the current local day and time
}
showTime(); // displays date/time string (i think)
setInterval(function () {
	showTime();
}, 1000);