College Lost & Found Portal Backend

Stack: Node, Express, PostgreSQL, Prisma, JWT, Cloudinary

Run:

1. copy .env.example to .env and fill values
2. npm install
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run seed
6. npm run dev

Endpoints: /api/auth/\* and more scaffolded controllers available in src/

Follow MVC: controllers call services, services call repositories.
