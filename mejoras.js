// Agrega logos y espacios para fotos sin cambiar tus textos
const D = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${n}/${n}-original.svg`;
const logos = {'C':'c','C++':'cplusplus','C#':'csharp','Python':'python','JavaScript':'javascript','HTML':'html5','CSS':'css3','R':'r','Dart':'dart','Visual Studio Code':'vscode','Git y GitHub':'git','Docker':'docker','Flutter':'flutter','Android Studio':'androidstudio','Unity':'unity','Arduino':'arduino','Raspberry Pi':'raspberrypi'};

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

// Fotos: guarda cada archivo en la carpeta img con este nombre
function foto(destino, archivo, texto, clase = '') {
    if (!destino) return;
    const fig = document.createElement('figure');
    fig.className = 'foto ' + clase;
    fig.dataset.nota = `Pon aquí: ${texto} (img/${archivo} o .png)`;
    const img = new Image();
    img.alt = texto;
    img.onerror = () => {
        // si no existe el .jpg, prueba con .png
        if (img.src.endsWith('.jpg')) img.src = img.src.replace(/jpg$/, 'png');
        else img.remove();
    };
    img.src = 'img/' + archivo;
    fig.append(img);
    clase === 'perfil' ? destino.append(fig) : destino.prepend(fig);
}

const portada = document.querySelector('#presentacion');
foto(portada, 'yo.jpg', 'tu foto', 'perfil');

const proyectos = [['robot.jpg','tu robot asistente'],['tareas.jpg','captura de tu app'],['juegos.jpg','captura de un juego'],['brazo.jpg','tu brazo robótico']];
document.querySelectorAll('#proyectos article').forEach((a, i) => {
    if (proyectos[i]) foto(a, ...proyectos[i]);
});


// Logo de itch.io
document.querySelectorAll('footer a[href*="itch.io"]').forEach(a => logo(a, 'https://cdn.simpleicons.org/itchdotio/FA5C5C'));