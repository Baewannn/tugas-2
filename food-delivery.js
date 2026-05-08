// =====================================
// STUDI KASUS FOOD DELIVERY APP
// JavaScript ES6+ & Asynchronous Programming
// =====================================



// =====================================
// BAGIAN 1
// Destructuring & Spread Operator
// =====================================

console.log('==============================');
console.log('BAGIAN 1 - DESTRUCTURING & SPREAD');
console.log('==============================');

const order = {
    orderId: 'FD-101',
    total: 75000,
    customer: {
        name: 'Alwan',
        address: 'Bogor'
    },
    items: ['Nasi Goreng', 'Es Teh']
};

// Destructuring
const {
    orderId,
    total,
    customer: { name }
} = order;

console.log('\nData Pesanan Customer:');
console.log(orderId, total, name);

// Spread Operator
const extraItems = ['Kerupuk', 'Pudding'];

const allItems = [...order.items, ...extraItems];

console.log('\nDaftar Semua Menu:');
console.log(allItems);



// =====================================
// BAGIAN 2
// Promise Chaining
// =====================================

console.log('\n==============================');
console.log('BAGIAN 2 - PROMISE CHAINING');
console.log('==============================');

// Function mengambil data customer
function fetchCustomer(id) {
    return new Promise((resolve) => {

        console.log('\nMengambil data customer dari server...');

        setTimeout(() => {
            resolve({
                id,
                name: 'Alwan'
            });
        }, 1000);

    });
}

// Function mengambil data pesanan
function fetchOrders(customerId) {
    return new Promise((resolve) => {

        console.log('Mengambil data pesanan customer...');

        setTimeout(() => {
            resolve([
                { menu: 'Nasi Goreng', price: 30000 },
                { menu: 'Mie Ayam', price: 25000 }
            ]);
        }, 1000);

    });
}

// Promise Chaining
fetchCustomer(1)

    .then(customer => {

        console.log(`\nCustomer berhasil ditemukan: ${customer.name}`);

        return fetchOrders(customer.id);

    })

    .then(orders => {

        console.log(`\nTotal pesanan: ${orders.length}`);

        orders.forEach(order => {
            console.log(`${order.menu} - Rp${order.price}`);
        });

    })

    .catch(error => {

        console.log('Terjadi error:', error.message);

    })

    .finally(() => {

        // =====================================
        // BAGIAN 3
        // Async/Await + Retry Logic
        // =====================================

        console.log('\n==============================');
        console.log('BAGIAN 3 - ASYNC/AWAIT + RETRY LOGIC');
        console.log('==============================');

        // Function pembayaran
        async function processPayment(amount) {

            console.log('\nMemproses pembayaran...');

            // Simulasi random pembayaran berhasil/gagal
            if (Math.random() > 0.3) {

                return {
                    success: true,
                    paymentId: 'PAY-2026',
                    amount
                };

            } else {

                throw new Error('Payment gateway timeout');

            }
        }

        // Function retry pembayaran
        async function retryPayment(amount, maxAttempts = 3) {

            for (let attempt = 1; attempt <= maxAttempts; attempt++) {

                try {

                    console.log(`\nPercobaan pembayaran ke-${attempt}`);

                    const result = await processPayment(amount);

                    console.log('\nPembayaran berhasil!');
                    console.log(`Payment ID : ${result.paymentId}`);
                    console.log(`Total Bayar : Rp${result.amount}`);

                    return result;

                } catch (error) {

                    console.log(`Gagal: ${error.message}`);

                    // Jika sudah percobaan terakhir
                    if (attempt === maxAttempts) {

                        console.log('\nPembayaran gagal total');

                        throw error;

                    }

                    console.log('Mencoba kembali dalam 1 detik...');

                    // Delay 1 detik
                    await new Promise(resolve =>
                        setTimeout(resolve, 1000)
                    );
                }
            }
        }

        // Menjalankan pembayaran
        retryPayment(75000);

    });