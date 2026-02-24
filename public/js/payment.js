document.addEventListener('DOMContentLoaded', function() {
    const payButton = document.getElementById('payButton');
    const amountInput = document.getElementById('amount');
    const paymentStatus = document.getElementById('paymentStatus');

    // Handle Pay button click
    payButton.addEventListener('click', async function() {
        const amount = parseFloat(amountInput.value);

        // Validate amount
        if (!amount || amount <= 0) {
            showStatus('Please enter a valid amount', 'error');
            return;
        }

        // Disable button during processing
        payButton.disabled = true;
        payButton.textContent = 'Processing...';
        hideStatus();

        try {
            // Step 1: Create order on server
            const orderResponse = await fetch('/api/payment/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ amount: amount })
            });

            const orderData = await orderResponse.json();

            if (!orderData.success) {
                showStatus(orderData.error || 'Failed to create order', 'error');
                payButton.disabled = false;
                payButton.textContent = 'Add Money';
                return;
            }

            // Step 2: Open Razorpay checkout
            const options = {
                key: RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'Razorpay MVC App',
                description: 'Add money to wallet',
                order_id: orderData.orderId,
                handler: async function(response) {
                    // Payment successful - verify on server
                    try {
                        const verifyResponse = await fetch('/api/payment/verify', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                razorpayPaymentId: response.razorpay_payment_id,
                                razorpayOrderId: response.razorpay_order_id,
                                razorpaySignature: response.razorpay_signature
                            })
                        });

                        const verifyData = await verifyResponse.json();

                        if (verifyData.success) {
                            showStatus('Payment successful! Money added to wallet.', 'success');
                            amountInput.value = '';
                        } else {
                            showStatus(verifyData.error || 'Payment verification failed', 'error');
                        }
                    } catch (error) {
                        showStatus('Error verifying payment: ' + error.message, 'error');
                    }

                    payButton.disabled = false;
                    payButton.textContent = 'Add Money';
                },
                prefill: {
                    name: '',
                    email: '',
                    contact: ''
                },
                theme: {
                    color: '#667eea'
                }
            };

            // Create Razorpay instance and open checkout
            const rzp = new Razorpay(options);
            rzp.open();

            // Handle payment failure
            rzp.on('payment.failed', function(response) {
                showStatus('Payment failed: ' + (response.error.description || 'Unknown error'), 'error');
                payButton.disabled = false;
                payButton.textContent = 'Add Money';
            });

        } catch (error) {
            showStatus('Error: ' + error.message, 'error');
            payButton.disabled = false;
            payButton.textContent = 'Add Money';
        }
    });

    // Show status message
    function showStatus(message, type) {
        paymentStatus.textContent = message;
        paymentStatus.className = 'alert ' + type;
        paymentStatus.style.display = 'block';
    }

    // Hide status message
    function hideStatus() {
        paymentStatus.style.display = 'none';
    }
});
