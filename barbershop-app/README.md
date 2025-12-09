# Barbershop App

Um aplicativo completo de barbearia desenvolvido com Expo e React Native, com design profissional usando as cores branco, cinza e laranja.

## Características

- **Design Profissional**: Interface moderna com esquema de cores branco, cinza e laranja
- **Navegação Intuitiva**: Navegação por abas com 4 seções principais
- **Agendamento Completo**: Sistema de agendamento com seleção de serviços, profissionais, data e horário
- **Componentização**: Componentes reutilizáveis e bem estruturados
- **TypeScript**: Totalmente tipado para maior segurança e produtividade

## Telas

1. **Home/Início**:
   - Visualização de agendamentos
   - Ações rápidas para serviços, profissionais e agendamentos
   - Banner promocional

2. **Serviços**:
   - Lista completa de serviços oferecidos
   - Busca de serviços
   - Detalhes de preço e duração

3. **Profissionais**:
   - Lista de barbeiros disponíveis
   - Estatísticas da barbearia
   - Avaliações e especialidades

4. **Perfil**:
   - Informações do usuário
   - Estatísticas pessoais
   - Menu de configurações e opções

5. **Agendamento**:
   - Seleção de serviço
   - Escolha de profissional
   - Seleção de data e horário
   - Resumo do agendamento

## Tecnologias Utilizadas

- **Expo**: Framework para desenvolvimento React Native
- **React Navigation**: Navegação entre telas
- **TypeScript**: Tipagem estática
- **React Native Safe Area Context**: Gerenciamento de áreas seguras
- **Expo Vector Icons**: Ícones Material Design

## Como Executar

### Pré-requisitos

- Node.js instalado
- npm ou yarn
- Expo Go instalado no seu dispositivo móvel (iOS ou Android)

### Instalação

1. Clone o repositório
2. Navegue até a pasta do projeto:
   ```bash
   cd barbershop-app
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

### Executar o Projeto

```bash
# Para iniciar o servidor de desenvolvimento
npm start

# Para Android
npm run android

# Para iOS (apenas em macOS)
npm run ios

# Para Web
npm run web
```

### Usando o Expo Go

1. Execute `npm start`
2. Escaneie o QR code com o aplicativo Expo Go no seu dispositivo
3. O aplicativo será carregado automaticamente

## Estrutura do Projeto

```
barbershop-app/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── BarberCard.tsx
│   │   └── AppointmentCard.tsx
│   ├── constants/        # Constantes e dados mock
│   │   ├── theme.ts      # Cores e estilos
│   │   └── mockData.ts   # Dados de exemplo
│   ├── navigation/       # Configuração de navegação
│   │   ├── RootNavigator.tsx
│   │   └── BottomTabNavigator.tsx
│   ├── screens/          # Telas do aplicativo
│   │   ├── HomeScreen.tsx
│   │   ├── ServicesScreen.tsx
│   │   ├── BarbersScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── BookAppointmentScreen.tsx
│   └── types/            # Tipos TypeScript
│       └── index.ts
├── App.tsx               # Componente principal
└── package.json          # Dependências

```

## Paleta de Cores

- **Primária (Laranja)**: `#FF6B35`
- **Branco**: `#FFFFFF`
- **Cinza Claro**: `#F5F5F5`
- **Cinza Médio**: `#A3A3A3`
- **Cinza Escuro**: `#404040`
- **Preto**: `#171717`

## Próximos Passos

- Integração com backend
- Sistema de autenticação
- Notificações push
- Sistema de pagamento
- Avaliações e feedback
- Histórico de agendamentos

## Licença

Este projeto é um exemplo educacional.
