export default function errorHandler(err, req, res, next) {
  // Log full error details in development
  if (process.env.NODE_ENV !== 'production') {
    console.error('❌ Error:', err.stack || err);
  } else {
    console.error('❌ Error:', err.message);
  }

  // Default to 500 unless explicitly set
  const status = err.status || 500;
  const message = err.message || 'Something went wrong';

  // JSON response for API clients
  if (req.headers['accept']?.includes('application/json')) {
    return res.status(status).json({ error: message });
  }

  // Try rendering an error view if available
  try {
    return res.status(status).render('error', { error: message });
  } catch (viewErr) {
    // Fallback: send plain HTML/text if view missing
    return res
      .status(status)
      .send(`<h1>Error</h1><p>${message}</p>`);
  }
}
