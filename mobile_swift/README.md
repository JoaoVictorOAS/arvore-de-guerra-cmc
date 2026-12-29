# Árvore de Guerra CMC — App iOS (SwiftUI)

Aplicativo nativo em SwiftUI (iOS 17+) para preparação do concurso de **Técnico Legislativo da Câmara Municipal de Cuiabá**.

## Pré-requisitos (macOS)

- Xcode 15+ (Swift 5.9 / iOS 17 SDK)
- [XcodeGen](https://github.com/yonaskolb/XcodeGen): `brew install xcodegen`

## Configuração do Firebase e Google Sign-In

1. Copie o modelo de configuração do Firebase:
   ```bash
   cp ArvoreDeGuerra/Resources/GoogleService-Info.example.plist ArvoreDeGuerra/Resources/GoogleService-Info.plist
   ```
2. Preencha `API_KEY`, `CLIENT_ID`, `ANDROID_CLIENT_ID` e `REVERSED_CLIENT_ID` com os valores reais do seu app iOS no Firebase Console (o arquivo `GoogleService-Info.plist` fica ignorado no Git).
3. No `project.yml` (ou no Target **Info > URL Types** no Xcode), adicione o valor de `REVERSED_CLIENT_ID` em `CFBundleURLSchemes` para habilitar o retorno do login Google Sign-In.

## Gerar e abrir o projeto Xcode

```bash
cd mobile_swift
xcodegen generate
open ArvoreDeGuerra.xcodeproj
```

## Build via linha de comando (Simulador)

```bash
xcodebuild -project ArvoreDeGuerra.xcodeproj \
  -scheme ArvoreDeGuerra \
  -sdk iphonesimulator \
  -destination 'generic/platform=iOS Simulator' \
  CODE_SIGNING_ALLOWED=NO build
```
