export function debounce(cb, delay = 500) {
    let timerId
    return function (...args) {
        clearTimeout(timerId)
        const context = this
        timerId = setTimeout(() => {
            cb.apply(context, args)
        }, delay)
    }
}

/**
 * Sends a fetch request and parses JSON responses safely.
 * Throws an Error with the backend errorMsg or a readable fallback on failure.
 */
export async function requestJson(url, options = {}) {
	let response
	try {
		response = await fetch(url, options)
	} catch {
		throw new Error('Unable to reach the server. Please try again.')
	}

	const rawText = await response.text()
	let data = null
	if (rawText) {
		try {
			data = JSON.parse(rawText)
		} catch {
			data = null
		}
	}

	if (!response.ok || !data?.ok) {
		throw new Error(
			data?.errorMsg || `Request failed (${response.status || 'network error'})`
		)
	}

	return data
}

/**
 * Sends a POST request (with optional JSON body) and parses JSON responses safely.
 * Throws an Error with the backend errorMsg or a readable fallback on failure.
 */
export async function postJson(url, body) {
	const options = {
		method: 'POST',
	}

	if (body !== undefined) {
		options.headers = { 'Content-Type': 'application/json' }
		options.body = JSON.stringify(body)
	}

	return requestJson(url, options)
}