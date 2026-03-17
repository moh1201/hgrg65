export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) return res.status(400).json({ error: 'No image provided' });

    const prompt = `أنت خبير زراعي متخصص في تحديد وتصنيف الأدغال والنباتات الضارة في الحقول الزراعية.

قم بتحليل هذه الصورة الزراعية بدقة وأعطني تقريراً شاملاً بصيغة JSON فقط بدون أي نص إضافي.

الصيغة المطلوبة (JSON فقط):
{
  "hasWeeds": true/false,
  "overallRisk": "high"/"medium"/"low",
  "cropType": "نوع المحصول إن وُجد أو غير محدد",
  "coveragePercent": رقم من 0 إلى 100,
  "confidence": "high"/"medium"/"low",
  "fieldCondition": "وصف موجز لحالة الحقل",
  "weeds": [
    {
      "nameAr": "الاسم العربي",
      "nameEn": "English Name",
      "scientificName": "الاسم العلمي",
      "coveragePercent": رقم,
      "dangerLevel": "high"/"medium"/"low",
      "description": "وصف النبتة وأضرارها",
      "affectedCrops": ["محصول1", "محصول2"],
      "season": "موسم ظهوره",
      "controlMethod": "طريقة المكافحة"
    }
  ],
  "recommendations": ["توصية 1", "توصية 2", "توصية 3", "توصية 4"],
  "urgency": "فوري"/"خلال أسبوع"/"خلال شهر"
}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 1500,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 }
              },
              { type: 'text', text: prompt }
            ]
          }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'API error' });
    }

    const text = data.content?.map(i => i.text || '').join('') || '';
    let clean = text.replace(/```json|```/g, '').trim();
    const start = clean.indexOf('{');
    const end = clean.lastIndexOf('}');
    if (start !== -1 && end !== -1) clean = clean.substring(start, end + 1);

    const result = JSON.parse(clean);
    res.status(200).json(result);

  } catch (err) {
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
