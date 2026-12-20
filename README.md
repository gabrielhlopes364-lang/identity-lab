# IDENTITY LAB

Protótipo multiplataforma (web + PWA instalável) para projeto acadêmico de conscientização sobre identidade digital, engenharia social e prevenção a fraudes.

## Requisitos
- Node.js 20 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Gerar versão de produção
```bash
npm run build
npm run preview
```
A pasta `dist/` contém os arquivos prontos para hospedagem.

## Instalar no Android
1. Publique a aplicação em uma hospedagem HTTPS (por exemplo, Vercel).
2. Abra o endereço no Chrome do Android.
3. Use o menu do navegador > **Instalar aplicativo** ou **Adicionar à tela inicial**.

## Funcionalidades incluídas
- Painel inicial com indicadores.
- Cadastro e gerenciamento de personagens fictícios.
- Planejamento de simulações controladas.
- Registro de resultados e observações.
- Análise descritiva.
- Exportação de relatório JSON.
- Layout responsivo para desktop e celular.
- Manifesto PWA e service worker.

## Limites de segurança
Este protótipo não integra com WhatsApp, não cria contas, não envia mensagens, não clona perfis, não acessa contatos e não captura conversas. Use apenas personagens fictícios e participantes previamente autorizados. O armazenamento inicial é local no navegador; não é um sistema multiusuário nem um banco em nuvem.

## Próximas etapas para uso em grupo
Antes de usar com dados reais do projeto, definir responsável pelo tratamento dos dados, prazo de retenção, controle de acesso e consentimentos. Para colaboração multiusuário, conectar Supabase com políticas RLS e autenticação. Não armazenar fotos ou gravações sem necessidade e autorização.
