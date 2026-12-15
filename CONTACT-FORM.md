# Website enquiry form

The homepage sends name, email and message to FormSubmit using its AJAX endpoint for delivery to info@ayoraphaelmusic.ca. Native HTML form submission remains a fallback when JavaScript is unavailable. No email credentials are stored in GitHub. The existing honeypot remains enabled; the provider handles its own spam filtering. The public email address is retained as a fallback.

The UI displays an in-progress state, prevents concurrent submissions, requires explicit success (boolean true or string "true") from the provider and checks for activation/rejection messages. An HTTP 200 alone is not sufficient. Input is preserved on uncertain or failed submissions; successful acceptance clears it. A provider acceptance is not proof that a message reached an inbox. The website never claims confirmed inbox delivery. AJAX does not support FormSubmit autoresponders. The actual provider spam challenge behaviour needs live testing.

## Activation and acceptance test

After deployment, send a clearly labelled test through the public site. Check the inbox and spam folder to which info@ayoraphaelmusic.ca routes. If FormSubmit sends an activation message, confirm it, then submit a second test. Verify actual delivery and Reply-To before treating the form as fully operational. The inline success state indicates provider acceptance, not an inbox delivery receipt. Do not share activation URLs or credentials in GitHub. Review the provider privacy terms and avoid sensitive information. No additional paid subscription is needed for the basic service.

Longer-term alternative: authenticated server-side email transport with delivery webhooks and rate limiting. Do not expose the local n8n instance publicly just for this form.
