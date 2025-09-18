import emailjs from 'emailjs-com';

// Initialize EmailJS with your actual User ID (hardcoded)
emailjs.init("ToLKvdS2tULFOgVtQ");

export const generatePassword = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

export const sendPasswordEmail = async (email, password, employeeName) => {
  try {
    console.log('Attempting to send email to:', email);

    const templateParams = {
      to_email: email,
      to_name: employeeName,
      password: password,
      from_name: 'Defect Tracker System',
      reply_to: 'admin@defecttracker.com',
    };

    // Service ID & Template ID also hardcoded
    const response = await emailjs.send(
      "service_txhkwr8",      // your Service ID
      "template_hdyquy7",     // your Template ID
      templateParams
    );

    console.log('Email sent successfully:', response);
    return response.status === 200;
  } catch (error) {
    console.error('Failed to send email. Full error:', error);

    if (error.text) {
      console.error('EmailJS error details:', error.text);
    }

    return false;
  }
};
