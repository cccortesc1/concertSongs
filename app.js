const songs = [
  { set: 1, title: 'Summer of ’69', artist: 'Bryan Adams', key: 'D', url: 'https://www.cifraclub.com/bryan-adams/summer-of-69/', parts: [['Intro / estrofa','D · A'],['Pre-coro','Bm · A · D · G | Bm · A'],['Coro','D · A · D · A'],['Puente','F · Bb · C · Bb | F · Bb · C'],['Solo','D · A']] },
  { set: 1, title: 'Have You Ever Seen the Rain', artist: 'Creedence Clearwater Revival', key: 'C', url: 'https://www.cifraclub.com/creedence-clearwater-revival/have-you-ever-seen-the-rain/', parts: [['Intro','Am · F · C · G · C'],['Estrofa','C · C · G · C'],['Pre-coro','C · C7 · F · G'],['Coro','F · G · C · C/B · Am | F · G · C'],['Final','Am · F · C · G · C']] },
  { set: 1, title: 'Ángel de amor', artist: 'Maná', key: 'Am', url: 'https://www.cifraclub.com/mana/angel-de-amor/', parts: [['Intro','Am · G · F · E'],['Estrofa','Am · G · F · E'],['Pre-coro','Dm · G · C · E'],['Coro','Am · F · C · G | Dm · Am · E'],['Solo','Am · G · F · E']] },
  { set: 1, title: 'Trátame suavemente', artist: 'Soda Stereo', key: 'Bm', url: 'https://www.cifraclub.com/soda-stereo/tratame-suavemente/', parts: [['Intro','Bm · A · G · F#m'],['Estrofa','Bm · A · G · F#m'],['Pre-coro','Em · G · D · A'],['Coro','D · A · Em · G | D · A · G'],['Interludio','Bm · A · G · F#m']] },
  { set: 1, title: 'Gimme tha Power', artist: 'Molotov', key: 'Bm', url: 'https://www.cifraclub.com/molotov/gimme-the-power/', parts: [['Riff / estrofa','Bm · A · G · F#'],['Pre-coro','Bm · A · G · F#'],['Coro','Bm · D · A · G · F#'],['Corte','Bm (stop)'],['Salida','Bm · A · G · F# · Bm']] },
  { set: 2, title: 'Hombre al agua', artist: 'Soda Stereo', key: 'Em', url: 'https://www.cifraclub.com/soda-stereo/hombre-al-agua/', parts: [['Intro','Em · D · C · Bm'],['Estrofa','Em · D · C · Bm'],['Pre-coro','Am · C · G · D'],['Coro','Em · G · D · C'],['Final','Em · D · C']] },
  { set: 2, title: 'Vuelve', artist: 'Ricky Martin', key: 'F#', url: 'https://acordes.lacuerda.net/ricky_martin/vuelve.shtml', parts: [['Estrofa','C# · F# | D#m · C# · B · D#m · C#'],['Coro','F# · Bm9 · C# | D#m · B · F#'],['Puente','Cadd5 · G · D'],['Coro final','G · Cadd5 · D | Em · C · G']] },
  { set: 2, title: 'El puñal', artist: 'La Derecha', key: 'Em', url: 'https://www.cifraclub.com/la-derecha/el-punal/', parts: [['Intro / riff','Em · D · C · B7'],['Estrofa','Em · D · C · B7'],['Coro','G · D · Am · Em | C · B7'],['Puente','Am · Em · C · B7'],['Final','Em · D · C · B7 · Em']] },
  { set: 2, title: 'En el muelle de San Blas', artist: 'Maná', key: 'Dm', url: 'https://www.cifraclub.com/mana/en-el-muelle-de-san-blas/', parts: [['Intro','Dm · C · Bb · A'],['Estrofa','Dm · C · Bb · A'],['Pre-coro','Gm · C · F · Bb | Gm · A'],['Coro','Dm · C · Bb · A'],['Solo / final','Dm · C · Bb · A · Dm']] },
  { set: 2, title: 'Y volveré', artist: 'Los Bunkers', key: 'Am', url: 'https://acordes.lacuerda.net/angeles_negros/y_volvere-4.shtml', parts: [['Intro','Am · Dm · G · C · F · Dm · E7'],['Estrofa','Am · Dm · G · C | F · Dm · E7'],['Coro','Am · Dm · G · C | F · Dm · E7 · Am'],['Interludio','Am · Dm · E7 · Am']] },
  { set: 3, title: 'Jump', artist: 'Van Halen', key: 'C', url: 'https://www.cifraclub.com/van-halen/jump/', parts: [['Intro','C · F · G · C'],['Estrofa','C · F · G'],['Pre-coro','F · G · Am · G'],['Coro','C · F · G · C'],['Solo / salida','Am · G · F · G']] },
  { set: 3, title: 'No podrás', artist: 'Cristian Castro', key: 'C', url: 'https://www.cifraclub.com/castro-cristian/no-podras/', parts: [['Intro','C · Em · F · G'],['Estrofa','C · Em · F · G'],['Pre-coro','Am · Em · F · Dm · G'],['Coro','C · G/B · Am · Em | F · C/E · Dm · G'],['Final','C · Em · F · G · C']] },
  { set: 3, title: 'Hysteria', artist: 'Def Leppard', key: 'E', url: 'https://www.cifraclub.com/def-leppard/hysteria/3.html', parts: [['Intro','E · Aadd9'],['Estrofa','E · Aadd9 · E · Aadd9'],['Pre-coro','C#m · A · B'],['Coro','E · A · C#m · B | A · B'],['Puente','D · G · A · E']] },
  { set: 3, title: 'Are You Gonna Go My Way', artist: 'Lenny Kravitz', key: 'E', url: 'https://www.guitarparty.com/songs/are-you-gonna-go-my-way/', parts: [['Riff / estrofa','E7 (riff)'],['Respuesta','G · A · E7'],['Coro','G · A · E7 | G · A · B'],['Solo','E7 (riff)'],['Corte final','G · A · E']] },
  { set: 3, title: 'Mi generación', artist: 'Poligamia', key: 'C', url: 'https://acordes.lacuerda.net/poligamia/mi_generacion.shtml', parts: [['Estrofa','C · G/B · Am · Em | F · C · G'],['Coro','Am · Em · F · C · G/B | Am · Em · F · G · C'],['Final','C · G/B · Am · Em | F · C · G']] },
  { set: 3, title: 'De música ligera', artist: 'Soda Stereo', key: 'Bm', url: 'https://www.cifraclub.com/soda-stereo/de-musica-ligera/', parts: [['Toda la canción','Bm · G · D · A'],['Corte final','Bm · G · D · A · Bm']] }
];

const scripts = [
  { label: 'APERTURA · TANDA 1 · CLÁSICOS PARA ARRANCAR', title: 'Bienvenida a la feria', text: '¡Hola a todos! ¡Bienvenidos a esta Feria de Emprendimiento! Somos la Starry Jaguar Band y es un honor ponerle música a un día tan especial aquí en la Clínica Universitaria Colombia de Sanitas.\n\nHoy los protagonistas son los pacientes trasplantados de nefrología que nos muestran sus emprendimientos: personas que recibieron una segunda oportunidad y la convirtieron en proyectos, productos y sueños en marcha.\n\nArrancamos con una canción que habla de “los mejores días de nuestra vida”… y aquí sabemos que esos días no quedaron atrás: están empezando ahora mismo. ¡Que suene!', tip: 'Pausa después de “segunda oportunidad” para el aplauso; la batería entra justo tras “¡Que suene!”.' },
  { label: 'ANTES DE HAVE YOU EVER SEEN THE RAIN', title: 'Después de la tormenta', text: 'Esta canción pregunta si alguna vez has visto la lluvia caer en pleno día soleado. Muchos de los que hoy exponen en estos stands conocieron tormentas largas: un diagnóstico, la diálisis, la lista de espera.\n\nY sin embargo aquí están: con un producto en la mano y una historia que contar. Porque después de la lluvia siempre vuelve a salir el sol… y a veces sale con más fuerza. Esta va por cada tormenta superada.', tip: 'Tono cálido y tranquilo; deja un segundo de silencio antes de la entrada.' },
  { label: 'ANTES DE ÁNGEL DE AMOR', title: 'Los ángeles de esta historia', text: 'La que sigue habla de un ángel de amor, de cuidar a alguien para que no se le apague la luz. Y en esta feria todos sabemos quiénes son los ángeles de esta historia: los donantes y sus familias, que convirtieron la generosidad en vida, y los equipos de nefrología que cuidan esa luz todos los días.\n\nUn aplauso enorme por los donantes, por las familias y por quienes cuidan. Esta canción es para ellos.', tip: 'Pide el aplauso con calma y deja que crezca antes de dar la entrada.' },
  { label: 'ANTES DE TRÁTAME SUAVEMENTE', title: 'Cuidar el cuerpo, cuidar los sueños', text: '“Trátame suavemente”… suena casi a indicación médica, ¿verdad? Quien ha pasado por un trasplante sabe que el cuerpo se trata con cuidado: controles, medicamentos, paciencia.\n\nPero los sueños también se tratan suavemente: se cuidan, se riegan y se defienden, como cada emprendimiento que vemos hoy en estos stands. Esta es de Soda Stereo.', tip: 'Guiño cómplice al público; no expliques la metáfora de más.' },
  { label: 'ANTES DE GIMME THA POWER · CIERRE TANDA 1', title: 'El poder de volver a empezar', text: 'Cerramos esta primera tanda con pura energía. Esta canción habla de poder, y el poder que celebramos hoy es el de la gente que no se rindió: ni en la sala de espera, ni en la recuperación, ni a la hora de montar su propio negocio.\n\nCuando termine, hagan algo mejor que aplaudir: recorran los stands, pregunten, prueben y compren. Apoyar estos emprendimientos también es cuidar vidas. ¡Arriba esas manos!', tip: 'Cuenta “¡uno, dos, tres!” con la mano y recuerda invitar a recorrer la feria al terminar.' },
  { label: 'APERTURA · TANDA 2 · HISTORIAS EN ESPAÑOL', title: 'Mantenerse a flote', text: '¡Estamos de vuelta! Esperamos que hayan recorrido la feria, porque ahora vienen las historias en español. Y empezamos con “Hombre al agua”: todos aquí saben lo que es sentirse en la mitad del agua, con la corriente en contra.\n\nPero nadie se hunde cuando hay una comunidad que lanza salvavidas: una familia, un equipo médico, un donante. Esta va por los que salieron a flote y hoy navegan hacia sus propios proyectos.', tip: 'Busca contacto visual con los emprendedores en sus stands.' },
  { label: 'ANTES DE VUELVE', title: 'La vida que vuelve', text: 'Si hay una palabra que resume este día es esta: vuelve. Después de un trasplante vuelve la energía, vuelven los planes, vuelven los almuerzos en familia y vuelven las ganas de emprender.\n\nEsta canción pide que vuelva lo que da vida. Hoy la cantamos celebrando todo lo que ya volvió… y lo que viene en camino.', tip: 'Canción exigente para la voz; respira y tómala con calma.' },
  { label: 'ANTES DE EL PUÑAL', title: 'Transformar lo que duele', text: 'Rock bogotano del bueno: La Derecha. “El puñal” habla de nombrar lo que duele para poder soltarlo.\n\nCada emprendimiento de esta feria nació así: tomando algo difícil —una enfermedad, una espera, un miedo— y transformándolo en fuerza, en oficio y en futuro. Eso también es sanar.', tip: 'Preséntala con orgullo local; el riff entra apenas termines.' },
  { label: 'ANTES DE EN EL MUELLE DE SAN BLAS', title: 'La espera que valió la pena', text: 'Esta es la historia de alguien que se quedó esperando toda la vida en un muelle. Aquí muchos saben lo que es esperar: una llamada, un órgano compatible, un resultado.\n\nLa diferencia es que muchas de esas esperas sí tuvieron recompensa, y la estamos viendo hoy en cada stand. Enciendan las luces de sus teléfonos: esta va por quienes todavía esperan y por los donantes que acortan esas esperas.', tip: 'Espera a que se enciendan las luces antes de arrancar.' },
  { label: 'ANTES DE Y VOLVERÉ · CIERRE TANDA 2', title: 'Una promesa', text: 'Cerramos esta tanda con una promesa: “y volveré”. Es la promesa de quien empieza de nuevo: volver a intentarlo, volver a crecer, volver a soñar.\n\nY también es la nuestra: volveremos siempre que esta comunidad nos invite a ponerle música a sus logros. Al terminar viene una pausa corta: sigan visitando los emprendimientos, que lo mejor del rock viene en la última tanda.', tip: 'Anuncia la pausa con claridad y confirma con producción el tiempo del descanso.' },
  { label: 'APERTURA · TANDA 3 · A TODO ROCK', title: 'El salto del emprendedor', text: '¡Última tanda y a todo rock! Y empieza con una orden: ¡Jump! ¡Salta! Porque emprender es exactamente eso: dar el salto.\n\nY si alguien sabe de saltos de fe, es quien pasó por un trasplante y decidió volver a apostarle a la vida con un proyecto propio. Cuando contemos tres, todos saltan con nosotros: ¡uno, dos…!', tip: 'Completa el “tres” justo con la entrada del teclado.' },
  { label: 'ANTES DE NO PODRÁS', title: 'Sí se pudo', text: 'Esta canción se llama “No podrás”. Y seguro muchos aquí escucharon frases parecidas: no podrás trabajar, no podrás viajar, no podrás volver a la vida de antes.\n\nY sin embargo, miren esta feria: cada stand es una respuesta. A los “no podrás” de la vida, ustedes respondieron emprendiendo. Nadie les va a quitar lo que han construido.', tip: 'Di las frases de “no podrás” despacio, como citándolas, y sonríe al dar la vuelta.' },
  { label: 'ANTES DE HYSTERIA', title: 'Pasión que no suelta', text: '“Hysteria” habla de algo que te atrapa y no te suelta. Así es la pasión del emprendedor: la idea que no te deja dormir, el producto que mejoras una y mil veces, el sueño que no se negocia.\n\nQue cada uno se la dedique a eso que lo apasiona. Porque la pasión, está comprobado, también es salud.', tip: 'Ambiente íntimo; baja la voz y deja que la intro respire.' },
  { label: 'ANTES DE ARE YOU GONNA GO MY WAY', title: 'Cada quien abre su camino', text: 'Lenny Kravitz pregunta: ¿vas a ir por mi camino? Y lo más bonito de esta feria es que cada emprendedor respondió: no, gracias… voy a abrir el mío.\n\nCada producto que vimos hoy es un camino propio, abierto a punta de valentía, disciplina y segundas oportunidades. ¡Que viva el camino de cada uno!', tip: 'Energía arriba; el riff entra inmediatamente después de la última frase.' },
  { label: 'ANTES DE MI GENERACIÓN', title: 'La historia de esta generación', text: 'Ahora algo muy nuestro: Poligamia. “Mi generación” cuenta la historia de los que crecimos en este país preguntándonos a dónde vamos.\n\nHoy ustedes están escribiendo la historia de una nueva generación: la de los trasplantados que emprenden, producen e inspiran. Y como dice la canción: presentimos que este cuento no acabó… apenas está comenzando.', tip: 'Invita al público a corear; es de las que se cantan completas.' },
  { label: 'ANTES DE DE MÚSICA LIGERA · GRAN CIERRE', title: 'Agradecimientos y despedida', text: 'Llegamos a la última, pero antes queremos dar las gracias: a la Clínica Universitaria Colombia y a Sanitas por abrir este espacio, al equipo de nefrología por cuidar cada una de estas historias, a los organizadores de la feria y, sobre todo, a ustedes, emprendedores, que nos recuerdan que cuando la vida se recibe dos veces, se vive con el doble de ganas.\n\nSomos la Starry Jaguar Band: Pedro Rocha en las congas y el sonido; Rafael Perez en los teclados; Juan Rocha en la guitarra; Rodolfo Torres en la batería; y quien les habla, Camilo Cortes en el bajo.\n\nNos despedimos como se despiden los grandes: con Soda Stereo. ¡Esta última la cantamos todos!', tip: 'Presenta a cada integrante con su redoble y deja que el aplauso cierre antes del riff.' }
];

// Cada intervención se inserta justo antes de la canción a la que da entrada.
const scriptBeforeSong = new Map(scripts.map((_, index) => [index, index]));
const showTimeline = document.querySelector('#showTimeline');
const escapeHtml = value => value.replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);

function scriptCard(script, index) {
  return `<article class="flow-script">
    <div class="flow-marker"><span>GUION</span><b>${String(index + 1).padStart(2, '0')}</b></div>
    <div class="script-content"><small>${script.label}</small><h3>${script.title}</h3><p>${script.text.replaceAll('\n', '<br>')}</p><p class="stage-note">↳ ${script.tip}</p></div>
  </article>`;
}

function songCard(song, index) {
  return `<article class="flow-song" id="cancion-${index + 1}">
    <header class="song-head">
      <div class="flow-marker"><span>CANCIÓN</span><b>${String(index + 1).padStart(2, '0')}</b></div>
      <div class="song-title">${song.title}<small>${song.artist} · Tanda ${song.set}</small></div>
      <span class="key">Tono ${song.key}</span>
    </header>
    <div class="embedded-material">
      <section class="chord-sheet">
        <div class="sheet-head"><span>ACORDES · CIFRADO AMERICANO</span><span>TONO ${song.key}</span></div>
        <div class="chord-parts">${song.parts.map(([name, chords]) => `<div><small>${name}</small><code>${chords}</code></div>`).join('')}</div>
        <p>Los puntos separan cambios; la barra vertical marca una nueva frase.</p>
      </section>
      <section class="lyrics-sheet">
        <div class="lyrics-heading"><span>LETRA Y CIFRADO EN LÍNEA</span><b>Referencia expandida</b></div>
        <div class="reference-head">
          <p>Referencia externa embebida para consultar durante el show.</p>
          <button class="open-reference" type="button" data-reference-url="${song.url}" data-reference-title="${escapeHtml(song.title)}">Ver en pantalla completa <span aria-hidden="true">⛶</span></button>
        </div>
        <iframe class="song-reference" data-src="${song.url}" title="Letra y cifrado de ${escapeHtml(song.title)} en la fuente original" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <p class="iframe-fallback">Si el proveedor impide cargar la referencia, prueba el modo de pantalla completa.</p>
      </section>
    </div>
    ${index < songs.length - 1 ? '<div class="next-cue">SIGUE <span>↓</span></div>' : ''}
  </article>`;
}

showTimeline.innerHTML = songs.map((song, index) => {
  const scriptIndex = scriptBeforeSong.get(index);
  return `${scriptIndex === undefined ? '' : scriptCard(scripts[scriptIndex], scriptIndex)}${songCard(song, index)}`;
}).join('');

function loadSongReference(frame) {
  if (!frame) return;
  frame.src = frame.dataset.src;
  frame.removeAttribute('data-src');
}

const referenceFrames = document.querySelectorAll('.song-reference[data-src]');
if ('IntersectionObserver' in window) {
  const referenceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      loadSongReference(entry.target);
      referenceObserver.unobserve(entry.target);
    });
  }, { rootMargin: '500px 0px' });
  referenceFrames.forEach(frame => referenceObserver.observe(frame));
} else {
  referenceFrames.forEach(loadSongReference);
}

const referenceViewer = document.querySelector('#referenceViewer');
const fullscreenReference = document.querySelector('#fullscreenReference');
const referenceViewerTitle = document.querySelector('#referenceViewerTitle');

showTimeline.addEventListener('click', async event => {
  const button = event.target.closest('.open-reference');
  if (!button) return;
  referenceViewerTitle.textContent = button.dataset.referenceTitle;
  fullscreenReference.src = button.dataset.referenceUrl;
  referenceViewer.showModal();
  if (referenceViewer.requestFullscreen) {
    try {
      await referenceViewer.requestFullscreen();
    } catch (error) {
      // El diálogo ya ocupa toda la ventana cuando el navegador no autoriza Fullscreen API.
    }
  }
});

async function closeReferenceViewer() {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  }
  referenceViewer.close();
  fullscreenReference.removeAttribute('src');
}

document.querySelector('#closeReferenceViewer').addEventListener('click', closeReferenceViewer);
referenceViewer.addEventListener('cancel', event => {
  event.preventDefault();
  closeReferenceViewer();
});
referenceViewer.addEventListener('click', event => {
  if (event.target === referenceViewer) closeReferenceViewer();
});

const menu = document.querySelector('#mainNav');
const menuButton = document.querySelector('#menuButton');
menuButton.addEventListener('click', () => { const open = menu.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.remove('open')));
