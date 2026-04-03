const KEY = 'registration_data';

function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch(e){ return {}; }
}

function save(data){ localStorage.setItem(KEY, JSON.stringify(data)); }

function firstIncomplete(data){
    if(!data.name) return 1;
    if(!data.email) return 2;
    if(!data.accepted) return 3;
    return 4;
}

function show(step){
    document.getElementById('step1').hidden = step !== 1;
    document.getElementById('step2').hidden = step !== 2;
    document.getElementById('step3').hidden = step !== 3;
    document.getElementById('done').hidden  = step !== 4;
    document.getElementById('progress').hidden = step === 4;
}

function setProgressText(step){
    for(let i=1; i<=4; i++){
        const el = document.getElementById('p'+i);
        if(i === step) el.classList.add('active');
        else el.classList.remove('active');
    }
}

function init(){
    const data = load();
    const step = firstIncomplete(data);
    if(data.name) document.getElementById('show-name').textContent = data.name;
    if(data.name) document.getElementById('show-name-3').textContent = data.name;
    if(data.email) document.getElementById('show-email-3').textContent = data.email;
    if(data.email) document.getElementById('email2').value = data.email;
    if(data.name) document.getElementById('name1').value = data.name;
    if(data.accepted) document.getElementById('accept3').checked = !!data.accepted;

    show(step);
    setProgressText(step);

    [1,2,3,4].forEach(i => {
        document.getElementById('p'+i).addEventListener('click', ()=>{
            const currentNeeded = firstIncomplete(load());
            if(i > currentNeeded){
            const errEl = document.getElementById('err' + currentNeeded);
            if(errEl) errEl.textContent = 'Ne možete preskočiti. Prvo popunite ovaj korak.';
            show(currentNeeded);
            setProgressText(currentNeeded);
            } else if (i < currentNeeded || (i === 4 && currentNeeded === 4)) {
            show(i);
            setProgressText(i);
            }
        });
    });
}

document.getElementById('submit1').addEventListener('click', ()=>{
    const name = document.getElementById('name1').value.trim();
    const err = document.getElementById('err1'); err.textContent='';
    if(!name){ err.textContent='Molimo unesite ime i prezime!'; return; }
    const data = load(); data.name = name; save(data);
    document.getElementById('show-name').textContent = name;
    document.getElementById('show-name-3').textContent = name;
    show(2); setProgressText(2);
});

document.getElementById('submit2').addEventListener('click', ()=>{
    const email = document.getElementById('email2').value.trim();
    const err = document.getElementById('err2'); err.textContent='';
    const data = load();
    if(!data.name){ err.textContent='Niste popunili korak 1. Vraćam vas na korak 1.'; show(1); return; }
    if(!email){ err.textContent='Email adresa nije u odgovarajucem formatu!'; return; }

    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ err.textContent='Nevažeći email.'; return; }
    data.email = email; save(data);
    document.getElementById('show-email-3').textContent = email;
    show(3); setProgressText(3);
});

document.getElementById('submit3').addEventListener('click', ()=>{
    const ok = document.getElementById('accept3').checked;
    const err = document.getElementById('err3'); err.textContent='';
    const data = load();
    if(!data.name){ err.textContent='Niste popunili korak 1. Vraćam vas na korak 1.'; show(1); return; }
    if(!data.email){ err.textContent='Niste popunili korak 2. Vraćam vas na korak 2.'; show(2); return; }
    if(!ok){ err.textContent='Morate prihvatiti uslove.'; return; }
    data.accepted = true; save(data);
    show(4); setProgressText(4);
});

document.getElementById('new').addEventListener('click', ()=>{
    localStorage.removeItem(KEY);
    location.reload();
});

window.addEventListener('load', init);