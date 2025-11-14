# 💬 PoC - Chat en Temps Réel

Preuve de concept d'une messagerie instantanée entre clients et service commercial, utilisant WebSocket pour une communication bidirectionnelle en temps réel.

## 📋 Description

Ce projet démontre la faisabilité d'une fonctionnalité de chat en ligne permettant aux clients de communiquer instantanément avec le service commercial. L'application illustre :

- La connexion WebSocket entre client et serveur
- L'échange de messages en temps réel
- La gestion de multiples conversations simultanées
- Un système de notifications pour les nouveaux messages

## 🛠️ Technologies Utilisées

### Backend
- **Spring Boot** - Framework Java
- **Spring WebSocket** - Communication bidirectionnelle
- **STOMP** - Protocole de messagerie
- **Maven** - Gestion des dépendances

### Frontend
- **Angular** - Framework TypeScript
- **RxJS** - Programmation réactive
- **SockJS** - Fallback WebSocket
- **@stomp/stompjs** - Client STOMP

## 📁 Structure du Projet

```
project-root/
├── backend/                 # Application Spring Boot
│   ├── src/main/java/
│   │   └── com/example/chat/
│   │       ├── config/      # Configuration WebSocket
│   │       ├── controller/  # Contrôleurs REST et WebSocket
│   │       ├── model/       # Modèles de données
│   │       └── service/     # Logique métier
│   └── pom.xml
│
└── frontend/                # Application Angular
    ├── src/app/
    │   ├── client-page/     # Interface client
    │   ├── commercial-page/ # Interface service commercial
    │   ├── home/            # Page d'accueil
    │   └── services/        # Services Angular
    └── package.json
```

## 🚀 Installation et Démarrage

### Prérequis
- Java 17 ou supérieur
- Node.js 16 ou supérieur
- Maven 3.6 ou supérieur

### Backend (Spring Boot)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Le serveur démarre sur `http://localhost:8080`

### Frontend (Angular)

```bash
cd frontend
npm install
ng serve
```

L'application est accessible sur `http://localhost:4200`

## 🎯 Utilisation

### 1. Page d'accueil
Accédez à `http://localhost:4200` pour choisir entre :
- Interface Client
- Interface Service Commercial

### 2. Interface Client (`/client`)
1. Entrez votre nom
2. Cliquez sur "Commencer"
3. Envoyez des messages au service commercial
4. Recevez les réponses en temps réel

### 3. Interface Service Commercial (`/commercial`)
1. Consultez la liste des conversations actives
2. Voyez les indicateurs de nouveaux messages (pastille bleue)
3. Cliquez sur une conversation pour l'ouvrir
4. Répondez aux clients en temps réel

## 🧪 Tester le PoC

Pour une démonstration complète :

1. Ouvrez `http://localhost:4200/commercial` dans un onglet (Service Commercial)
2. Ouvrez `http://localhost:4200/client` dans 2 autres onglets
3. Créez deux clients différents (ex: "Alice" et "Bob")
4. Envoyez des messages depuis chaque client
5. Observez les notifications dans la liste du service commercial
6. Ouvrez les conversations et répondez

Les messages s'affichent instantanément grâce à WebSocket !

## ✨ Fonctionnalités Principales

### Côté Client
- ✅ Connexion simplifiée (nom uniquement)
- ✅ Envoi de messages en temps réel
- ✅ Réception instantanée des réponses
- ✅ Interface intuitive et moderne
- ✅ Indicateur de connexion

### Côté Service Commercial
- ✅ Liste de toutes les conversations
- ✅ Badge du nombre de conversations actives
- ✅ Indicateurs de messages non lus
- ✅ Prévisualisation du dernier message
- ✅ Gestion multi-conversations
- ✅ Mise à jour automatique de la liste
- ✅ Horodatage des messages

## 🔧 Configuration

### Backend
Le fichier `application.properties` peut contenir :
```properties
server.port=8080
```

### Frontend
L'URL de l'API est configurée dans `websocket.service.ts` :
```typescript
private apiUrl = 'http://localhost:8080/api';
```

## 📡 Architecture WebSocket

### Endpoints WebSocket
- `/ws-chat` - Point d'entrée WebSocket/SockJS

### Destinations STOMP
- `/app/client.sendMessage` - Client envoie un message
- `/app/commercial.sendMessage` - Commercial envoie un message
- `/topic/client/{sessionId}` - Messages pour un client
- `/topic/commercial/{sessionId}` - Messages pour le commercial
- `/topic/sessions` - Mise à jour de la liste des sessions

### Endpoints REST
- `POST /api/sessions` - Créer une nouvelle session
- `GET /api/sessions` - Récupérer toutes les sessions
- `GET /api/sessions/{sessionId}/messages` - Récupérer les messages
- `POST /api/sessions/{sessionId}/read` - Marquer comme lu
