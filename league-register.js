// league-register.js
import { supabase } from './supabase.js';

const form = document.getElementById('registration-form');
const responseMessage = document.getElementById('response-message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const { data, error } = await supabase
    .from('league_registrations')
    .insert([
      {
        full_name: formData.get('full_name'),
        team_name: formData.get('team_name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
      },
    ]);

  if (error) {
    responseMessage.textContent = `❌ Error: ${error.message}`;
    responseMessage.style.color = 'red';
  } else {
    responseMessage.textContent = '✅ Registration successful!';
    responseMessage.style.color = 'lime';
    form.reset();
  }
});