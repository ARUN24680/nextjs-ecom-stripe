

export const handleCheckout = async (body) => {

    try {
        const res = await fetch('/api/checkoutPage', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        })
        const result = await res.json()
        return result.session_url
    } catch (err) {
        console.log("Error from stripe:", err)
    }

}