import axios from "axios";

const API_URL = "https://dw1m5uem2d.execute-api.us-east-1.amazonaws.com/chat";

export async function sendMessage(message) {
  const response = await axios.post(API_URL, {
    message: message,
  });

  return response.data.reply;
}