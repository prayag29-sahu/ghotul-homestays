module.exports = {
  apps: [
    {
      name: "ghotul-backend",
      script: "./src/server.ts", // ya aapka main TS file
      interpreter: "ts-node",    // 👈 ts-node use karo
      watch: true,
      env: {
        NODE_ENV: "production",
        PORT: 5000,
        API_URL: "http://localhost:5000"
      },
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000
    }
  ]
};
