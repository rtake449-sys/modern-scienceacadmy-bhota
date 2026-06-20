function orderViaWhatsApp(noteName, price) {
    // Replace this with your actual WhatsApp number with country code (e.g., 923001234567)
    const phoneNumber = "923470312974"; 
    
    // Create a clean, pre-filled message for the student
    const message = `Hello Modern Science of Bhota! I want to buy the following notes:\n\n` +
                    `📚 Note: ${noteName}\n` +
                    `💰 Price: PKR ${price}\n\n` +
                    `Please share your EasyPaisa/JazzCash/Bank details so I can make the payment and get the PDF file.`;
    
    // Encode the text so it works safely in a web link
    const encodedMessage = encodeURIComponent(message);
    
    // Open the WhatsApp chat window
    const whatsAppUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsAppUrl, '_blank');
}
