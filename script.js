function gerarCPF() {
    let cpf = [];
    
    // Gerar os 9 primeiros dígitos aleatórios
    for (let i = 0; i < 9; i++) {
        cpf.push(Math.floor(Math.random() * 10));
    }
    
    // Calcular primeiro dígito verificador
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += cpf[i] * (10 - i);
    }
    let resto = soma % 11;
    let primeiroDigito = resto < 2 ? 0 : 11 - resto;
    cpf.push(primeiroDigito);
    
    // Calcular segundo dígito verificador
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += cpf[i] * (11 - i);
    }
    resto = soma % 11;
    let segundoDigito = resto < 2 ? 0 : 11 - resto;
    cpf.push(segundoDigito);
    
    // Garantir que não tenha todos os dígitos iguais
    if (cpf.every(digito => digito === cpf[0])) {
        cpf[9] = (cpf[9] + 1) % 10;
        cpf[10] = (cpf[10] + 1) % 10;
    }
    
    // Formatar o CPF
    let cpfFormatado = formatarCPF(cpf.join(''));
    document.getElementById('cpfGerado').textContent = cpfFormatado;
}

function formatarCPF(cpf) {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

function copiarCPF() {
    let cpf = document.getElementById('cpfGerado').textContent;
    
    // Remover formatação para copiar apenas números
    let cpfNumeros = cpf.replace(/\D/g, '');
    
    navigator.clipboard.writeText(cpfNumeros).then(() => {
        alert('CPF copiado para a área de transferência!');
    }).catch(err => {
        alert('Erro ao copiar CPF. Tente novamente.');
    });
}

// Gerar um CPF ao carregar a página
window.onload = gerarCPF;