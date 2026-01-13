T6 - Principios SOLID

#### 202426610029 - Adriana de Oliveira Lopes
#### 202426610020 - Lucas Rivelo Campos Almeida

# Trabalho: Testes Unitários (DIP)

Utilizando o projeto desenvolvido no trabalho 6, foram implementadas as funcionalidades de testes no código através dos arquivos 'report-controller.spec.ts' e 'report-service.spec.ts'. 

## Instalação

Instale as dependências:

```bash
npm install
```
```bash
npm install -D vitest
```

## Execução

Para realizar os testes:

```bash
npm test
```

## Resultado esperado

### Algo semelhante a seguinte mensagem:

stderr | src/http/report-controller.spec.ts > Teste - ReportController > Status 500: Serviço com erro desconhecido

 ✓ src/http/report-controller.spec.ts (2 tests) 12ms 
 
stdout | src/domain/report-service.spec.ts > Teste - ReportService > Erro: Ultrapassa o teto máximo de 10 registros
Fake Warn: Tamanho de relatório inválido, tente novamente.

stdout | src/domain/report-service.spec.ts > Teste - ReportService > Erro: Menor que o limite mínimo de 1 registro
Fake Warn: Tamanho de relatório inválido, tente novamente.

stdout | src/domain/report-service.spec.ts > Teste - ReportService > Sucesso: Se validado, chama o envio do email
Fake Log: Gerando Relatório...

stdout | src/domain/report-service.spec.ts > Teste - ReportService > Sucesso: Se validado, chama o envio do email
Fake Log: Relatório enviado com sucesso para teste@email.com

 ✓ src/domain/report-service.spec.ts (3 tests) 12ms

 Test Files  2 passed (2)
 
 Tests  5 passed (5)

## Mudanças

Foram realizadas alterações nos códigos 'InvalidReportSizeError.ts' e 'ReportService.ts' a fim de adaptar as verificações para barrarem números de relatórios negativos.
