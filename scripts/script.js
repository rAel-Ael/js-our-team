    for (let i = 0; i < teamMembers.length; i++ ) {
            const persona = teamMmemebers[i];
            const nome = persona.name;
            const img = persona.img;

        const list = document.getElementById('list');

        const carta = document.createElement('div');     //creare un div 
        carta.classList.add('membro-card');             //assegnargli la classe membro-card 
        const member = document.createElement('img');  //creare un img
        img.src = member.img;
        const name = document.createElement('h2');
        const mail = document.createElement('link');
        email.classList.add('link');

        membro - card.appendChild(img);
        membro - card.appendChild(h2);
        membro - card.appendChild(email);
}
        