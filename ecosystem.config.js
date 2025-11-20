module.exports = {
  apps: [
    {
      name: "rolandocepeda-portfolio",
      script: "pnpm",
      args: "start",
      cwd: "/home/bitnami/deployment",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
      },
      error_file: "/home/bitnami/logs/portfolio-error.log",
      out_file: "/home/bitnami/logs/portfolio-out.log",
      log_file: "/home/bitnami/logs/portfolio-combined.log",
      time: true,
    },
  ],

  deploy: {
    production: {
      user: process.env.SSH_USER || "bitnami",
      host: process.env.SSH_IP,
      ref: "origin/main",
      repo: "git@gitlab.com:your-username/rolandocepeda.dev.git",
      path: "/home/bitnami/deployment",
      "pre-deploy-local": "",
      "post-deploy":
        "pnpm install --prod --frozen-lockfile && pm2 reload ecosystem.config.js --env production",
      "pre-setup": "",
    },
  },
};
