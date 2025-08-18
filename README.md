# Métricas de Qualidade de Código

Este projeto foi desenvolvido com **fins didáticos** para a disciplina de Qualidade de Software do curso de Engenharia de Software. O objetivo é demonstrar de forma prática como métricas de qualidade de código, especificamente **acoplamento** e **coesão**, afetam o design e a manutenibilidade de sistemas de software.

## Objetivos de Aprendizagem

- Compreender o conceito de **acoplamento** e sua importância no design de software
- Entender o conceito de **coesão** e como ela afeta a qualidade do código
- Ver exemplos práticos de código com diferentes níveis de qualidade
- Aplicar métricas para refatoração e melhoria de código
- Entender os benefícios de baixo acoplamento e alta coesão
- Utilizar ferramentas de análise estática de código

## Estrutura do Projeto

```
src/
├── models/
│   └── User.ts                    # Entidade User com métodos de negócio
├── services/
│   ├── UserService.ts             # Serviço com BAIXO acoplamento (boa prática)
│   └── BadUserService.ts          # Serviço com ALTO acoplamento (má prática)
├── repositories/
│   └── UserRepository.ts          # Interface e implementação do repositório
├── validators/
│   └── UserValidator.ts           # Validação de usuários
├── utils/
│   ├── math.ts                    # Funções matemáticas básicas
│   └── string.ts                  # Funções utilitárias para strings (25 funções)
└── __tests__/                     # Testes organizados por módulo
    ├── models/
    │   └── User.test.ts           # Testes da entidade User
    ├── services/
    │   ├── UserService.test.ts    # Testes do UserService
    │   └── BadUserService.test.ts # Testes do BadUserService
    ├── repositories/
    │   └── UserRepository.test.ts # Testes do repositório
    ├── validators/
    │   └── UserValidator.test.ts  # Testes do validador
    └── utils/
        ├── math.test.ts           # Testes das funções matemáticas
        └── string.test.ts         # Testes das funções de string
```

## Ferramentas de Análise e Como Usar

### 1. **Compilação do Projeto**

Antes de executar qualquer análise, é necessário compilar o projeto:

```bash
npm run build
```

### 2. **Testes e Cobertura**

Para executar os testes e verificar a cobertura de código:

```bash
npm test                   # Executa todos os testes
npm run test:coverage      # Executa testes com relatório de cobertura
```

### 3. **Análise Estática com ESLint**

Para verificar a qualidade do código, incluindo regras de complexidade:

```bash
npm run lint
```

O ESLint está configurado com regras específicas para métricas de qualidade:

**Métricas de Complexidade:**

- Complexidade ciclomática (máximo 6)
- Linhas por função (máximo 50)
- Número de parâmetros (máximo 4)
- Profundidade de aninhamento (máximo 4)
- Linhas por arquivo (máximo 300)
- Número de statements por função (máximo 20)

**Qualidade de Código:**

- Uso de `const` em vez de `var`
- Variáveis não utilizadas
- Uso de `console.log` (warning)
- Comparações estritas (`===` em vez de `==`)
- Chaves obrigatórias para blocos
- Prevenção de `eval` e funções dinâmicas

### 4. **Análise Estática com Plato**

Para análise mais profunda do código, incluindo métricas de complexidade:

```bash
npm run plato
```

O Plato gera um relatório HTML em `plato-report/` com:

- Complexidade ciclomática por função
- Linhas de código por função
- Manutenibilidade
- Análise de duplicação

## Métricas Implementadas

### Acoplamento (Coupling)

**Definição**: Mede o grau de dependência entre módulos/classes. Quanto menor o acoplamento, melhor o design.

**Fórmula**: `Número de dependências externas / Total de métodos`

**Classificação**:

- **Baixo**: ≤ 0.5 (Bom design)
- **Alto**: > 0.5 (Problemas de design)

### Coesão (Cohesion)

**Definição**: Mede o grau de relacionamento entre métodos e atributos de uma classe. Quanto maior a coesão, melhor o design.

**Fórmula**: `Métodos que usam atributos da classe / Total de métodos`

**Classificação**:

- **Alta**: ≥ 0.7 (Bom design)
- **Baixa**: < 0.7 (Problemas de design)

```typescript
// Exemplo: UserService
const coupling = 2 / 9; // 0.22 (Baixo)
const cohesion = 9 / 9; // 1.0 (Alta)

// Exemplo: BadUserService
const coupling = 9 / 3; // 3.0 (Alto)
const cohesion = 1 / 3; // 0.33 (Baixa)
```

## Análise das Classes de Serviço

### UserService (Boa Prática)

**Métricas**:

- **Acoplamento**: 0.22 (Baixo - apenas 2 dependências para 9 métodos)
- **Coesão**: Alta (todos os métodos trabalham com usuários)

**Como soluciona os problemas**:

- **Injeção de Dependência**: Recebe `UserRepository` e `UserValidator` como parâmetros no construtor
- **Interfaces bem definidas**: Depende de abstrações, não de implementações concretas
- **Responsabilidade única**: Cada método tem uma função específica e bem definida
- **Testabilidade**: Fácil de testar com mocks das dependências
- **Flexibilidade**: Pode trocar implementações sem alterar o código

### BadUserService (Má Prática)

**Métricas**:

- **Acoplamento**: 3.0 (Alto - 9 dependências para 3 métodos)
- **Coesão**: Baixa (métodos fazem muitas coisas diferentes)

**Problemas identificados**:

- **Instanciação direta**: Cria todas as dependências internamente
- **Múltiplas responsabilidades**: Cada método gerencia banco, email, cache, auditoria, etc.
- **Alto acoplamento**: Mudanças em um serviço afetam toda a classe
- **Difícil testabilidade**: Precisa mockar muitas dependências
- **Rigidez**: Código difícil de modificar e estender

## Ferramentas Utilizadas

- **TypeScript**: Linguagem tipada para melhor qualidade
- **Jest**: Framework de testes
- **ESLint**: Análise estática de código com regras de complexidade
- **Plato**: Análise estática avançada com métricas
- **Node.js**: Runtime para execução
