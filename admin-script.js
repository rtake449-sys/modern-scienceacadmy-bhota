document.getElementById('noteForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the page from reloading

    // Grab values from form fields
    const targetClass = document.getElementById('classSelect').value;
    const noteTitle = document.getElementById('noteTitle').value;
    const noteDesc = document.getElementById('noteDesc').value;
    const notePrice = document.getElementById('notePrice').value;

    // Build the dynamic clean HTML template
    const generatedHTML = 
`<!-- Automated Note Block Entry -->
<div class="note-card">
    <span class="badge">${targetClass}</span>
    <h3>${noteTitle}</h3>
    <p>${noteDesc}</p>
    <div class="price">PKR ${notePrice}</div>
    <button class="buy-btn" onclick="orderViaWhatsApp('${noteTitle} (${targetClass})', '${notePrice}')">Buy via WhatsApp</button>
</div>`;

    // Render inside output display window
    document.getElementById('codeOutput').value = generatedHTML;
});

// Quick helper button functionality to copy the output text
function copyToClipboard() {
    const copyText = document.getElementById("codeOutput");
    if(!copyText.value) return;
    
    copyText.select();
    copyText.setSelectionRange(0, 99999); /* For mobile devices */
    navigator.clipboard.writeText(copyText.value);
    
    // Quick visual feedback alert
    alert("HTML note block copied to clipboard!");
}
