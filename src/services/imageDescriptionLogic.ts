// src/services/imageDescriptionLogic.ts

export async function fetchImageDescription(imageUrl: string): Promise<string> {
    // Log the received URL.
    console.log('Received URL:', imageUrl);
  
    // Prepend the base URL.
    const updatedUrl = `https://a6-stern2di.vercel.app${imageUrl}`;
    console.log('Updated URL:', updatedUrl);
  
    // Call the external API with the updated image URL.
    const response = await fetch('https://api.hyperbolic.xyz/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Replace with your actual API key as needed.
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJha2xpbGV0aWxhaHVuQGdtYWlsLmNvbSIsImlhdCI6MTczODQ4MjY3Mn0.m_Djpz4dirSlR8N_6nr-o3PpTWRUndHOLDK3LpvUFjw',
      },
      body: JSON.stringify({
        model: 'Qwen/Qwen2.5-VL-72B-Instruct',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: 'what is in this panoramic image? describe everything present in it. Also Point out any Quality Issues on the construction. And also list any Safety issues' },
              {
                type: 'image_url',
                image_url: { url: updatedUrl },
              },
            ],
          },
        ],
        max_tokens: 2048,
        temperature: 0.7,
        top_p: 0.9,
        stream: false,
      }),
    });
  
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
    const result = data.choices[0].message.content;
    return result;
  }
  
