# Paroisse Jésus Miséricordieux d’Amadahomé - Project Setup

This is a complete, dockerized architecture for the parish website.

## Getting Started

1. **Prerequisites**: Make sure you have Docker and Docker Compose installed.
2. **Start the project**:
   ```bash
   docker-compose up -d --build
   ```
3. **Access the services**:
   - **Frontend**: [http://localhost:3001](http://localhost:3001) (ou via Nginx : [http://localhost](http://localhost))
   - **WordPress CMS**: [http://localhost:8000](http://localhost:8000)

## WordPress Setup (Initial)

1. Go to [http://localhost:8000/wp-admin](http://localhost:8000/wp-admin) and follow the installation steps.
2. Install and Activate the following plugins:
   - **WPGraphQL**: For fetching data in Next.js.
   - **Advanced Custom Fields (ACF)**: Used for construction stats.
3. Activate the **Paroisse Headless** theme located in `wp-content/themes`.
4. The Custom Post Types (News, Events, Construction Updates) and ACF fields are already registered in the theme's `functions.php`.

## Project Structure

- `docker/`: Dockerfiles and Nginx configuration.
- `frontend/`: Next.js application (App Router, Tailwind 4).
- `cms/`: WordPress files and custom theme.
- `docker-compose.yml`: Main orchestration file.
