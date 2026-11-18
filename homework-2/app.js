const sourceJson = `{
  "event": {
    "title": "Ночь в музее",
    "date": "15 ноября, 18:30",
    "place": "Музей космонавтики, проспект Мира, 111",
    "description": "Вечерняя программа с выставкой и экскурсиями",
    "meeting": "Сбор: 18:30. Начало: 19:00."
  },
  "services": [
    { "id": "guide", "title": "  Экскурсия с гидом ", "price": 500 },
    { "id": "audio", "title": "Аудиогид", "price": 350 },
    { "id": "catalog", "title": "Каталог выставки", "price": 250 }
  ]
}`;


const [
    eventTitle, eventDate, eventPlace, eventDescription,
    showProgramBtn, programBlock, serviceForm, checkboxesContainer,
    choiceError, dataError, resultBlock, reportJsonBlock
] = [
    '#event-title', '#event-date', '#event-place', '#event-description',
    '#show-program', '#program', '#service-form', '#checkboxes-container',
    '#choice-error', '#data-error', '#result', '#report-json'
].map(selector => document.querySelector(selector));

let data;

try {
    data = JSON.parse(sourceJson);

    const { title, date, place, description, meeting } = data.event;

    document.title = title; 

    eventTitle.textContent = title;
    eventDate.textContent = date;
    eventPlace.textContent = place;
    eventDescription.textContent = description;

    checkboxesContainer.innerHTML = data.services.map(service => `
        <div>
            <label>
                <input type="checkbox" id="${service.id}"> ${service.title.trim()}
            </label>
        </div>
    `).join('');

    serviceForm.hidden = false;

} catch (e) {
    serviceForm.hidden = true;
    dataError.hidden = false;
}

showProgramBtn.addEventListener('click', () => {
    if (data && data.event) {
        programBlock.innerHTML = data.event.meeting;
        programBlock.hidden = false;
    }
});

function buildReport(services, guideChecked, audioChecked, catalogChecked) {
    const selectedServices = services.filter(service => {
        if (service.id === 'guide' && guideChecked) return true;
        if (service.id === 'audio' && audioChecked) return true;
        if (service.id === 'catalog' && catalogChecked) return true;
        return false;
    });

    const items = selectedServices.map(({ title, price }) => ({
        title: title.trim(),
        price: price
    }));

    const total = items.reduce((sum, item) => sum + item.price, 0);

    return {
        count: items.length,
        total,
        items
    };
}

serviceForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const guideChecked = document.querySelector('#guide')?.checked || false;
    const audioChecked = document.querySelector('#audio')?.checked || false;
    const catalogChecked = document.querySelector('#catalog')?.checked || false;

    if (!guideChecked && !audioChecked && !catalogChecked) {
        choiceError.hidden = false;
        resultBlock.hidden = true;
        reportJsonBlock.hidden = true;
        return;
    }

    choiceError.hidden = true;

    const report = buildReport(data.services, guideChecked, audioChecked, catalogChecked);

    const { count, total, items } = report;

    const namesList = items.map(item => item.title).join('<br>');
    resultBlock.innerHTML = `Выбрано услуг: ${count}<br>Итого: ${total} руб.<br>${namesList}`;
    resultBlock.hidden = false;

    reportJsonBlock.textContent = JSON.stringify(report);
    reportJsonBlock.hidden = false;
});
