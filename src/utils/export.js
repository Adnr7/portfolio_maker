export const exportToJSON = (data, filename = 'portfolio') => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  downloadBlob(blob, `${filename}.json`);
};

export const exportToHTML = (portfolio) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${portfolio.title}</title>
  <meta name="description" content="${portfolio.description || ''}">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 1200px; margin: 0 auto; padding: 2rem; }
    h1 { font-size: 2.5rem; margin-bottom: 1rem; }
    .section { margin: 3rem 0; }
    .section h2 { font-size: 2rem; margin-bottom: 1.5rem; border-bottom: 2px solid #333; padding-bottom: 0.5rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
    .card { border: 1px solid #ddd; border-radius: 8px; padding: 1.5rem; }
    img { max-width: 100%; height: auto; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>${portfolio.title}</h1>
      <p>${portfolio.description || ''}</p>
    </header>
    ${portfolio.sections?.map(section => `
      <section class="section">
        <h2>${section.title}</h2>
        <div class="grid">
          ${section.items?.map(item => `
            <div class="card">
              ${item.image ? `<img src="${item.image}" alt="${item.title || ''}">` : ''}
              ${item.title ? `<h3>${item.title}</h3>` : ''}
              ${item.description ? `<p>${item.description}</p>` : ''}
            </div>
          `).join('') || ''}
        </div>
      </section>
    `).join('') || ''}
  </div>
</body>
</html>`;
  
  const blob = new Blob([html], { type: 'text/html' });
  downloadBlob(blob, `${portfolio.title.replace(/\s+/g, '-').toLowerCase()}.html`);
};

export const generateShareLinks = (portfolioId, title) => {
  const url = encodeURIComponent(`${window.location.origin}/preview/${portfolioId}`);
  const text = encodeURIComponent(`Check out my portfolio: ${title}`);
  
  return {
    twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    email: `mailto:?subject=${text}&body=${url}`,
    copy: `${window.location.origin}/preview/${portfolioId}`
  };
};

export const generateEmbedCode = (portfolioId, width = '100%', height = '600px') => {
  return `<iframe src="${window.location.origin}/preview/${portfolioId}" width="${width}" height="${height}" frameborder="0" allowfullscreen></iframe>`;
};

const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
