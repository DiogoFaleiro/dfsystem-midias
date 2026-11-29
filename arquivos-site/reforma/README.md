# Base NCM da Reforma Tributária

Arquivo usado pela ferramenta "Seu produto na Reforma Tributária" do site dfsystem.com.br.

- `ncm-reforma.json`: classificação de IBS e CBS por NCM (CST, cClassTrib, redução, anexo e fundamento legal), extraída do banco oficial e aberto da Calculadora de Tributos da Receita Federal (repositório `ReceitaFederal/calculadora-rtc-regime-regular`, licença MIT).
- `gerar_base_ncm.py`: script que gera o JSON a partir do banco `calc.db`.

## Como atualizar (quando a Receita publicar nova versão)

1. Clonar `https://github.com/ReceitaFederal/calculadora-rtc-regime-regular`.
2. Gerar o banco aplicando, em ordem, os scripts de `flyway/sql` (beforeMigrate, B0001, V0001…Vxxxx, afterMigrate) em um SQLite `calc.db`.
3. Rodar `python3 gerar_base_ncm.py` e substituir o `ncm-reforma.json` aqui.

O site lê o arquivo direto deste repositório; não é preciso mexer no site.
