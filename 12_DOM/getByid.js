/*
Example HTML to test this script:

<div id="demo">Original text</div>
<input id="nameInput" placeholder="Type a name" />
<button id="changeBtn">Change text</button>

Add this script at the end of the body or include it and load after DOMContentLoaded.
*/

// If run in Node (no DOM), provide a harmless, informative fallback instead
if (typeof document === 'undefined' || typeof window === 'undefined') {
	if (typeof module !== 'undefined' && module.exports) {
		module.exports = function runNodeDemo() {
			console.log('getByid.js is a browser script. Open an HTML file in a browser to see DOM interactions.');
		};
	} else {
		console.log('getByid.js requires a browser environment.');
	}
} else {
	document.addEventListener('DOMContentLoaded', () => {
		const demo = document.getElementById('demo');
		const btn = document.getElementById('changeBtn');
		const input = document.getElementById('nameInput');
    console.log('getById demo initialized. Interact with the input and button to see changes.');
    console.log('Initial demo element:', demo);
    console.log('Initial button element:', btn);
    console.log('Initial input element:', input);

		if (!demo) {
			console.warn('No element with id "demo" found. Create one to see demo.');
			return;
		}

		// Basic usage: change text and style
		demo.textContent = 'Text set by getElementById';
		demo.style.padding = '8px';
		demo.style.borderRadius = '4px';
		demo.style.background = '#f1f5f9';

		// Button click updates the demo text
		if (btn) {
			btn.addEventListener('click', () => {
				demo.textContent = 'Button clicked — text changed!';
				demo.style.background = demo.style.background === '#f1f5f9' ? '#ffe4b5' : '#f1f5f9';
			});
		}

		// Live-update demo from an input field
		if (input) {
			input.addEventListener('input', () => {
				demo.textContent = input.value ? `Hello, ${input.value}` : 'Type a name';
			});
		}
	});
}

