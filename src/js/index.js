document.addEventListener("DOMContentLoaded", function(){
    
    function setLoading(isLoading = true){
        const buttonSpan = document.querySelector(".btn-magic span");
        if(isLoading){
            buttonSpan.innerHTML = "Gerando Background...";
        } else{
            buttonSpan.innerHTML = "Gerar Background Mágico";
        }
    }

    function applyGeneratedPreview(html, css){
       const preview = document.getElementById("preview-section");
        preview.style.display = "block";
        preview.innerHTML = html;

        const previousStyle = document.getElementById("dynamic-style");
        if(previousStyle) previousStyle.remove();

        if(css){
            const style = document.createElement("style");
            style.id = "dynamic-style";
            style.textContent = css;
            document.head.appendChild(style);

            document.body.style.overflow = 'auto';
        }
    }

    //1. No JS, pegar o evento de submit do formulário para evitar o recarregamento da página
    const form = document.querySelector(".form-group");
    const textarea = document.getElementById("description");

    form.addEventListener("submit", async function(event){
        event.preventDefault();
        
        //2. Obter o valor digitado peo usuário no campo do texto.
        const description = textarea.value.trim();
        if (!description){
            return;
        }

        //3. Exibir um indicador de carregamento enquanto a requisção está sendo processada.
        setLoading(true);

        //4. Fazer uma requisição HTTP (POST) para a API do n8n,enviando o texto do formulário no corpo da requisição em formato JSON.
        try{
            const response = await fetch("https://joathan.app.n8n.cloud/webhook/43360d82-04cf-4f90-b4be-9caf2a5f8147", {
                method: "POST", 
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify({ description })
            });

        //5. Recebet a resposta da API do n8n ( esperando um JSON com o código HTML/CSS do background gerado)
        const data = await response.json();
        
        const htmlCode = document.getElementById("html-code");
        const cssCode = document.getElementById("css-code");

        //6. Exibir o código HTML/CSS recebido em campos de texto separados para que o usuário possa copiar.
        htmlCode.textContent = data.html || "Nenhum código HTML recebido.";
        cssCode.textContent = data.css || "Nenhum código CSS recebido.";

        applyGeneratedPreview(data.html, data.css);
        }catch(error){
            console.error("Erro ao gerar o background mágico:", error);
            htmlCode.textContent = "Ocorreu um erro ao gerar o background mágico. Tente novamente.";
            cssCode.textContent = "Ocorreu um erro ao gerar o background mágico. Tente novamente.";
            document.getElementById("preview-section").innerHTML = "";
        } finally{
            setLoading(false);
        }
    })
});
    