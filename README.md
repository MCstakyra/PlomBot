# Plombot - L'Assistant Plomberie Intelligent
![Logo Plombot](Logo2.png)

**Plombot** est une application web interactive conçue pour fournir une assistance immédiate pour les problèmes de plomberie domestique.
Ce projet hybride combine une **base de connaissances locale** pour les questions fréquentes (horaires, tarifs, urgences) et la puissance de l'**Intelligence Artificielle (OpenAI GPT-3.5)** pour analyser et conseiller sur des pannes spécifiques.
---

## Fonctionnalités Clés
* **IA Générative :** Utilise l'API OpenAI pour comprendre le langage naturel et fournir des diagnostics et conseils de réparation précis.
* **Système Hybride Intelligent :** Le bot vérifie d'abord sa base de données interne (JSON) pour répondre instantanément aux questions logistiques avant de solliciter l'IA (économie de coûts/latence).
* **Interface Chat Moderne :** Design inspiré des applications de messagerie (WhatsApp/Messenger) avec bulles de conversation dynamiques.
* **Responsive Design :** Interface adaptée aux mobiles et aux ordinateurs grâce aux media queries CSS.
* **Sécurité Client-Side :** Gestion de la configuration API via un fichier externe (non versionné).

## Stack Technique
* **Frontend :** HTML5, CSS3 (Flexbox, Gradients, Animations).
* **Logique :** JavaScript (Vanilla ES6+), `async/await`, `fetch API`.
* **Backend / API :** OpenAI API (`gpt-3.5-turbo`).
* **Outils :** Git, Visual Studio Code, Live Server.

##  Structure du Projet
```text
 Plombot/
├──  index.html      # Structure de l'application
├──  style.css       # Styles, animations et responsive design
├──  script.js       # Logique du chat et appels API
├──  config.json     # (Ignoré par Git) Contient la clé API
├──  Logo2.png       # Logo de l'application
└──  README.md       # Documentation du projet
