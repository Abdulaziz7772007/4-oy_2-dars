function m(first) {
	let current = isNaN(first) ? 0 : Number(first)
	let operator = null

	function inner(next) {
		if (next === '=') {
			return current
		}
		if (['+', '-', '*', '/', '**'].includes(next)) {
			operator = next
		} else {
			let number = Number(next)
			if (operator === '+') current += number
			if (operator === '-') current -= number
			if (operator === '*') current *= number
			if (operator === '/') current /= number
			if (operator === '**') current = current ** number
		}
		return inner // chaining
	}

	return inner
}

// Sinov:
console.log(m('5')('+')('4')('=')) // 9
console.log(m('10')('-')('3')('+')('2')('=')) // 9
console.log(m('2')('*')('3')('*')('4')('=')) // 24
console.log(m('22')('+')('12')('**')('2')('=')) // 1156

