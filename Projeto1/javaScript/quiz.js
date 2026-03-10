function quiz(num){
    switch(num){
        case 3: 
            alert("Você acertou"); 
            break;
        default: 
            alert("Resposta errada, vamos ao próximo!")
            break;
    }

    var nome = document.title
      switch(nome){
        case "nivel 1": 
            window.location.href = ("pages/quiz2.html")
            break;

      }
}
