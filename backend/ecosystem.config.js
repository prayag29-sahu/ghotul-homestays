module.exports = {
  apps: [
    {
      name: "ghotul-backend",
      script: "./routes.ts", // ya aapka main backend file
      watch: true,          // optional: auto restart on file change
      env: {
        NODE_ENV: "production",
        PORT: 5000,
        API_URL: "http://localhost:5000"
      },
      autorestart: true,    // auto restart on crash
      max_restarts: 10,
      restart_delay: 5000   // 5 sec delay before restart
    }
  ]
};
