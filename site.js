'use strict';

const menu = document.getElementById('menu');
const navegacao = document.getElementById('navegacao');

if (menu && navegacao) {
  document.documentElement.classList.add('com-menu');
  menu.hidden = false;

  function definirAberto(aberto) {
    menu.setAttribute('aria-expanded', String(aberto));
    navegacao.classList.toggle('open', aberto);
  }

  menu.addEventListener('click', () => definirAberto(menu.getAttribute('aria-expanded') !== 'true'));
  navegacao.addEventListener('click', evento => {
    if (evento.target.closest('a')) definirAberto(false);
  });
  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      definirAberto(false);
      menu.focus();
    }
  });
  const telaAmpla = window.matchMedia('(min-width: 901px)');
  telaAmpla.addEventListener('change', () => definirAberto(false));
}

/* Os três ZIPs são conferidos no aparelho antes de aparecer em Downloads.
   Os documentos também podem ser baixados diretamente, sem JavaScript. */
(() => {
  const status = document.getElementById('file-status');
  if (!status) return;
  const links = [...document.querySelectorAll('.baixar-local, [data-zip], [data-doc]')];
  const folder = './downloads/0.8.0/';
  const chunk = 1500000;
  const indexHash = '1c2ff885e53870bc87d5a56b3369cf7330f902eec79d0b8c205453e15dfaefa5';
  const decode = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const typeOf = a => a.dataset.zip || a.dataset.doc || 'windows';
  const notes = new Map();
  let active = false;
  for (const a of links) {
    if (a.classList.contains('baixar-local') || (a.dataset.doc && !a.closest('#arquivos'))) {
      const note = document.createElement('p');
      note.className = 'download-message';
      note.setAttribute('role','status');
      a.parentElement.after(note);
      notes.set(a, note);
    }
    a.addEventListener('click',download);
  }
  async function digest(data) {
    const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    return Array.from(bytes, n => n.toString(16).padStart(2,'0')).join('');
  }
  async function get(path, length) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 45000);
      try {
        const r = await fetch(path, {credentials:'omit', cache:attempt ? 'reload' : 'default', signal:controller.signal});
        if (!r.ok) throw Error();
        const data = await r.arrayBuffer();
        if (length && data.byteLength !== length) throw Error();
        return data;
      } catch {
        if (attempt === 2) throw Error('O download foi interrompido. Confira sua conexão e tente novamente.');
        await new Promise(resolve => setTimeout(resolve, 500*(attempt+1)));
      } finally { clearTimeout(timer); }
    }
  }
  async function verify(blob, file) {
    if (blob.size !== file.bytes || await digest(await blob.arrayBuffer()) !== file.sha256) {
      throw Error('O arquivo recebido está incompleto ou mudou. Atualize esta página e tente novamente.');
    }
  }
  async function readFile(file, progress, win = null) {
    // O ZIP do site contém uma cópia idêntica do ZIP de Windows.
    // Aproveitar o mesmo arquivo reduz à metade o tráfego do conjunto.
    const initial = file.prefix ? [decode(file.prefix), win] : [];
    const total = file.bytes - (file.prefix ? win.size + initial[0].length : 0);
    if (file.prefix) progress(initial[0].length);
    const size = file.split ? chunk : file.bytes;
    const parts = new Array(Math.ceil(total/size));
    let next = 0, stopped = false;
    async function worker() {
      while (!stopped && next < parts.length) {
        const i = next++;
        const url = file.split ? folder + file.url + '.' + String(i+1).padStart(3,'0') + '.bin' : './' + file.url;
        try {
          parts[i] = await get(url, Math.min(size, total - i*size));
          progress(parts[i].byteLength);
        } catch (e) { stopped = true; throw e; }
      }
    }
    const jobs = await Promise.allSettled(Array.from({length:Math.min(4,parts.length)},worker));
    const failure = jobs.find(job => job.status === 'rejected');
    if (failure) throw failure.reason;
    const blob = new Blob([...initial,...parts], {type:file.split ? 'application/zip' : 'application/octet-stream'});
    parts.length = 0;
    await verify(blob, file);
    return blob;
  }
  async function assemble(key, label) {
    if (!window.crypto?.subtle) throw Error('Abra a página oficial pelo Chrome, Edge, Firefox ou Safari atualizado, em HTTPS.');
    const raw = await get(folder + 'pacote.json');
    if (await digest(raw) !== indexHash) throw Error('Atualize a página para carregar a lista desta versão.');
    const {files, bundle} = JSON.parse(new TextDecoder().decode(raw));
    const all = key === 'todos';
    const target = all ? bundle : files[key];
    let received = 0;
    const progress = n => {
      received += n;
      label(Math.min(99,Math.floor(100*received/target.bytes)) + '%');
    };
    let zip;
    if (all) {
      // Cabeçalhos e diretório central preservam os seis arquivos originais.
      const blocks = [];
      let win;
      for (const [id, file] of Object.entries(files)) {
        if (file.prefix) progress(win.size);
        const blob = await readFile(file, progress, win);
        if (id === 'windows') win = blob;
        blocks.push(decode(file.header), blob);
      }
      blocks.push(decode(bundle.directory));
      label('Conferindo…');
      zip = new Blob(blocks, {type:'application/zip'});
      await verify(zip, bundle);
    } else {
      const win = target.prefix ? await readFile(files.windows, progress) : null;
      zip = await readFile(target, progress, win);
    }
    return {url: URL.createObjectURL(zip), name:target.name};
  }
  async function download(event) {
    const source = event.currentTarget;
    if (source.href.startsWith('blob:')) return; // Um segundo toque também funciona em navegadores que bloqueiam o início automático.
    event.preventDefault();
    const where = notes.get(source) || status;
    if (active) {
      where.textContent = 'Aguarde o download em andamento e tente novamente.';
      return;
    }
    active = true;
    const key = typeOf(source);
    const item = source.dataset.doc ? 'arquivo' : 'ZIP';
    const group = links.filter(a => typeOf(a) === key);
    const label = text => group.forEach(a => {a.textContent = text;});
    group.forEach(a => a.setAttribute('aria-busy','true'));
    where.removeAttribute('data-error');
    label('Preparando…');
    where.textContent = 'Mantenha esta página aberta enquanto o ' + item + ' é baixado e conferido.';
    try {
      const {url,name} = await assemble(key, label);
      group.forEach(a => {a.href=url; a.download=name;});
      const again = source.dataset.doc ? 'Salvar novamente' : 'Salvar ZIP novamente';
      label(again);
      where.textContent = (source.dataset.doc ? 'Arquivo' : 'ZIP') + ' conferido. Veja a pasta Downloads. Se o arquivo não aparecer, toque em “' + again + '”.';
      const save = document.createElement('a');
      save.href = url;
      save.download = name;
      document.body.append(save);
      save.click();
      save.remove();
    } catch (error) {
      where.setAttribute('data-error','');
      where.textContent = error.message || 'Não foi possível salvar o arquivo. Tente novamente.';
      label('Tentar de novo');
    } finally {
      active = false;
      group.forEach(a => a.removeAttribute('aria-busy'));
    }
  }
})();
