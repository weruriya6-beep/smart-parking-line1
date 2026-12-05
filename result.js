
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbz_ypqaXKdWWEpGIUl3VdfJJnm2tJC0X8svujob8xxn_W94azW54s7UZSLgyLLT_bE0/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  try {
    const body =
      typeof req.body === "string"
        ? req.body
        : JSON.stringify(req.body);

    const response = await fetch(
      GAS_URL + "?path=result",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: body,
        redirect: "manual"
      }
    );

    console.log("GAS status:", response.status);

    if (
      response.status === 200 ||
      response.status === 302 ||
      response.status === 303
    ) {
      return res.status(200).json({
        success: true,
        message: "Forwarded to GAS",
        gasStatus: response.status
      });
    }

    const text = await response.text();

    console.error("GAS error:", text);

    return res.status(502).json({
      success: false,
      error: "GAS request failed",
      gasStatus: response.status,
      detail: text
    });

  } catch (error) {
    console.error("Forward error:", error);

    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
