document.addEventListener("DOMContentLoaded", () => {
    let cepButton  = document.getElementById("cep-button");

    cepButton.addEventListener("click", async () => {
        try{
            let cepInputyText = document.getElementById("cep").value;

            if(!cepInputyText)
                return alert("Campo de CEP vazio!!");

            let resposta = await fetch(`https://viacep.com.br/ws/${cepInputyText}/json/`);
            let dados = await resposta.json();

            document.getElementById('logradouro').innerText =
            `${dados.logradouro} - ${dados.bairro} - ${dados.localidade}/${dados.uf}`;

        } catch(error){
            console.log("erro:" + error);
        }
    });
});