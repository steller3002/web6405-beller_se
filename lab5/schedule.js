const tableBody = document.getElementById('schedule-body');
const scheduleStatus = document.getElementById('schedule-status');

function loadSchedule() {
  scheduleStatus.textContent = 'Загрузка...';

  fetch('http://localhost:8000/schedule')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('ошибка ' + response.status);
      }
      return response.json();
    })
    .then(function (rows) {
      tableBody.innerHTML = '';
      for (let i = 0; i < rows.length; i++) {
        tableBody.innerHTML += '<tr>' +
          '<td class="left">' + rows[i].time + '</td>' +
          '<td class="center">' + rows[i].monday + '</td>' +
          '<td class="center">' + rows[i].wednesday + '</td>' +
          '<td class="right">' + rows[i].free + '</td>' +
          '</tr>';
      }
      scheduleStatus.textContent = 'Обновлено в ' + new Date().toLocaleTimeString();
    })
    .catch(function (error) {
      scheduleStatus.textContent = 'Не получилось загрузить расписание: ' + error.message;
    });
}

loadSchedule();
setInterval(loadSchedule, 300000);
