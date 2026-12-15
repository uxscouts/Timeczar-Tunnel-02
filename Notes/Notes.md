my-project/
├── .devcontainer/
│   ├── devcontainer.json        # Tells Codespaces how to build & link containers
│   ├── docker-compose.yml       # Orchestrates the React and PHP containers
│   ├── php/
│   │   └── Dockerfile           # PHP image + pdo_mysql/mysqli extensions
│   └── react/
│       └── Dockerfile           # Node.js image for your React app
├── frontend/                    # Your React application
│   ├── public/
│   ├── src/
│   └── package.json
├── backend/                     # Your PHP API / backend code
│   ├── public/
│   │   └── index.php
│   ├── src/
│   └── composer.json
├── .env.example                 # Template for your Linode DB credentials
└── .gitignore                   # Make sure .env is ignored!
