# Media team integration (n8n)

Public, read-only source: https://ayoraphaelmusic.ca/content/media-links.json

Use an HTTP Request node (GET, JSON response, no authentication). Select a page by its stable id and use its URL as the destination for relevant social posts. The source contains only public links, not credentials, private media, or unpublished campaigns.

Suggested workflow: fetch catalog → select relevant page for existing content proposal → verify destination returns HTTP 200 → add campaign parameters when appropriate (utm_source, utm_medium=social, utm_campaign) → send existing approval preview → publish only with existing approval. Do not add URLs to every caption indiscriminately; use Instagram profile/story links where applicable. Keep Spotify playlist promotions off the main social feed per existing content policy. No publishing or schedule change is required to consume this catalog.

Maintain the catalog in GitHub through a reviewed change when a release or page changes. Google Drive remains the private approved media source. The manifest does not grant n8n write access to the website. Do not store tokens or personal data in this public repository. Google Search Console and analytics need separate setup.
