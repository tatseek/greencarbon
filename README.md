Deployment & Database Notes
Deployment Structure

The backend and the main application (greencarbon-main) are deployed separately on Vercel.
They are maintained as independent services to ensure better scalability, easier debugging, and isolated deployments for frontend and backend updates.

Environment Configuration

The project uses environment variables for all sensitive configurations.

The .env file is committed to the repository to look and understand the structure.

Future database updates can be handled by modifying the DATABASE_URL inside .env.

A .env example file is provided to document required environment variables.

Current Database Setup

The application is currently connected to PostgreSQL hosted on Aiven.

The Aiven database connection string is stored in:

DATABASE_URL


All backend services use this variable for database connectivity.

Any future database migration only requires updating this value.

Authentication (Temporary)

Google and Facebook authentication are currently using demo/test users for development purposes.

This setup is temporary

Production credentials will be configured later

Why Supabase is Not Used

Supabase was initially considered, but it is not being used due to network/link blockage and connectivity issues that caused unreliable database access in the current environment.

To avoid these stability problems, Aiven PostgreSQL was chosen instead for consistent and reliable connections.
