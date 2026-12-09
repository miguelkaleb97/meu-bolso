# Meu Bolso — passo a passo

## 1. Criar o projeto base e copiar os arquivos
npx create-expo-app@latest meu-bolso --template blank
cd meu-bolso
Copie para dentro da pasta, SUBSTITUINDO o App.js: App.js, colors.js, screens/, components/, contexts/, services/, public/, .gitignore

## 2. Dependências
npx expo install @react-native-async-storage/async-storage react-dom react-native-web @expo/metro-runtime

## 3. app.json — dentro de "expo", garanta:
"name": "Meu Bolso", "slug": "meu-bolso",
"web": { "bundler": "metro", "output": "single", "favicon": "./public/logo192.png" }

## 4. Testar
npx expo start        (tecle w = navegador; ou leia o QR com Expo Go)

## 5. Preparar PWA
npx expo customize public/index.html
No <head> do arquivo gerado, adicione:
<link rel="manifest" href="/manifest.json" />
<link rel="apple-touch-icon" href="/logo192.png" />
<meta name="theme-color" content="#0F766E" />
(Se o comando perguntar sobre sobrescrever manifest/icones, mantenha os seus.)

## 6. Exportar e testar a versão final
npx expo export --platform web
npx expo serve

## 7. GitHub + Vercel
Build Command: npx expo export --platform web
Output Directory: dist
