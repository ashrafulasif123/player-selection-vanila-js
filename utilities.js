/**
 * System 1 Only one percent
 */

function getNumber(id) {
    const totalPriceValue = document.getElementById(id).innerText
    return Number(totalPriceValue)
}

function setInnerText(id, totalPrice) {
    document.getElementById(id).innerText = totalPrice
}

function showMessage(text, alert) {
    const messageEl = document.getElementById('message')
    messageEl.classList.remove('transition', 'hidden')
    messageEl.querySelector('.alert').classList.remove('alert-error', 'alert-info', 'alert-warning')
    messageEl.querySelector('.alert').classList.add(alert)
    messageEl.querySelector('.alert span').innerText = text

    messageEl.querySelector('.alert svg').addEventListener('click', (e) => {
        e.target.closest('#message').classList.add('hidden')
    })

}

function remainingBudget(id, playerPrice, budgetIncreaseOrDecrease) {
    let budget = getNumber(id)
    if (budgetIncreaseOrDecrease === 'decrease') {
        if (budget - playerPrice < 0) {
            showMessage('You have not enough budget to buy more player', 'alert-error')
            return false
        }
        budget -= playerPrice
    }
    else {
        budget += playerPrice

    }

    setInnerText('budget', budget)
    return true
}


function addOrNotInCart(targetPlayer, buttonInnerText, buttonBg, buttonText, buttonFont, cursor, hover, transition) {

    targetPlayer.classList.remove('bg-blue-600', 'bg-gray-300', 'text-white', 'text-gray-500', 'font-normal', 'font-bold', 'cursor-not-allowed', 'hover:bg-blue-700', 'transition')

    targetPlayer.innerText = buttonInnerText
    targetPlayer.classList.add(buttonBg, buttonText, buttonFont, cursor)

    if (hover, transition) {
        targetPlayer.classList.add(hover, transition)
    }
}

function playerReset(deletedPlayerId) {
    PLAYERLISTS = PLAYERLISTS.filter(player => player !== deletedPlayerId)
    const targetPlayer = document.getElementById(deletedPlayerId).querySelector('.player-button')
    addOrNotInCart(targetPlayer, 'Add to Cart', 'bg-blue-600', 'text-white', 'font-normal', 'cursor', 'hover:bg-blue-700', 'transition')
}

function totalCost(id, playerPrice, type) {
    let totalPrice = getNumber(id)
    if (type === 'increase') {
        totalPrice += playerPrice
    }
    else {
        totalPrice -= playerPrice
    }
    setInnerText(id, totalPrice)
    grandTotalCost()
}

function grandTotalCost(discountPercent) {
    let totalPrice = getNumber('total-cost')
    let grandTotalPrice = getNumber('grand-total')
    let remainingBudget = getNumber('budget')
    if (discountPercent) {
        const discountAmount = discountPercent * totalPrice / 100
        grandTotalPrice = totalPrice - discountAmount
        remainingBudget += discountAmount
    }
    else {
        grandTotalPrice = totalPrice
    }

    setInnerText('grand-total', grandTotalPrice)
    setInnerText('budget', remainingBudget)
}

