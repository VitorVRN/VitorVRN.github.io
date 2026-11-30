# Publicar no GitHub Pages (gratuito)

1. Crie uma conta em github.com (se ainda não tiver).
2. Crie um repositório **público** chamado `SEU-USUARIO.github.io` (o nome precisa ser exatamente esse
   para o endereço ficar `https://SEU-USUARIO.github.io`). Outro nome também funciona, mas o
   endereço fica `https://SEU-USUARIO.github.io/nome-do-repo`.
3. Nesta pasta (`portfolio`), rode:

       git init -b main
       git add .
       git commit -m "Portfólio"
       git remote add origin https://github.com/SEU-USUARIO/SEU-USUARIO.github.io.git
       git push -u origin main

4. No GitHub: Settings -> Pages -> Source: "Deploy from a branch" -> Branch `main`, pasta `/ (root)`.
5. Em 1 a 2 minutos o site estará no ar.

## Antes de publicar
- Troque o e-mail, o GitHub e o LinkedIn na seção Contato do `index.html`.
- Troque "Vitor" pelo nome que quiser mostrar.
- Coloque os prints do Registock em `img/registock/` (sem dados reais de clientes, CNPJs, preços ou e-mails).
- Tudo nesta pasta ficará público.

## Atualizar capturas do Jerusalem
    Godot --path <pasta do Jerusalem> --resolution 1920x1080 --script res://tools/portfolio_shots.gd -- p
