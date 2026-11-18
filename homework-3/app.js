// Готовая защитная механика. Не изменяйте эту функцию.
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function selectAttempts(filter) {
  const attempts = window.reportData?.attempts || []

  if (filter === 'passed') {
    return attempts.filter(attempt => attempt.passed === true)
  }

  if (filter === 'failed') {
    return attempts.filter(attempt => attempt.passed === false)
  }

  return attempts
}

function renderAttempts(attempts) {
  const resultList = document.querySelector('#result-list')
  let html = ''

  attempts.forEach(attempt => {
    const safeName = escapeHtml(attempt.name)
    const statusClass = attempt.passed ? 'result-passed' : 'result-failed'
    html += `<li class="result-item ${statusClass}"><span class="result-name">${safeName}</span> — ${attempt.score} из ${attempt.questionCount} (${attempt.percentage}%)</li>`
  })

  resultList.innerHTML = html
}

function startFilter() {
  const form = document.querySelector('#filter-form')
  const select = document.querySelector('#filter')
  const resultCount = document.querySelector('#result-count')

  if (!form || !select || !resultCount) return

  renderAttempts(selectAttempts(select.value))

  form.addEventListener('submit', event => {
    event.preventDefault()

    const totalCount = window.reportData?.attempts?.length || 0
    const filtered = selectAttempts(select.value)

    renderAttempts(filtered)
    resultCount.textContent = `Показано: ${filtered.length} из ${totalCount}`
  })
}

startFilter()
