// content.js - The Magic Autofiller

console.log("AI Job Assistant: Content script loaded.");

function injectAutoFillButton() {
  // Look for common job application form identifiers
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    if (form.querySelector('input[type="email"]') || form.id.includes('application')) {
      if (form.querySelector('.ai-autofill-btn')) return;

      const btn = document.createElement('button');
      btn.innerText = '✨ Fill with AI';
      btn.className = 'ai-autofill-btn';
      btn.type = 'button';
      btn.onclick = (e) => handleAutoFill(form);
      
      // Inject at the top of the form or near submit
      form.prepend(btn);
    }
  });
}

async function handleAutoFill(form) {
  console.log("AI Job Assistant: Starting autofill...");
  
  // 1. Fetch user profile from the dashboard API (mocked for now)
  // In reality, this would call http://localhost:3000/api/profile
  const profile = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
    linkedin: "https://linkedin.com/in/johndoe",
    summary: "Experienced software engineer with a focus on AI agents."
  };

  // 2. Map fields and fill
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    const label = findLabelText(input).toLowerCase();
    
    if (label.includes('first name') || input.name.includes('first_name')) {
      input.value = profile.firstName;
    } else if (label.includes('last name') || input.name.includes('last_name')) {
      input.value = profile.lastName;
    } else if (label.includes('email')) {
      input.value = profile.email;
    } else if (label.includes('phone') || label.includes('mobile')) {
      input.value = profile.phone;
    } else if (label.includes('linkedin')) {
      input.value = profile.linkedin;
    } else if (label.includes('summary') || label.includes('bio')) {
      input.value = profile.summary;
    }
    
    // Trigger change events for frameworks like React/Angular
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  alert("Magic complete! Please review the fields.");
}

function findLabelText(input) {
  // Try finding <label for="...">
  if (input.id) {
    const label = document.querySelector(`label[for="${input.id}"]`);
    if (label) return label.innerText;
  }
  // Try finding parent label
  const parentLabel = input.closest('label');
  if (parentLabel) return parentLabel.innerText;
  
  // Try finding placeholder
  if (input.placeholder) return input.placeholder;
  
  // Try finding nearby text
  return "";
}

// Run injection on load and periodically for dynamic forms
injectAutoFillButton();
setInterval(injectAutoFillButton, 3000);
