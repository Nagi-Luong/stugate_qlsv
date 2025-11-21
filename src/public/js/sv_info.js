
let passwordVisible = false;
const originalPassword = '••••••••';

// ========== MODAL VIEW PASSWORD ==========
const modalViewPassword = document.getElementById('modal-view-password');
const btnViewPassword = document.getElementById('btn-view-password');
const btnCancelView = document.getElementById('btn-cancel-view');
const btnConfirmView = document.getElementById('btn-confirm-view');
const inputVerifyPassword = document.getElementById('input-verify-password');
const passwordDisplay = document.getElementById('password-display');

// Open modal when clicking "Xem"
btnViewPassword.addEventListener('click', () => {
  inputVerifyPassword.value = '';
  modalViewPassword.style.display = 'flex';
  inputVerifyPassword.focus();
});

// Close modal
btnCancelView.addEventListener('click', () => {
  modalViewPassword.style.display = 'none';
  inputVerifyPassword.value = '';
  passwordDisplay.textContent = originalPassword;
  passwordVisible = false;
});

// Click outside to close
modalViewPassword.addEventListener('click', (e) => {
  if (e.target === modalViewPassword) {
    modalViewPassword.style.display = 'none';
    inputVerifyPassword.value = '';
    passwordDisplay.textContent = originalPassword;
    passwordVisible = false;
  }
});

// Confirm view password
btnConfirmView.addEventListener('click', async () => {
  const password = inputVerifyPassword.value.trim();
  
  if (!password) {
    alert('Vui lòng nhập mật khẩu');
    return;
  }

  try {
    const response = await fetch('/api/sv/view-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ password })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Show password
      passwordDisplay.textContent = data.password;
      passwordVisible = true;
      modalViewPassword.style.display = 'none';
      inputVerifyPassword.value = '';
      
      // Hide password after 5 seconds
      setTimeout(() => {
        if (passwordVisible) {
          passwordDisplay.textContent = originalPassword;
          passwordVisible = false;
        }
      }, 5000);
    } else {
      alert(data.error || 'Mật khẩu không đúng');
      inputVerifyPassword.value = '';
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Lỗi khi xác thực mật khẩu');
  }
});

// Enter key to confirm
inputVerifyPassword.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    btnConfirmView.click();
  }
});

// ========== MODAL UPDATE VERIFY ==========
const modalUpdateVerify = document.getElementById('modal-update-verify');
const formUpdateInfo = document.getElementById('form-update-info');
const btnCancelUpdate = document.getElementById('btn-cancel-update');
const btnConfirmUpdate = document.getElementById('btn-confirm-update');
const inputUpdatePassword = document.getElementById('input-update-password');
const inputSdt = document.getElementById('input-sdt');
const inputDiaChi = document.getElementById('input-diaChi');
const sdtError = document.getElementById('sdt-error');

// Form submit - validate and show password modal
formUpdateInfo.addEventListener('submit', (e) => {
  e.preventDefault();

  // Validate phone number if provided
  const sdt = inputSdt.value.trim();
  if (sdt !== '') {
    const phoneRegex = /^0\d{9}$/;
    if (!phoneRegex.test(sdt)) {
      sdtError.textContent = 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0';
      sdtError.style.display = 'block';
      return;
    } else {
      sdtError.style.display = 'none';
    }
  }

  // Check if at least one field has value
  if (sdt === '' && inputDiaChi.value.trim() === '') {
    alert('Vui lòng nhập ít nhất một trường thông tin để cập nhật');
    return;
  }

  // Show password verification modal
  inputUpdatePassword.value = '';
  modalUpdateVerify.style.display = 'flex';
  inputUpdatePassword.focus();
});

// Close update modal
btnCancelUpdate.addEventListener('click', () => {
  modalUpdateVerify.style.display = 'none';
  inputUpdatePassword.value = '';
});

// Click outside to close
modalUpdateVerify.addEventListener('click', (e) => {
  if (e.target === modalUpdateVerify) {
    modalUpdateVerify.style.display = 'none';
    inputUpdatePassword.value = '';
  }
});

// Confirm update
btnConfirmUpdate.addEventListener('click', async () => {
  const password = inputUpdatePassword.value.trim();
  
  if (!password) {
    alert('Vui lòng nhập mật khẩu');
    return;
  }

  // Get form values (keep old if empty)
  const sdt = inputSdt.value.trim();
  const diaChi = inputDiaChi.value.trim();

  try {
    const response = await fetch('/api/sv/update-info', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sdt: sdt || null,
        diaChi: diaChi || null,
        password: password
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      alert('Cập nhật thông tin thành công!');
      modalUpdateVerify.style.display = 'none';
      inputUpdatePassword.value = '';
      // Reload page to show updated data
      window.location.reload();
    } else {
      alert(data.error || 'Không thể cập nhật thông tin');
      inputUpdatePassword.value = '';
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Lỗi khi cập nhật thông tin');
  }
});

// Enter key to confirm update
inputUpdatePassword.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    btnConfirmUpdate.click();
  }
});

// Real-time phone number validation
inputSdt.addEventListener('input', () => {
  const sdt = inputSdt.value.trim();
  if (sdt !== '') {
    const phoneRegex = /^0\d{9}$/;
    if (!phoneRegex.test(sdt)) {
      sdtError.textContent = 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0';
      sdtError.style.display = 'block';
    } else {
      sdtError.style.display = 'none';
    }
  } else {
    sdtError.style.display = 'none';
  }
});

// ========== CHANGE PASSWORD BUTTON  ==========
// ========== CHANGE PASSWORD BUTTON  ==========
const btnChangePassword = document.getElementById('btn-change-password');
btnChangePassword.addEventListener('click', () => {
  // Navigate to the change-password page
  window.location.href = '/sv/doi-mk';
  // Navigate to the change-password page
  window.location.href = '/sv/doi-mk';
});