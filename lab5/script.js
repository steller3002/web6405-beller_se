const form = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const agreementInput = document.getElementById('agreement');
const result = document.getElementById('form-result');

function checkName() {
  const hint = document.getElementById('name-hint');
  const name = nameInput.value.trim();

  if (name == '') {
    hint.textContent = 'Введите имя';
    return false;
  }
  if (!/^[а-яА-ЯёЁa-zA-Z]+$/.test(name)) {
    hint.textContent = 'Имя должно состоять только из букв';
    return false;
  }
  if (name.length < 2) {
    hint.textContent = 'Имя слишком короткое';
    return false;
  }
  hint.textContent = '';
  return true;
}

function checkEmail() {
  const hint = document.getElementById('email-hint');
  const email = emailInput.value.trim();

  if (email == '') {
    hint.textContent = 'Введите почту';
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    hint.textContent = 'Почта должна быть вида name@mail.ru';
    return false;
  }
  hint.textContent = '';
  return true;
}

function checkAgreement() {
  const hint = document.getElementById('agreement-hint');

  if (!agreementInput.checked) {
    hint.textContent = 'Нужно поставить галочку';
    return false;
  }
  hint.textContent = '';
  return true;
}

nameInput.addEventListener('input', checkName);
emailInput.addEventListener('input', checkEmail);
agreementInput.addEventListener('change', checkAgreement);

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nameOk = checkName();
  const emailOk = checkEmail();
  const agreementOk = checkAgreement();

  if (!nameOk || !emailOk || !agreementOk) {
    result.textContent = 'Заполните форму правильно';
    return;
  }

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    agreement: agreementInput.checked
  };

  fetch('http://localhost:8000/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error('ошибка ' + response.status);
      }
      result.textContent = 'Вы записаны на занятие!';
      form.reset();
    })
    .catch(function (error) {
      result.textContent = 'Не получилось отправить: ' + error.message;
    });
});
