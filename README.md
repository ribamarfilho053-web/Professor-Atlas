# Professor IA — MVP 1.1 | Comandante Atlas

## Identidade
- Instrutor original: Comandante Atlas.
- Personalidade: militar, rigoroso e bem-humorado.
- Regra pedagógica: corrigir o erro sem humilhar.
- Perfil adulto: linguagem direta e brincadeiras leves.
- Perfil Ana: linguagem acolhedora, simples e adequada à idade.
- Identidade visual: verde-oliva, verde escuro, dourado discreto e escudo de treinamento.

## Funcionalidades
- Perfis Você e Ana.
- Perfil adulto dedicado exclusivamente a concursos públicos:
  - Direito Penal
  - Direito Administrativo
  - Direito Constitucional
  - Português
  - Matemática
  - Informática
  - Raciocínio Lógico-Matemático (RLM)
  - Medicina Legal
- Perfil Ana separado para conteúdos escolares e preparação para Colégios Militares.
- Catálogo de disciplinas separado por perfil em `subjects.json`.
- As disciplinas aparecem no painel; as que ainda não possuem banco de questões indicam que é necessário importar material.
- Correção imediata com explicação.
- Leitura das questões em voz alta.
- Reconhecimento de fala, conforme suporte do navegador.
- Histórico e estatísticas locais por perfil.
- PWA instalável no Android.

## Voz
O app solicita uma voz em português do Brasil e tenta selecionar uma voz com nome masculino disponível no aparelho/navegador. A escolha é apenas uma preferência: nem todo Android disponibiliza uma voz masculina em pt-BR. O tom e a disponibilidade dependem das vozes instaladas no dispositivo.

## Limitação da IA
O tutor de conversa ainda usa respostas demonstrativas programadas. Não está conectado a um modelo generativo. Para conversa inteligente real, será necessário um backend seguro com API de IA. Não colocar chave de API no JavaScript público.

## Como testar no Android
1. Extraia o ZIP.
2. Publique os arquivos em hospedagem HTTPS estática, por exemplo GitHub Pages.
3. Abra a URL no Chrome para Android.
4. Menu do Chrome > Instalar aplicativo ou Adicionar à tela inicial.
5. Permita microfone para reconhecimento de voz.

## Arquivos
- `index.html`: telas e estrutura.
- `style.css`: interface e identidade militar.
- `app.js`: navegação, questões, correção, voz e histórico.
- `questions.json`: banco de questões de demonstração.
- `subjects.json`: catálogo de disciplinas por perfil.
- `manifest.json`: configuração PWA.
- `sw.js`: cache offline básico.

## Próximas etapas
1. Integração de IA generativa via backend.
2. Voz conversacional em tempo real e seleção explícita de voz.
3. Cadastro/importação de provas e PDFs.
4. Banco de dados sincronizado.
5. Painel de responsáveis e controles de conteúdo para o perfil infantil.
