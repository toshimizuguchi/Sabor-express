# Sabor-express
# Sabor Express - Site de Lanchonete

![Logo Sabor Express](images/logo.svg)

## Sobre o Projeto

O Sabor Express é um site completo para uma lanchonete, desenvolvido com HTML, CSS e JavaScript. O projeto oferece uma experiência de usuário intuitiva e responsiva, permitindo que os clientes visualizem o cardápio, adicionem itens ao carrinho e finalizem seus pedidos online.

## Funcionalidades

- **Página Inicial**: Apresentação da lanchonete com destaque para produtos populares e categorias
- **Cardápio**: Exibição de todos os produtos organizados por categorias (hambúrgueres, porções, bebidas, sobremesas)
- **Sistema de Carrinho**: Adição/remoção de produtos e atualização em tempo real
- **Checkout**: Formulário para dados de entrega e opções de pagamento
- **Confirmação de Pedido**: Página de confirmação com número de pedido gerado automaticamente
- **Página Sobre**: Informações sobre a história, valores e equipe da lanchonete
- **Página de Contato**: Formulário de contato e informações de localização
- **Design Responsivo**: Adaptação para dispositivos móveis e desktop

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- LocalStorage para persistência do carrinho
- Imagens SVG para elementos visuais
- Font Awesome para ícones

## Estrutura do Projeto

```
├── index.html           # Página inicial
├── cardapio.html        # Página de cardápio
├── carrinho.html        # Página do carrinho de compras
├── checkout.html        # Página de finalização de pedido
├── confirmacao.html     # Página de confirmação de pedido
├── sobre.html           # Página sobre a lanchonete
├── contato.html         # Página de contato
├── styles.css           # Estilos globais
├── script.js            # JavaScript global
└── images/              # Diretório de imagens
    ├── logo.svg         # Logo da lanchonete
    ├── hero-bg.svg      # Background da seção hero
    ├── burger.svg       # Ilustração de hambúrguer
    ├── pizza.svg        # Ilustração de pizza
    ├── drink.svg        # Ilustração de bebida
    ├── dessert.svg      # Ilustração de sobremesa
    └── team-member.svg  # Ilustração de membro da equipe
```

## Como Executar

O projeto não requer instalação de dependências ou configuração de servidor complexa. Para executar localmente:

1. Clone o repositório ou baixe os arquivos
2. Abra o arquivo `index.html` em um navegador web moderno

Alternativamente, você pode usar um servidor local simples:

```bash
# Se você tem Python instalado
python -m http.server 8000

# Se você tem Node.js instalado
npx serve
```

Em seguida, acesse `http://localhost:8000` no seu navegador.

## Recursos Adicionais

- Armazenamento local para manter os itens do carrinho mesmo após fechar o navegador
- Validação de formulários para garantir dados corretos
- Animações e transições suaves para melhor experiência do usuário
- Imagens SVG escaláveis para melhor desempenho e qualidade visual

## Melhorias Futuras

- Integração com backend para processamento real de pedidos
- Sistema de autenticação de usuários
- Histórico de pedidos para usuários registrados
- Opção de rastreamento de pedido em tempo real
- Programa de fidelidade com pontos e descontos

## Autor

Desenvolvido como projeto demonstrativo para o Sabor Express.

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.
