# Apoorv404.github.io

![Vite](https://img.shields.io/badge/Built%20With-Vite-646CFF?logo=vite)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Deployment](https://img.shields.io/badge/Deployed-GitHub%20Pages-black?logo=github)

This repository contains the source code for my personal website, which is built using React and GitHub Pages. The website showcases my portfolio and contact information.

## Live Demo
You can view the live website at: [https://Apoorv404.github.io](https://Apoorv404.github.io)

## Features
- Responsive design for optimal viewing on various devices
- Interactive portfolio section with project details and links
- Contact form for inquiries and collaboration

## Technologies Used
- React
- Vite
- GitHub Actions (for deployment automation)
- GitHub Pages

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Apoorv404/Apoorv404.github.io.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Apoorv404.github.io
   ```
   2. Install dependencies:
   ```bash
   npm install
    ``` 
3. Start the development server:
    ```bash 
    npm run dev
     ```
4. Open your browser and navigate to `http://localhost:5173` to view the website.
## Deployment
In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

On pushes to `main`, the workflow installs dependencies from the lockfile with an npm cache, builds the project with Vite, and publishes `dist/` directly to GitHub Pages. To redeploy manually, use **Run workflow** in the repository’s **Actions** tab and select `main`.

Set the `VITE_API_URL` repository variable to include the live visitor counter in the production build.


## Contributing
Contributions are welcome! Please fork the repository and create a pull request with your changes.

## License
This project is licensed under the MIT License.


## Caution
- This repository is a personal project and may contain sensitive information. Please do not use any content from this repository without permission.
- This website collects visitors' IP addresses and other information for analytics purposes.
