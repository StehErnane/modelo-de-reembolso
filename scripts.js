// seleciona os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expenseTotal = document.querySelector(" aside header h2")
const expensesQuantity = document.querySelector("aside header p span")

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
// add um novo item na lista de despesa
function expenseAdd(newExpense){
  try{
    // cria o elemento de li para add o item na lista (ul)
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")

    // cria o icone da categoria.
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src",`img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    // cria a info da despesa
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    // cria o nome da despesa
    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    // cria a categoria da despesa
    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    // add name e category na div das informações da despesa
    expenseInfo.append(expenseName, expenseCategory)

    // add o valor da despesa
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`
    
    // Cria o icone de remover

    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src","img/remove.svg")
    removeIcon.setAttribute("alt", "remover")
    
    // Add as informações no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

    // Add o item na lista.
    expenseList.append(expenseItem)
    
    //Limpa o formulario para add item
    formClear()

    //atualiza os totais
    updateTotals()
  } catch (error){
    alert("Não foi possivel atualizar a lista de despesas.")
    console.log(error)
  }
}

// Atualiza os totais.
function updateTotals(){
  try{
    // Recupera todos os itens (li) da lista (ul)
    const items = expenseList.children
    console.log(items)
    
    // Atualiza a quantidade de itens da lista.
    expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

    // variavel para incrementar o total.
    let total = 0

    // percorre cada item (li) da lista (ul)
    for ( let item = 0; item < items.length; item++){
      const itemAmount = items[item].querySelector(".expense-amount")

      // remover caracteres não numericos e substituir , por . 
      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",",".")

      // Converte o valor para float.
      value = parseFloat(value)

      // verificar se é um numero valido
      if(isNaN(value)){
        return alert("Não foi possivel calcular o total. O valor não parece ser número.")
      }

      // Incrementar o valor total
      total += Number(value)
    }

    // cria a span para add o R$ formatado.
    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$" 

    // Formata o valor e remove o R$ que sera exibido pelo small com um estilo customizado. 
    total = formatCurrencyBRL(total).toUpperCase().replace("R$","")

    // limpa o conteudo do elemento
    expenseTotal.innerHTML = ""

    // add o simbolo da moeda e valor total formatado.
    expenseTotal.append(symbolBRL, total)
  } catch (error) {
    console.log(error)
    alert("Não foi possivel atualizar os totais.")
  }
}

// evento que captura o clique nos itens da lista
expenseList.addEventListener("click", function(event){
  // verifica se o elemento clicado é o icone de remover.
  if(event.target.classList.contains("remove-icon")){
    // obtem a li pai do elemento clicado.
    const item = event.target.closest(".expense")

    // remove item da lista.
    item.remove()
  }

  // atualiza os totais
  updateTotals()
})

function formClear(){
  // limpa os inputs
  expense.value = ""
  category.value = ""
  amount.value = ""

  // coloca o foco no input de amount
  expense.focus()
}