const express = require('express');
const os = require('os');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CloudScale</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #14283c;
      background: #f3f6f9;
      line-height: 1.6;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .container { width: 100%; max-width: 1000px; margin: 0 auto; padding: 0 24px; }

    header { background: #ffffff; border-bottom: 1px solid #dbe3ea; }
    header .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 68px;
    }
    .logo { font-size: 21px; font-weight: 700; color: #0b5cab; }
    .course { font-size: 14px; color: #55697c; }

    .hero { background: #0b3c6f; color: #ffffff; padding: 76px 0 84px; }
    .hero h1 { font-size: 44px; line-height: 1.2; max-width: 720px; }
    .hero p { font-size: 18px; color: #cfe0f1; margin-top: 16px; max-width: 600px; }

    main { flex: 1; padding: 48px 0 56px; }
    h2 { font-size: 22px; margin-bottom: 16px; }

    .team { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 44px; }
    .member { background: #ffffff; border: 1px solid #dbe3ea; border-radius: 8px; padding: 22px; }
    .member h3 { font-size: 19px; }
    .member p { font-size: 15px; color: #55697c; margin-top: 4px; }

    .info { width: 100%; background: #ffffff; border: 1px solid #dbe3ea; border-radius: 8px; padding: 6px 22px; }
    .info div { display: flex; justify-content: space-between; gap: 24px; padding: 14px 0; }
    .info div + div { border-top: 1px solid #e8edf2; }
    .info dt { color: #55697c; }
    .info dd { font-weight: 600; text-align: right; overflow-wrap: anywhere; }
    .pod { font-family: Consolas, monospace; }

    footer { background: #ffffff; border-top: 1px solid #dbe3ea; padding: 20px 0; font-size: 14px; color: #55697c; }

    @media (max-width: 700px) {
      .hero { padding: 48px 0 52px; }
      .hero h1 { font-size: 32px; }
      .team { grid-template-columns: 1fr; }
      .course { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="logo">CloudScale</div>
      <div class="course">Cloud Computing &amp; DevOps Engineering</div>
    </div>
  </header>

  <section class="hero">
    <div class="container">
      <h1>Hello from Mohamed, Issa and Ramadan!</h1>
      <p>A containerized web app, deployed to Azure Kubernetes Service with an automated CI/CD pipeline.</p>
    </div>
  </section>

  <main>
    <div class="container">
      <h2>Our team</h2>
      <div class="team">
        <div class="member"><h3>Mohamed</h3><p>GitHub, web app and Docker</p></div>
        <div class="member"><h3>Issa</h3><p>Terraform and Azure</p></div>
        <div class="member"><h3>Ramadan</h3><p>Kubernetes and CI/CD pipeline</p></div>
      </div>

      <h2>Deployment</h2>
      <dl class="info">
        <div><dt>Served by pod</dt><dd class="pod">${os.hostname()}</dd></div>
        <div><dt>Platform</dt><dd>Azure Kubernetes Service (AKS)</dd></div>
        <div><dt>Image registry</dt><dd>Azure Container Registry (ACR)</dd></div>
        <div><dt>Infrastructure</dt><dd>Terraform</dd></div>
      </dl>
    </div>
  </main>

  <footer>
    <div class="container">CloudScale Final Project</div>
  </footer>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});