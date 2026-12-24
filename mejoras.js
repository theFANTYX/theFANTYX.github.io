
const D = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${n}/${n}-original.svg`;
const logos = { 'C': 'c', 'C++': 'cplusplus', 'C#': 'csharp', 'Python': 'python', 'JavaScript': 'javascript', 'HTML': 'html5', 'CSS': 'css3', 'R': 'r', 'Dart': 'dart', 'Visual Studio Code': 'vscode', 'Git y GitHub': 'git', 'Docker': 'docker', 'Flutter': 'flutter', 'Android Studio': 'androidstudio', 'Unity': 'unity', 'Arduino': 'arduino', 'Raspberry Pi': 'raspberrypi' };

function logo(el, url) {
    const img = new Image();
    img.className = 'logo';
    img.alt = '';
    img.onerror = () => img.remove();
    img.src = url;
    el.prepend(img);
}

document.querySelectorAll('#conocimientos li').forEach(li => {
    const nombre = li.textContent.trim();
    if (logos[nombre]) logo(li, D(logos[nombre]));
    if (nombre === 'ESP32') logo(li, 'https://cdn.simpleicons.org/espressif/E7352C');
});
document.querySelectorAll('footer a[href*="github"]').forEach(a => logo(a, D('github')));




// Logo de itch.io
document.querySelectorAll('footer a[href*="itch.io"]').forEach(a => logo(a, 'https://cdn.simpleicons.org/itchdotio/FA5C5C'));