function startGame(total){

    document.querySelector('#game').innerHTML = '';

    const totalCards = total;
    let cards = [];
    let selectedCards = [];
    let valuesUsed = [];
    let currentMove = 0;
    let currentAttempts = 0;

    document.querySelector('#contador').innerHTML = '0 intentos';

    let cardTemplate = '<div class="card"><div class="back"></div><div class="face"></div></div>';

    function activate(e){
        const card = e.currentTarget;
        if (card.classList.contains('active')) return;

        if (currentMove<2){
            card.classList.add('active');
            
            if (!selectedCards[0] || selectedCards[0] !== card ){
                selectedCards.push(card);

                if(++currentMove == 2) {

                    currentAttempts++;
                    document.querySelector('#contador').innerHTML = currentAttempts + ' intentos';
                    
                    if (selectedCards[0].querySelector('.face').innerHTML == selectedCards[1].querySelector('.face').innerHTML){
                        selectedCards = [];
                        currentMove = 0;
                    }
                    else {
                        setTimeout(() => {
                            selectedCards[0].classList.remove('active');
                            selectedCards[1].classList.remove('active');
                            selectedCards = [];
                            currentMove = 0;
                        },900);
                    }
                }
            }
        }
    } 

    function randomValue(){
        let rnd = Math.floor(Math.random()*totalCards*0.5);
        let values = valuesUsed.filter(value => value === rnd);
        if (values.length < 2) {
            valuesUsed.push(rnd);
        }
        else{
            randomValue();
        }
    }

    for (let i=0; i<totalCards; i++){
        let div = document.createElement('div');
        div.innerHTML = cardTemplate;
        cards.push(div);
        document.querySelector('#game').append(cards[i]);
        randomValue();
        cards[i].querySelector('.face').innerHTML = valuesUsed[i];
        cards[i].querySelector('.card').addEventListener('click',activate);
    }

}startGame(16);


document.querySelector("#reset").addEventListener("click",() =>{
    location.reload();
})

document.querySelector("#count").addEventListener("click", () =>{
    let newtotal;

    do {
        newtotal = parseInt(
            prompt("ingrese la cantidad de cartas:")
        );
    }while (isNaN(newtotal)||newtotal <=0 || newtotal % 2 !== 0);

    startGame(newtotal);
})

