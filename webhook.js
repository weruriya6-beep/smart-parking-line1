export default async function handler(req, res) {
  // รับเฉพาะ POST จาก LINE
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  try {
    const GAS_URL =
      "https://script.google.com/macros/s/AKfycbz_ypqaXKdWWEpGIUl3VdfJJnm2tJC0X8svujob8xxn_W94azW54s7UZSLgyLLT_bE0/exec";

    // ส่งข้อมูล Webhook ต่อไปยัง Google Apps Script
    const response = await fetch(GAS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(req.body)
    });

    console.log("GAS Status:", response.status);

    // ตอบ LINE ด้วย HTTP 200
    return res.status(200).send("OK");

  } catch (error) {
    console.error("Webhook Error:", error);

    // ตอบ LINE 200 เพื่อไม่ให้ส่ง Webhook ซ้ำ
    return res.status(200).send("OK");
  }
}
