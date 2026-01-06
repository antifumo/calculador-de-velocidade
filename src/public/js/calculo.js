const buton = document.getElementById('button');
buton.addEventListener('click', function(){
    const distancia =parseInt(document.getElementById('distancia').value);
    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);
    let tempotipo = parseFloat(document.getElementById('tempotipo').value);
   
      if (isNaN(distancia) || isNaN(tempotipo) || isNaN(n1) || isNaN(n2)) {
    document.getElementById('resultado').textContent = "Dados incompletos";
    return;
  }

    if(distancia == 1 && tempotipo == 1){
        n2 = n2 * 60;
        const resultado = n1 / n2;
       document.getElementById('resultado').innerText = `velocidade em metros por segundo é ${resultado} m/s`;
    } else if(distancia == 1 && tempotipo == 2){
        n1 = n1 / 1000;
        n2 = n2 / 60;
        const resultado = n1 / n2;
       document.getElementById('resultado').innerText = `velocidade em quilometros por hora é ${resultado} km/h`;
    }else if(distancia == 2 && tempotipo == 1){
        n2 = n2 / 60;
        const resultado = n1 / n2;
       document.getElementById('resultado').innerText = `velocidade em quilometros por hora é ${resultado} km/h`;
    }else if(distancia == 2 && tempotipo == 2){
        const resultado = n1 / n2;
       document.getElementById('resultado').innerText = `velocidade em quilometros por hora é ${resultado} km/h`;
    }
});