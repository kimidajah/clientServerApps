const http = require('http');

// Opsi untuk request ke server
const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/',
    method: 'GET'
};

// Melakukan request ke server
const req = http.request(options, (res) => {
    let data = '';

    // Mendapatkan data dari server
    res.on('data', (chunk) => {
        data += chunk;
    });

    // Menampilkan data yang didapatkan
    res.on('end', () => {
        console.log('Response from server: ', data);
    });
});

// Menangani error
req.on('error', (e) => {
    console.error('Problem with request: %{e.essage}');
});

// Mengakhiri proses request
req.end();