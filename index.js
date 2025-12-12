document.getElementById('players-container').addEventListener('click', (e) => {
    const targetPlayer = e.target
    if (!targetPlayer.closest('button')) return
    const playerEl = targetPlayer.closest('.player-card')

    const playerId = playerEl.id
    const playerPriceValue = playerEl.querySelector('.player-price').innerText
    const playerPrice = Number(playerPriceValue)
    const playerName = playerEl.querySelector('.player-name').innerText
    const playerCategory = playerEl.querySelector('.player-category').innerText

    if (PLAYERLISTS.includes(playerId)) {
        showMessage('This Player have Already Exist', 'alert-error')
        return
    }

    if (PLAYERLISTS.length === 8) {
        showMessage('You have already Selected 8 players', 'alert-error')
        return
    }

    if (!couponDiscount) {
        const budget = remainingBudget('budget', playerPrice, 'decrease')
        if (!budget) return
    }
    else {
        showMessage('You have already applied coupon for some players', 'alert-warning')
        return
    }

    if (PLAYERLISTS.includes(playerId)) {
        showMessage('This Player have Already Exist', 'alert-error')
        return
    }
    
    if (PLAYERLISTS.includes(playerId) === false) {
        PLAYERLISTS.push(playerId)
        let cart = getNumber('cart-count')
        let playerLimit = getNumber('cart-left')
        cart += cartCount
        playerLimit -= cartCount
        setInnerText('cart-count', cart)
        setInnerText('cart-left', playerLimit)
    }



    const selectedPlayerList = document.getElementById('selected-players-list').querySelector('#selected-players-row')


    const tr = document.createElement('tr')
    tr.classList.add('player-cart')

    const td1 = document.createElement('td')
    td1.innerText = playerName
    const td2 = document.createElement('td')
    td2.classList.add('cart-player-price')
    td2.innerText = playerPrice
    const td3 = document.createElement('td')
    td3.innerText = playerCategory
    const td4 = document.createElement('td')
    const button = document.createElement('button')
    button.classList.add(
        'bg-red-600',
        'text-white',
        'text-sm',
        'px-2',
        'py-1',
        'rounded-lg',
        'hover:bg-red-700',
        'transition'
    )
    button.dataset.playerid = playerId
    button.innerText = 'Delete'
    td4.appendChild(button)

    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(td3)
    tr.appendChild(td4)

    selectedPlayerList.appendChild(tr)

    addOrNotInCart(targetPlayer, 'Added In Cart', 'bg-gray-300', 'text-gray-500', 'font-bold', 'cursor-not-allowed')
    showMessage('You have successfully added this player', 'alert-info')

    totalCost('total-cost', playerPrice, 'increase')

})

document.getElementById('selected-players-row').addEventListener('click', (e) => {
    const deletePlayer = e.target
    if (!deletePlayer.closest('button')) return
    const player = deletePlayer.closest('tr')
    if (!player) return
    const playerPriceValue = player.querySelector('.cart-player-price').innerText
    const playerPrice = Number(playerPriceValue)

    if (!couponDiscount) {
        remainingBudget('budget', playerPrice, 'increase')
    }
    else {
        showMessage('You have already applied coupon for some players', 'alert-warning')
        return
    }
    player.remove()

    let cart = getNumber('cart-count')
    let playerLimit = getNumber('cart-left')
    cart -= cartCount
    playerLimit += cartCount
    setInnerText('cart-count', cart)
    setInnerText('cart-left', playerLimit)

    showMessage('You have successfull remove player from cart', 'alert-info')
    const deletedPlayerId = deletePlayer.dataset.playerid
    playerReset(deletedPlayerId)

    totalCost('total-cost', playerPrice, 'decrease')


})

document.getElementById('coupon-button').addEventListener('click', (e) => {
    const coupon = e.target
    if (!coupon.closest('button')) return
    const couponValue = document.getElementById('coupon-input').value
    if (couponValue === '') {
        return showMessage('input field cannot be empty', 'alert-error')
    }
    else if (couponValue !== 'a') {
        showMessage('Your coupon is not found', 'alert-error')
        document.getElementById('coupon-input').value = ''
        return
    }
    document.getElementById('coupon-input').value = ''
    const totalPrice = getNumber('total-cost')
    if (totalPrice >= 1000) {
        coupon.innerText = 'Applied'
        coupon.classList.remove('bg-blue-600', 'bg-gray-400', 'hover:bg-blue-700', 'transition')
        coupon.classList.add('bg-gray-400')
        coupon.setAttribute('disabled', true)
        grandTotalCost(couponDiscountPercent)
        couponDiscount = true
        const rearrangePlayers = document.getElementById('rearrange-players')
        rearrangePlayers.classList.remove('hidden')
        showMessage('You have successfully aplied coupon', 'alert-info')
    }
    else {
        showMessage('Your total Player Cost less than 1000', 'alert-error')
    }
})

document.getElementById('rearrange-players').addEventListener('click', (e) => {
    const playerCarts = document.querySelectorAll('.player-cart')

    const deletePlayersPrice = Array.from(playerCarts).map(playerCart => Number(playerCart.querySelector('.cart-player-price').innerText)).reduce((acc, price) => acc + price, 0)
    let totalPrice = getNumber('total-cost')
    let remainingBudget = getNumber('budget')
    let grandTotalPrice = getNumber('grand-total')

    totalPrice -= deletePlayersPrice
    remainingBudget += grandTotalPrice

    setInnerText('total-cost', totalPrice)
    setInnerText('grand-total', totalPrice)
    setInnerText('budget', remainingBudget)

    let cart = getNumber('cart-count')
    let playerLimit = getNumber('cart-left')
    cart -= playerCarts.length
    playerLimit += playerCarts.length
    setInnerText('cart-count', cart)
    setInnerText('cart-left', playerLimit)

    for (const playerCart of playerCarts) {

        if (playerCart) {
            const deletedPlayerId = playerCart.querySelector('button').dataset.playerid

            const targetPlayer = document.getElementById(deletedPlayerId).querySelector('.player-button')
            addOrNotInCart(targetPlayer, 'Add to Cart', 'bg-blue-600', 'text-white', 'font-normal', 'cursor', 'hover:bg-blue-700', 'transition')
            const coupon = document.getElementById('coupon-button')
            coupon.removeAttribute('disabled')
            coupon.innerText = 'Apply'
            coupon.classList.remove('bg-blue-600', 'bg-gray-400', 'hover:bg-blue-700', 'transition')
            coupon.classList.add('bg-blue-600', 'hover:bg-blue-700', 'transition')
            couponDiscount = false
            PLAYERLISTS = []

            playerCart.remove()
            showMessage('You can now rearrange players', 'alert-success')
            e.target.classList.add('hidden')
        }
    }
})




