import OpenAI from 'https://cdn.jsdelivr.net/npm/openai@6.17.0/+esm'

const client = new OpenAI({
  apiKey: 'YOUR_OPENAI_APU_KEY',
  dangerouslyAllowBrowser: true,
})

const translate = async (input, lang) => {
  try {
    // const input = 'Oi, meu nome é Guilherme! Qual é o seu nome?'
    // const lang = 'en-US'
    console.log('Função foi disparadakkj')
    aiOutput.value = 'Aguarde, seu texto está sendo traduzido ;)'

    const prompt = `Traduza a frase a seguir: ${input}. Envie ap enas a frase na lingua: ${lang}`
    const response = await client.chat.completions.create({
      model: 'gpt-5-nano',
      messages: [{ role: 'user', content: prompt }],
    })

    console.log(response.choices[0].message.content)
    return response.choices[0].message.content
  } catch (err) {
    console.log(err)
  }
}

const aiOutput = document.querySelector('#aiOutput')
const userInput = document.querySelector('#userInput')
const translateBtn = document.querySelector('#translateBtn')

const dropdown = document.querySelector('.dropdown')
const dropdownContent = document.querySelector('.dropdown-content')

let lang = 'en-US'
let actualLang = 'fi-us'

dropdown.addEventListener('click', () => {
  dropdownContent.style.display =
    dropdownContent.style.display === 'block' ? 'none' : 'block'
})

dropdownContent.querySelectorAll('span').forEach(item => {
  item.addEventListener('click', () => {
    lang = item.dataset.lang
    dropdown.classList.remove(actualLang)
    dropdown.classList.add(`${item.dataset.classlang}`)
    actualLang = item.dataset.classlang
  })
})

translateBtn.addEventListener('click', async () => {
  if (userInput.value) {
    try {
      const output = await translate(userInput.value, lang)
      aiOutput.value = output
    } catch (err) {
      console.log(err)
    }
  }
})
