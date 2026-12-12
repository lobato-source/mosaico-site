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

/* A distribuição é pública. O navegador monta e confere o mesmo ZIP fornecido com a cópia local do site. */
(() => {
  const links = Array.from(document.querySelectorAll('a.baixar-local'));
  if (!links.length || location.protocol === 'file:' || !document.querySelector('meta[name=mosaico-partes]')) return;
  const archive = 'Mosaico_Local_0.7.0_Windows_x64.zip';
  const expected = '8615fad32b52e2a4826eebf312eb021d639c082c1179dca5c49c12f6eb496733';
  const size = 38404466, partSize = 1500000, count = Math.ceil(size / partSize);
  const parts = new Array(count);
  const labels = links.map(link => link.textContent);
  let busy = false, ready = null;
  const messages = links.map(link => {
    const message = document.createElement('p');
    message.className = 'download-message';
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    link.parentElement.after(message);
    return message;
  });
  function tell(message) { for (const area of messages) area.textContent = message; }
  function label(text) { links.forEach((link,i)=>{link.textContent = text || labels[i];}); }
  async function part(index) {
    const path = './downloads/0.7.0/mosaico.' + String(index+1).padStart(3,'0') + '.bin';
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(path, {cache: attempt ? 'reload' : 'default', credentials: 'omit'});
        if (!response.ok) throw Error('Falha ao obter o pacote.');
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (bytes.length !== Math.min(size-index*partSize,partSize)) throw Error('Arquivo incompleto.');
        return bytes;
      } catch (error) {
        if (attempt === 2) throw error;
        await new Promise(resolve=>setTimeout(resolve, 450*(attempt+1)));
      }
    }
  }
  async function assemble() {
    if (!window.crypto?.subtle) throw Error('Abra o site oficial em HTTPS em um navegador atualizado.');
    let cursor=0, received=parts.reduce((sum,p)=>sum+p.length,0);
    async function worker(){
      while(cursor<count){
        const index=cursor++;
        if(parts[index]) continue;
        const bytes = await part(index);
        parts[index]=bytes;
        received+=bytes.length;
        label('Baixando · '+Math.floor(100*received/size)+'%');
      }
    }
    const workers=await Promise.allSettled(Array.from({length:4},worker));
    if(workers.some(w=>w.status==='rejected')) throw Error('O download foi interrompido. Confira a conexão e toque novamente para continuar.');
    label('Conferindo o arquivo…');
    const zip=new Blob(parts,{type:'application/zip'});
    const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',await zip.arrayBuffer()));
    const digest=Array.from(sum,x=>x.toString(16).padStart(2,'0')).join('');
    parts.length=0;
    if(digest!==expected||zip.size!==size) throw Error('O arquivo não passou na conferência. Atualize a página e tente novamente.');
    return URL.createObjectURL(zip);
  }
  async function download(event){
    if(ready) return;
    event.preventDefault();
    if(busy) return;
    busy=true;
    label('Preparando o download…');
    links.forEach(a=>a.setAttribute('aria-busy','true'));
    tell('Mantenha esta página aberta enquanto o Mosaico baixa o ZIP.');
    try{
      ready=await assemble();
      links.forEach(a=>{a.href=ready;a.download=archive;});
      label('Salvar ZIP novamente');
      tell('Arquivo conferido. Se o download não aparecer, clique em Salvar ZIP novamente.');
      const save=document.createElement('a');
      save.href=ready;save.download=archive;document.body.append(save);save.click();save.remove();
    }catch(error){
      label('Tentar baixar novamente');
      tell(error.message);
    }finally{
      busy=false;
      links.forEach(a=>a.removeAttribute('aria-busy'));
    }
  }
  for (const link of links) link.addEventListener('click',download);
})();

