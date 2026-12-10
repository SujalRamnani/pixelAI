export async function removeBackgroundWithClearBackdrop(
  fileBuffer,
  filename = 'image.png',
  mimetype = 'image/png'
) {
  const apiKey = process.env.CLEARBACKDROP_API_KEY;
  const apiUrl = process.env.CLEARBACKDROP_API_URL;

  if (!apiKey || !apiUrl) {
    const err = new Error(
      'ClearBackdrop API credentials are not configured. Set CLEARBACKDROP_API_KEY and CLEARBACKDROP_API_URL in .env.'
    );
    err.statusCode = 500;
    throw err;
  }

  const formData = new FormData();
  const blob = new Blob([fileBuffer], { type: mimetype });
  formData.append('image', blob, filename);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'X-Api-Key': apiKey,
      },
      body: formData,
      signal: controller.signal,
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => 'ClearBackdrop API error');
      const err = new Error(`ClearBackdrop API failed (${response.status}): ${errText}`);
      err.statusCode = 502;
      throw err;
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    if (error.name === 'AbortError') {
      const err = new Error('ClearBackdrop API request timed out');
      err.statusCode = 504;
      throw err;
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
