// seleciona os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//seleciona os elementos da lista
const expenseList = document.querySelector("ul")

// Captura o evento de input para formatar o valor.
amount.oninput = () => {
  // Obtém o valor atual do input e remove os caracteres não númericos
  let value = amount.value.replace(/\D/g, "")

  // Transforma o valor em centavos.
  value = Number(value)/100
  
  // Atualiza o valor do input 
  amount.value = formatCurrencyBRL(value)
}

function formatCurrencyBRL(value){
  // Formata o valor do padrão BRL (real brasileiro).
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  return value
}

// Captura o evento de submit do formulário para obter os valores.
form.onsubmit = (event) => {
  // Previne o comportamento padrão de recarregar a pagina
  event.preventDefault()

  // Cria o objeto com os detalhes na nova despesa
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }
  //chama a função que irá add item na lista
  expenseAdd(newExpense)
}

function expenseAdd(newExpense){
  try{
    // cria o elemento de li para add o item na lista (ul)
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")

    // cria o icone da categoria.
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src",`img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    // Add as informações no item.
    expenseItem.append(expenseIcon)

    // Add o item na lista.
    expenseList.append(expenseItem)

  } catch (error){
    alert("Não foi possivel atualizar a lista de despesas.")
    console.log(error)
  }
}
