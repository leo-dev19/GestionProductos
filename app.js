const API_URL = 'https://localhost:7192/api/productos';

const tableBody = document.getElementById('productTable');
const form = document.getElementById('productForm');
const messageDiv = document.getElementById('message');
const searchInput = document.getElementById('search');

async function fetchProducts(query = '') {
    const res = await fetch(`${API_URL}?search=${query}`);
    const productos = await res.json();
    renderProducts(productos);
}

function  renderProducts(productos) {
    tableBody.innerHTML = '';
    productos.forEach(p => {
        const row = `<tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
             <td>${parseFloat(p.price).toFixed(2)}</td>
            <td>${p.stock}</td>
            </tr>`;
            tableBody.innerHTML += row;
    });
}

form.addEventListener('submit', async e => {
    e.preventDefault();
    const product = {
        name: document.getElementById('name').value,
        price: parseFloat(document.getElementById('price').value),
        stock: parseInt(document.getElementById('stock').value)
    };

    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    });

   if (res.ok) {
    showBootstrapAlert('Producto agregado exitosamente', 'success');
    form.reset();
    fetchProducts();
    } else {
        const error = await res.json();
        showBootstrapAlert("Error: " + JSON.stringify(error), 'danger');
    };

});


function showBootstrapAlert(message, type = 'success') {
    const alertPlaceholder = document.getElementById('alertPlaceholder');
    alertPlaceholder.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    setTimeout(() => {
        alertPlaceholder.innerHTML = '';
    }, 3000);
}





searchInput.addEventListener('input', e => {
    fetchProducts(e.target.value);  
});

fetchProducts();

