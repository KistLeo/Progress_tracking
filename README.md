# Engineer Progress OS

A professional progress tracking system for embedded engineers.

## Features

- **Daily Log System**: Track time spent on Japanese, C/Advanced C, ISTQB, and Physical Training.
- **Visual Dashboard**: Radar charts, heatmaps, and stats.
- **Insights Engine**: Automated suggestions based on your weakest domains.
- **GitHub Ready**: Export data to JSON or Markdown.

## Setup Instructions

### 1. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Authentication** (Email/Password).
4. Enable **Firestore Database**.
5. Create a web app in project settings and copy the config.
6. Create a `.env` file in the root directory (copy from `.env.example`) and fill in your keys:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

## Getting Started from GitHub

If you have cloned this repository from GitHub, follow these steps to get it running:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/engineer-progress-os.git
    cd engineer-progress-os
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    *   Create a new file named `.env` in the root directory.
    *   Copy the contents of `.env.example` into `.env`.
    *   Fill in your Firebase configuration values (API Key, Project ID, etc.).
    *   *Note: The application will not work without these keys.*

4.  **Start the app:**
    ```bash
    npm run dev
    ```

## Deployment

### Firebase Hosting

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init`
   - Select **Hosting**.
   - Use existing project.
   - Public directory: `dist`
   - Configure as single-page app: **Yes**
4. Build: `npm run build`
5. Deploy: `firebase deploy`

## GitHub Integration

To backup your progress:

1. Use the **Export JSON** button in the dashboard.
2. Commit the JSON file to your repository.
3. Use **Export Markdown** to generate weekly reports for your README or Wiki.
