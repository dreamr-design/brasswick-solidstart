import { createHandler, StartServer } from '@solidjs/start/server';

// The document every page renders into. The client scripts SolidStart offers stay out, so a page
// loads no Solid code and every link is a plain page load that runs assets/js/main.js
export default createHandler(() => (
  <StartServer
    document={({ assets, children }) => (
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
<link href="https://fonts.googleapis.com/css2?family=Martian+Mono:wght@400;500&family=Outfit:wght@400;500;600&family=Syne:wght@600;700;800&display=swap" rel="stylesheet" />

<link rel="stylesheet" href="/assets/css/styles.css" />
<script src="/assets/js/main.js" defer></script>
{assets}
</head>
<body>{children}</body>
</html>
    )}
  />
));
