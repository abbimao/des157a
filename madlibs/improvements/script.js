(function(){
    'use strict';
    console.log('reading js');

    const madlib = document.querySelector('#madlib');
    const form = document.querySelector('form');
    const madlibOverlay = document.querySelector('#madlib-overlay');
    const closeBtn = document.querySelector('#close');
    const errorMessage = document.querySelector('#error');

    form.addEventListener('submit', function(event){
        event.preventDefault();

        const day = document.querySelector('#day').value;
        const adjective1 = document.querySelector('#adjective1').value;
        const adjective2 = document.querySelector('#adjective2').value;
        const musicalartist = document.querySelector('#musical-artist').value;
        const noun1 = document.querySelector('#noun1').value;
        const verbing = document.querySelector('#verb-ing').value;
        const adjective3 = document.querySelector('#adjective3').value;
        const noun2 = document.querySelector('#noun2').value;
        const actionphrase = document.querySelector('#action-phrase').value;


        let myText;

        if (day == '') {
            myText = "Please provide a day.";
            document.querySelector('#day').focus();
            errorMessage.innerHTML = myText;
        } else if (adjective1 == '') {
            myText = "Please provide an adjective.";
            document.querySelector('#adjective1').focus();
            errorMessage.innerHTML = myText; // error message
        } else if (adjective2 == '') {
            myText = "Please provide an adjective.";
            document.querySelector('#adjective2').focus();
            errorMessage.innerHTML = myText; // error message
        } else if (musicalartist == '') {
            myText = "Please provide a musical artist.";
            document.querySelector('#musical-artist').focus();
            errorMessage.innerHTML = myText;  //error message
        } else if (noun1 == '') {
            myText = "Please provide an noun.";
            document.querySelector('#noun1').focus();
            errorMessage.innerHTML = myText; // error message
        } else if (verbing == '') {
            myText = "Please provide an verb with -ing.";
            document.querySelector('#verb-ing').focus();
            errorMessage.innerHTML = myText; // error message
        } else if (adjective3 == '') {
            myText = "Please provide an adjective.";
            document.querySelector('#adjective3').focus();
            errorMessage.innerHTML = myText; // error message
        } else if (noun2 == '') {
            myText = "Please provide an noun.";
            document.querySelector('#noun2').focus();
            errorMessage.innerHTML = myText; // error message
        } else if (actionphrase == '') {
            myText = "Please provide an action phrase.";
            document.querySelector('#action-phrase').focus();
            errorMessage.innerHTML = myText; // error message
        } else {
            myText = `<h2>SADIE AND SUSIE'S OUTCOME</h2>
            
                <p>Susie and Sadie were fighting on a random <span>${day}</span>. It had been unusually <span>${adjective1}</span> and <span>${adjective2}</span>! They had fought over <span>${musicalartist}</span> because Susie thought they were <span>${noun1}</span> because of instagram. Sadie started <span>${verbing}</span> Susie repeatedly in the face and it was <span>${adjective3}</span>. In an attempt to run away Susie grabbed <span>${noun2}</span> and Sadie started <span>${actionphrase}</span>. But it was futile. In the end Sadie died. THE END. </p>

                <img src="images/1000060035.png" alt="sadie and susie">`;


            document.querySelector('#day').value = '';
            document.querySelector('#adjective1').value = '';
            document.querySelector('#adjective2').value = '';
            document.querySelector('#musical-artist').value = '';
            document.querySelector('#noun1').value = '';
            document.querySelector('#verb-ing').value = '';
            document.querySelector('#adjective3').value = '';
            document.querySelector('#noun2').value = '';
            document.querySelector('#action-phrase').value = '';

            madlib.innerHTML = myText;
            madlibOverlay.style.display = "block";

        }
    });

    closeBtn.addEventListener('click', function(event){
        event.preventDefault();
        madlibOverlay.style.display = "none";
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            madlibOverlay.style.display = "none";
        }
    });
}());