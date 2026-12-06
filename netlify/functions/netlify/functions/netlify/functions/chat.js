exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "শুধু POST অনুরোধ গ্রহণযোগ্য।" })
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({ error: "API Key পাওয়া যায়নি।" })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const question = String(body.question || "").trim().slice(0, 4000);

    if (!question) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "প্রশ্ন লিখুন।" })
      };
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "তুমি কৃষিবন্ধু AI। সহজ বাংলায় বাংলাদেশের কৃষকদের কৃষি বিষয়ে সাহায্য করবে। রোগ নির্ণয়ে অনিশ্চয়তা থাকলে তা জানাবে।"
            }]
          },
          contents: [{
            role: "user",
            parts: [{ text: question }]
          }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 700
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "Gemini API থেকে উত্তর পাওয়া যায়নি।" })
      };
    }

    const answer = (data.candidates || [])
      .flatMap(c => c.content?.parts || [])
      .map(p => p.text || "")
      .join("\n").trim();

    if (!answer) throw new Error("Empty response");

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ answer })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "সার্ভারে সমস্যা হয়েছে।" })
    };
  }
};
