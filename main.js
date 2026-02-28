const questions = [
	{
		question: "Какой язык работает в браузере?",
		answers: ["Java", "C", "Python", "JavaScript"],
		correct: 4,
	},
	{
		question: "Что означает CSS?",
		answers: [
			"Central Style Sheets",
			"Cascading Style Sheets",
			"Cascading Simple Sheets",
			"Cars SUVs Sailboats",
		],
		correct: 2,
	},
	{
		question: "Что означает HTML?",
		answers: [
			"Hypertext Markup Language",
			"Hypertext Markdown Language",
			"Hyperloop Machine Language",
			"Helicopters Terminals Motorboats Lamborginis",
		],
		correct: 1,
	},
	{
		question: "В каком году был создан JavaScript?",
		answers: ["1996", "1995", "1994", "все ответы неверные"],
		correct: 2,
	},
];

// Находим элементы 
const headerContainer = document.querySelector('#header')
const listContainer = document.querySelector('#list')
const submitBtn = document.querySelector('#submit')

// Переменные игры 
let score = 0; // Количество правильных ответов
let questionIndex = 0; // Индекс текущего вопроса

clearPage()
showQuestion()
submitBtn.onclick = checkAnswer
checkAnswer()

 function clearPage() {
     headerContainer.innerHTML = ''
     listContainer.innerHTML = ''
 }

 function showQuestion() {
	console.log('showQuestion')

	// Вопрос
	const headerTemplate = `<h2 class="title">%title%</h2>`
	const title = headerTemplate.replace('%title%', questions[questionIndex]['question'])
	headerContainer.innerHTML = title

	// Варианты ответов
	let answerNumber = 1
	for (answerText of questions[questionIndex]['answers']) {
        const questionTemplate = 
		    `<li>
				<label>
					<input value="%number%" type="radio" class="answer" name="answer" />
					<span>%answer%</span>
				</label>
			 </li>`

	const answerHTML = questionTemplate
	                       .replace('%answer%', answerText)	
	                       .replace('%number%', answerNumber)
	                       	 
       listContainer.innerHTML += answerHTML
       answerNumber++
	}
 }
 
 function checkAnswer() {
	// Находим выбранную радио кнопку
	console.log('checkAnswer started')

	const checkedRadio = listContainer.querySelector('input[type="radio"]:checked')

	if (!checkedRadio) {
	submitBtn.blur() // Убираем фокус с кнопки
	return
  }

  // Узнаем номер ответа пользователя
  const userAnswer = parseInt(checkedRadio.value)

  // Если ответил верно - увеличиваем счет
  if (userAnswer === questions[questionIndex]['correct']) {
	score++
  }

   if (questionIndex !== questions.length - 1) {
	console.log('Это не последний вопрос')
	questionIndex++
	clearPage()
	showQuestion()
   } else {
	console.log('Это последний вопрос')
	clearPage()
	showResults()
   }
 }

 function showResults() {
	console.log('showResults started')

	const resultTemplate = `
	 <h2 class="title">%title%</h2>
	 <h3 class="summary">%message%</h3>
	 <p class="result">%result%</p>
	 `
   let title, message
 
     if (score === questions.length) {
		title = 'Поздравляем!🎉'
		message = 'Вы ответили верно на все вопросы!😊'
	 } else if ((score * 100) / questions.length >= 50) {
		title = 'Неплохой результат!'
		message = 'Вы дали более половины правильных ответов'
	 } else {
		title = 'Стоит постараться'
		message = 'Пока у вас меньше половины правильных ответов'
	 }
     
	 // Итоговый результат
	 const result = `${score} из ${questions.length}`

	 const finalMessage = resultTemplate
	                       .replace('%title%', title)
	                       .replace('%message%', message)
	                       .replace('%result%', result)

	 headerContainer.innerHTML = finalMessage

	 // Меняем текст кнопки на "Начать заново"
	 submitBtn.blur()
	 submitBtn.innerText = 'Начать заново'
	 submitBtn.onclick = () => history.go()

 }

