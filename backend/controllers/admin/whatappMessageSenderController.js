import axios from 'axios';

const sendMessage = async () => {
  const response = await axios.post(
    'https://graph.facebook.com/v18.0/YOUR_PHONE_NUMBER_ID/messages',
    {
      messaging_product: 'whatsapp',
      to: 'USER_PHONE_NUMBER',
      type: 'text',
      text: { body: 'Hello from MERN project!' }
    },
    {
      headers: {
        Authorization: `Bearer YOUR_ACCESS_TOKEN`,
        'Content-Type': 'application/json'
      }
    }
  );

  console.log(response.data);
};
